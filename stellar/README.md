# RetifyOS · Stellar payment review

An agent proposes a payment. The operator reviews the destination, amount, fee and expiry. Only the exact reviewed transaction can be signed by the demo operator. This extension uses the RetifyOS ToolRegistry and the official Stellar JavaScript SDK.

## How to run

Use Node.js 22.12+ or 24 LTS and npm. From the repository root, install both packages and build the runtime.

```sh
npm ci && npm run build && npm --prefix stellar ci
```

Run the offline walkthrough without a wallet or network access.

```sh
node stellar/offline.mjs
npm --prefix stellar test
```

The first proposal passes review. The walkthrough then blocks a changed recipient, an amount one stroop over the limit and a mainnet request. The offline sequence and accounts are simulated. A preview hash is not a ledger receipt.

## Stellar Testnet demo

```sh
npm --prefix stellar run demo
```

This command requests two disposable testnet accounts from Friendbot. No environment variables, wallet connection, real funds or stored secrets are required. Public keys and transactions are visible on the test network.

1. Check the proposed 1.25 test XLM payment to the generated recipient. The demo also tests a recipient substitution and an amount change.
2. Press Enter to cancel, or type **APPROVE** within five minutes to send that exact testnet payment. The signer is local and single-use.
3. On success, compare the receipt with the review. Copy the payment hash, not a Friendbot setup hash. Recheck the payment independently with the command below.

```sh
npm --prefix stellar run verify -- <payment-hash>
```

Replace the placeholder, including the angle brackets, with the 64-character payment hash. If submission times out, check the printed Horizon URL before making a new attempt. Testnet resets can erase old receipts.

## Integration and limits

`review.mjs` mounts `stellar.review` on a RetifyOS registry with the existing order simulation capability. The host fixes the source, destination, sequence, fee and cap. Amounts use integer stroops. The tool never receives a signing key. The operator checks the transaction hash, expiry and source before signing. The demo uses a scripted proposal so the run is reproducible without an LLM.

The original RetifyOS runtime and registry predate Stellar Hacks. The code in this directory adds testnet review, approval checks, the CLI demo and receipt verification. It runs separately from the production daemon, checkout and existing chain integrations. Native XLM only. No mainnet support.
