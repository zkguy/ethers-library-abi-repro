import { readFileSync } from "node:fs";
import { Interface, version } from "ethers";
import solc from "solc";

const input = {
  language: "Solidity",
  sources: { "Probe.sol": { content: readFileSync(new URL("./contracts/Probe.sol", import.meta.url), "utf8") } },
  settings: { outputSelection: { "*": { "*": ["abi"] } } },
};
const result = JSON.parse(solc.compile(JSON.stringify(input)));
const errors = (result.errors ?? []).filter(({ severity }) => severity === "error");
if (errors.length) throw new Error(errors.map(({ formattedMessage }) => formattedMessage).join("\n"));

const { abi } = result.contracts["Probe.sol"].Probe;
console.log(`solc ${solc.version()}, ethers ${version}`);
console.log("Compiler ABI:", JSON.stringify(abi));
const iface = new Interface(abi);
console.log("Retained fragments:", iface.fragments.length);
console.log("Constructor data:", iface.encodeDeploy([]));
