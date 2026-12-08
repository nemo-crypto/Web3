# 整数分摊的余数应如何写断言

[回到对应课程](../course/03-development/02-solidity-testing.md)

## 练习数据

教学函数把 11 个最小单位平均分成三份，约定剩余部分保留在合约。

## 交付

写出每份、余数及守恒断言。

<details>
<summary>参考解法</summary>

每份为 3，余数为 2。断言三个接收者各增加 3，账户保留 2，总量仍为 11。

</details>
