# 智能合约、DApp 与数据

[课程首页](../../README.md) · [所有阶段](../README.md)

从 ABI 和本地测试入手，沿交易回执、事件索引和业务状态追踪一次合约写入。

**适合** 开发者

**阶段验收** 能说明一笔合约写入的状态机，并设计重试和对账测试。

## 第一次读这个阶段

1. [EVM、合约、ABI 与状态](01-evm-and-contracts.md)
2. [Solidity 与本地合约测试](02-solidity-testing.md)
3. [JSON-RPC、回执、事件与重组](04-rpc-events-and-reorgs.md)

## 按问题选读

- **从合约接口学到部署验收**　[EVM、合约、ABI 与状态](01-evm-and-contracts.md) → [Solidity 与本地合约测试](02-solidity-testing.md) → [合约发版验收 · 部署证据与角色交接](10-release-deployment-review.md)
- **接交易状态、回调和索引**　[交易前端状态机 · 从点击到业务完成](09-transaction-ui-state-machine.md) → [Webhook 回调 · 签名核验、重复和乱序](13-webhook-delivery.md) → [事件索引表 · 原始记录、业务读模型与重建](14-indexed-data-schema.md)

## 课程目录

| 课程 | 学习成果 |
| --- | --- |
| [EVM、合约、ABI 与状态](01-evm-and-contracts.md) | 用 ABI 读懂函数入口和返回值，追踪一次状态写入产生的回执与事件。 |
| [Solidity 与本地合约测试](02-solidity-testing.md) | 为一个简单 Solidity 合约写出角色和状态约束，并在本地覆盖合法调用与失败条件。 |
| [ethers v6 与合约调用](03-ethers-sdk.md) | 用 ethers v6 读取合约状态、发起写入并转换金额单位，辨认旧版示例的 API 差异。 |
| [JSON-RPC、回执、事件与重组](04-rpc-events-and-reorgs.md) | 通过 JSON-RPC 查询回执和日志，设计可回扫区块并处理重组的同步任务。 |
| [链上索引与 GraphQL](05-graphql-indexing.md) | 追踪数据从 RPC 到索引器和 GraphQL 的路径，为业务查询标注数据延迟和确认状态。 |
| [预言机、价格来源与时效](06-oracles.md) | 核对预言机价格的单位、更新时间、来源和备用逻辑，识别一条报价是否可用。 |
| [合约权限、升级与安全验收](07-contract-security-upgrades.md) | 从合约角色、升级入口、外部调用到应急流程，写出可复核的发布安全检查。 |
| [DApp 发布、监控与重试](08-dapp-release.md) | 为 DApp 发布设计交易确认、索引延迟和重试监控，并演练一次失败恢复。 |
| [交易前端状态机 · 从点击到业务完成](09-transaction-ui-state-machine.md) | 把钱包拒签、广播、替换、回执失败与最终确认映射为交易页状态和恢复动作。 |
| [合约发版验收 · 部署证据与角色交接](10-release-deployment-review.md) | 整理部署地址、编译产物和角色变更，用证据确认上线结果与回退条件。 |
| [链上数据分析 · 事件、口径与数据延迟](11-onchain-analytics.md) | 为活跃地址、交易额、收入和留存定义数据范围、确认口径与可复跑的计算方法。 |
| [Solidity 事件实训 · 业务状态与索引字段](12-solidity-event-workshop.md) | 用票券核销例子对照合约读取、事件日志与索引结果，验证重复操作和失联后的回扫。 |
| [Webhook 回调 · 签名核验、重复和乱序](13-webhook-delivery.md) | 设计回调的签名校验、去重和乱序处理，验证服务重启后如何安全重放通知。 |
| [事件索引表 · 原始记录、业务读模型与重建](14-indexed-data-schema.md) | 将原始日志和业务读模型分开存储，用游标与重组记录支持追溯和重建。 |
