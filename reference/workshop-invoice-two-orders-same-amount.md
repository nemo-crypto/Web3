# 同地址同金额的两张账单怎样避免误认

[回到对应课程](../course/05-payments/03-payment-reconciliation.md)

## 练习数据

两张发票都收 20 USDC，复用同一地址。只收到一笔 20，缺少客户付款关联。

## 交付

给出自动对账状态和补查字段。

<details>
<summary>参考解法</summary>

入账资金可确认为 20 USDC，两张订单挂待核对。按客户证明、付款哈希、时间或业务标识归属后，再把资金分配至其中一张。

</details>
