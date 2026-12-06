# 逐课目录

[课程首页](../README.md) · [业务案例库](../reference/business-cases.md) · [交互实验室](../reference/practice-lab.md)

170 门课按 11 个阶段排列。第一次学习可以沿零基础路线顺序阅读，遇到具体业务问题可以从相关阶段跳读。下方每课都标出具体的学习成果。阶段页提供推荐起点、按问题选读的路线和验收任务。 [零基础六站路线](00-start/02-reading-path.md) · [带答案的入门练习](../reference/beginner-workbook.md)

## 00 · [起步与学习方法](00-start/README.md)

从购票、转让和验票入门，用状态、权限、确认、成本和失败处理分析一个 Web3 项目。

- [Web3 从哪开始](00-start/01-web3-in-practice.md)　从购票、转票到现场验票，标出哪些状态在链上，哪些由钱包和票务服务处理。
- [怎样用这门课](00-start/02-reading-path.md)　按基础、支付或开发目标选一条阅读路线，确定第一份练习和验收结果。
- [准备模拟环境与阅读资料](00-start/03-safe-learning-environment.md)　准备模拟数据和测试账户，记录依赖版本与环境，确保练习能重新执行。

## 01 · [区块链与交易基础](01-blockchain/README.md)

从区块浏览器开始追踪一笔交易，再比较 Bitcoin、Ethereum 和 Solana 的账本、费用与确认规则。

- [公链与区块浏览器](01-blockchain/01-public-blockchains.md)　用区块浏览器跟踪一笔公开交易，说明节点做了什么以及交易何时可以确认。
- [哈希、签名与 Merkle 证明](01-blockchain/02-hash-signatures-merkle.md)　用文件摘要、钱包消息和交易的包含证明，辨认哈希、签名与 Merkle 证明各自提供的证据。
- [账户模型、UTXO 与状态](01-blockchain/03-accounts-utxo.md)　对照 Bitcoin 找零和 EVM 余额变化，画出两种账本模型如何记录同一笔付款。
- [Layer 1 与结算](01-blockchain/04-layer-1.md)　用一笔链上交易串起执行、共识、结算和数据可用性，再看扩容把工作移到了哪里。
- [共识、分叉与最终性](01-blockchain/05-consensus-finality.md)　根据区块确认与重组风险，给账单定义检测到付款、确认到账和业务交付的门槛。
- [Bitcoin、Ethereum 与 Solana](01-blockchain/06-btc-eth-sol.md)　用账户模型、费用、最终性与工具生态比较 Bitcoin、Ethereum 和 Solana。
- [交易回执、Gas 与失败](01-blockchain/07-transaction-lifecycle.md)　从提交记录、成功或失败的回执和实际 Gas 支出，判断一笔转账走到了哪一步。
- [Bitcoin 支付通道与 Lightning](01-blockchain/08-bitcoin-lightning.md)　用付款通道的容量和方向余额分析 Lightning 路由，并定位链上结算发生在哪一步。
- [区块浏览器 · 用五步读懂一条交易](01-blockchain/09-read-an-explorer.md)　拿到交易哈希后，核对网络、回执、日志与确认深度，整理可交给客服的证据。
- [Bitcoin PSBT · 多人交易如何从草稿走到广播](01-blockchain/10-bitcoin-psbt.md)　读一份 Bitcoin PSBT 草稿，检查输入、收款、找零、手续费和仍缺少的签名。
- [Gas 报价与费用上限 · 给交易页一个可解释的数字](01-blockchain/11-fee-estimates-and-limits.md)　拆开 Gas 限额、预估支出和实际扣费，给交易确认页设计可核对的费用展示。

## 02 · [钱包、身份与签名](02-wallets/README.md)

从密钥备份与恢复读到钱包连接、登录和代币授权，练习核对每一步的账户、网络和权限。

