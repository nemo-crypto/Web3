# 区分扣费后到账与订单已收款

[回到对应课程](../course/05-payments/03-payment-reconciliation.md)

## 练习数据

渠道报告客户支付 150 USDC，向商户划转 148.80 USDC，另提供 1.20 USDC 商户承担的手续费明细。合同使用渠道确认的付款总额冲销应收。

## 交付

写出订单收款和钱包到账各是多少。

<details>
<summary>参考解法</summary>

订单确认收款 150 USDC，钱包实际到账 148.80 USDC，另外记手续费 1.20 USDC。按订单和渠道结算标识关联三项记录并复核金额守恒。

</details>
