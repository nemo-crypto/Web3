# 提高 gas 上限后实际费用怎么核对

[回到对应课程](../course/01-blockchain/11-fee-estimates-and-limits.md)

## 练习数据

两次模拟执行都用 42,000 gas，有效单价均为 20 gwei。第一笔上限 60,000，第二笔 90,000。

## 交付

比较实际费用和以相同单价估计的预算。

<details>
<summary>参考解法</summary>

两笔实际都付 0.00084 ETH。按该单价预留分别为 0.0012 和 0.0018 ETH。费率也设有上限时，应使用实际授权上限分别核对可用余额。

</details>
