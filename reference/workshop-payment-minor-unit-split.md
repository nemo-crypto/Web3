# 分摊到两张账单时如何处理最小单位余数

[回到对应课程](../course/05-payments/03-payment-reconciliation.md)

## 练习数据

教学账本把 7 个最小单位平均分给两张发票，约定余数给发票 ID 较小者。

## 交付

求出分配并写出重放断言。

<details>
<summary>参考解法</summary>

较小 ID 得 4，另一张得 3，总计仍为 7。重复处理同一事件时，分配记录保持相同。

</details>