- [钱包类型与资产控制权](02-wallets/01-wallet-types.md)　用密钥控制、签名、广播与恢复四个环节判断钱包由谁操作，以及服务商退出后会发生什么。
- [私钥、助记词与账户恢复](02-wallets/02-keys-backup-and-recovery.md)　区分助记词、私钥和解锁凭证，演练设备遗失后如何验证并恢复自己的账户。
- [签名、授权额度与撤销](02-wallets/03-signatures-approvals.md)　查看钱包弹窗里的链、权限对象、额度和时效，并核对撤销之后的链上状态。
- [连接钱包与账户切换](02-wallets/04-connect-wallet.md)　设计钱包连接、登录、账户和网络切换后的状态，让界面随钱包身份及时更新。
- [SIWE 与后端登录会话](02-wallets/05-sign-in-with-ethereum.md)　用 SIWE 的域、nonce 与时间字段验证登录，再处理会话过期和切换地址。
- [MPC 钱包与阈值签名](02-wallets/06-mpc-wallets.md)　从签名门槛、分片备份和恢复流程评估 MPC 钱包，并与链上多签对照。
- [账户抽象、ERC-4337 与 EIP-7702](02-wallets/07-account-abstraction.md)　从一笔 UserOperation 看 Bundler、Paymaster、EIP-7702 和会话密钥各自承担的工作。
- [Passkey 与嵌入式钱包](02-wallets/08-passkeys.md)　沿登录、签名和账户恢复三步核对 Passkey 钱包的控制权和设备更换路径。
- [多签、会话密钥与团队授权](02-wallets/09-multisig-and-session-keys.md)　给多人金库设计签名门槛与自动付款权限，列出日常操作及撤销流程。
- [移动钱包连接 · 二维码、唤起与恢复](02-wallets/10-qr-wallet-connect.md)　用桌面扫码和手机唤起场景，设计会话建立、切回应用与连接超时后的恢复流程。
- [钱包权限检查 · 从连接到撤回](02-wallets/11-approval-review.md)　以账户、链、代币和授权对象为线索核对剩余额度，并确认撤回结果。
- [ENS 与名称解析 · 收款别名怎样变成地址](02-wallets/12-ens-address-resolution.md)　把 ENS 名称解析成具体地址，付款前复核目标网络、解析结果与缓存时效。
- [钱包批量调用 · 多步授权和执行如何组合](02-wallets/13-wallet-batched-calls.md)　检查钱包是否支持批量调用及原子执行，并为拒签、部分执行或能力不足设计处理方式。

## 03 · [智能合约、DApp 与数据](03-development/README.md)

从 ABI 和本地测试入手，沿交易回执、事件索引和业务状态追踪一次合约写入。

- [EVM、合约、ABI 与状态](03-development/01-evm-and-contracts.md)　用 ABI 读懂函数入口和返回值，追踪一次状态写入产生的回执与事件。
- [Solidity 与本地合约测试](03-development/02-solidity-testing.md)　为一个简单 Solidity 合约写出角色和状态约束，并在本地覆盖合法调用与失败条件。
- [ethers v6 与合约调用](03-development/03-ethers-sdk.md)　用 ethers v6 读取合约状态、发起写入并转换金额单位，辨认旧版示例的 API 差异。
- [JSON-RPC、回执、事件与重组](03-development/04-rpc-events-and-reorgs.md)　通过 JSON-RPC 查询回执和日志，设计可回扫区块并处理重组的同步任务。
- [链上索引与 GraphQL](03-development/05-graphql-indexing.md)　追踪数据从 RPC 到索引器和 GraphQL 的路径，为业务查询标注数据延迟和确认状态。
- [预言机、价格来源与时效](03-development/06-oracles.md)　核对预言机价格的单位、更新时间、来源和备用逻辑，识别一条报价是否可用。
- [合约权限、升级与安全验收](03-development/07-contract-security-upgrades.md)　从合约角色、升级入口、外部调用到应急流程，写出可复核的发布安全检查。
- [DApp 发布、监控与重试](03-development/08-dapp-release.md)　为 DApp 发布设计交易确认、索引延迟和重试监控，并演练一次失败恢复。
- [交易前端状态机 · 从点击到业务完成](03-development/09-transaction-ui-state-machine.md)　把钱包拒签、广播、替换、回执失败与最终确认映射为交易页状态和恢复动作。
- [合约发版验收 · 部署证据与角色交接](03-development/10-release-deployment-review.md)　整理部署地址、编译产物和角色变更，用证据确认上线结果与回退条件。
- [链上数据分析 · 事件、口径与数据延迟](03-development/11-onchain-analytics.md)　为活跃地址、交易额、收入和留存定义数据范围、确认口径与可复跑的计算方法。
- [Solidity 事件实训 · 业务状态与索引字段](03-development/12-solidity-event-workshop.md)　用票券核销例子对照合约读取、事件日志与索引结果，验证重复操作和失联后的回扫。
- [Webhook 回调 · 签名核验、重复和乱序](03-development/13-webhook-delivery.md)　设计回调的签名校验、去重和乱序处理，验证服务重启后如何安全重放通知。
- [事件索引表 · 原始记录、业务读模型与重建](03-development/14-indexed-data-schema.md)　将原始日志和业务读模型分开存储，用游标与重组记录支持追溯和重建。

