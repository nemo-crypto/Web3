# 一个应用有两条兑换路径时怎样核对授权

[回到对应课程](../course/02-wallets/11-approval-review.md)

## 练习数据

同一代币 X 当前对路由 A 的额度为 35，对路由 B 的额度为 10。订单需要 20。

## 交付

给出各路线的额度判定。

<details>
<summary>参考解法</summary>

A 的额度满足要求，B 的额度不足。确认页标明真正会消费额度的 spender，并另查余额、网络和报价。

</details>
