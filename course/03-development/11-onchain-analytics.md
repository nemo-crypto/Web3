# 链上数据分析 · 事件、口径与数据延迟

[课程首页](../../README.md) · [本阶段](README.md)

> **学完能做到**：定义能复跑的活跃、交易额、收入与留存统计。

## 先看一个场景

团队宣布「上月有 1 万个用户」，实际统计的是发生过一次调用的地址。一个人可能多个地址，一笔聚合交易也可能拆出多条兑换日志。统计之前要写清对象和去重方式。

## 拆成四层

| 层 | 存储内容 | 常见误差 |
| --- | --- | --- |
| 原始数据 | 链、区块、交易、日志 | 断线、重组、漏采 |
| 可比事件 | 业务类型、金额、币种、操作 ID | ABI 版本混用、同笔交易多事件 |
| 指标 | 计价、窗口、去重与聚合规则 | 双边成交重复或错用报告日价格 |
| 看板 | 指标数值、更新时间与覆盖范围 | 把部分链或索引滞后写成全量 |

演示中 group A 和 B 在同一交易各产生一条日志；做订单计数可以按业务操作 ID 去重，做池成交量要按池事件独立计价，做全站用户则还需明确身份粒度与时间窗口。

## 动手练习

给数据集设置两个链、三个池和同一地址跨链活跃。定义「周活地址」「成交笔数」「协议净收入」三项，分别写出来源、去重键、单位和边界。模拟一条日志重组。


[动手练习 · 按天汇总链上交易时怎样核对跨日边界](../../reference/workshop-analytics-window-reconciliation.md)


[动手练习 · 日报如何处理确认窗口内的交易](../../reference/workshop-analytics-headroom-delay.md)


[动手练习 · 两笔代币付款怎样按各自交易日估值](../../reference/workshop-analytics-currency-snapshots.md)


[动手练习 · 日报中怎样区分已确认与未确认交易额](../../reference/workshop-analytics-finality-report.md)


[动手练习 · 多链日报只完成一条链时如何发布](../../reference/workshop-analytics-chain-coverage.md)


[动手练习 · 两天的活跃地址为什么不能直接相加](../../reference/workshop-analytics-distinct-account.md)


[动手练习 · 按自然日计算链上产品的次日留存](../../reference/workshop-analytics-calendar-denominator.md)

## 自测

两个仪表盘都写成交额，其中一个是另一方的两倍，先核对什么？

<details>
<summary>查看参考答案</summary>

核对单边或双边成交、同交易多池是否重复统计、价格时间点、币种精度、回滚规则和覆盖的市场范围。列出这些参数后再比较相同口径。

</details>

---

[上一课 · 合约发版验收 · 部署证据与角色交接](10-release-deployment-review.md) · [下一课 · Solidity 事件实训 · 业务状态与索引字段](12-solidity-event-workshop.md)
