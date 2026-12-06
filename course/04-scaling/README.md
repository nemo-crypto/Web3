# 扩容、跨链与可验证计算

[课程首页](../../README.md) · [所有阶段](../README.md)

按源链、消息和目标链追踪跨链操作，再用 Rollup、数据可用性和证明机制解释确认与退出条件。

**适合** 进阶读者

**阶段验收** 能为跨链转账画出源链、消息、目标链与故障处理流程。

## 第一次读这个阶段

1. [Layer 2、Rollup 与退出](01-layer-2.md)
2. [跨链桥与资产迁移](04-bridges.md)
3. [Rollup 提现 · 证明、等待与领取](10-rollup-withdrawal-operation.md)

## 按问题选读

- **排查跨链提现和目标链到账**　[Rollup 提现 · 证明、等待与领取](10-rollup-withdrawal-operation.md) → [跨链支持工单 · 查路径、重试与人工处理](11-cross-chain-support.md) → [跨链资产身份 · 原生、桥接与可兑付凭证](13-canonical-and-wrapped-assets.md)
- **评估 Rollup 执行、确认与数据留存**　[Layer 2、Rollup 与退出](01-layer-2.md) → [模块化区块链与数据可用性](03-data-availability.md) → [Blob 与历史保留 · 发布数据之后还要保存什么](12-blobs-and-data-retention.md)

## 课程目录

| 课程 | 学习成果 |
| --- | --- |
| [Layer 2、Rollup 与退出](01-layer-2.md) | 从用户交易到 L1 结算追踪 Rollup，比较侧链和 Validium 的数据与退出条件。 |
| [Layer 3 与应用专用层](02-layer-3.md) | 从业务专用链的交易路径分析 Layer 3，说明上层服务依赖哪些下层结算能力。 |
| [模块化区块链与数据可用性](03-data-availability.md) | 用一个 Rollup 批次说明执行、结算、可用性抽样与长期归档的职责分工。 |
| [跨链桥与资产迁移](04-bridges.md) | 对照锁定铸造、销毁铸造和流动性桥，按交易证据追踪源链到目标链的资金。 |
| [跨链消息、IBC 与中继](05-cross-chain-messaging.md) | 追踪跨链消息从源端到目标端的证明和中继，检查顺序、超时与接收结果。 |
| [零知识证明基础](06-zero-knowledge.md) | 用公开陈述、私密见证和验证器解释一次零知识证明，并判断哪些信息会对外暴露。 |
| [zkVM 与可验证计算](07-zkvm.md) | 沿程序、输入、输出与证明验证组件检查 zkVM，比较它与 zkEVM 的验证目标。 |
| [Based Rollup 与预确认](08-based-rollups.md) | 理解 Based Rollup 如何选择交易排序，核对预确认承诺与最终结算条件。 |
| [意图交易、Solver 与链抽象](09-intents.md) | 从用户表达交易目标开始，观察 Solver 如何报价、履约并提交结算证据。 |
| [Rollup 提现 · 证明、等待与领取](10-rollup-withdrawal-operation.md) | 跟踪 L2 提现的证明、等待与 L1 领取记录，判断用户下一步可以做什么。 |
| [跨链支持工单 · 查路径、重试与人工处理](11-cross-chain-support.md) | 把源链、跨链消息、目标链和做市付款写进同一张工单，明确重试前的核对条件。 |
| [Blob 与历史保留 · 发布数据之后还要保存什么](12-blobs-and-data-retention.md) | 分清 Blob 发布后的可用期、证明引用和归档职责，规划历史回放需要的数据。 |
| [跨链资产身份 · 原生、桥接与可兑付凭证](13-canonical-and-wrapped-assets.md) | 对比同名资产的发行方、托管关系和赎回入口，判断收款和退出时应使用哪个合约。 |
