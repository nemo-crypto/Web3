<a id="top"></a>

# 意图交易与链抽象：说出目标，谁来完成路径

[← 学习总目录](../../README.md) · [近期热点导航](../../reference/frontier-reading-notes.md)

> **学习目标**：理解 Intent、Solver 与结算规则，分清“隐藏跨链步骤”和“消除跨链风险”。
>
> **建议先读**：[跨链桥](04-bridges.md)、[滑点](../06-defi/03-slippage.md)、[账户抽象](../02-wallets/07-account-abstraction.md)。
>
> **版本核验**：2026-11-09 官方 ERC-7683 页面仍为 **Draft**；当前文本强调面向 Solver 的接口与 Resolver，不应照搬旧草案的数据结构。

## 先看一个场景

买家只指定最少收到多少与截止时间，执行方决定走哪条路。你需要知道执行者失败后订单和资金的状态。

**读完试一试**

写出一份意图中必备的结果约束、费用上限和期限。

<details>
<summary>展开本篇目录</summary>

- [1. 从“怎样做”变成“想得到什么”](#section-1)
- [2. 一笔跨链意图的生命周期](#section-2)
- [3. 链抽象与账户抽象的区别](#section-3)
- [4. 谁承担费用：100 变 99 的例子](#section-4)
- [5. ERC-7683 能标准化什么](#section-5)
- [6. 体验越简单，后台状态越要明确](#section-6)
- [7. 自测与参考答案](#section-7)
- [8. 官方资料与继续搜索](#section-8)

</details>

---


<a id="section-1"></a>

## 1. 从“怎样做”变成“想得到什么”

传统交易指令会明确调用哪个合约、走哪条路径。意图（Intent）表达用户接受的最终结果和约束，例如“最多支付 A 链 100 USDC，在十分钟内给我的 B 链地址至少交付 99 USDC”。

Solver（求解者）选择路径并竞争完成订单。路径可以包含兑换、桥接或库存垫付；用户无需逐步操作，但结算系统仍要检查最终条件。

意图不是让模型随便决定。可执行约束必须机器可验证，金额、收款地址、目标链与期限都不能只留在自然语言里。

<a id="section-2"></a>

## 2. 一笔跨链意图的生命周期

```mermaid
flowchart LR
    A[用户签署结果约束] --> B[传播订单]
    B --> C[Solver 报价或竞争]
    C --> D[交付目标资产]
    D --> E[验证履约证明]
    E --> F[释放源侧资金或结算]
```

某 Solver 可先用自己的 B 链库存付款，之后再从源侧获得结算。因此用户到账较快，可能是库存融资效果，不代表底层确认速度变快。

不同协议也可能采取其他资金锁定和验证路径。关键是搞清楚未完成、过期、部分完成和争议时，用户与 Solver 各拥有什么权利。

<a id="section-3"></a>

## 3. 链抽象与账户抽象的区别

| 概念 | 更关注什么 | 示例 |
| --- | --- | --- |
| 账户抽象 | 谁能代表账户执行、怎样验证权限 | 会话限额、批量操作、费用支持 |
| 链抽象 | 如何降低多链使用复杂度 | 统一余额视图、自动选链和路由 |
| 意图交易 | 用户约束与执行路径的分离 | 竞价完成指定到账结果 |
| 跨链桥 | 不同链之间的消息或资产对应 | 销毁铸造、锁定铸造 |

一个产品可同时使用这些机制。统一余额只是展示或可用资金安排，不代表多条链的资产天然可以在任意链即时花费。

<a id="section-4"></a>

## 4. 谁承担费用：100 变 99 的例子

假设用户最多投入 100，Solver 承诺到账 99.2，网络与桥接成本合计 0.3，资产交换成本 0.2，则剩余 0.3 可作为 Solver 的毛收益，尚未计资金和失败成本。

用户应比较最终到账和期限，而不只是“免 Gas”标签。费用可以隐含在汇率或输出金额中，免去独立支付 Gas 并不等于总成本为零。

如果 B 链资产不同于 A 链同名资产，还应验证合约和兑换关系，避免用劣质包装资产满足一个含糊的名称约束。

<a id="section-5"></a>

## 5. ERC-7683 能标准化什么

查询时的草案通过 Resolver 将协议订单转成 Solver 可理解的共同表示，降低 Solver 适配不同意图协议的工作量。它不是一个全链共享的清算所，也不提供所有桥和资产的统一安全保证。

实现时应固定使用的草案版本或具体协议版本。接口一致可以改善互操作性，但资金托管、履约证明、排序竞争和争议机制仍需要逐项审查。

<a id="section-6"></a>

## 6. 体验越简单，后台状态越要明确

用户应能看到订单已签署、等待履约、目标资产已交付、源侧结算中和最终完成等状态。目标侧到账与 Solver 结算完成可能不同步。

取消也有边界：已传播签名、已交付和链上失效各有不同条件。仅删除前端订单卡片，不会让已签署订单自动失效。

<a id="section-7"></a>


[动手练习 · 意图报价过期后还能展示成交吗](../../reference/workshop-intent-quote-expiration.md)


[动手练习 · 跨链意图成交前怎样核对最低接收量](../../reference/workshop-intent-minimum-receipt.md)


[动手练习 · 两份等价报价的到账网络不一致时怎样选](../../reference/workshop-intent-destination-chain.md)


[动手练习 · 一笔意图交付晚于截止时间怎样核对](../../reference/workshop-intent-late-delivery.md)


[动手练习 · 开放报价怎样比较两条路由的总成本](../../reference/workshop-intent-route-fee-budget.md)


[动手练习 · 允许分批到账时怎样核对最低接收量](../../reference/workshop-intent-quote-partial-delivery.md)


[动手练习 · 过期后如何核对先前已经成交的意图](../../reference/workshop-intents-expiry-after-fill.md)


[动手练习 · 对照用户签署的最小到账金额核对执行回执](../../reference/workshop-intent-output-minimum-check.md)

## 7. 自测与参考答案

**问题**：使用意图交易是否意味着不再需要关注跨链桥？

**答案**：不是。桥可能被隐藏在执行路径中，风险转移到 Solver、结算机制或流动性安排，需要知道最终依赖。

**练习**：给“在另一条链购买 NFT”写出至少五项可验证约束，并说明购买失败时如何限制用户损失。

<a id="section-8"></a>

## 8. 官方资料与继续搜索

- [ERC-7683：Cross Chain Intents](https://eips.ethereum.org/EIPS/eip-7683)：当前草案接口与安全讨论。
- [Circle CCTP](https://developers.circle.com/cctp)：用于对比具体跨链资产机制与更上层的体验抽象。
- **检索词**：`chain abstraction`、`intents solver`、`ERC-7683`、`cross-chain intents`、`链抽象`。

---

[← 学习总目录](../../README.md) · [近期热点导航](../../reference/frontier-reading-notes.md) · [回到顶部](#top)

---

[上一课 · Based Rollup 与预确认](08-based-rollups.md) · [下一课 · Rollup 提现 · 证明、等待与领取](10-rollup-withdrawal-operation.md)
