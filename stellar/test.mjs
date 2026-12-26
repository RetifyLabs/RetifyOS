import test from "node:test";
import assert from "node:assert/strict";
import { Keypair, Networks, TransactionBuilder } from "@stellar/stellar-sdk";
import { ToolRegistry } from "../dist/agent/tools/registry.js";
import { capabilities, createReview, toolName } from "./review.mjs";
import { receipt, checkNetwork } from "./horizon.mjs";

function fixture() {
  const key = Keypair.random(),
    source = key.publicKey(),
    recipient = Keypair.random().publicKey();
  const input = {
    destination: recipient,
    amount: "1.2500000",
    network: "testnet",
    asset: "XLM",
  };
  let clock = 1_900_000_000;
  const review = createReview({
    source,
    recipient,
    sequence: "1234",
    limit: "2",
    now: () => clock,
  });
  const registry = review.mount(new ToolRegistry());
  return {
    key,
    source,
    recipient,
    input,
    review,
    registry,
    invoke: (p = input) => registry.invoke(toolName, p, { capabilities }),
    expire: () => (clock += 300),
  };
}

test("the registry exposes a single non-signing tool with a capability gate", async () => {
  const f = fixture();
  assert.deepEqual(
    f.registry.list({ capabilities }).map((x) => x.name),
    [toolName],
  );
  assert.equal(
    (await f.registry.invoke(toolName, f.input, { capabilities: [] })).error
      .code,
    "CAPABILITY_DENIED",
  );
  assert.equal(
    (await f.registry.invoke("stellar.sign", f.input, { capabilities })).error
      .code,
    "UNKNOWN_TOOL",
  );
  assert.equal(f.registry.classify(toolName).effect, "read");
});
test("one explicit approval covers one exact testnet operation", async () => {
  const f = fixture();
  const { data } = await f.invoke();
  const signed = f.review.sign(f.input, data.hash, f.key);
  const tx = TransactionBuilder.fromXDR(signed.toXDR(), Networks.TESTNET);
  assert.equal(Buffer.from(tx.hash()).toString("hex"), data.hash);
  assert.equal(tx.source, f.source);
  assert.equal(tx.sequence, "1235");
  assert.equal(tx.fee, "100");
  assert.equal(tx.timeBounds.maxTime, String(data.expires));
  assert.equal(tx.operations.length, 1);
  const [payment] = tx.operations;
  assert.equal(payment.type, "payment");
  assert.equal(payment.asset.isNative(), true);
  assert.equal(payment.amount, f.input.amount);
  assert.equal(payment.destination, f.recipient);
  assert.equal(tx.signatures.length, 1);
  assert.ok(f.key.verify(tx.hash(), tx.signatures[0].signature));
  assert.throws(() => f.review.sign(f.input, data.hash, f.key), /already used/);
});
test("no approval survives a changed amount or destination", async () => {
  const f = fixture();
  const { data } = await f.invoke();
  assert.throws(
    () =>
      f.review.sign(
        { ...f.input, destination: Keypair.random().publicKey() },
        data.hash,
        f.key,
      ),
    /Recipient/,
  );
  assert.throws(
    () => f.review.sign({ ...f.input, amount: "1.26" }, data.hash, f.key),
    /mismatch/,
  );
  assert.throws(() => f.review.sign(f.input, "", f.key), /mismatch/);
  assert.throws(
    () => f.review.sign(f.input, data.hash, Keypair.random()),
    /Wrong signer/,
  );
  f.expire();
  assert.throws(() => f.review.sign(f.input, data.hash, f.key), /expired/);
});
test("rejects mainnet, non-native assets, malformed keys and extra fields", async () => {
  const f = fixture();
  for (const change of [
    { network: "mainnet" },
    { asset: "USDC" },
    { destination: "GFAKE" },
    { fee: "200" },
    { memo: "changed" },
    { source: f.source },
    { limit: "1000" },
  ]) {
    assert.equal(
      (await f.invoke({ ...f.input, ...change })).error.code,
      "INVALID_INPUT",
    );
  }
});
test("enforces a decimal cap to one stroop without float arithmetic", async () => {
  const f = fixture();
  for (const amount of [
    "0",
    "0.0000000",
    "1e-7",
    "-1",
    " 1",
    "2.0000001",
    "0.00000001",
    "01",
    1,
    null,
  ]) {
    assert.equal((await f.invoke({ ...f.input, amount })).ok, false);
  }
  for (const amount of ["0.0000001", "2.0000000"])
    assert.equal((await f.invoke({ ...f.input, amount })).ok, true);
});
test("receipt verification refuses a different network or a non-payment", async (t) => {
  const hash = "c".repeat(64);
  t.mock.method(globalThis, "fetch", async (url) =>
    Response.json(
      url.endsWith("/operations")
        ? { _embedded: { records: [{ type: "create_account" }] } }
        : {
            hash,
            successful: true,
            operation_count: 1,
            network_passphrase: Networks.PUBLIC,
          },
    ),
  );
  await assert.rejects(checkNetwork(), /Expected Stellar Testnet/);
  await assert.rejects(receipt(hash), /Not a successful/);
  await assert.rejects(receipt("../anything"), /Invalid/);
});

test("a successful native payment is read from the exact transaction and its operations", async (t) => {
  const hash = "a".repeat(64);
  const { source, recipient } = fixture();
  const tx = {
    hash,
    source_account: source,
    successful: true,
    operation_count: 1,
    ledger: 42,
    fee_charged: "100",
    created_at: "2026-12-26T10:00:00Z",
  };
  const op = {
    transaction_hash: hash,
    from: source,
    to: recipient,
    type: "payment",
    asset_type: "native",
    amount: "1.2500000",
  };
  t.mock.method(globalThis, "fetch", async (url) =>
    Response.json(
      url.endsWith("/operations") ? { _embedded: { records: [op] } } : tx,
    ),
  );
  const result = await receipt(hash);
  assert.equal(result.from, source);
  assert.equal(result.to, recipient);
  assert.equal(result.amount, "1.2500000");
  assert.equal(result.hash, hash);
  tx.successful = false;
  await assert.rejects(receipt(hash), /Not a successful/);
});
