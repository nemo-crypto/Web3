# 如何从 EIP-1559 参数复算有效单价

[回到对应课程](../course/01-blockchain/11-fee-estimates-and-limits.md)

## 练习数据

某笔交易 maxFeePerGas 为 25 gwei，maxPriorityFeePerGas 为 3 gwei，打包块的 base fee 为 24 gwei，使用 21,000 gas。

## 交付

计算有效小费、有效单价和费用。

<details>
<summary>参考解法</summary>

小费受费用上限约束，为 min(3,25−24)=1 gwei。有效单价 25 gwei，费用 525,000 gwei，即 0.000525 ETH。

</details>