## 04 · [扩容、跨链与可验证计算](04-scaling/README.md)

按源链、消息和目标链追踪跨链操作，再用 Rollup、数据可用性和证明机制解释确认与退出条件。

- [Layer 2、Rollup 与退出](04-scaling/01-layer-2.md)　从用户交易到 L1 结算追踪 Rollup，比较侧链和 Validium 的数据与退出条件。
- [Layer 3 与应用专用层](04-scaling/02-layer-3.md)　从业务专用链的交易路径分析 Layer 3，说明上层服务依赖哪些下层结算能力。
- [模块化区块链与数据可用性](04-scaling/03-data-availability.md)　用一个 Rollup 批次说明执行、结算、可用性抽样与长期归档的职责分工。
- [跨链桥与资产迁移](04-scaling/04-bridges.md)　对照锁定铸造、销毁铸造和流动性桥，按交易证据追踪源链到目标链的资金。
- [跨链消息、IBC 与中继](04-scaling/05-cross-chain-messaging.md)　追踪跨链消息从源端到目标端的证明和中继，检查顺序、超时与接收结果。
- [零知识证明基础](04-scaling/06-zero-knowledge.md)　用公开陈述、私密见证和验证器解释一次零知识证明，并判断哪些信息会对外暴露。
- [zkVM 与可验证计算](04-scaling/07-zkvm.md)　沿程序、输入、输出与证明验证组件检查 zkVM，比较它与 zkEVM 的验证目标。
- [Based Rollup 与预确认](04-scaling/08-based-rollups.md)　理解 Based Rollup 如何选择交易排序，核对预确认承诺与最终结算条件。
- [意图交易、Solver 与链抽象](04-scaling/09-intents.md)　从用户表达交易目标开始，观察 Solver 如何报价、履约并提交结算证据。
- [Rollup 提现 · 证明、等待与领取](04-scaling/10-rollup-withdrawal-operation.md)　跟踪 L2 提现的证明、等待与 L1 领取记录，判断用户下一步可以做什么。
- [跨链支持工单 · 查路径、重试与人工处理](04-scaling/11-cross-chain-support.md)　把源链、跨链消息、目标链和做市付款写进同一张工单，明确重试前的核对条件。
- [Blob 与历史保留 · 发布数据之后还要保存什么](04-scaling/12-blobs-and-data-retention.md)　分清 Blob 发布后的可用期、证明引用和归档职责，规划历史回放需要的数据。
- [跨链资产身份 · 原生、桥接与可兑付凭证](04-scaling/13-canonical-and-wrapped-assets.md)　对比同名资产的发行方、托管关系和赎回入口，判断收款和退出时应使用哪个合约。

## 05 · [代币、稳定币与资产上链](05-payments/README.md)

从稳定币收款到退款、结算与账本对账，逐步为商户设计能处理异常的支付流程。

