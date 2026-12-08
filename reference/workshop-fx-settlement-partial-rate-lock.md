# 用两笔汇率成交计算应付与剩余金额

[回到对应课程](../course/05-payments/15-fx-and-settlement.md)

## 练习数据

商户有 1,000 USDC 待结算。第一笔成交 600 USDC、汇率 0.92 EUR/USDC。锁价到期后其余 400 USDC 以 0.90 成交，两笔均无手续费。

## 交付

计算最终到账欧元和整体有效汇率。

<details>
<summary>参考解法</summary>

第一笔到账 552 EUR，第二笔到账 360 EUR，总计 912 EUR。有效汇率为 0.912 EUR/USDC，按每笔 USDC 成交量加权。

</details>
