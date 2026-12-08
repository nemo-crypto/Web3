# 怎样对三条转账记录验收总量守恒

[回到对应课程](../course/03-development/02-solidity-testing.md)

## 练习数据

三账户初始余额为 A=12、B=0、C=0。A 转给 B 5，B 转给 C 2，C 转回 A 1，不收费。

## 交付

计算终态并给出事件检查。

<details>
<summary>参考解法</summary>

A=8，B=3，C=1，总量仍为 12。按顺序验证每条事件的发送方、接收方、数量以及最终余额。

</details>
