# JSON-RPC、回执、事件与重组

[课程首页](../../README.md) · [本阶段](README.md)

> **学完能做到**：设计可恢复的链上事件同步和查询。

## 先看一个场景

支付监听服务停机十分钟后重启，只订阅新块会漏掉中间记录。需要补查、去重和处理重组。

## 核心原理

监听服务需要记得「上次查到哪里」。这份记号常称为**游标**，可以记录区块高度和哈希。重启时从游标附近查起，允许少量重复读取，用已有记录认出重复事件。

## 需要区分的概念

要查具体交易是否执行，读回执。要找某段时间发生的转账，则看合约产生的事件日志。区块哈希用来辨认这份历史是否仍然有效，索引服务把这些数据整理成方便查询的列表。

## 监听服务重启后怎样补回漏掉的付款

把 RPC 想成应用找节点查账的接口。监听服务订阅新事件是为了及时发现变化；按范围查询则可以回看以前。假设服务记住最后核验的区块高度是 100，并保留当时的区块哈希。停机期间商户在 101 收到 12.5，又在 103 收到 12.5。

1. 重启后先核对高度 100 的区块哈希和当前节点是否一致。
2. 从已保存的游标附近向后查日志，把两笔事件补回来。
3. 由于范围可能重叠，重复看到旧事件时查已有记录。用链、交易哈希和日志序号识别同一个业务事件，同时保留区块哈希核对它是否属于当前历史。
4. 如果 103 被替换而新历史没有第二笔，标记原事件失效并冲销。此时累计应回到 12.5，再等新的执行记录。

| 你要查什么 | 第一个入口 |
| --- | --- |
| 一次提交是否成功 | 读回执 |
| 一段时间有哪些合约动作 | 按区块范围查事件日志 |
| 付款属于哪段历史 | 查区块哈希、父块与确认条件 |

## 动手练习

保存链 ID、区块号、区块哈希、交易哈希和日志索引。重启回扫一段窗口，幂等写入；检测到历史改变时撤回无效区块对应记录。


[动手练习 · 索引器停机后的区块补扫](../../reference/workshop-indexer-backfill.md)


[动手练习 · 付款事件进入区块后怎样标注确认等级](../../reference/workshop-event-confirmation-states.md)


[动手练习 · 进程重启后如何从已提交的区块继续扫描](../../reference/workshop-index-restart-checkpoint.md)


[动手练习 · 同一高度返回两个区块哈希时怎样保存游标](../../reference/workshop-rpc-block-hash-correlation.md)


[动手练习 · 短暂停机后怎样解释最后确认高度](../../reference/workshop-rpc-confirmed-block-fallback.md)


[动手练习 · 重复扫描同一规范块怎样验收索引](../../reference/workshop-index-canonical-duplicate.md)


[动手练习 · 两个 RPC 返回的链头不同怎样核对索引数据](../../reference/workshop-rpc-compare-confirmation-views.md)


[动手练习 · 相同高度但不同节点见到的日志不一致时如何处理](../../reference/workshop-rpc-reconciliation-same-height.md)


[动手练习 · 按区块顺序回滚索引中的余额变化](../../reference/workshop-rpc-reorg-negative-delta.md)


[动手练习 · RPC 切换时从已保存区块继续](../../reference/workshop-rpc-provider-lag-safe-switch.md)

## 自测

事件投递为什么可能多次出现？

<details>
<summary>查看参考答案</summary>

RPC 重试、重连补查和重复扫描都会重复投递。应用应基于来源身份与区块变化进行幂等记录。

</details>

## 延伸阅读

- [Ethereum JSON-RPC](https://ethereum.org/developers/docs/apis/json-rpc/)

---

[上一课 · ethers v6 与合约调用](03-ethers-sdk.md) · [下一课 · 链上索引与 GraphQL](05-graphql-indexing.md)
