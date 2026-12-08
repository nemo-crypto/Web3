# Bitcoin 支付通道与 Lightning

[课程首页](../../README.md) · [本阶段](README.md)

> **学完能做到**：把链上结算、通道流动性与路由结果分开理解。

## 先看一个场景

小林在咖啡店扫码，有足够的比特币余额，钱包却提示付款没成功。这节课用两段付款路径解释：钱包里显示的钱、每段能送的钱和商家收到的钱，分别怎么查。

## 核心原理

Lightning 参与方可以用链上资金建立支付通道。付款时更新的是通道里各方可结算的金额，关闭时再按规则回到比特币基础链结算。如果双方没有直接通道，付款可以经过中间节点，但沿途每一段都要能把款往正确方向送。

## 需要区分的概念

发票说明这次要支付什么，通道说明付款各方怎样使用预先安排的资金。看到付款失败时先看发票与路径细节。看到通道关闭时则查底层链交易。

## 跟着一张咖啡账单走

咖啡店创建一张金额为 20,000 sats 的模拟发票。**sats** 是比特币的最小计价单位「聪」。小林的钱包读取发票并查找付款路径。假设需要经过一个中间节点，第一段可向外发送 40,000 sats，第二段只能向咖啡店发送 18,000 sats。即使忽略费用，这条路径也送不到 20,000 sats。换一条容量足够的路径才有机会完成付款。

| 看到的提示 | 先查什么 |
| --- | --- |
| 发票已生成 | 金额、收款信息和有效期 |
| 找不到路由 | 付款方向的可用容量、费用与节点状态 |
| 付款完成 | 按钱包和商户系统核对付款结果 |
| 通道关闭 | 这是底层链操作，查看它自己的交易和确认 |

**通道**是参与方之间可更新余额的安排。**路由**是一条能把付款送达目标的路径。钱包显示的总余额、某个通道能发送的金额以及目标实际收到的金额，要分开核对。

<details>
<summary>核对练习结果</summary>

课里的 40 和 25 指两跳朝付款方向可发送的金额。忽略费用时最大只能送 25；第一跳容量大，也补不上第二跳的不足。

</details>

## 动手练习

画出甲 → 路由节点 → 乙。甲侧能发送 40，中间到乙只能发送 25，忽略路由费用时，这条路径最多只能送达 25。


[动手练习 · 闪电付款超时后如何核对是否付过](../../reference/workshop-lightning-timeout.md)


[动手练习 · 闪电付款账单和路由费用怎样单独列示](../../reference/workshop-lightning-invoice-units.md)


[动手练习 · 闪电发票过期后如何核对付款状态](../../reference/workshop-lightning-expiry-review.md)


[动手练习 · 付款上限如何同时覆盖发票和路由费](../../reference/workshop-lightning-amount-limit.md)


[动手练习 · 路由费估算误差怎样记入预算](../../reference/workshop-lightning-fee-budget-breakdown.md)


[动手练习 · 节点恢复后怎样核对一笔离线付款](../../reference/workshop-lightning-payment-result.md)


[动手练习 · 两张闪电发票怎样共用付款预算](../../reference/workshop-lightning-concurrent-budget.md)


[动手练习 · 收款方怎样核对支付端回报的成功状态](../../reference/workshop-lightning-invoice-payment-state.md)


[动手练习 · 金额低于通道最小转发值时如何解读失败](../../reference/workshop-lightning-minimum-route.md)


[动手练习 · 闪电发票过期前如何处理待定付款](../../reference/workshop-lightning-expiring-invoice.md)


[动手练习 · 从方向余额判断闪电通道能否发送](../../reference/workshop-lightning-capacity-vs-direction.md)

## 自测

付款方余额为 40，为什么向乙付款 35 仍会失败？

<details>
<summary>查看参考答案</summary>

第一跳的余额只覆盖一个通道。整条路径每一跳都得满足方向、额度与其他条件。

</details>

## 延伸阅读

- [Lightning BOLTs](https://github.com/lightning/bolts)

---

[上一课 · 交易回执、Gas 与失败](07-transaction-lifecycle.md) · [下一课 · 区块浏览器 · 用五步读懂一条交易](09-read-an-explorer.md)
