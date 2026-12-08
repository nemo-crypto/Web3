# 批量测试怎样用两条回执复算网络费

[回到对应课程](../course/01-blockchain/11-fee-estimates-and-limits.md)

## 练习数据

两条 EVM 交易分别使用 21,000 与 42,000 gas，有效单价分别为 20 与 25 gwei。

## 交付

算出两笔费用及总费用。

<details>
<summary>参考解法</summary>

两笔分别为 0.00042 与 0.00105 ETH，合计 0.00147 ETH。保存每笔回执的用量与有效单价，其他费用字段按网络定义另行核对。

</details>
