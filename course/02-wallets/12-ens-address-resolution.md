# ENS 与名称解析 · 收款别名怎样变成地址

[课程首页](../../README.md) · [本阶段](README.md)

> **学完能做到**：理解解析过程、缓存时效和收款前的二次核对。

## 先看一个场景

用户选中地址簿里的别名，准备支付稳定币。地址簿缓存是昨天生成的，今天该名称的收款记录却更新了。

## 交互与数据

| 步骤 | 产品做什么 | 失败或变化 |
| --- | --- | --- |
| 读取别名 | 规范化名称并确认解析链路 | 提示空值、无效输入或不支持的记录 |
| 查解析记录 | 按名称和币种类型取地址 | 区分暂无记录和查询失败 |
| 确认支付 | 同时显示别名、完整地址和网络 | 若预览后解析结果变化，要求重新核对 |
| 固定付款证据 | 将实际地址和原始别名记入订单 | 退款或查询不沿用新解析值覆盖历史 |

反向名称是用于显示的记录。把它当作身份线索时，可以再做正向核对，确认解析回同一个账户。业务地址持有人、身份资质和风控规则仍由有关服务独立验证。

## 动手练习

用模拟记录把某名称从地址 A 改到地址 B。分别模拟正在输入、弹出确认页和交易已经发送三种时点，记录应该更新和必须留存的字段。


[动手练习 · 付款确认前遇到 ENS 记录变更](../../reference/workshop-ens-change.md)


[动手练习 · 名称记录更新前后怎样复核一笔老订单](../../reference/workshop-ens-record-scope.md)


[动手练习 · 名称存在但没设置目标地址时如何提示](../../reference/workshop-ens-empty-resolution.md)


[动手练习 · 名称读数有效期结束后如何更新确认页](../../reference/workshop-ens-confirmation-snapshot.md)


[动手练习 · 名称显示和签名地址怎样放在同一确认页](../../reference/workshop-ens-encoded-display.md)


[动手练习 · 解析超时和名称没有地址时怎样分别提示](../../reference/workshop-ens-empty-versus-unavailable.md)


[动手练习 · 付款确认时处理 ENS 解析结果变化](../../reference/workshop-ens-checkout-resnapshot.md)

## 自测

一笔历史订单使用了 ENS 别名。现在解析到了新地址，账务要改成新地址吗？

<details>
<summary>查看参考答案</summary>

历史订单保存当时实际使用的目标地址与回执。新的解析结果用于后续付款，并应经过用户当次确认。

</details>

[ENS 解析文档](https://docs.ens.domains/resolution/)

---

[上一课 · 钱包权限检查 · 从连接到撤回](11-approval-review.md) · [下一课 · 钱包批量调用 · 多步授权和执行如何组合](13-wallet-batched-calls.md)
