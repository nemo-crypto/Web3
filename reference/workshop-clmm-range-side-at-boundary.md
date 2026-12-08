# 根据价格区间判断仓位是否活跃

[回到对应课程](../course/06-defi/07-concentrated-liquidity.md)

## 练习数据

练习池采用 `[lower, upper)` 的 tick 区间，仓位区间是 `[100, 200)`。先后观察到 tick 99、100、199、200 各一次，四次都发生新的交易。

## 交付

划分哪些 tick 内仓位处于活跃状态。

<details>
<summary>参考解法</summary>

100 与 199 在区间内，99 与 200 在区间外。计算历史费用时应使用实际跨 tick 的成交和合约费用增长记录。

</details>
