# 多链账本如何区分同一个交易哈希

[回到对应课程](../course/03-development/14-indexed-data-schema.md)

## 练习数据

网络 A 和网络 B 都出现哈希 H。网络 A 的回执还有两个商家转账事件，log index 为 5 和 8。

## 交付

设计去重主键，并描述重组时如何追踪旧记录。

<details>
<summary>参考解法</summary>

单链 EVM 事件用 `(chainId, txHash, logIndex)` 去重，网络 A 的两条转账各自保存。区块哈希作为版本或来源字段，重组时将旧版本撤销，按新规范链回执更新当前投影。

</details>
