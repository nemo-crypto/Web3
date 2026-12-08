# 活动列表同块多条记录如何安全翻页

[回到对应课程](../course/03-development/05-graphql-indexing.md)

## 练习数据

快照固定在区块 900，查询按 `(blockNumber, logIndex)` 升序。第一页最后一条是 `(880, 12)`，其后同时存在 `(880, 13)` 和 `(881, 0)`。

## 交付

写出下一页游标谓词，解释为何要继续使用同一快照。

<details>
<summary>参考解法</summary>

使用 `blockNumber > 880 OR (blockNumber = 880 AND logIndex > 12)`，保留 `blockNumber <= 900`。固定快照或固定区块哈希并检测重组，避免页间视图变化。查询跨链时再加入链维度。

</details>
