# 核对转账后的委托票权变化

[回到对应课程](../course/08-applications/15-governance-vote-delegation.md)

## 练习数据

练习治理代币使用实时委托检查点。A 有 100 枚并委托给 D，B 有 20 枚并自委托。A 转给 B 35 枚后创建治理快照。

## 交付

计算快照里 D 与 B 分别有多少票权，假设无其他委托。

<details>
<summary>参考解法</summary>

D 的票权降为 65，B 的票权升为 55，总权重仍为 120。查询治理快照所在时点的检查点票权。

</details>
