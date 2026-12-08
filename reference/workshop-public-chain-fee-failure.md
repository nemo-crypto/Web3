# 交易执行失败后怎样解释余额减少

[回到对应课程](../course/01-blockchain/01-public-blockchains.md)

## 练习数据

教学 EVM 交易尝试转账 2 ETH，执行回滚，实际网络费 0.001 ETH。

## 交付

分别给出发起人、收款方和订单状态。

<details>
<summary>参考解法</summary>

发起人因网络费减少 0.001 ETH，收款方未收到这笔转账。订单继续等待付款，交易记录保留失败回执。

</details>
