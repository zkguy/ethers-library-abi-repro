# Ethers Solidity library ABI reproduction

```sh
npm ci
npm run repro
```

`repro.mjs` compiles `Probe.sol` with stock `solc` and passes the unmodified library ABI to `new Interface(abi)`. No Hardhat, Ignition, RPC, or deployment is needed.

With solc 0.9.0 and Ethers 6.18.0, solc emits `type: "IExample"` for the library parameter. Ethers prints `Invalid Fragment ... invalid type (argument="type", value="IExample", code=INVALID_ARGUMENT, version=6.18.0)` and drops `unwrap`. The script then prints `Retained fragments: 0` and `Constructor data: 0x`: this is a warning, not an exception or a deployment failure.

Viem 2.58.15 finds `unwrap` in the same ABI and computes `0x38785f27`, matching solc. It retains the named type, but `encodeFunctionData` still rejects `IExample` with `InvalidAbiEncodingTypeError`. This is successful lookup and selector computation, not full ABI encoding support.
