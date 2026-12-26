import { horizon, network } from "./review.mjs";

export async function json(url, init = {}) {
  const res = await fetch(url, {
    ...init,
    redirect: "error",
    signal: AbortSignal.timeout(45000),
  });
  const body = await res.text();
  let data;
  try {
    data = JSON.parse(body);
  } catch {
    throw Error(
      "Non-JSON response from " +
        new URL(url).hostname +
        " (" +
        res.status +
        ")",
    );
  }
  if (!res.ok)
    throw Error(
      "HTTP " +
        res.status +
        " " +
        (data.title || "Request failed") +
        " " +
        JSON.stringify(data.extras?.result_codes || {}),
    );
  return data;
}
export async function checkNetwork() {
  const root = await json(horizon + "/");
  if (root.network_passphrase !== network)
    throw Error("Expected Stellar Testnet");
}
export async function receipt(hash) {
  if (!/^[a-f0-9]{64}$/.test(hash)) throw Error("Invalid transaction hash");
  const url = horizon + "/transactions/" + hash;
  const [tx, ops] = await Promise.all([json(url), json(url + "/operations")]);
  const op = ops._embedded.records[0];
  if (
    !tx.successful ||
    tx.hash !== hash ||
    tx.operation_count !== 1 ||
    ops._embedded.records.length !== 1 ||
    op?.transaction_hash !== hash ||
    op.type !== "payment" ||
    op.asset_type !== "native" ||
    op.from !== tx.source_account
  )
    throw Error("Not a successful one-operation XLM payment");
  return {
    network: "testnet",
    hash,
    ledger: tx.ledger,
    closedAt: tx.created_at,
    from: op.from,
    to: op.to,
    amount: op.amount,
    asset: "XLM",
    feeStroops: tx.fee_charged,
    url,
  };
}
