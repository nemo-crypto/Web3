# 订阅与发票 · 周期、额度与取消

[课程首页](../../README.md) · [本阶段](README.md)

> **学完能做到**：把周期结算、授权撤销、续费提醒和服务权益分开设计。

## 先看一个场景

一个在线工具每月收费 15 单位代币。用户月中取消，下次账单不再生成，但前次同意的代币授权可能依然有效。服务端要停止扣费，前端也应该展示授权管理入口。

## 定义三份状态

| 对象 | 需要记录 | 结束条件 |
| --- | --- | --- |
| 订阅 | 用户、周期与取消时间 | 到期、主动取消、套餐迁移 |
| 账单 | 唯一 ID、应收、支付窗口、发票状态 | 已支付、超时或作废 |
| 付款授权 | 资产、额度、期限与执行者 | 协议规定的撤销或到期 |

续费可以由用户主动确认，也可以使用受约束的合约或支付服务。每个周期必须关联唯一账单；迟到付款、重试以及调整套餐会增加例外。用账号页展示什么时候到期、哪些权限仍然存在和如何另行撤销。

## 逐期核对取消、重复回调和多付

假设每期 15 USDC，用户付清后可使用对应周期的服务。用户选择「本期结束时取消」后，本期权益继续，到期不再生成下一期账单。本例使用 UTC，周期为左闭右开区间。

| 时间 | 事件 | 应有结果 |
| --- | --- | --- |
| 1 月 1 日 | 第一期账单确认到账 15 | 第一期已付，权益到 2 月 1 日 00:00 UTC |
| 2 月 1 日 | 第二期账单确认到账 15 | 第二期已付，权益到 3 月 1 日 00:00 UTC |
| 2 月 1 日 | 同一笔到账通知再次送达 | 第二期实收仍为 15，无新增分录 |
| 2 月 10 日 | 用户设置期末取消 | 保留已付权益，停止发起下一期续费 |
| 3 月 2 日 | 另一笔 15 明确匹配到已付的第二期账单 | 追加多收记录，权益保持已到期 |

三笔真实到账合计 45 USDC，其中 30 分配给两期账单，另有 15 待处理。退款确认时追加独立款项并关联原付款，链上净收降为 30。若收到的转账无法匹配具体账单，先放入待识别款项，再按已记录的证据归属。

调度任务按订阅 ID 和周期起点生成唯一账单，读取最新订阅状态后才进入执行。验收时让续费任务读取到旧状态，然后提交取消并恢复任务，验证它会重新核对订阅状态。若链上扣费已广播，则按原执行标识跟踪结果，并根据取消政策处理到账。账户页分别展示服务截止时间和链上授权的有效期。

## 动手练习

列出 3 期模拟账单，在第 2 期发生重复付款与取消。设计账单状态、服务终止时点和多付款项处理。再写一条模拟支付超时用例。


[动手练习 · 订阅取消发生在扣款运行前，下一期应如何处理](../../reference/workshop-subscription-cycle-boundary.md)


[动手练习 · 续费任务重复运行怎样验收账单唯一性](../../reference/workshop-invoice-renewal-billing-key.md)


[动手练习 · 更换地区后如何核对订阅续费时间](../../reference/workshop-subscription-timezone-review.md)


[动手练习 · 暂停后恢复订阅时怎样处理跳过的账期](../../reference/workshop-subscription-pause-resume.md)


[动手练习 · 续费时间刚到且上一期正在支付时怎么办](../../reference/workshop-subscription-end-boundary.md)


[动手练习 · 账单未付款时怎样计算宽限期](../../reference/workshop-invoice-grace-period.md)


[动手练习 · 账单折扣调整后如何解释待支付金额](../../reference/workshop-renewal-invoice-adjustment.md)


[动手练习 · 按日折算升级费用怎样检验计算](../../reference/workshop-invoice-proration-days.md)


[动手练习 · 账户余额抵扣后怎样核对实际扣款](../../reference/workshop-subscription-credit-balance.md)


[动手练习 · 订阅改价时怎样标注旧账单和下一期](../../reference/workshop-subscription-plan-version.md)


[动手练习 · 订阅退款是否改变下一期账单](../../reference/workshop-subscription-invoice-refund.md)


[动手练习 · 续费正在付款时怎样展示一张已锁价账单](../../reference/workshop-subscription-renewal-price-lock.md)


[动手练习 · 部分退款与下期资格怎样分别展示](../../reference/workshop-subscription-refund-entitlement.md)


[动手练习 · 部分收款后如何使用贷项调整余额](../../reference/workshop-invoice-credit-partial-reconciled.md)


[动手练习 · 确定月底订阅的账单周期](../../reference/workshop-subscription-invoice-anchor-february.md)

## 自测

取消订阅后收到一笔迟到付款，系统可以自动恢复订阅吗？

<details>
<summary>查看参考答案</summary>

先核对错付或旧账单的政策处理。产品需明确是否可恢复服务、是否人工审批、是否退款，且不能仅凭有一笔转账便推断用户同意续费。

</details>

---

[上一课 · 批量付款 · 工资、退款与补发](10-batch-payouts.md) · [下一课 · 商户收银台 · 从支付链接到发货](12-checkout-and-fulfillment.md)
