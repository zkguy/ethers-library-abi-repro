import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

export default buildModule("Repro", (m) => {
  const probe = m.library("Probe");
  const consumer = m.contract("Consumer", [], { libraries: { Probe: probe } });
  return { probe, consumer };
});
