# 两笔不同账户的交易能否使用同一个 nonce

[回到对应课程](../course/01-blockchain/07-transaction-lifecycle.md)

## 练习数据

账户 A 与 B 分别发出 nonce 为 12 的交易，链和接收地址相同。

## 交付

判断是否有顺序冲突，并设计跟踪键。

<details>
<summary>参考解法</summary>

nonce 按发送账户独立计算，两笔可以并存。按链、发送账户和 nonce 追踪各自的替换关系，再用交易哈希查回执。

</details>
