import assert from "node:assert/strict";
import { Keypair } from "@stellar/stellar-sdk";
import { ToolRegistry } from "../dist/agent/tools/registry.js";
import { createReview, toolName, capabilities } from "./review.mjs";

const source = Keypair.random().publicKey();
const destination = Keypair.random().publicKey();
const demo = createReview({
  source,
  recipient: destination,
  sequence: "10",
  limit: "2",
});
const registry = demo.mount(new ToolRegistry());
const input = {
  network: "testnet",
  asset: "XLM",
  destination,
  amount: "1.2500000",
};
console.log("OFFLINE · simulated accounts and sequence · no funds or network");
for (const [title, proposal, expected] of [
  ["Expected payment", input, true],
  [
    "Changed recipient",
    { ...input, destination: Keypair.random().publicKey() },
    false,
  ],
  ["Above 2 XLM cap", { ...input, amount: "2.0000001" }, false],
  ["Wrong network", { ...input, network: "mainnet" }, false],
]) {
  const result = await registry.invoke(toolName, proposal, { capabilities });
  assert.equal(result.ok, expected, title);
  console.log(title, result.ok ? "READY FOR REVIEW" : "BLOCKED");
  if (result.ok) console.log(JSON.stringify(result.data, null, 2));
  else console.log(result.error.message);
}
console.log("No signing or submission. The preview hash is not a receipt.");
