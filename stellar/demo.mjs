import { Keypair } from "@stellar/stellar-sdk";
import { createInterface } from "node:readline/promises";
import { ToolRegistry } from "../dist/agent/tools/registry.js";
import { createReview, horizon, toolName, capabilities } from "./review.mjs";
import { checkNetwork, json, receipt } from "./horizon.mjs";
import assert from "node:assert/strict";

async function demo() {
  await checkNetwork();
  // No user keys or wallet integrations. The ledger records are public.
  // Neither disposable secret is persisted.
  const signer = Keypair.random();
  const source = signer.publicKey();
  const destination = Keypair.random().publicKey();
  console.log(
    "Stellar Testnet only. Funding two disposable demo accounts with Friendbot.",
  );
  for (const address of [source, destination]) {
    const setup = await json("https://friendbot.stellar.org/?addr=" + address);
    console.log("Setup only", address, setup.hash);
  }
  const account = await json(horizon + "/accounts/" + source);
  assert.equal(account.account_id, source);
  const session = createReview({
    source,
    sequence: account.sequence,
    recipient: destination,
    limit: "2",
  });
  const registry = session.mount(new ToolRegistry());
  const input = {
    network: "testnet",
    asset: "XLM",
    destination,
    amount: "1.2500000",
  };
  const changed = { ...input, destination: Keypair.random().publicKey() };
  const denied = await registry.invoke(toolName, changed, { capabilities });
  assert.equal(denied.ok, false);
  assert.match(denied.error.message, /Recipient outside policy/);
  console.log("Blocked a substituted recipient before signing.");
  const result = await registry.invoke(toolName, input, { capabilities });
  if (!result.ok) throw Error(result.error.message);
  const summary = result.data;
  assert.throws(
    () => session.sign({ ...input, amount: "1.5" }, summary.hash, signer),
    /Approval mismatch/,
  );
  console.log("Blocked a changed amount. Review the unchanged payment:");
  console.log(JSON.stringify(summary, null, 2));
  const io = createInterface({ input: process.stdin, output: process.stdout });
  const answer = await io
    .question(
      "Type APPROVE to send this test payment, or press Enter to cancel: ",
    )
    .finally(() => io.close());
  if (answer !== "APPROVE") {
    console.log("Cancelled. No payment sent.");
    return;
  }
  const tx = session.sign(input, summary.hash, signer);
  console.log(
    "Check submission status here before retrying:",
    horizon + "/transactions/" + summary.hash,
  );
  const sent = await json(horizon + "/transactions", {
    method: "POST",
    body: new URLSearchParams({ tx: tx.toXDR() }),
  });
  assert.equal(sent.hash, summary.hash);
  assert.equal(sent.successful, true);
  const record = await receipt(sent.hash);
  assert.equal(record.from, source);
  assert.equal(record.to, destination);
  assert.equal(record.amount, input.amount);
  console.log("Confirmed payment", JSON.stringify(record, null, 2));
}
demo().catch((e) => {
  console.error(e.message, e.cause?.code || "");
  process.exitCode = 1;
});
