# 给同名提案投票时怎样核对网络

[回到对应课程](../course/08-applications/02-dao-governance.md)

## 练习数据

链 A 和链 B 都存在编号 4 的提案，用户实际想投 A，钱包目前连接 B。

## 交付

列出确认条件和防止误投的测试。

<details>
<summary>参考解法</summary>

用链 ID、治理合约和提案编号识别提案。切换并重新读取 A 的当前状态后才能继续。测试在 B 上看到同编号提案不会启用 A 的投票提交。

</details>
