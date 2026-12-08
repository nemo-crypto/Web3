# 批次总额相同为什么还要逐行对账

[回到对应课程](../course/05-payments/10-batch-payouts.md)

## 练习数据

原计划 A 收 8、B 收 12，结果 A 收 9、B 收 11。总额同为 20。

## 交付

计算各行差异并给出批次状态。

<details>
<summary>参考解法</summary>

A 多 1，B 少 1。批次总额匹配，但行级存在异常。按收款地址和原计划逐行保留差异。

</details>
