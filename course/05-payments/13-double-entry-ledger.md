# 支付账本 · 实收、商户应付与独立退款

[课程首页](../../README.md) · [本阶段](README.md)

> **学完能做到**：按资产和账务账户追踪付款、结算和冲销。

## 先看一个场景

收银平台代商户收了 25 USDC，约定手续费 0.5 USDC。商户后台显示一笔收入，平台账务还要区分自己拥有的收入和暂时代管的商户资金。

## 教学分录

在同币种举例，假设平台确认入账时扣费。

| 动作 | 借方 | 贷方 |
| --- | --- | --- |
| 认列已确认收款 | 托管资产 25 | 应付商户 24.5，手续费收入 0.5 |
| 转付商户 | 应付商户 24.5 | 托管资产 24.5 |
| 除协议手续费外有链上支出 | 费用账户按实际发生额 | 支付费用的资产账户 |

实际业务需根据主体、费用规则和会计制度确定归类。相同订单上的退款至少要有独立交易引用、承担方和退款金额。已经结算时，还要处理商户资金回收或平台垫付。

## 用两行分录看清钱归谁

商户平台收到 25 单位资金。此时平台可控制 25 单位托管资产，同时欠商户 24.5，剩下 0.5 按教学规则确认为收入。转付后平台持有 0.5，已经不再欠商户这笔 24.5。

| 时点 | 平台控制的链上资产 | 应付商户余额 | 手续费收入 |
| --- | ---: | ---: | ---: |
| 确认收款 | 25 | 24.5 | 0.5 |
| 向商户结算 | 0.5 | 0 | 0.5 |

**双分录**用借方和贷方同时记录同一变化，帮助解释资产、欠款和收入为什么一起变动。教学数据只追踪这一笔订单，无额外网络费和退款。结算后留在钱包里的 0.5 是按本题规则收取的手续费。实际业务应按账户与资产归属分别记录。

<details>
<summary>核对一次冲销</summary>

假设结算前，原收款因重组失效。可以追加一条反向分录，用 24.5 冲掉应付商户、用 0.5 冲掉手续费收入，同时减少 25 托管资产。平台保留原入账、冲销和失效回执，便于事后核对。

</details>

## 结算后的重组怎样对账

假设上一节的商户结算交易仍在规范链，原来的 25 USDC 收款却被撤销。账务按同一订单拆开两件事处理。先冲销收款对应的托管资产、应付和收入，再保留已经执行的 24.5 USDC 结算。若合同允许向商户追回，将负的应付余额转列商户应收款 24.5 USDC。后续回款另记一笔，关联原订单、结算交易与冲销记录。若最终由平台承担损失，则按账务政策记录，而不是挂一笔不可回收的应收。

上线验收时核对原收款、原结算、冲销和应收调整分别可查。用重复撤销事件验证只追加一次冲销，用结算交易仍有效的链上证据解释为何它继续留在账中。可用进阶练习中的同一笔付款跨区块重入场景继续验收。[链重组对账练习](../../reference/advanced-workbook.md#payment-reorg)

## 动手练习

模拟未结算前整笔收款因重组失效，在账务里保留原分录并追加反向冲销。再为「已结算后用户退款」写出需要核对的资金来源和审批顺序。


[动手练习 · 到账净额小于发票金额时怎样对账](../../reference/workshop-ledger-fee-reconciliation.md)


[动手练习 · 一次退款后怎样用分录复算商户余额](../../reference/workshop-ledger-balance-audit.md)


[动手练习 · 如何区分待确认到账与账面可用额](../../reference/workshop-ledger-pending-vs-posted.md)


[动手练习 · 分两次退款怎样核对原订单的账面余额](../../reference/workshop-ledger-refund-two-entries.md)


[动手练习 · 退款交易失败时怎样保持已确认净额](../../reference/workshop-ledger-failed-refund.md)


[动手练习 · 调整一笔已入账错误时怎样保留对账证据](../../reference/workshop-ledger-settlement-correction.md)


[动手练习 · 退款与手续费怎样按原币种分列](../../reference/workshop-ledger-refund-fee-currency.md)


[动手练习 · 出款预留为什么应与实扣分开](../../reference/workshop-ledger-separate-reserve.md)


[动手练习 · 退款后不可退的通道费怎样列示](../../reference/workshop-ledger-separate-fee-reversal.md)


[动手练习 · 发票金额开高时怎样保留一笔贷项调整](../../reference/workshop-ledger-invoice-credit-note.md)


[动手练习 · 人工审核后怎样重分类一笔到账](../../reference/workshop-ledger-manual-adjustment-amount.md)


[动手练习 · 一笔出款部分成功后怎样结转剩余预留](../../reference/workshop-ledger-reserve-cancel-partial.md)


[动手练习 · 预留金额包含预估费时怎样退回差额](../../reference/workshop-ledger-payout-fee-at-settlement.md)


[动手练习 · 用中间科目核对净额结算和手续费](../../reference/workshop-ledger-fee-net-settlement.md)


[动手练习 · 用退款分录保留原始收款记录](../../reference/workshop-ledger-stablecoin-return-asset.md)


[动手练习 · 为暂时无法识别归属的收款记分录](../../reference/workshop-ledger-deposit-unidentified-clearing.md)


[动手练习 · 结算前退款如何影响渠道应收](../../reference/workshop-ledger-refundable-payment-clearing.md)

## 自测

链上多一笔交易回执，是否一定意味着平台手续费收入增加？

<details>
<summary>查看参考答案</summary>

先看交易属于收款、转付、退款还是内部移库。收入来自约定且已确认的收费事件，不能用链上转账笔数直接代替。

</details>

---

[上一课 · 商户收银台 · 从支付链接到发货](12-checkout-and-fulfillment.md) · [下一课 · 支付路由 · 目标资产、限额与失败切换](14-payment-routing-capacity.md)
