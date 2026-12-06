# DeFi、流动性与收益

[课程首页](../../README.md) · [所有阶段](../README.md)

用模拟数据核算兑换、借贷、清算和金库份额，拆出每种收益的来源、成本与退出条件。

**适合** 进阶读者

**阶段验收** 能离线算出兑换、健康因子和收益，并标明假设。

## 第一次读这个阶段

1. [DeFi 全景与资金路径](01-defi-overview.md)
2. [AMM 流动性池](02-liquidity-pools.md)
3. [价格影响、滑点与最低输出](03-slippage.md)

## 按问题选读

- **核算报价、最低到账额和交易成本**　[AMM 流动性池](02-liquidity-pools.md) → [价格影响、滑点与最低输出](03-slippage.md) → [聚合报价评审 · 报价方向、Gas 与落地](16-swap-quote-review.md)
- **评审借贷清算和收益策略**　[借贷、健康因子与清算](08-lending-liquidation.md) → [APR、APY 与收益归因](14-yield-accounting.md) → [借贷风控评审 · 抵押上限、清算与流动性](15-risk-parameter-review.md)

## 课程目录

| 课程 | 学习成果 |
| --- | --- |
| [DeFi 全景与资金路径](01-defi-overview.md) | 沿兑换、借贷、稳定币和收益分配追踪资金，标出组合操作依赖的各个协议。 |
| [AMM 流动性池](02-liquidity-pools.md) | 用恒定乘积模型手算兑换，观察池深度、价格变化和 LP 持仓损益。 |
| [价格影响、滑点与最低输出](03-slippage.md) | 比较报价、成交价与最低输出，区分滑点、价格影响、点差和手续费。 |
| [MEV 与交易保护](04-mev-protection.md) | 从交易排序理解 MEV 对成交的影响，并评估最低输出等保护措施的适用范围。 |
| [Uniswap V2 公式与合约](05-uniswap-v2.md) | 用一组储备手算 V2 报价，并跟踪 Pair、Router 和价格引用如何衔接。 |
| [Uniswap v4 与 Hooks](06-uniswap-v4.md) | 定位 Uniswap v4 Hook 的调用环节，并评估统一池管理和闪电记账中的结算约束。 |
| [集中流动性与交易聚合](07-concentrated-liquidity.md) | 比较不同价格区间的流动性效率，再加入路由费用看交易实际成本。 |
| [借贷、健康因子与清算](08-lending-liquidation.md) | 随抵押品价格变化计算健康因子，找到仓位进入清算条件的边界。 |
| [质押、LST 与机会成本](09-staking-basics.md) | 比较质押奖励与流动性质押凭证，估算退出时间、费用和机会成本。 |
| [再质押与 LRT](10-restaking.md) | 沿质押、再质押和 LRT 追踪收益、罚没与退出责任如何叠加。 |
| [ERC-4626 金库与策略份额](11-vaults.md) | 用资产与份额算金库净值，并核对策展人与资金分配者有权做什么。 |
| [Pendle 与本金、收益拆分](12-yield-tokenization.md) | 沿 SY、PT 和 YT 拆分现金流，用到期价值复算 PT 隐含收益并观察 YT 时间风险。 |
| [BTCFi 与比特币质押](13-btcfi.md) | 对照包装 BTC、借贷、扩展网络和质押，确认资金路径与资产控制方。 |
| [APR、APY 与收益归因](14-yield-accounting.md) | 用同一份持仓记录拆分标称利率、复利、费用和价格变化对净收益的影响。 |
| [借贷风控评审 · 抵押上限、清算与流动性](15-risk-parameter-review.md) | 在不同价格和流动性情景下复算借贷风险，验证抵押上限与清算参数。 |
| [聚合报价评审 · 报价方向、Gas 与落地](16-swap-quote-review.md) | 并排比较多条兑换路由的报价方向、Gas 和最低输出，确定可落地的执行条件。 |
| [代币转账行为 · 手续费、重定基与余额差](17-token-transfer-behavior.md) | 用交易前后余额解释扣费转账与重定基代币的到账差异。 |
| [闪电流动性 · 原子借还与风控边界](18-atomic-liquidity.md) | 沿一次原子借还核对本金、费用及失败回滚，说明风控应验证哪些条件。 |
| [策展借贷金库与隔离市场](19-curated-lending.md) | 读金库净值、市场分配和可用流动性，判断隔离市场仓位与当前可赎回额度。 |
| [循环借贷与杠杆收益](20-leverage-looping.md) | 用债务和抵押品数据核算循环借贷的杠杆收益、健康因子及退出步骤。 |
| [代币化国债与链上现金管理](21-tokenized-treasury-yield.md) | 从一级申赎与二级交易读代币化国债，比较净值、成交价格和可用现金。 |
| [流动性激励、积分与 veToken](22-liquidity-incentives.md) | 用协议手续费、排放、积分与票权分配复算一轮流动性激励。 |
