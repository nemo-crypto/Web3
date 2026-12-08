# 如何根据结算明细区分两种余额变化

[回到对应课程](../course/07-markets/21-papertrade-protocol.md)

## 练习数据

模拟结算显示损失 12 USDC，另外一条奖励明细标明 3 PAPER。

## 交付

给出报表字段和核对方式。

<details>
<summary>参考解法</summary>

把交易损益记为 −12 USDC，把奖励记为 3 PAPER。各自关联对应结算规则与记录。若要折算总估值，额外保存 PAPER 的价格来源和时间。

</details>
