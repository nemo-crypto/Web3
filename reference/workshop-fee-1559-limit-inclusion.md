# 费用上限低于当前 base fee 时如何解释等待

[回到对应课程](../course/01-blockchain/11-fee-estimates-and-limits.md)

## 练习数据

交易最高单价为 20 gwei，小费上限 2 gwei，两个候选块的 base fee 分别为 22 和 19。

## 交付

判断两块能否容纳该费用设置。

<details>
<summary>参考解法</summary>

22 高于最高单价，因此费用设置无法满足该块。19 时可满足，有效小费至多 1 gwei。是否实际入块还要看交易和链的其他条件。

</details>