- [原生币、ERC-20、ERC-721 与 ERC-1155](05-payments/01-token-standards.md)　用货币、门票和批量资产三个场景比较原生币与 ERC 代币的单位、标识和授权。
- [稳定币的发行、锚定与赎回](05-payments/02-stablecoin-models.md)　沿储备、发行、交易和赎回追踪稳定币价格，分析脱锚时可用的退出路径。
- [稳定币收款、退款与对账](05-payments/03-payment-reconciliation.md)　给商户订单定义链上确认和实际到账标准，处理分笔付款、异常收款和退款流水。
- [稳定币支付与 PayFi](05-payments/04-stablecoin-payments.md)　沿一笔跨境稳定币付款拆出汇率、到账用时与在途资金，区分支付基础设施和融资服务。
- [支付链案例：Tempo 与 Arc](05-payments/05-payment-networks.md)　以 Tempo 与 Arc 为案例，比较稳定币转账、Gas 计费、结算与业务接入条件。
- [RWA 与现实资产代币化](05-payments/06-real-world-assets.md)　从资产持有人追到托管、发行和赎回安排，判断 RWA 代币承载的具体权利。
- [代币化股票与链上证券](05-payments/07-tokenized-securities.md)　检查代币化股票的托管、分红和赎回条款，辨认持股凭证与价格敞口。
- [合成美元与收益型稳定币](05-payments/08-synthetic-dollars.md)　比较法币储备与对冲型合成美元，追踪收益来源、对冲成本和赎回条件。
- [托管、出入金与余额迁移](05-payments/09-custody-and-ramps.md)　画出银行、交易平台和钱包之间的出入金路径，区分在途资金和可用余额。
- [批量付款 · 工资、退款与补发](05-payments/10-batch-payouts.md)　把工资或退款列表拆成可审批的批次，跟踪每笔成功、失败和补发结果。
- [订阅与发票 · 周期、额度与取消](05-payments/11-subscriptions-and-invoices.md)　为稳定币订阅设置付款周期、额度与取消规则，并核对续费和服务权益的生效时机。
- [商户收银台 · 从支付链接到发货](05-payments/12-checkout-and-fulfillment.md)　从生成支付链接开始，串起订单、付款回调、链上核对和最终发货。
- [支付账本 · 实收、商户应付与独立退款](05-payments/13-double-entry-ledger.md)　用借贷记账区分实收、商户应付、结算和退款，验证每笔分录如何回到原订单。
- [支付路由 · 目标资产、限额与失败切换](05-payments/14-payment-routing-capacity.md)　按目标币种、金额和链上容量选择收款路径，并设计备用路线与失败恢复。
- [汇率、结算批次与商户净收](05-payments/15-fx-and-settlement.md)　把报价、收款、账本与银行到账金额对齐，复算汇差和商户净收。

## 06 · [DeFi、流动性与收益](06-defi/README.md)

用模拟数据核算兑换、借贷、清算和金库份额，拆出每种收益的来源、成本与退出条件。

- [DeFi 全景与资金路径](06-defi/01-defi-overview.md)　沿兑换、借贷、稳定币和收益分配追踪资金，标出组合操作依赖的各个协议。
- [AMM 流动性池](06-defi/02-liquidity-pools.md)　用恒定乘积模型手算兑换，观察池深度、价格变化和 LP 持仓损益。
- [价格影响、滑点与最低输出](06-defi/03-slippage.md)　比较报价、成交价与最低输出，区分滑点、价格影响、点差和手续费。
- [MEV 与交易保护](06-defi/04-mev-protection.md)　从交易排序理解 MEV 对成交的影响，并评估最低输出等保护措施的适用范围。
- [Uniswap V2 公式与合约](06-defi/05-uniswap-v2.md)　用一组储备手算 V2 报价，并跟踪 Pair、Router 和价格引用如何衔接。
- [Uniswap v4 与 Hooks](06-defi/06-uniswap-v4.md)　定位 Uniswap v4 Hook 的调用环节，并评估统一池管理和闪电记账中的结算约束。
- [集中流动性与交易聚合](06-defi/07-concentrated-liquidity.md)　比较不同价格区间的流动性效率，再加入路由费用看交易实际成本。
- [借贷、健康因子与清算](06-defi/08-lending-liquidation.md)　随抵押品价格变化计算健康因子，找到仓位进入清算条件的边界。
- [质押、LST 与机会成本](06-defi/09-staking-basics.md)　比较质押奖励与流动性质押凭证，估算退出时间、费用和机会成本。
- [再质押与 LRT](06-defi/10-restaking.md)　沿质押、再质押和 LRT 追踪收益、罚没与退出责任如何叠加。
- [ERC-4626 金库与策略份额](06-defi/11-vaults.md)　用资产与份额算金库净值，并核对策展人与资金分配者有权做什么。
- [Pendle 与本金、收益拆分](06-defi/12-yield-tokenization.md)　沿 SY、PT 和 YT 拆分现金流，用到期价值复算 PT 隐含收益并观察 YT 时间风险。
- [BTCFi 与比特币质押](06-defi/13-btcfi.md)　对照包装 BTC、借贷、扩展网络和质押，确认资金路径与资产控制方。
- [APR、APY 与收益归因](06-defi/14-yield-accounting.md)　用同一份持仓记录拆分标称利率、复利、费用和价格变化对净收益的影响。
- [借贷风控评审 · 抵押上限、清算与流动性](06-defi/15-risk-parameter-review.md)　在不同价格和流动性情景下复算借贷风险，验证抵押上限与清算参数。
- [聚合报价评审 · 报价方向、Gas 与落地](06-defi/16-swap-quote-review.md)　并排比较多条兑换路由的报价方向、Gas 和最低输出，确定可落地的执行条件。
- [代币转账行为 · 手续费、重定基与余额差](06-defi/17-token-transfer-behavior.md)　用交易前后余额解释扣费转账与重定基代币的到账差异。
- [闪电流动性 · 原子借还与风控边界](06-defi/18-atomic-liquidity.md)　沿一次原子借还核对本金、费用及失败回滚，说明风控应验证哪些条件。
- [策展借贷金库与隔离市场](06-defi/19-curated-lending.md)　读金库净值、市场分配和可用流动性，判断隔离市场仓位与当前可赎回额度。
- [循环借贷与杠杆收益](06-defi/20-leverage-looping.md)　用债务和抵押品数据核算循环借贷的杠杆收益、健康因子及退出步骤。
- [代币化国债与链上现金管理](06-defi/21-tokenized-treasury-yield.md)　从一级申赎与二级交易读代币化国债，比较净值、成交价格和可用现金。
- [流动性激励、积分与 veToken](06-defi/22-liquidity-incentives.md)　用协议手续费、排放、积分与票权分配复算一轮流动性激励。

