<a id="top"></a>

# 三角套利：沿三种资产正确计算兑换方向

[课程首页](../../README.md) · [本阶段](README.md)

> **学习目标**：用量纲检查乘除方向，计入三次手续费，并理解连续成交风险。
>
> **建议先读**：[CEX 现货](01-cex-spot.md)、[跨交易所套利](10-cross-exchange-arbitrage.md)。

## 先看一个场景

沿 A、B、C 三种资产走一圈时，一次买入方向写反会让计算的价差失去意义。

**读完试一试**

为每一条边写明输入及输出单位，再检查三次手续费。

<details>
<summary>展开本篇目录</summary>

- [1. 三角路径是什么](#section-1)
- [2. 用单位决定乘除](#section-2)
- [3. 三步算例](#section-3)
- [4. 可运行的路径计算](#section-4)
- [5. 精度与尾差](#section-5)
- [6. 顺序执行与原子执行](#section-6)
- [7. 自测与参考答案](#section-7)
- [8. 延伸阅读](#section-8)

</details>

---


<a id="section-1"></a>

## 1. 三角路径是什么

典型路径为 `USDT → BTC → ETH → USDT`，对应 `BTC/USDT`、`ETH/BTC`、`ETH/USDT` 三个市场。若最终得到的 USDT 多于起点，且覆盖全部成本，就出现理论机会。

三角套利不是“同时买三个币”，而是围绕闭环比较兑换结果。每一步买卖方向都要根据交易对的基础资产与计价资产确定。

<a id="section-2"></a>

## 2. 用单位决定乘除

| 步骤 | 操作 | 正确计算 |
| --- | --- | --- |
| USDT → BTC | 买 BTC，吃 BTC/USDT 的 ask | USDT ÷ (USDT/BTC) |
| BTC → ETH | 买 ETH，吃 ETH/BTC 的 ask | BTC ÷ (BTC/ETH) |
| ETH → USDT | 卖 ETH，吃 ETH/USDT 的 bid | ETH × (USDT/ETH) |

原稿第二步使用乘法，会造成单位错误。先写量纲，再写代码，可以比盯着变量名更快发现这种问题。

<a id="section-3"></a>

## 3. 三步算例

假设起点 1,000 USDT，BTC/USDT ask 为 50,000，ETH/BTC ask 为 0.05，ETH/USDT bid 为 2,530，三步手续费均为 0.1%，从本步收到的资产扣除。

```text
第一步：1,000 / 50,000 × 0.999 = 0.01998 BTC
第二步：0.01998 / 0.05 × 0.999 = 0.3992004 ETH
第三步：0.3992004 × 2,530 × 0.999 ≈ 1,008.967035 USDT
预计差额 ≈ 8.967035 USDT
```

若没有足够深度、实际费用不同或有数量取整，这个结果会改变。不能只取三个 ticker 的 last 值来判断可执行利润。

<a id="section-4"></a>

## 4. 可运行的路径计算

```python
from decimal import Decimal as D


def triangle(amount, btc_ask, eth_btc_ask, eth_bid, fee):
    amount, p1, p2, p3, fee = map(D, map(str, (
        amount, btc_ask, eth_btc_ask, eth_bid, fee
    )))
    if min(amount, p1, p2, p3) <= 0 or not 0 <= fee < 1:
        raise ValueError("金额、价格或费率错误")
    btc = amount / p1 * (1 - fee)
    eth = btc / p2 * (1 - fee)
    end = eth * p3 * (1 - fee)
    return btc, eth, end

btc, eth, end = triangle(1000, 50000, "0.05", 2530, "0.001")
assert end == D("1008.967034988")
print(btc, eth, end, end - D(1000))
```

这是已知报价和费率下的静态计算器，不是交易机器人。接入时每一步必须按实际成交和扣费币种更新可用余额。

<a id="section-5"></a>

## 5. 精度与尾差

假设第二步只能买入 0.001 ETH 的整数倍，则理论 0.3992004 ETH 不一定能全部下单。向下调整数量后剩余 BTC 是尾差，需要记账，不能当作已经转换成 USDT。

每一步都应校验数量步长、价格步长、最小名义金额和可用余额。后一步数量不能由“最初投入 × 某个价格”直接推导，应以已成交可用金额为基础。

<a id="section-6"></a>

## 6. 顺序执行与原子执行

CEX 的三笔订单通常分别执行，可能第一笔成功、第二笔部分成交、第三笔失败。预置多资产并行执行也只是改变库存管理，不消除成交风险。

单链 DEX 中某些闭环可组合进同一交易，并设置最终余额检查，失败时整体回滚；但仍会消耗 Gas，还存在 MEV、路径和合约风险。跨链则通常不能直接获得同样的原子性。

<a id="section-7"></a>


[动手练习 · 怎样逐步核对三角兑换的单位](../../reference/workshop-triangle-units-check.md)

## 7. 自测与参考答案

**问题**：第一步手续费扣掉了一部分 BTC，第二步还能用理论买入数量吗？

**答案**：不能。应使用扣费后实际可用 BTC，并按第二个市场规则取整。

**练习**：反向画出 `USDT → ETH → BTC → USDT`，标出每一步使用 bid 还是 ask，以及金额需要乘还是除。

<a id="section-8"></a>

## 8. 延伸阅读

- [滑点](../06-defi/03-slippage.md)、[币安量化脚本](14-trading-engineering.md)、[风险控制与监控](06-risk-controls.md)。

---

[← 返回学习导航](../../README.md) · [回到顶部](#top)

---

[上一课 · 跨交易所价差与再平衡](10-cross-exchange-arbitrage.md) · [下一课 · 基差、资金费率与对冲](12-basis-and-funding.md)
