import {
  Account,
  Asset,
  Networks,
  Operation,
  StrKey,
  TransactionBuilder,
} from "@stellar/stellar-sdk";
import { z } from "zod";
import { TRADING_CAPABILITIES } from "../dist/agent/types.js";

export const horizon = "https://horizon-testnet.stellar.org";
export const network = Networks.TESTNET;
export const toolName = "stellar.review";
export const capabilities = [TRADING_CAPABILITIES.ORDER_SIMULATE];
const address = z
  .string()
  .refine((a) => StrKey.isValidEd25519PublicKey(a), "Use an unmuxed G address");
const amount = z.string().regex(/^(0|[1-9][0-9]{0,5})(\.[0-9]{1,7})?$/);
const proposal = z
  .object({
    destination: address,
    amount,
    asset: z.literal("XLM"),
    network: z.literal("testnet"),
  })
  .strict();
const digest = z.string().regex(/^[a-f0-9]{64}$/);
const preview = proposal
  .extend({
    source: address,
    sequence: z.string(),
    expires: z.number().int(),
    feeStroops: z.literal("100"),
    hash: digest,
  })
  .strict();
const stroops = (value) => {
  const [whole, fraction = ""] = amount.parse(value).split(".");
  return BigInt(whole) * 10_000_000n + BigInt(fraction.padEnd(7, "0"));
};

// A caller can propose a payment but cannot set the host's policy, fee,
// source, sequence or expiry, or ask the registry to sign arbitrary XDR.
export function createReview({
  source,
  sequence,
  recipient,
  limit = "5",
  now = () => Math.floor(Date.now() / 1000),
}) {
  address.parse(source);
  address.parse(recipient);
  if (source === recipient) throw Error("Self payment");
  if (!/^[0-9]{1,19}$/.test(sequence) || typeof sequence !== "string")
    throw Error("Invalid sequence");
  const cap = stroops(limit);
  if (cap <= 0n || cap > 50_000_000n) throw Error("Limit outside demo policy");
  const expires = now() + 300;
  let consumed = false;
  function build(input) {
    const p = proposal.parse(input);
    if (p.destination !== recipient) throw Error("Recipient outside policy");
    if (stroops(p.amount) <= 0n || stroops(p.amount) > cap)
      throw Error("Amount outside policy");
    if (now() >= expires) throw Error("Proposal expired");
    const tx = new TransactionBuilder(new Account(source, sequence), {
      fee: "100",
      networkPassphrase: network,
      timebounds: { minTime: 0, maxTime: expires },
    })
      .addOperation(
        Operation.payment({
          destination: p.destination,
          amount: p.amount,
          asset: Asset.native(),
        }),
      )
      .build();
    return {
      tx,
      summary: preview.parse({
        ...p,
        source,
        sequence: tx.sequence,
        expires,
        feeStroops: tx.fee,
        hash: Buffer.from(tx.hash()).toString("hex"),
      }),
    };
  }
  return Object.freeze({
    mount(registry) {
      return registry.register({
        name: toolName,
        description:
          "Preview one native Stellar testnet payment. Never signs or broadcasts.",
        effect: "read",
        parallelSafe: true,
        capabilities: [...capabilities],
        inputSchema: proposal,
        outputSchema: preview,
        execute: async (input) => build(input).summary,
      });
    },
    // This function stays with the operator. Approval is scoped to one
    // transaction, including its amount, recipient, fee, sequence and expiry.
    sign(input, approvedHash, keypair) {
      if (consumed) throw Error("Review already used");
      const { tx, summary } = build(input);
      if (summary.hash !== approvedHash) throw Error("Approval mismatch");
      if (keypair.publicKey() !== source) throw Error("Wrong signer");
      consumed = true;
      tx.sign(keypair);
      return tx;
    },
  });
}
