# Webhook 回调 · 签名核验、重复和乱序

[课程首页](../../README.md) · [本阶段](README.md)

> **学完能做到**：为支付或索引通知设计可靠的接收与重放。

## 先看一个场景

应用分别收到「已支付」和「已退款」通知，但因为前一条重试，已支付事件最后才送达。若后台每次把订单直接改成回调中的状态，一个已经退款的订单会退回已支付。

## 处理步骤

1. 按服务规范校验通知来源、签名与时效。部分签名方案需要保留原始请求内容。
2. 原样保存可审计字段，按提供方事件 ID 或业务定义的唯一键记录。对回调尽快确认接收，再由队列执行业务核对。
3. 使用已有订单和可确认状态决定是否合法推进。事件顺序无法确定时查询原服务状态。
4. 给发货、退款和通知使用各自的幂等键。重放应能复算证据，避免重复外部动作。
5. 记录接收时间、原始事件时间和处理结果。定期对账查漏，而不只监控回调成功率。

## 用一张表跟踪「收到了」和「处理完了」

商家系统在 10:05 收到已支付通知 E1，保存后回复接收成功，交给队列处理。10:20 收到 E2，查到订单已退款。10:22 又收到 E1，说明提供端重新投递了旧通知。三次送达只涉及两份不同的业务事件。

| 到达时点 | 记录什么 | 订单要怎样 |
| --- | --- | --- |
| 10:05 E1 | 验明来源，保留事件 ID 与待处理动作 | 以订单证据确认已支付，并准备一次履约 |
| 10:20 E2 | 保存退款事件及原订单关系 | 状态更新为退款结果 |
| 10:22 E1 | 记录重试，复用原处理结果 | 保持退款状态，避免再次发货 |

**Webhook**就是外部服务主动发出的通知。它可用于尽快知道可能有变化，决定状态还要核对订单和事件是否匹配。若确认接收后内部没有处理完，要能从持久化记录恢复。仅看接口返回成功率找不到这类漏单。

## 动手练习

给事件 E1、E2、E1 依次标上支付、退款、重复支付。预期退款后的订单保持终态，重复回调记录为已见。再模拟服务确认接收后队列宕机，恢复时从持久化待处理记录继续。


[动手练习 · 收到成功回执前的 Webhook 重试](../../reference/workshop-webhook-timeout.md)


[动手练习 · 收件方超时后如何对照两次通知](../../reference/workshop-webhook-attempt-history.md)


[动手练习 · 通知被限流后如何安排下一次投递](../../reference/workshop-webhook-rate-retry.md)


[动手练习 · 怎样判断两条通知是否属于同一业务事件](../../reference/workshop-webhook-delivery-correlation.md)


[动手练习 · 已收到成功响应的事件还会被再次投递吗](../../reference/workshop-webhook-success-after-timeout.md)


[动手练习 · 按两次失败结果计算下一次通知时间](../../reference/workshop-webhook-retry-backoff-calc.md)


[动手练习 · 手动重放已处理通知时怎样验收](../../reference/workshop-webhook-scheduled-replay.md)


[动手练习 · 收到 202 响应后怎样区分送达和业务处理](../../reference/workshop-webhook-response-202.md)


[动手练习 · 通知已超过重试次数时如何复核业务影响](../../reference/workshop-webhook-retry-terminal-result.md)


[动手练习 · 重试等待跨过业务截止时间时如何记录](../../reference/workshop-webhook-attempt-window.md)


[动手练习 · 消费者重启后如何避免重复入账](../../reference/workshop-webhook-consumer-commit-order.md)


[动手练习 · 按订单版本处理乱序状态回调](../../reference/workshop-webhook-delta-out-of-order.md)

## 自测

同一事件重复三次，是否要以最后一次投递时间更新订单阶段？

<details>
<summary>查看参考答案</summary>

投递时间有助于跟踪服务健康。订单阶段根据合法业务迁移及可信状态推进，重复投递只需更新接收记录或核对是否已处理。

</details>

[Stripe Webhook 文档中的签名和重复事件示例](https://docs.stripe.com/webhooks)

---

[上一课 · Solidity 事件实训 · 业务状态与索引字段](12-solidity-event-workshop.md) · [下一课 · 事件索引表 · 原始记录、业务读模型与重建](14-indexed-data-schema.md)
