# 基础费超过上限时判断交易是否可打包

[回到对应课程](../course/01-blockchain/11-fee-estimates-and-limits.md)

## 练习数据

普通 EIP-1559 交易的 `maxFeePerGas` 为 24 gwei，`maxPriorityFeePerGas` 为 2 gwei。当前候选区块的基础费为 26 gwei，下一个假定候选区块降到 23 gwei。

## 交付

分别判断两个区块，并计算第二个区块的实际优先费。

<details>
<summary>参考解法</summary>

第一个区块的基础费超过上限，无法包含这笔交易。第二个区块符合费用条件，优先费被限制到 `min(2, 24 - 23) = 1` gwei，有效单价为 24 gwei。

</details>
