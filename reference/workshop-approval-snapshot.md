# 复核已用过的代币授权

[回到对应课程](../course/02-wallets/11-approval-review.md)

## 练习数据

区块 100 的历史日志显示钱包 W 允许合约 S 使用 100 USDC。区块 104 的链上读数显示 `allowance(W, S)` 等于 25 USDC，同一个钱包给合约 P 的 allowance 等于 0。

## 交付

列出撤销页面该默认显示的两条结果。写出撤销 S 后如何检查结果。

<details>
<summary>参考解法</summary>

按同一网络、代币合约、所有者和 spender 查询当前额度。显示 S 有剩余 25、P 无剩余额度。用户为 S 提交撤销后，用新确认区块重新读取 `allowance(W, S)`，归零后更新状态。复测换链、拒签和只看到已广播哈希的情况。

</details>
