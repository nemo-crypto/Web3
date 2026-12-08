# 部分付款完成后如何释放路由额度

[回到对应课程](../course/05-payments/14-payment-routing-capacity.md)

## 练习数据

渠道容量为 200 USDC，订单锁定 120 USDC。执行只确认使用 75 USDC，随后渠道确认其余部分已结束。

## 交付

计算结束后的可用容量，写出如何处理重复回执。

<details>
<summary>参考解法</summary>

一次性释放本订单剩余的 45 USDC，已使用容量为 75 USDC，可用为 125 USDC。用订单和路由预留 ID 处理重复回执，在同一事务中校验终态与已释放额度。

</details>
