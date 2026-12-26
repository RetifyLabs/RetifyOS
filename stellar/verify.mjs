import { checkNetwork, receipt } from "./horizon.mjs";
const hash = process.argv[2];
if (!/^[a-f0-9]{64}$/.test(hash || "")) {
  console.error(
    "Usage: npm run verify -- <64-character testnet transaction hash>",
  );
  process.exitCode = 2;
} else {
  try {
    await checkNetwork();
    console.log(JSON.stringify(await receipt(hash), null, 2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