## 07 · [交易市场、风控与量化](07-markets/README.md)

跟踪订单、成交、仓位和资金流水，用模拟行情检查保证金、风控规则和恢复流程。

- [CEX 现货与订单簿](07-markets/01-cex-spot.md)　用一笔部分成交的现货限价单，算清成交金额、手续费和剩余冻结资金。
- [CEX 合约业务全流程](07-markets/02-cex-derivatives.md)　用 140 个教学场景贯通下单、仓位、全仓与逐仓、风险限额、组合保证金、强平和对账。
- [Perp DEX 与 Hyperliquid](07-markets/03-perp-dex.md)　以 Hyperliquid 为例追踪链上永续的撮合、保证金、清算与账户状态。
- [HIP-3、HIP-4 与开放市场](07-markets/04-open-derivatives.md)　比较 HIP-3 开放建市与 HIP-4 结果合约，用示例算损益并核对部署方职责。
- [期权、到期与产品损益](07-markets/05-options-and-market-design.md)　用同一组价格和到期时间对比现货、永续和期权的现金流。
- [交易系统风控与监控](07-markets/06-risk-controls.md)　用权益、回撤和敞口定义下单前、成交中和对账后的风控检查。
- [跟单交易与执行偏差](07-markets/07-copy-trading.md)　用两份成交记录比较领单与跟单的数量和价格，解释复制收益的差异。
- [TradingView、回测与告警](07-markets/08-tradingview.md)　从图表指标到回测和 Webhook 告警，明确 TradingView 与实际订单执行的接口。
- [网格交易与库存风险](07-markets/09-grid-trading.md)　手算网格间距和单格净收益，并用库存变化解释单边行情的风险。
- [跨交易所价差与再平衡](07-markets/10-cross-exchange-arbitrage.md)　用两个交易所的买卖盘和库存复算净价差，检查双腿失败与再平衡成本。
- [三角套利与交易方向](07-markets/11-triangular-arbitrage.md)　沿三笔兑换核对价格单位、方向和手续费，计算三角路径的最终余额。
- [基差、资金费率与对冲](07-markets/12-basis-and-funding.md)　用交割合约和永续费率两组现金流复算对冲收益，并检查保证金是否够用。
- [统计套利与样本外验证](07-markets/13-statistical-arbitrage.md)　比较相关性和协整，用样本外结果检验价差策略并查前视偏差。
- [交易脚本与订单工程](07-markets/14-trading-engineering.md)　梳理行情、信号、风控、执行和对账的接口，让脚本能查明发单与重试结果。
- [数据质量、回测与模拟成交](07-markets/15-research-and-backtesting.md)　识别缺失行情、手续费和模拟滑点等变量，设计可以复跑的回测。
- [做市与库存 · 从报价表到压力复盘](07-markets/16-market-making-inventory.md)　跟踪模拟做市的买卖报价、成交、库存与浮动损益，再做一次压力复盘。
- [订单簿同步 · 快照、增量与序号缺口](07-markets/17-order-book-sequence-recovery.md)　用快照和连续增量还原盘口，演练发现序号缺口后的重建流程。
- [合约指标价格 · 成交价、标记价与结算价](07-markets/18-derivative-settlement-prices.md)　对照成交价、指数价、标记价和结算价，找出保证金、资金费和到期结算使用的价格。
- [Paper Trading 模拟交易与成交账本](07-markets/19-paper-trading.md)　定义模拟现货与永续成交规则，复核冻结余额、资金费和账本结果。
- [预测市场 · 开盘、争议和兑付](07-markets/20-prediction-market-operations.md)　沿开盘规则、结果争议和兑付记录追踪预测市场的份额状态。
- [Papertrade · 从交易亏损到 PAPER 质押与 USDC 分润](07-markets/21-papertrade-protocol.md)　用 HyperEVM 上的 Papertrade 案例复算已实现亏损、PAPER 发行、USDC 分润和盈利兑付队列。

