# 预言机、价格来源与时效

[课程首页](../../README.md) · [本阶段](README.md)

> **学完能做到**：检查链上价格的单位、时间、来源和备用逻辑。

## 先看一个场景

借贷协议要用外部价格估计抵押价值。预言机可能因市场扰动、报价延迟或服务中断无法提供可用值。

## 核心原理

借贷合约能知道你放入几个代币，还需要一种办法把这些代币换算成抵押价值。**预言机**在这里负责提供报价。产品要说明价格针对什么资产、用什么计价、多久更新，以及无法拿到新价格时怎么处理。

## 需要区分的概念

同一时点的现价、过去一段时间的平均价和多个市场汇总的价格用途不同。**TWAP**指时间加权平均价。读协议时先确认它采用哪一种报价，再判断这个价格能否用于当前动作。

## 借贷页面上的 2,000 美元从哪里来

假设某协议按外部价格给 2 个模拟资产估值。预言机返回每个 1,000 美元，所以抵押价值是 2,000。后来界面仍显示 1,000，但该读数的更新时间已经超出产品允许的时间。如果合约或后台规定超时暂停新借款，界面应显示价格待更新，并说明还款、补充抵押等动作是否仍允许。

先确认字段的**小数位数**。假设原始报价是 100,000,000,000，精度为 8，显示值才是 1,000。再看价格的**计价资产**和**更新时间**。两个市场明明都显示「1000」，若计价币种不一样或数据时间相差很久，直接相加容易误导。

| 读到的结果 | 平台应该问 |
| --- | --- |
| 正常且及时 | 资产、计价单位与读取位置是否正确 |
| 读取失败 | 有没有允许使用的备用来源与明确的失败状态 |
| 没有更新 | 接入流程的时效规则是否已触发 |
| 大幅波动 | 业务风控怎么处理，记录采用哪一份报价 |

链上能验证某合约提交过哪份报价。价格是否反映目标市场仍取决于源数据、更新机制和风控规则。

## 动手练习

假设价格原值为 123456789，预言机小数位为 8，则价格为 1.23456789。为数据缺失、超时和异常波动各制定处理路径。


[动手练习 · 价格快照超过时限时，仪表盘应如何展示](../../reference/workshop-oracle-snapshot-freshness.md)


[动手练习 · 两个价格源的精度不同怎样对照](../../reference/workshop-oracle-decimal-review.md)


[动手练习 · 价格源币对反向时如何换算](../../reference/workshop-oracle-pair-inversion.md)


[动手练习 · 价格在什么时点应标记为过期](../../reference/workshop-oracle-heartbeat-window.md)


[动手练习 · 两个报价都没过期时还能直接合并吗](../../reference/workshop-oracle-snapshot-skew.md)


[动手练习 · 用两个报价换算第三个币对时如何验算](../../reference/workshop-oracle-cross-rate-units.md)


[动手练习 · 报价单位是每百份时怎样换算](../../reference/workshop-quote-oracle-lot-size.md)


[动手练习 · 两项资产怎样使用同一快照计算估值](../../reference/workshop-oracle-valuation-weight.md)


[动手练习 · 价格源返回零时怎样处理组合估值](../../reference/workshop-oracle-zero-price-state.md)


[动手练习 · 服务端时间用毫秒、价格时间用秒时如何核对时效](../../reference/workshop-oracle-price-age-units.md)


[动手练习 · 价格时间比服务端快时怎样处理](../../reference/workshop-oracle-future-timestamp-check.md)


[动手练习 · 怎样用整数报价算出一项资产的参考价值](../../reference/workshop-oracle-cross-price-precision.md)


[动手练习 · 三个同期读数怎样计算价格中位数](../../reference/workshop-oracle-aggregation-median.md)


[动手练习 · 主备价格源切换前如何核对时效](../../reference/workshop-oracle-secondary-feed-age.md)


[动手练习 · 从两种小数精度换算抵押品估值](../../reference/workshop-oracle-round-consistent-units.md)


[动手练习 · 按明确的分母计算双价格源偏离](../../reference/workshop-oracle-double-source-deviation.md)

## 自测

契约能证明价格由预定合约提供，能证明正确的市场意义吗？

<details>
<summary>查看参考答案</summary>

仍要评估数据源、采样窗口和市场深度。协议确认来源只能验证预言机的输出。

</details>

## 延伸阅读

- [Chainlink Data Feeds](https://docs.chain.link/data-feeds)

---

[上一课 · 链上索引与 GraphQL](05-graphql-indexing.md) · [下一课 · 合约权限、升级与安全验收](07-contract-security-upgrades.md)
