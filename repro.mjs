import { readFileSync } from "node:fs";
import { Interface, version } from "ethers";
import solc from "solc";
import { encodeFunctionData, getAbiItem, toFunctionSelector } from "viem";

const input = {
  language: "Solidity",
  sources: { "Probe.sol": { content: readFileSync(new URL("./Probe.sol", import.meta.url), "utf8") } },
  settings: { outputSelection: { "*": { "*": ["abi", "evm.methodIdentifiers"] } } },
};
const result = JSON.parse(solc.compile(JSON.stringify(input)));
const errors = (result.errors ?? []).filter(({ severity }) => severity === "error");
if (errors.length) throw new Error(errors.map(({ formattedMessage }) => formattedMessage).join("\n"));

const { abi, evm } = result.contracts["Probe.sol"].Probe;
console.log(`solc ${solc.version()}, ethers ${version}`);
console.log("Compiler ABI:", JSON.stringify(abi));
const iface = new Interface(abi);
console.log("Retained fragments:", iface.fragments.length);
console.log("Constructor data:", iface.encodeDeploy([]));

const item = getAbiItem({ abi, name: "unwrap" });
console.log("Viem retained parameter type:", item.inputs[0].type);
console.log("Viem selector:", toFunctionSelector(item));
console.log("Solc method identifiers:", JSON.stringify(evm.methodIdentifiers));
try {
  console.log("Viem calldata:", encodeFunctionData({
    abi, functionName: "unwrap", args: ["0x0000000000000000000000000000000000000001"],
  }));
} catch (error) {
  if (error.name !== "InvalidAbiEncodingTypeError") throw error;
  console.log("Viem encoding error:", error.name, error.shortMessage);
}
