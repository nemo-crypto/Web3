# 恰好付清的订单应怎样展示差额

[回到对应课程](../course/05-payments/03-payment-reconciliation.md)

## 练习数据

两笔有效付款是 8 与 17 USDC，账单应收 25，第三条 17 USDC 是第二笔通知的重发。

## 交付

计算实收和应付余额。

<details>
<summary>参考解法</summary>

实收 25、剩余 0，状态为足额到账。重复通知保留处理痕迹，金额只入账一次。

</details>
