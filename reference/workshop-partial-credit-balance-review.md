# 一笔付款先分给两张账单后还剩多少

[回到对应课程](../course/05-payments/03-payment-reconciliation.md)

## 练习数据

到账 27 USDC。按规则先分给订单 A 的 10，再分给订单 B 的 15。

## 交付

列出两张账单的分配和待处理余额。

<details>
<summary>参考解法</summary>

A 分配 10，B 分配 15，剩 2 待处理。断言分配与余额合计等于 27，重放时原分配保持稳定。

</details>
