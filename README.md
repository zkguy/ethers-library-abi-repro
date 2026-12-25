# Ethers Solidity library ABI reproduction

```sh
npm ci
npm run repro
```

`repro.mjs` compiles `Probe.sol` with stock `solc` and passes the unmodified library ABI to `new Interface(abi)`. No Hardhat, Ignition, RPC, or deployment is needed.

With solc 0.9.0 and Ethers 6.18.0, solc emits `type: "IExample"` for the library parameter. Ethers prints `Invalid Fragment ... invalid type (argument="type", value="IExample", code=INVALID_ARGUMENT, version=6.18.0)` and drops `unwrap`. The script then prints `Retained fragments: 0` and `Constructor data: 0x`: this is a warning, not an exception or a deployment failure.
