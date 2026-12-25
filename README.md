# Hardhat Ignition library ABI warning reproduction

```sh
npm ci
npx hardhat ignition deploy ignition/modules/Repro.mjs
```

Ignition deploys `Probe`, links it into `Consumer`, and deploys `Consumer`. Its constructor calls the linked library and checks its return value. No RPC is needed; the deployment runs on Hardhat's in-process network.

Ignition prints `Invalid Fragment ... invalid type ... value="IExample"` while deploying `Probe`. Both deployments succeed. The library ABI emitted by stock solc 0.8.39 uses `type: "IExample"` for `unwrap`'s parameter. Ignition does not need to parse this function fragment to deploy the library.

`npm run repro` exercises the same ABI directly with Ethers, without running Ignition.