## 08 · [应用、治理与商业模式](08-applications/README.md)

从 NFT、治理、票务和 DePIN 案例出发，核对用户权利、收入来源和业务执行的证据。

- [NFT、元数据与 IPFS](08-applications/01-nft-metadata-and-ipfs.md)　核对 NFT 的代币所有权、元数据与 IPFS 内容，分清可访问内容与授权条款。
- [DAO、提案、投票与金库](08-applications/02-dao-governance.md)　追踪 DAO 提案从票权检查到金库执行，标明每个环节的角色和待办。
- [链游与资产经济](08-applications/03-gamefi.md)　沿游戏资产的产出、消耗和兑换查验奖励来源，判断经济循环靠什么维持。
- [去中心化社交与 SocialFi](08-applications/04-socialfi.md)　用用户身份、内容存储和激励三项比较去中心化社交与 SocialFi 产品。
- [DePIN 与服务交付](08-applications/05-depin.md)　以设备、可用容量、订单和奖励为线索，评估 DePIN 项目的实际服务交付。
- [预测市场与结果结算](08-applications/06-prediction-markets.md)　用结果份额和裁定证据解释预测市场，区分成交价格与最终结算依据。
- [代币发行平台与曲线](08-applications/07-token-launches.md)　跟踪曲线发行、定价和迁移节点，分清平台机制与单个市场的表现。
- [Bitcoin Ordinals 与铭文](08-applications/08-inscriptions.md)　以 UTXO 和索引规则追踪 Bitcoin 铭文，理解 Ordinals 编号与 BRC-20 记账。
- [Bitcoin Runes 与 UTXO 代币](08-applications/09-runes.md)　从 etching、mint 和转移看 Runes 的 UTXO 记账，并与铭文和同名资产区分。
- [代币供给、解锁与激励](08-applications/10-tokenomics.md)　从供给、流通、分配与激励读代币资料，拆出需要核对的解锁来源。
- [存证、供应链与可验证凭证](08-applications/11-enterprise-and-credentials.md)　给一条供应链记录设计摘要存证，并说明原始资料应在哪里保管。
- [会员与积分 · 发行、使用与权益边界](08-applications/12-membership-loyalty.md)　为会员与积分画出加入、获取、兑换、过期和迁移的业务流程。
- [链上票务 · 转让、核销与退款](08-applications/13-ticketing-and-redemption.md)　用一张可转让票券区分购买、持有、核销与退款，并验证重复验票。
- [NFT 二级交易 · 版税、平台费与转让](08-applications/14-nft-royalties-and-secondary.md)　按成交额、版税和平台费核算 NFT 卖家净收，检查市场实际执行的规则。
- [治理委托 · 快照票权、委托人与执行结果](08-applications/15-governance-vote-delegation.md)　对照代币余额、委托票权和提案快照，追踪治理结果最后有没有执行。
- [代币经济学 · 流通量、解锁与稀释模型](08-applications/16-token-supply-model.md)　用分配表、解锁计划与领取事件计算流通增量，并核对分母和日期。
- [代币经济学 · 协议收入、补贴与金库](08-applications/17-protocol-revenue.md)　从手续费收入、补贴、回购与金库流出，评估协议的实际现金流和可持续时间。

