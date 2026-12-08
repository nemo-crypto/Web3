# 并发请求时为 Agent 支出预留额度

[回到对应课程](../course/09-frontier/04-agent-commerce.md)

## 练习数据

Agent 今日预算 20 USDC，已确认消费 8 USDC，在途预留 7 USDC，新请求需要预留 6 USDC。

## 交付

判断是否能提交，描述在途支付完成或失败后的余额更新。

<details>
<summary>参考解法</summary>

当前可用为 5 USDC，新请求暂时无法提交。服务用原子检查管理额度。付款确认时把相应预留转为已花费，明确失败时释放预留，再按新余额判断。

</details>
