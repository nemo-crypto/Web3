<a id="top"></a>

# 滑点：预期成交与实际成交之间发生了什么

[课程首页](../../README.md) · [本阶段](README.md)

> **学习目标**：区分滑点、价格影响、点差和手续费，正确设置最低输出。
>
> **建议先读**：[CEX 现货](../07-markets/01-cex-spot.md)或[流动性池](02-liquidity-pools.md)。

## 先看一个场景

前端报价 100，钱包确认期间池价格发生变化。通过预计输出和最低输出，区分交易预期与合约可接受范围。

**读完试一试**

用同一参考价把实际成交差、价格影响及手续费分别列出来。

<details>
<summary>展开本篇目录</summary>

- [1. 先约定参考价格](#section-1)
- [2. 订单簿上的成交例子](#section-2)
- [3. 统一计算方向](#section-3)
- [4. DEX 的滑点容忍度](#section-4)
- [5. 如何降低执行偏差](#section-5)
- [6. 自测与参考答案](#section-6)
- [7. 延伸阅读](#section-7)

</details>

---


<a id="section-1"></a>

## 1. 先约定参考价格

滑点（Slippage）是实际成交与预期基准之间的偏差。它可以不利，也可以有利。必须先说明基准是点击时的报价、到达交易所时的价格，还是其他参考，否则两个“滑点率”可能没有可比性。

买入越贵越不利；卖出越便宜越不利。本篇采用“不利偏差为正”的记号。

| 概念 | 含义 | 例子 |
| --- | --- | --- |
| 买卖点差 | 最优买价与卖价之差 | bid 99、ask 100 |
| 价格影响 | 自己交易规模造成的价格变化 | 大额买单吃掉多档卖盘 |
| 滑点 | 实际成交偏离预期基准 | 报价后市场变化 |
| 手续费 | 场所或协议收取的成本 | 按成交额收 0.1% |

部分界面会把这些合并展示，应核对计算口径。不能把相同成本扣两遍，也不能以为滑点设置已经包含所有费用。

<a id="section-2"></a>

## 2. 订单簿上的成交例子

某卖盘有：100 元处 2 个，101 元处 3 个。市价买入 4 个，会买到 2 个 × 100 加 2 个 × 101。

```text
总成本 = 402
平均成交价 = 402 / 4 = 100.5
相对最优卖价 100 的不利偏差 = 0.5%
```

即使行情没有变化，订单深度也会导致均价高于第一档。只拿最新成交价 `last` 乘数量，无法准确估计市价单成本。

<a id="section-3"></a>

## 3. 统一计算方向

下面的纯 Python 示例无需网络，只计算价格偏差；手续费应另外统计。

```python
def slippage_pct(expected_price, actual_price, side):
    if expected_price <= 0 or actual_price <= 0:
        raise ValueError("价格必须为正")
    if side not in {"buy", "sell"}:
        raise ValueError("方向必须是 buy 或 sell")
    difference = actual_price - expected_price
    if side == "sell":
        difference = -difference
    return difference / expected_price * 100

assert abs(slippage_pct(100, 100.5, "buy") - 0.5) < 1e-9
assert abs(slippage_pct(100, 99, "sell") - 1.0) < 1e-9
assert slippage_pct(100, 99, "buy") < 0  # 买得更便宜
```

生产系统中的金额应使用整数最小单位或 Decimal，并过滤缺失、过期及非有限数值。这里使用简单数值便于理解符号约定。

### 先把三个数字拆开读

假设你要拿同样的输入换代币 B。用成交前的池内比例估算是 100 B；兑换页已经考虑规模与费率后报价 98 B；钱包确认期间市场变动，最终到账 97 B。

| 两个数 | 说明什么 |
| --- | --- |
| 100 与 98 | 当前报价和基准的差，可能包含价格影响与费用 |
| 98 与 97 | 从报价到实际成交的变化 |
| 98 与最低输出 | 你给交易写下的执行底线 |

如果基于 98 B 允许 1% 的向下差距，最低输出约为 97.02 B。实际按合约整数精度取值；只会得到 97 B 时通常会触发最低输出条件，不能把示例理解为在该底线下仍成功。容忍度改大改变的是允许成交的范围，报价还取决于池中状态与费用。

<a id="section-4"></a>

## 4. DEX 的滑点容忍度

假设精确输入交易报价可得到 100 单位输出，滑点容忍度为 1%，则最低输出为 99。执行时输出不足 99，应由合约检查并回滚，而不只是前端提示。

```text
amountOutMin = floor(quotedAmountOut × (1 - tolerance))
```

公式应在代币原始整数单位上计算。精确输出交易则通常设置 `amountInMax`，限制最多支付多少输入。

滑点容忍度不是额外必收费用，也不是收益保证。设置过大扩大不利成交范围，设置过小则可能增加失败率和失败 Gas 支出。

<a id="section-5"></a>

## 5. 如何降低执行偏差

先检查订单规模与可执行深度，再比较限价单、池子路径和时机。限价单能限制成交价格，但可能部分成交或完全不成交。

订单拆分只有在流动性补充、路径分散或执行时机合适时才可能改善结果；它也带来更多请求、费用和市场暴露。不要把“拆单”当作无条件的优化。

DEX 报价应有时间或区块标记，交易还应设置合理有效期。发现输出异常时应重新报价并解释原因，而不是自动不断提高容忍度直到成交。

<a id="section-6"></a>


[动手练习 · 如何用确认页和回执计算实际滑点](../../reference/workshop-slippage-receipt-comparison.md)


[动手练习 · 最低接收量触发失败后如何解释回执](../../reference/workshop-slippage-revert-explanation.md)


[动手练习 · 避免把 50 bps 当成 50% 的报价验收](../../reference/workshop-swap-bps-units-check.md)


[动手练习 · 交易超过最低到账后怎样复算偏差](../../reference/workshop-swap-min-receipt-review.md)


[动手练习 · 为固定输出计算最大输入](../../reference/workshop-slippage-exact-output-round-up.md)

## 6. 自测与参考答案

**问题**：报价时已经包含 2% 价格影响，再设置 1% 容忍度，是否表示总偏差最多 1%？

**答案**：不是。1% 通常约束执行相对该报价的进一步变化；报价本身已经包含交易规模带来的影响，具体需看产品定义。

**练习**：比较一笔“价格更优但 Gas 高”的 DEX 路线与另一笔路线，统一计价后计算净输出，再做选择。

<a id="section-7"></a>

## 7. 延伸阅读

- [防夹](04-mev-protection.md)、[跨交易所套利](../07-markets/10-cross-exchange-arbitrage.md)。
- [Uniswap V2 Router](https://docs.uniswap.org/contracts/v2/reference/smart-contracts/router-02)：查看最小输出与有效期参数。

---

[← 返回学习导航](../../README.md) · [回到顶部](#top)

---

[上一课 · AMM 流动性池](02-liquidity-pools.md) · [下一课 · MEV 与交易保护](04-mev-protection.md)
