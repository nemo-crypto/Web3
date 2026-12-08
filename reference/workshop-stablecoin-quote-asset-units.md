# 怎样把小数账单转换成付款参数

[回到对应课程](../course/05-payments/04-stablecoin-payments.md)

## 练习数据

账单应收 12.345678 USDC，已核验该代币精度为 6。

## 交付

给出交易金额的原始整数。

<details>
<summary>参考解法</summary>

发送参数是 12,345,678 个最小单位。返回的到账事件按同一资产和精度核对，保留原始整数供重放对账。

</details>
