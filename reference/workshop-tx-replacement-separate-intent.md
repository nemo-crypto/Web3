# 发现同 nonce 交易时怎样判断订单是否完成

[回到对应课程](../course/01-blockchain/07-transaction-lifecycle.md)

## 练习数据

原交易拟支付给 A，同 nonce 的替代交易成功执行，但实际发送到 B。

## 交付

写出原交易、替代交易和原订单的状态。

<details>
<summary>参考解法</summary>

原交易标为已被替代，替代交易按其回执显示成功。原订单仍缺少交付给 A 的证据。保存两次意图和回执的关联。

</details>
