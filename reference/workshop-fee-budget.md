# 从手续费上限算到实际支出

[回到对应课程](../course/01-blockchain/11-fee-estimates-and-limits.md)

## 练习数据

一笔 L1 类型 2 交易的 gas limit 为 60,000，max fee 为 22 gwei，max priority fee 为 2 gwei。回执显示 gas used 为 42,000，区块 base fee 为 18 gwei。

## 交付

计算费用预留上限、实际 gas 单价和实际支出。再判断 base fee 为 24 gwei 时原交易能否按原参数进入区块。

<details>
<summary>参考解法</summary>

预留上限为 1,320,000 gwei，即 0.00132 ETH。实际单价为 min(22, 18 + 2) = 20 gwei，实际费用为 840,000 gwei，即 0.00084 ETH。base fee 到 24 gwei 时，max fee 低于 base fee，交易须等待费用下降或替换。这组数字单独计算 gas，不含转账金额和可能额外收取的 L2 数据费。

</details>
