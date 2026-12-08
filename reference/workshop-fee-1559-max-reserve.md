# 区分 EIP-1559 手续费上限与实际扣费

[回到对应课程](../course/01-blockchain/11-fee-estimates-and-limits.md)

## 练习数据

gas limit 为 75,000，max fee 为 50 gwei，priority fee 上限为 3 gwei。执行区块 base fee 为 36 gwei，实际使用 62,000 gas。假设无其他网络费用。

## 交付

分别计算最高 gas 预算和实际 gas 支出。

<details>
<summary>参考解法</summary>

预算为 75,000 × 50 = 3,750,000 gwei，即 0.00375 ETH。有效 gas 单价为 min(50, 36 + 3) = 39 gwei，实际扣除 2,418,000 gwei，即 0.002418 ETH。

</details>
