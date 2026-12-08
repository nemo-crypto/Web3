# 从失败回执区分代币转账结果和费用

[回到对应课程](../course/01-blockchain/07-transaction-lifecycle.md)

## 练习数据

EVM 交易回执 `status=0`，`gasUsed=32,000`，有效 gas 价格为 25 gwei。假设没有额外网络费用。

## 交付

说明代币余额是否增加，并算出发送者花费。

<details>
<summary>参考解法</summary>

交易回滚，业务转账没有生效。发送者按实际使用的 gas 支付 800,000 gwei，即 0.0008 ETH。订单保留失败回执并提示可重试。

</details>
