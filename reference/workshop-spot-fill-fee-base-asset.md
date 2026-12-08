# 以买入资产扣费时如何核对现货成交

[回到对应课程](../course/07-markets/01-cex-spot.md)

## 练习数据

订单成交 0.015 BTC，成交均价为 60,000 USDT/BTC。手续费按成交 BTC 数量的 0.1% 扣除，忽略其他费用。

## 交付

计算计价资产扣减和 BTC 实际增加。

<details>
<summary>参考解法</summary>

USDT 扣减 900，BTC 手续费为 0.000015，BTC 实际增加 0.014985。用订单成交汇总与各资产余额变化对照。

</details>
