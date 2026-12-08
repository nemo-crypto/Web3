# 把 UserOperation 和打包交易分别记账

[回到对应课程](../course/02-wallets/07-account-abstraction.md)

## 练习数据

同一笔打包交易 T 包含用户操作 U1 和 U2。链上入口点事件报告 U1 成功、U2 失败，打包交易本身成功。

## 交付

给出两个订单的状态和跟踪字段。

<details>
<summary>参考解法</summary>

U1 按对应事件和业务结果标记成功。U2 记录操作失败及可用原因，并保留同一打包交易 T 的关联。使用链、入口点与 UserOperation 哈希作为操作跟踪键。

</details>
