# 为过期 Agent 订单释放预算预留

[回到对应课程](../course/09-frontier/04-agent-commerce.md)

## 练习数据

Agent 当日预算 15 USDC，已确认花费 4 USDC。订单 A 预留 3 USDC，订单 B 预留 5 USDC。A 已过期且确认没有提交中的付款，B 仍在途。

## 交付

计算释放 A 前后的可用预算，并说明如何处理重复过期事件。

<details>
<summary>参考解法</summary>

可用预算从 `15 − 4 − 3 − 5 = 3` 增至 6 USDC。按订单与预留 ID 原子更新一次，确认原预留仍是有效状态后再释放。

</details>