## 09 · [智能体、隐私与前沿专题](09-frontier/README.md)

按智能体授权、密码与隐私、智能账户、跨链结算四条线补课，结合规范和案例核对权限、状态与证据。

- [AI 与 Web3 的应用分工](09-frontier/01-ai-web3.md)　用 AI 助手案例区分链上记录、计算验证和模型结果，由此确定需要谁来验收。
- [x402 与 API 付款](09-frontier/02-x402.md)　顺着 HTTP 402 请求跟踪付款授权、验证与结算，并为 API 重试设计去重。
- [ERC-8004 与智能体身份](09-frontier/03-agent-identity.md)　查看智能体的链上注册和声誉记录，判断哪些能力仍需通过外部证据验证。
- [AP2 与智能体商务授权](09-frontier/04-agent-commerce.md)　把购物意图、订单批准和付款授权放进同一个案例，辨认 AP2 与 x402 的分工。
- [数字身份与真人证明](09-frontier/05-identity-and-pop.md)　从账户控制、真人性、唯一性和实名四项判断数字身份方案的保证范围。
- [zkTLS 与可验证链下数据](09-frontier/06-zktls.md)　用 TLS 来源证明与选择性披露解释 zkTLS，检查待验证业务声明的来源与时效。
- [FHE、MPC、TEE 与隐私计算](09-frontier/07-fhe-and-privacy.md)　从密文计算、结果证明、密钥控制和硬件信任比较 FHE、ZK、MPC 与 TEE。
- [后量子签名与账户迁移](09-frontier/08-post-quantum.md)　为旧钱包和协议列出签名、密钥建立与验证规则的后量子迁移清单。
- [InfoFi 与注意力激励](09-frontier/09-infofi.md)　用 Mindshare、评分与奖励记录分析注意力激励，判断结果依赖哪些数据和规则。
- [DeSci、科研资助与知识产权](09-frontier/10-desci.md)　从 BioDAO 资助、研究证据和知识产权权利评估 DeSci 项目。
- [可信执行环境与远程证明](09-frontier/11-tee-attestations.md)　沿硬件证据、验证者和业务策略核对远程证明，了解它能支持的信任判断。
- [可验证凭证 · 签发、出示与撤销](09-frontier/12-credential-status-revocation.md)　核对凭证签发、出示、持有人绑定、状态和撤销，判断业务何时可以接受它。
- [AI 能破解加密算法吗？](09-frontier/13-ai-crypto-security.md)　从一笔拟付款区分凭证泄露、提示注入与密码分析，用钱包策略检查金额和收款方。
- [量子计算能破解哪些加密算法？](09-frontier/14-quantum-cryptography-risk.md)　用实际密码参数与容错资源评估量子演示，分别判断 RSA、椭圆曲线签名和哈希风险。
- [AI 工具授权 · OAuth、MCP 与钱包权限](09-frontier/15-agent-tool-authorization.md)　以退款为例划分 OAuth 工具访问、审批与钱包签名，验证重复提交只对应一条退款记录。
- [EIP-7702 委托评审 · 看懂钱包的权限变化](09-frontier/16-wallet-delegation-review.md)　遇到业务交易回滚时分别核对委托状态和交易回执，并复核清除委托后的权限。
- [PeerDAS 与 Blob 扩容](09-frontier/17-peer-das.md)　顺着纠删编码、数据列、抽样和重建读 PeerDAS，规划 Rollup 的历史归档。
- [P-256 与 Passkey 的链上验证](09-frontier/18-passkey-p256-verification.md)　跟踪 WebAuthn 挑战与 P-256 验证，确认 Passkey 签名怎样绑定链上付款。
- [ERC-7579 模块化智能账户](09-frontier/19-modular-smart-accounts.md)　评审验证器、执行器、Fallback 与 Hook 的职责，测试模块卸载后仍需复核的权限。
- [C2PA 内容凭证与 AI 内容溯源](09-frontier/20-content-provenance.md)　通过内容绑定、签发者与编辑记录核对 C2PA 凭证，并解释凭证缺失时如何展示。
- [ERC-7730 清晰签名 · 钱包如何解释待签内容](09-frontier/21-clear-signing.md)　检查清晰签名描述是否匹配目标链、合约与调用，核对用户看到的授权对象与金额。
- [EIP-7825 单笔交易 Gas 上限](09-frontier/22-transaction-gas-cap.md)　给超过单笔 Gas 限额的业务设计拆批、独立确认和部分成功的恢复流程。
- [ERC-3009 签名转账授权与支付对账](09-frontier/23-transfer-with-authorization.md)　从离线签名和 nonce 追到代提交与链上到账，为 ERC-3009 执行记录和订单对账。
- [EIP-7002 验证者退出与提款请求](09-frontier/24-validator-withdrawal-requests.md)　沿执行层请求、共识处理和验证者状态确认退出进度，按提款地址对账。
- [ERC-1271 与 ERC-6492 · 智能钱包如何验证签名](09-frontier/25-smart-wallet-signatures.md)　检查普通账户、已部署智能钱包和预部署钱包签名，并核对登录 nonce 与会话边界。
- [ERC-7540 异步金库 · 从提交请求到领取份额](09-frontier/26-async-tokenized-vaults.md)　按待处理、可领取和已领取展示异步金库，区分估算份额与实际到账。
- [EIP-4788 · 在 EVM 中验证共识层数据](09-frontier/27-beacon-roots-in-evm.md)　用信标区块根验证 SSZ 证明路径，再检查验证者、时间戳与证明时效。
- [EIP-7918 · Rollup 怎样估算 Blob 发布费用](09-frontier/28-blob-fee-reserve.md)　分别核算执行费用与 Blob 费用，比较两种批次大小和发布等待时间的成本。
- [Circle CCTP · 跨链 USDC 怎样完成结算](09-frontier/29-cctp-settlement.md)　从源链销毁、Circle 签名证明到目标链铸造定位 CCTP 付款进度。
- [ERC-7786 · 跨链消息网关与业务确认](09-frontier/30-cross-chain-messaging-gateways.md)　核对跨链网关、源端发送者与执行记录，验证相同业务消息重复到达时的处理。
- [ERC-2612 Permit · 签名额度怎样用于付款](09-frontier/31-permit-and-payment.md)　跟踪 Permit 签名提交、额度更新与实际转账，复算支付完成时的剩余额度。
- [ERC-7093 社交恢复 · 设备丢失后怎样换签名人](09-frontier/32-social-recovery.md)　用设备遗失案例验证守护人门槛、签名人更换和旧会话授权清理。
- [ERC-7715 钱包执行权限 · 给 AI 助手设置付款边界](09-frontier/33-wallet-execution-permissions.md)　为自动付款写出目标、单笔与累计额度、到期和撤销条件，并验收并发请求。
- [Rollup 支付终局性 · 从看到交易到商户发货](09-frontier/34-rollup-payment-finality.md)　将 OP Stack 确认阶段映射到发货门槛，演练交易重组后的订单恢复。

