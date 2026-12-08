# 批次交易成功时怎样复核单个 UserOperation

[回到对应课程](../course/02-wallets/07-account-abstraction.md)

## 练习数据

包含两个操作的交易执行成功。操作 A 的执行标记成功，操作 B 的执行标记失败。

## 交付

给出两个操作状态和应保留的证据。

<details>
<summary>参考解法</summary>

A 可继续按业务事件检查，B 显示操作执行失败。分别保存操作哈希、包含交易和各自的执行标记。

</details>
