# 将正向和反向汇率换成同一口径

[回到对应课程](../course/05-payments/15-fx-and-settlement.md)

## 练习数据

渠道 A 提供 0.9200 EUR/USDC。渠道 B 提供成交价 1.0750 USDC/EUR。两家都不另外收费，并有足够额度。需将 500 USDC 换为 EUR。

## 交付

算出两个报价的 EUR 到账并比较。

<details>
<summary>参考解法</summary>

A 到账 460.00 EUR，B 为 `500 ÷ 1.0750`，约 465.12 EUR。B 约多 5.12 EUR。比较时应标注汇率方向和渠道最终采用的取整规则。

</details>
