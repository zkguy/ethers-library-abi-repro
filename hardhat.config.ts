import { fileURLToPath } from "node:url";
import ignition from "@nomicfoundation/hardhat-ignition";
import { defineConfig } from "hardhat/config";

export default defineConfig({
  plugins: [ignition],
  solidity: {
    version: "0.8.39",
    path: fileURLToPath(import.meta.resolve("solc/soljson.js")),
  },
});
