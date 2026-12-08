# 借贷、健康因子与清算

[课程首页](../../README.md) · [本阶段](README.md)

> **学完能做到**：在给定价格、抵押率和债务参数下演算风险。
>
> **建议先读**：[DeFi 全景与资金路径](01-defi-overview.md)。

## 先看一个场景

用户抵押价值 2000 的资产，借出 1000。阈值 75% 时健康因子是 1.5，资产跌至 1300 时变成 0.975。

## 核心原理

借贷协议按抵押资产、价格与阈值限制可借额度。清算者可以偿付规定的债务并获得部分抵押资产，具体机制随协议配置而异。

## 需要区分的概念

LTV 用来判断可借额度；清算阈值用于风险判断；债务会随利息变化；预言机与清算流动性影响结果。

## 从一个抵押借款的账单看懂公式

把抵押品理解为协议可以用来承担风险的资产，债务是当前还欠的本息。课程例子里抵押品价值 2,000、债务 1,000、清算阈值 75%。协议把 2,000 乘 75%，得到风险判断使用的 1,500；再除以当前债务，得到健康因子 1.5。

如果抵押品价格下跌，抵押品的数量可能没变，但估出的价值变了。价值降到 1,300 时，风险调整后只有 975，健康因子成了 0.975。约在因子接近 1 时，需要按具体协议规则判断能否清算。参与者也可能因流动性、报价更新或费用问题没法立即执行。

如果页面把「抵押值 2,000」「可借上限」「仍欠 1,000」「清算阈值 75%」摆在一起，先区分金额与比例，再挑出公式真正要用的量。**可借上限**通常另受初始借款比例等条件限制。

## 将计算拆成三步

1. 按预言机同一计价口径乘出抵押价值和债务价值。
2. 对抵押价值应用协议配置的阈值。单一抵押品示例用抵押价值 × 阈值 ÷ 债务价值计算健康因子。
3. 比较协议设定的判定线，然后核对价格更新时间、清算奖励、清算比例和执行成本。

在前面的教学例子中，抵押价值回到 1,400、债务增加到 1,050，健康因子为 1。实际还要看协议如何处理恰在边界的情况。在状态看板为同一仓位展示抵押数量、债务数量、参考价格和更新时间，便于解释指标变化。

## 多抵押品怎样合并风险

假设协议允许在同一账户合并计算。账户抵押 2 ETH 和 1,000 USDC，预言机分别报 2,000 和 1 USD，清算阈值分别为 80% 和 90%。对每项分别应用阈值再求和，可用来比较债务的抵押价值为 2 × 2,000 × 0.8 + 1,000 × 1 × 0.9 = 4,100 USD。债务价值为 3,500 USD 时，健康因子约为 1.1714。

保持其他数值不变，只把 ETH 降到 1,600 USD，风险调整后抵押价值降为 3,460 USD，健康因子约为 0.9886。继续计算时应明确采用的抵押资格、价格口径和债务快照。想复核清算边界与最小还款金额，可做进阶练习。[仓位压力测试](../../reference/advanced-workbook.md#lending-stress)

## 动手练习

在[交互实验室](../../reference/practice-lab.md)把跌幅从 20% 改为 35%，保持阈值和债务不动。记录健康因子何时从大于 1 变成小于 1，再用边界对应的抵押价值复核。把债务改成零，解释为什么此时显示「没有债务」。

记录三个价格时点，分别计算健康因子和可操作动作。再加入债务利息，核对什么时候单靠价格回升仍不能恢复。


[动手练习 · 抵押价格没变，为什么健康因子会下降](../../reference/workshop-lending-debt-accrual.md)


[动手练习 · 偿还部分债务后怎样重算健康因子](../../reference/workshop-lending-repay-rounding.md)


[动手练习 · 两种债务资产怎样换算为统一健康因子](../../reference/workshop-lending-different-debt-units.md)


[动手练习 · 提高债务后怎样复算安全缓冲](../../reference/workshop-lending-borrow-headroom.md)


[动手练习 · 提高抵押品数量后怎样复算健康因子](../../reference/workshop-lending-usd-display.md)


[动手练习 · 怎样验收还款后的健康因子达到目标](../../reference/workshop-lending-partial-repay-threshold.md)


[动手练习 · 两种抵押品有不同阈值时如何计算](../../reference/workshop-lending-multi-collateral-haircut.md)


[动手练习 · 一项抵押品报价太旧时怎样显示健康因子](../../reference/workshop-lending-different-oracle-age.md)


[动手练习 · 提高一类抵押品阈值时如何复算组合](../../reference/workshop-lending-collateral-threshold-change.md)


[动手练习 · 抵押下跌同时还款时怎样复算仓位](../../reference/workshop-lending-reprice-collateral.md)


[动手练习 · 仓位在两次快照间跨过预警线怎样标注](../../reference/workshop-lending-health-alert-crossing.md)


[动手练习 · 抵押下跌加上债务上升时怎样做压力测试](../../reference/workshop-lending-debt-collateral-stress.md)


[动手练习 · 偿债上限和用户输入额怎样并排核对](../../reference/workshop-lending-repay-overpayment.md)


[动手练习 · 计算两个抵押品下跌后的健康因子](../../reference/workshop-lending-health-two-asset-shock.md)


[动手练习 · 计算借款利息累积后的健康因子](../../reference/workshop-lending-interest-debt-delta-health.md)

## 自测

抵押品价格未变化，健康因子会下降吗？

<details>
<summary>查看参考答案</summary>

会。债务利息累积或清算参数更新，都可能改变风险。

</details>

## 延伸阅读

- [Aave 清算文档](https://aave.com/help/borrowing/liquidations)

---

[上一课 · 集中流动性与交易聚合](07-concentrated-liquidity.md) · [下一课 · 质押、LST 与机会成本](09-staking-basics.md)
