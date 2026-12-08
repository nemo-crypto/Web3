# APR、APY 与收益归因

[课程首页](../../README.md) · [本阶段](README.md)

> **学完能做到**：区分标称收益、复利、费用与持仓变动。

## 先看一个场景

池子显示 12% 年化，其中一部分以奖励代币新增发行。奖励价格下跌后，实际可兑换价值会变化。

## 核心原理

**APR** 把利率按一年表示。**APY** 在给定再投资规则时，进一步计入收益也能产生收益的效果。先用下面的前两个月算例了解为什么两者不同，再看实际产品采用的假设。

## 需要区分的概念

产品可以付手续费分成、借款利息或额外奖励。记录时先写清「拿到的是哪种资产」，再扣实际花费。如果本金或奖励的市场价格变化，按计价单位换算后的净结果也会变化。

## 把年化读成一张收益记录

模拟本金 1,000 个单位，APR 为 12%，并假定利率整年保持不变。如果按简单计息，年末收益是 120。如果每月按 1% 计息并立即把收益加入本金，第一个月后余额 1,010，第二个月计息基数变为 1,010，得到 10.10，余额 1,020.10。这样滚动 12 期，年末约为 1,126.83，对应 APY 约 12.68%。

把同样步骤写成式子，年末余额是 `1,000 × (1 + 0.12 ÷ 12)^12`，最后减去本金才是收益。若每期利率不同，按实际每期的比例累乘，或者用真实交易记录计算。

| 界面上的词 | 核对什么 |
| --- | --- |
| APR | 年化展示如何从实际周期折算，费用是否已扣除 |
| APY | 用了什么复利频率，能否按假设及时再投资 |
| 奖励 | 发的是什么资产，能否转让，按什么价格换算 |
| 净收益 | 放进去了多少、后来拿回了多少、期间实际花费多少 |

如果另外收到 10 个奖励代币，早上按 1 个等值单位估计是 10，后来能卖的价格只剩 0.6，就按实际或明确选择的估值时点记账。若页面的 APY 已经把同一份奖励算进去，不再把它重复加到预计收益上。

## 动手练习

模拟 1000 单位资产、12% APR、按月复投且利率不变，APY 约为 12.68%。再分别扣除费用和奖励折价，避免重复计入收益。


[动手练习 · 追加本金后怎样复算策略收益](../../reference/workshop-yield-external-cashflow.md)


[动手练习 · 同一周期收益来自两种代币时怎样汇总](../../reference/workshop-fee-funded-liquidity-yield.md)


[动手练习 · 期中提款后如何复算投资净收益](../../reference/workshop-yield-withdrawal-cashflow.md)


[动手练习 · 两个期间的收益为什么不能直接相加](../../reference/workshop-yield-return-from-multiple-periods.md)


[动手练习 · 分两天领取奖励时怎样核对折算收益](../../reference/workshop-yield-reward-cashflow-date.md)


[动手练习 · 月度收益怎样写成简单年化与复利年化](../../reference/workshop-yield-annualization-basis.md)


[动手练习 · 应计奖励和已领金额如何并排展示](../../reference/workshop-yield-report-accrued-and-paid.md)


[动手练习 · 退出到账如何区分本金返还和收益](../../reference/workshop-yield-pnl-capital-return.md)


[动手练习 · 两期一涨一跌时怎样核对累计亏盈](../../reference/workshop-yield-period-negative-return.md)


[动手练习 · 两笔赎回跨期怎样核对净收益](../../reference/workshop-yield-withdrawal-fees-timing.md)


[动手练习 · 在份额数量不变时分摊金库亏损](../../reference/workshop-vault-share-nav-after-loss.md)


[动手练习 · 把已领取收益与待领取奖励放进同一报表](../../reference/workshop-yield-rewards-realized-vs-unclaimed.md)

## 自测

界面展示 12% APY，能直接得到下一年 120 单位吗？

<details>
<summary>查看参考答案</summary>

这只有在本金为 1000 且假设与复利方式达成时成立。实际应记录收益来源、领取条件和可兑换价格。

</details>

---

[上一课 · BTCFi 与比特币质押](13-btcfi.md) · [下一课 · 借贷风控评审 · 抵押上限、清算与流动性](15-risk-parameter-review.md)
