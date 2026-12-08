<a id="top"></a>

# Perp DEX：理解 Hyperliquid 背后的链上永续交易

[← 学习总目录](../../README.md) · [近期热点导航](../../reference/frontier-reading-notes.md)

> **学习目标**：区分交易架构、保证金、清算与代币叙事，理解链上撮合为什么不等于没有运营风险。
>
> **建议先读**：[CEX 合约](02-cex-derivatives.md)、[现货—合约套利](12-basis-and-funding.md)、[风险控制与监控](06-risk-controls.md)。
>
> **选题依据**：a16z 2025 报告重点讨论去中心化永续交易；2026 展望还讨论资产“永续化”。Hyperliquid 官方架构资料核验于 2026-11-09。

## 先看一个场景

链上用户向订单簿发委托，合约资金费和清算据独立规则处理。数据可验证仍需要定义抵押与恢复职责。

**读完试一试**

从委托进入到部分成交与清算，逐站标出状态来源。

<details>
<summary>展开本篇目录</summary>

- [1. Perp DEX 是什么](#section-1)
- [2. 三种常见架构](#section-2)
- [3. HyperCore 与 HyperEVM](#section-3)
- [4. 一笔交易怎样经历风险检查](#section-4)
- [5. 杠杆与资金费的例子](#section-5)
- [6. “资产永续化”不等于拥有资产](#section-6)
- [7. 自测与参考答案](#section-7)
- [8. 官方资料与继续搜索](#section-8)

</details>

---


<a id="section-1"></a>

## 1. Perp DEX 是什么

Perp 是 Perpetual Futures 的简称，即没有固定到期日的永续合约；DEX 表示其交易、托管或结算采用去中心化系统的某种设计。

不同 Perp DEX 的链下与链上分工很不一样：有的使用订单簿，有的使用池子和预言机定价，有的把撮合与结算拆开。名称相同不代表相同的流动性来源或风险模型。

<a id="section-2"></a>

## 2. 三种常见架构

| 路线 | 交易怎样完成 | 需要检查什么 |
| --- | --- | --- |
| 链上订单簿 | 买卖限价单按系统规则成交 | 排序、取消延迟、链容量与做市深度 |
| 池子 / 预言机报价 | 与流动性池或合成头寸机制交互 | 报价来源、池子承担的风险与限额 |
| 混合架构 | 部分操作在链下，结算在链上 | 运营者权限、停机与强制退出能力 |

“非托管”需要具体到资产控制权。充值桥、保证金合约、升级者和验证者仍可能构成重要依赖。

<a id="section-3"></a>

## 3. HyperCore 与 HyperEVM

Hyperliquid 官方文档将系统描述为 L1，其执行由 HyperCore 和 HyperEVM 等部分组成。HyperCore 包含永续与现货订单簿；HyperEVM 提供 EVM 合约执行环境。

开发者应区分交易 API、账户状态、EVM 合约调用与跨部分资产移动。能调用一个 EVM RPC，不代表所有订单簿操作都应该当作普通 Solidity 合约调用。

这也说明原生交易系统、通用应用生态和平台代币是不同层面。使用交易场所，不等于必须把其代币当作保证盈利的凭证。

<a id="section-4"></a>

## 4. 一笔交易怎样经历风险检查

```mermaid
flowchart LR
    A[资金进入交易账户] --> B[选择合约和保证金模式]
    B --> C[提交订单]
    C --> D[撮合与仓位更新]
    D --> E[标记价格和保证金检查]
    E --> F[平仓或触发清算流程]
```

链上公开状态方便分析，但用户仍需核对最终成交量、手续费、资金费和仓位。看到下单成功，不等于全部成交。

清算机制、保险或后备流动性、自动减仓等规则依产品而异。不能把一家平台的清算公式复制到另一家。

<a id="section-5"></a>

## 5. 杠杆与资金费的例子

以 200 单位保证金建立 2,000 单位线性多仓，初始杠杆为 10 倍。若价格反向变动 5%，简化损失约 100，已占初始保证金一半，尚未计费用和维持保证金。

如果某期资金费率为 0.01%、结算名义价值仍为 2,000，则该期费用约 0.2，收付方向按规则判断。低 Gas 不会消除这类持仓成本。

展示收益时应包括未实现盈亏、资金费、手续费以及其他成本，不能只看已平仓交易胜率。

<a id="section-6"></a>

## 6. “资产永续化”不等于拥有资产

所谓 perpification，是为某资产价格构造永续衍生敞口。例如跟踪某股票价格的合约，不自动给用户股票所有权、分红或投票权。

现实市场有休市时间和公司行动，链上交易却可能持续开放；预言机更新、价格跳空和风险限额必须适配这种差异。对照 [RWA](../05-payments/06-real-world-assets.md) 阅读，能分清权利代币化与价格敞口合成。

<a id="section-7"></a>


[动手练习 · 永续持仓的资金费怎样在变动仓位时复核](../../reference/workshop-perp-position-funding.md)


[动手练习 · 资金费估算和账单为何使用两份不同的仓位](../../reference/workshop-perp-funding-rate-preview.md)


[动手练习 · 用减仓成交更新已实现与未实现盈亏](../../reference/workshop-perp-reduce-only-risk-ledger.md)

## 7. 自测与参考答案

**问题**：交易完全在链上，是否意味着平台停机或验证者异常不会影响退出？

**答案**：不是。执行仍依赖链的活性与具体退出路径；公开可验证性不等于永不停止运行。

**练习**：比较一个订单簿型与一个池子型永续系统，分别写出对手方、价格来源、清算承担者和退出路径。

<a id="section-8"></a>

## 8. 官方资料与继续搜索

- [Hyperliquid 官方文档](https://hyperliquid.gitbook.io/hyperliquid-docs)：HyperCore、HyperEVM 与架构入口。
- [State of Crypto 2025](https://a16zfrontier.com/posts/article/state-of-crypto-report-2025/)、[2026 趋势展望](https://a16zfrontier.com/posts/article/big-ideas-things-excited-about-crypto-2026/)。
- **检索词**：`Perp DEX`、`Hyperliquid`、`HyperCore HyperEVM`、`onchain order book`、`perpification`。

---

[← 学习总目录](../../README.md) · [近期热点导航](../../reference/frontier-reading-notes.md) · [回到顶部](#top)

---

[上一课 · CEX 合约业务全流程](02-cex-derivatives.md) · [下一课 · HIP-3、HIP-4 与开放市场](04-open-derivatives.md)
