# 用回执区分费用上限和实际扣费

[回到对应课程](../course/01-blockchain/11-fee-estimates-and-limits.md)

## 练习数据

交易的 gas 上限为 80,000，最高单价 30 gwei。回执实际用了 50,000 gas，实际单价 18 gwei。

## 交付

算出 gas 费用上限和实际费用。

<details>
<summary>参考解法</summary>

上限为 0.0024 ETH，实际为 0.0009 ETH。计算只含题设 gas 费用，查看 L2 等网络时应另核对协议定义的费用组成。

</details>
