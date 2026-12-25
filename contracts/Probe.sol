// SPDX-License-Identifier: MIT
pragma solidity >=0.8.36 <0.10.0;

interface IExample {}

library Probe {
    function unwrap(IExample example) external pure returns (address) {
        return address(example);
    }
}

contract Consumer {
    constructor() {
        require(Probe.unwrap(IExample(address(this))) == address(this));
    }
}
