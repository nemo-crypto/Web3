# 用已确认状态核对撤销授权的结果

[回到对应课程](../course/02-wallets/11-approval-review.md)

## 练习数据

持有者发出 `approve(spender, 0)`，钱包显示已提交。读链显示当前已确认额度仍为 50 USDC。

## 交付

给出已提交和已生效两个状态的判定依据。

<details>
<summary>参考解法</summary>

交易哈希代表撤销已提交。等待成功回执和所需确认后，再读取正确代币合约上的 `allowance(owner, spender)`。确认值为 0 时才显示该授权已撤销。

</details>