## 10 · [练习、验收与术语](10-projects/README.md)

选钱包、兑换、支付或协议评审项目，用模拟数据交付流程图、测试用例与验收证据。

- [项目一 · 钱包资产与交易状态](10-projects/01-project-wallet-reader.md)　用一组模拟资产与交易记录，交付只读钱包页的状态图和验收用例。
- [项目二 · 兑换报价与状态机](10-projects/02-project-swap.md)　用两组储备与报价参数，交付兑换计算、保护条件和交易状态图。
- [项目三 · 稳定币收款与对账](10-projects/03-project-payments.md)　建一张模拟稳定币账单，用到账、重复通知和失败恢复的样本验证对账流程。
- [项目四 · 协议评审与产品设计](10-projects/04-project-protocol-review.md)　为一项协议整理接口、信任边界和验收证据，供产品、开发和风控共同复核。
- [中文术语速查](10-projects/05-glossary.md)　从状态、权限、结算、价格、索引和治理术语定位对应课程。
- [项目五 · 链上支付上线与故障演练](10-projects/06-project-incident-drill.md)　演练一次链上支付发布与故障恢复，交付发布清单、日志证据与工单处理记录。
- [项目六 · 搭一个可验收的链上收银台](10-projects/07-project-build-checkout.md)　搭建模拟链上收银台，用订单状态、付款回调和发货验收跑通全流程。
