<a id="top"></a>

# CEX 现货：从订单簿到资产到账

[课程首页](../../README.md) · [本阶段](README.md)

> **学习目标**：读懂交易对、订单类型和成交状态，区分平台账本成交与链上转账。
>
> **前置知识**：无需交易经验；数值仅用于教学。

## 先看一个场景

一笔限价买单只成交一半。订单、成交明细、可用余额和冻结余额各应怎样更新？

**读完试一试**

试算部分成交后的已成交额、手续费和剩余冻结资金。

<details>
<summary>展开本篇目录</summary>

- [1. 现货到底买到了什么](#section-1)
- [2. 交易对与单位](#section-2)
- [3. 订单簿怎样撮合](#section-3)
- [4. 订单类型与成交约束](#section-4)
- [5. 费用与盈亏](#section-5)
- [6. 一笔订单的完整状态](#section-6)
- [7. 自测与参考答案](#section-7)
- [8. 延伸阅读](#section-8)

</details>

---


### 跟一张只成交一半的订单

小周在模拟交易平台下单：最多按每单位 10 USDC 买 4 个代币 A。先忽略手续费，提交时最多冻结 40 USDC。市场上只有 2 个 A 按这个限价成交，支付 20 USDC 并收到 2 个 A，剩余委托仍冻结 20 USDC。之后取消余单，20 USDC 解冻，已经成交的 2 个 A 留在平台账本上。

**委托**是想买多少和允许什么价格。**成交**是实际上买到多少。**冻结余额**留给可能继续成交的部分。平台完成成交后如果还要转进自托管钱包，需要另外发起提现并查询链上回执。用这四个名词读现货页，能看懂行情之外的钱去了哪里。

<a id="section-1"></a>

## 1. 现货到底买到了什么

CEX 是中心化交易平台。现货交易通常表示用一种资产交换另一种资产，例如用 USDT 买 BTC。成交后平台更新内部账本，用户获得对应余额或平台所记录的资产权益。

平台内部成交通常不是逐笔链上转账。充值和提现才涉及链上确认或其他结算通道；因此还存在平台托管与提现可用性风险。

这里讨论不借款的普通现货。杠杆现货增加借贷与清算规则，不能与普通现货混为一谈。

<a id="section-2"></a>

## 2. 交易对与单位

在 `BTC/USDT` 中，BTC 是基础资产（base），USDT 是计价资产（quote）。价格 50,000 表示每 1 BTC 值 50,000 USDT。

```text
买入数量 0.01 BTC × 价格 50,000 USDT/BTC = 500 USDT
```

接口中的 `quantity` 常表示基础资产数量，但部分买入接口允许指定计价金额。必须看具体字段定义，不能把“花 500 USDT”写成“买 500 BTC”。

<a id="section-3"></a>

## 3. 订单簿怎样撮合

买盘 bid 表示愿意支付的买价，卖盘 ask 表示愿意接受的卖价。市价买入通常消耗卖盘，市价卖出消耗买盘。

| 卖价 | 可卖数量 | 买入 0.03 BTC 时使用多少 |
| --- | --- | --- |
| 50,000 | 0.01 BTC | 0.01 BTC |
| 50,100 | 0.02 BTC | 0.02 BTC |

总成本为 `500 + 1,002 = 1,502 USDT`，均价约为 `50,066.67`。最新成交价、最优卖价和这笔订单的均价可能都不同。

<a id="section-4"></a>

## 4. 订单类型与成交约束

| 类型 | 作用 | 代价或限制 |
| --- | --- | --- |
| 市价单 | 按可用盘口尽快成交 | 均价不确定，可能受平台价格保护限制 |
| 限价单 | 规定可接受价格边界 | 可能不成交或部分成交 |
| 止损市价 | 达到触发条件后发市价单 | 触发价不保证成交价 |
| 止损限价 | 达到触发条件后发限价单 | 跳空后可能无法成交 |
| Post-only | 尝试只作为挂单方提供流动性 | 会立即吃单时可能被拒绝或取消 |

IOC、FOK 等有效方式会影响剩余订单如何处理，支持情况依平台而定。限价单也可能立即吃单，因此“限价 = maker”并不成立。

<a id="section-5"></a>

## 5. 费用与盈亏

假设花 500 USDT 买入，之后卖出获得 510，买卖手续费各按成交额 0.1% 收取，暂不计其他成本：

```text
净收益 = 510 - 500 - 0.5 - 0.51 = 8.99 USDT
```

手续费可能从基础资产、计价资产或另一个资产扣除，因此实际可卖数量要按成交记录计算。提现费用与交易费用应分开记录。

未卖出部分需要按明确估值方法计入浮动盈亏，不能只展示盈利平仓单而忽略持仓损失。

<a id="section-6"></a>

## 6. 一笔订单的完整状态

```mermaid
flowchart LR
    A[订单请求] --> B[受理]
    B --> C[部分成交]
    C --> D[完全成交]
    B --> E[取消或拒绝]
    C --> E
```

请求返回成功通常只代表受理。订单可能尚未成交；取消请求发出时，也可能又发生一笔成交。可靠系统需要结合订单查询与成交明细对账。

用户侧从充值到提现，应逐项确认网络、资产、最小金额、确认数和地址要求。名称相同的资产在不同网络上不一定能直接互通。

<a id="section-7"></a>


[动手练习 · 现货订单部分成交时怎样复算平均成交价](../../reference/workshop-cex-spot-partial-fills.md)


[动手练习 · 交易手续费使用另一个币种时如何记账](../../reference/workshop-spot-fee-asset-ledger.md)


[动手练习 · 部分成交订单取消后怎样核对成交与释放量](../../reference/workshop-market-partial-cancel.md)


[动手练习 · 补仓后怎样重算持仓的加权成本](../../reference/workshop-positions-average-price.md)


[动手练习 · 限价买入实际成交更便宜时费用如何核算](../../reference/workshop-market-fill-price-improvement.md)


[动手练习 · 部分成交后撤单请求尚未确认时如何汇总](../../reference/workshop-market-executed-vs-open-volume.md)


[动手练习 · 三次成交的均价怎样与订单限价对账](../../reference/workshop-market-limit-price-slippage.md)


[动手练习 · 交易费用和返还怎样核对最终成本](../../reference/workshop-market-fee-rebate-ledger.md)


[动手练习 · 交易历史如何按成交时间核对两次部分成交](../../reference/workshop-market-fills-time-series.md)


[动手练习 · 订单剩余被取消后均价怎样更新](../../reference/workshop-spot-order-average-with-cancel.md)


[动手练习 · 撤单期间多成交一笔时如何避免超量重挂](../../reference/workshop-market-order-replace-fills.md)


[动手练习 · 以买入资产扣费时如何核对现货成交](../../reference/workshop-spot-fill-fee-base-asset.md)


[动手练习 · 按成交量计算分批买入的平均成本](../../reference/workshop-spot-position-weighted-entry.md)


[动手练习 · 用部分成交与取消事件还原可用余额](../../reference/workshop-spot-partial-fill-cancel-balance.md)

## 7. 自测与参考答案

**问题**：撤单成功，是否说明从未成交？

**答案**：不是。可能先部分成交，再取消剩余数量；应查累计成交量与手续费。

**练习**：为“买入 0.03 BTC，只成交 0.01 后撤单”写出基础资产余额变化、计价余额变化和剩余订单数量。

<a id="section-8"></a>

## 8. 延伸阅读

- [CEX 合约](02-cex-derivatives.md)、[滑点](../06-defi/03-slippage.md)、[跟单](07-copy-trading.md)。
- [Binance Spot API 文档](https://developers.binance.com/docs/binance-spot-api-docs)：学习订单字段与状态，不把示例等同于账户当前费率。

---

[← 返回学习导航](../../README.md) · [回到顶部](#top)

---

[查看本阶段](README.md) · [下一课 · CEX 合约业务全流程](02-cex-derivatives.md)
