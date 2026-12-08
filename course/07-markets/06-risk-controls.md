<a id="top"></a>

# 风险控制与监控：让策略知道何时不能继续交易

[课程首页](../../README.md) · [本阶段](README.md)

> **学习目标**：建立交易前、交易中、交易后的控制机制，正确计算权益、回撤和敞口。
>
> **建议先读**：[CEX 现货](01-cex-spot.md)、[CEX 合约](02-cex-derivatives.md)。本篇也可作为量化学习的前置课。

## 先看一个场景

策略下单后得到网络超时，交易所可能已经接单。重试前的首要工作是按客户端订单号查询状态。

**读完试一试**

给风险限额、异常告警、停机和恢复分别写判断条件。

<details>
<summary>展开本篇目录</summary>

- [1. 风控不是一个止损按钮](#section-1)
- [2. 三个阶段分别检查什么](#section-2)
- [3. 权益、净敞口与总敞口](#section-3)
- [4. 日损失与回撤](#section-4)
- [5. 可运行的交易前检查示例](#section-5)
- [6. 订单状态与紧急停止](#section-6)
- [7. 监控面板该放什么](#section-7)
- [8. 自测与参考答案](#section-8)
- [9. 延伸阅读](#section-9)

</details>

---


<a id="section-1"></a>

## 1. 风控不是一个止损按钮

风控负责限制系统可以承担的风险；监控负责发现状态变化并推动响应。告警发送成功，不等于风险已经解除；停止下单，也不等于现有订单和仓位已经消失。

把控制放在交易前，通常比成交后才发现额度超限更有用。对于行情过期、未知订单状态和余额不一致，应采用明确的暂停新增风险规则。

<a id="section-2"></a>

## 2. 三个阶段分别检查什么

| 阶段 | 检查项 | 典型动作 |
| --- | --- | --- |
| 交易前 | 行情时效、余额、权限、下单后敞口 | 拒绝或缩小订单 |
| 交易中 | 部分成交、单腿暴露、请求超时 | 查询、取消剩余、受限对冲 |
| 交易后 | 余额、费用、仓位与账本一致性 | 对账、隔离异常、复核恢复 |

仅检查当前仓位低于上限是不够的，还要计算待下订单和未成交单全部成交后的潜在仓位。多进程还要避免各自通过检查后合计超限。

<a id="section-3"></a>

## 3. 权益、净敞口与总敞口

**权益**通常包含现金和资产估值、未实现盈亏，并扣除相关负债；具体账户模型不同，不能只读取可用余额就当总资产。

**净敞口**考虑方向抵消，**总敞口**通常对各仓位名义价值取绝对值再求和。多头 10,000、空头 9,000 时，净敞口可约为 1,000，总敞口为 19,000；净敞口小不代表保证金、基差或平台风险小。

异币种和不同合约需要先转换到一致计价单位，不能把 1 BTC 与 10 ETH 的数量直接相加判断限额。

<a id="section-4"></a>

## 4. 日损失与回撤

无出入金的简化场景：

```text
当日收益率 = (当前权益 - 日初权益) / 日初权益
回撤 = (历史权益高点 - 当前权益) / 历史权益高点
```

如果从 10,000 跌到 9,000，回撤为 10%；要回到 10,000，需要在 9,000 基础上上涨约 11.11%。

有出入金时，简单余额变化会失真。严格绩效应处理现金流时间与估值；日损失阈值也要明确时区、重置规则、持久化和是否继续锁定，不能靠重启程序清零。

<a id="section-5"></a>

## 5. 可运行的交易前检查示例

以下 Python 3 函数只演示**单个线性资产**的新增订单检查。金额、仓位单位和数据时间由调用者保证一致。

```python
from math import isfinite


def pretrade_check(equity_start, equity_now, position, order_delta,
                   price, max_notional, quote_age_seconds,
                   max_daily_loss=0.02, max_quote_age=2):
    values = [equity_start, equity_now, position, order_delta, price,
              max_notional, quote_age_seconds, max_daily_loss, max_quote_age]
    if not all(isfinite(v) for v in values):
        return False, "数据包含非有限值"
    if min(equity_start, price, max_notional) <= 0:
        return False, "基准权益、价格或限额无效"
    if not 0 < max_daily_loss < 1 or max_quote_age < 0:
        return False, "阈值无效"
    if not 0 <= quote_age_seconds <= max_quote_age:
        return False, "行情时间无效或过期"
    if (equity_now - equity_start) / equity_start <= -max_daily_loss:
        return False, "达到当日亏损阈值"
    after = position + order_delta
    worst_notional = max(abs(position), abs(after)) * price
    if worst_notional > max_notional:
        return False, "潜在名义敞口超限"
    return True, "通过教学检查"

assert pretrade_check(10000, 9900, 1, 0.5, 100, 200, 1)[0]
assert not pretrade_check(10000, 9700, 1, 0.5, 100, 200, 1)[0]
assert not pretrade_check(10000, 9900, 1, 2, 100, 200, 1)[0]
assert not pretrade_check(10000, 9900, 1, 0.5, 100, 200, 10)[0]
```

示例不处理多资产净额、未成交订单、并发额度预留与现金流。生产环境还应把**减风险操作**与新增风险区分：触发停机后不能无意阻止必要减仓，但减仓也要确认方向和数量不会反向开仓。

### 两个执行进程怎样共用仓位限额

单品种教学账户当前净多仓 6，已有买单剩余 2 个单位，还有一张卖单剩余 3 个单位。两边可以按任意顺序成交。若先成交所有买单，上界是 8。若先成交所有卖单，下界是 3。仓位绝对值上限设为 10，两个进程同时各请求买入 2。

| 事件 | 已持仓 | 未完成买单或预占 | 可能达到的多仓上界 |
| --- | ---: | ---: | ---: |
| 初始 | 6 | 2 | 8 |
| 首个进程原子预占 2 | 6 | 4 | 10 |
| 第二个进程申请 2，被拒绝 | 6 | 4 | 10 |
| 原买单部分成交 1 | 7 | 3 | 10 |

在同一事务里检查并预占额度，成交时同时增加持仓、扣减对应订单的剩余占用。已挂卖单可能晚于买单成交，计算多仓上界时保留这段可能暴露。订单提交超时继续保留预占，等查到已受理、成交或确认失败后再更新。

验收时让两个进程从同一快照同时申请，只应有一个成功。再重放部分成交回报，持仓仍为 7，买单和预占合计仍为 3。核对停机和重启时能从订单、成交与持久化预占重建相同状态。

<a id="section-6"></a>

## 6. 订单状态与紧急停止

```mermaid
flowchart LR
    A[正常运行] --> B[发现异常]
    B --> C[暂停新增风险]
    C --> D[查询并处理未完成订单]
    D --> E[对账与按预案减风险]
    E --> F[确认恢复条件]
    F --> A
```

紧急停止应有明确范围：只停某策略、某交易对、某平台，还是全局停止。触发后记录原因和相关订单，不能由定时器不加判断自动恢复。

下单超时要进入“状态未知”，通过订单 ID、客户端标识与成交记录查询，避免重复付款或重复开仓。

<a id="section-7"></a>

## 7. 监控面板该放什么

| 类别 | 建议指标 | 响应例子 |
| --- | --- | --- |
| 数据 | 最新时间、延迟、缺口、重连次数 | 过期后停信号 |
| 订单 | 拒绝率、超时、未完成时间、部分成交 | 对账或撤销剩余 |
| 资金 | 权益、回撤、保证金、未对冲敞口 | 限额或减风险 |
| 执行质量 | 预期与实际均价、费用、成交率 | 复核成本模型 |
| 系统 | 心跳、时钟偏差、队列积压 | 切换或停止服务 |

告警应去重、分级并有恢复通知，避免每秒重复报警掩盖真正的问题。日志保留可追踪订单信息，但不输出密钥、签名材料或完整敏感账户数据。

<a id="section-8"></a>


[动手练习 · 两条订单同时到达时，怎样保证没有超过仓位上限](../../reference/workshop-risk-limit-reservation.md)


[动手练习 · 净值从当日高点下跌时怎样计算回撤](../../reference/workshop-risk-drawdown-baseline.md)


[动手练习 · 怎样同时报告净敞口和总敞口](../../reference/workshop-risk-net-gross-exposure.md)


[动手练习 · 达到日损失阈值的那一刻应怎样验收](../../reference/workshop-markets-risk-limit-threshold.md)


[动手练习 · 净值回升后怎样重新计算当日回撤](../../reference/workshop-market-drawdown-recovery.md)


[动手练习 · 两条在途挂单怎样压缩可开仓空间](../../reference/workshop-market-risk-limit-availability.md)


[动手练习 · 减仓单未成交时如何核对当前仓位上限](../../reference/workshop-risk-protective-order-reservation.md)


[动手练习 · 持仓数量未变时为什么也要重算风险敞口](../../reference/workshop-risk-exposure-two-price-snapshots.md)


[动手练习 · 两个合约按统一币种计算总敞口](../../reference/workshop-risk-cap-two-instruments.md)

## 8. 自测与参考答案

**问题**：风控检查通过之后，实际下单仍可能超限吗？

**答案**：可能。并发订单、行情变化和其他未成交订单都可能使检查快照过期，需要额度预留、订单状态同步和实际成交对账。

**练习**：写一份“第一腿成交、第二腿超时”的处理顺序，明确先查状态、限制暴露、执行预案和恢复条件。

<a id="section-9"></a>

## 9. 延伸阅读

- [币安量化脚本](14-trading-engineering.md)、[跨交易所套利](10-cross-exchange-arbitrage.md)、[现货—合约套利](12-basis-and-funding.md)。

---

[← 返回学习导航](../../README.md) · [回到顶部](#top)

---

[上一课 · 期权、到期与产品损益](05-options-and-market-design.md) · [下一课 · 跟单交易与执行偏差](07-copy-trading.md)
