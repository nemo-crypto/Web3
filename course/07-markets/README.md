# 交易市场、风控与量化

[课程首页](../../README.md) · [所有阶段](../README.md)

跟踪订单、成交、仓位和资金流水，用模拟行情检查保证金、风控规则和恢复流程。

**适合** 交易系统开发者

**阶段验收** 能写出含手续费、成交状态、拒单和对账的离线交易方案。

## 第一次读这个阶段

1. [CEX 现货与订单簿](01-cex-spot.md)
2. [CEX 合约业务全流程](02-cex-derivatives.md)
3. [交易系统风控与监控](06-risk-controls.md)

## 按问题选读

- **排查拒单、订单执行和行情缺口**　[交易系统风控与监控](06-risk-controls.md) → [交易脚本与订单工程](14-trading-engineering.md) → [订单簿同步 · 快照、增量与序号缺口](17-order-book-sequence-recovery.md)
- **比较结算价格、模拟成交和 Papertrade 损益**　[合约指标价格 · 成交价、标记价与结算价](18-derivative-settlement-prices.md) → [Paper Trading 模拟交易与成交账本](19-paper-trading.md) → [Papertrade · 从交易亏损到 PAPER 质押与 USDC 分润](21-papertrade-protocol.md)

## 课程目录

| 课程 | 学习成果 |
| --- | --- |
| [CEX 现货与订单簿](01-cex-spot.md) | 用一笔部分成交的现货限价单，算清成交金额、手续费和剩余冻结资金。 |
| [CEX 合约业务全流程](02-cex-derivatives.md) | 用 140 个教学场景贯通下单、仓位、全仓与逐仓、风险限额、组合保证金、强平和对账。 |
| [Perp DEX 与 Hyperliquid](03-perp-dex.md) | 以 Hyperliquid 为例追踪链上永续的撮合、保证金、清算与账户状态。 |
| [HIP-3、HIP-4 与开放市场](04-open-derivatives.md) | 比较 HIP-3 开放建市与 HIP-4 结果合约，用示例算损益并核对部署方职责。 |
| [期权、到期与产品损益](05-options-and-market-design.md) | 用同一组价格和到期时间对比现货、永续和期权的现金流。 |
| [交易系统风控与监控](06-risk-controls.md) | 用权益、回撤和敞口定义下单前、成交中和对账后的风控检查。 |
| [跟单交易与执行偏差](07-copy-trading.md) | 用两份成交记录比较领单与跟单的数量和价格，解释复制收益的差异。 |
| [TradingView、回测与告警](08-tradingview.md) | 从图表指标到回测和 Webhook 告警，明确 TradingView 与实际订单执行的接口。 |
| [网格交易与库存风险](09-grid-trading.md) | 手算网格间距和单格净收益，并用库存变化解释单边行情的风险。 |
| [跨交易所价差与再平衡](10-cross-exchange-arbitrage.md) | 用两个交易所的买卖盘和库存复算净价差，检查双腿失败与再平衡成本。 |
| [三角套利与交易方向](11-triangular-arbitrage.md) | 沿三笔兑换核对价格单位、方向和手续费，计算三角路径的最终余额。 |
| [基差、资金费率与对冲](12-basis-and-funding.md) | 用交割合约和永续费率两组现金流复算对冲收益，并检查保证金是否够用。 |
| [统计套利与样本外验证](13-statistical-arbitrage.md) | 比较相关性和协整，用样本外结果检验价差策略并查前视偏差。 |
| [交易脚本与订单工程](14-trading-engineering.md) | 梳理行情、信号、风控、执行和对账的接口，让脚本能查明发单与重试结果。 |
| [数据质量、回测与模拟成交](15-research-and-backtesting.md) | 识别缺失行情、手续费和模拟滑点等变量，设计可以复跑的回测。 |
| [做市与库存 · 从报价表到压力复盘](16-market-making-inventory.md) | 跟踪模拟做市的买卖报价、成交、库存与浮动损益，再做一次压力复盘。 |
| [订单簿同步 · 快照、增量与序号缺口](17-order-book-sequence-recovery.md) | 用快照和连续增量还原盘口，演练发现序号缺口后的重建流程。 |
| [合约指标价格 · 成交价、标记价与结算价](18-derivative-settlement-prices.md) | 对照成交价、指数价、标记价和结算价，找出保证金、资金费和到期结算使用的价格。 |
| [Paper Trading 模拟交易与成交账本](19-paper-trading.md) | 定义模拟现货与永续成交规则，复核冻结余额、资金费和账本结果。 |
| [预测市场 · 开盘、争议和兑付](20-prediction-market-operations.md) | 沿开盘规则、结果争议和兑付记录追踪预测市场的份额状态。 |
| [Papertrade · 从交易亏损到 PAPER 质押与 USDC 分润](21-papertrade-protocol.md) | 用 HyperEVM 上的 Papertrade 案例复算已实现亏损、PAPER 发行、USDC 分润和盈利兑付队列。 |
