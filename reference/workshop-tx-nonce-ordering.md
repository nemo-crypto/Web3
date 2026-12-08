# 前一笔交易还在等待时怎样解释后续交易

[回到对应课程](../course/01-blockchain/07-transaction-lifecycle.md)

## 练习数据

同一 EVM 账户的 nonce 20 尚未入块，钱包又提交 nonce 21，节点显示两笔待处理。

## 交付

说明两笔状态及核对顺序。

<details>
<summary>参考解法</summary>

先核对 nonce 20 是否仍在等待或已被替换。该账户的交易按 nonce 执行，21 要等 20 被消耗。两笔分别按原链和各自哈希查询。

</details>
