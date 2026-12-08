# 授权确认后切换待购买的资产需要复查什么

[回到对应课程](../course/02-wallets/03-signatures-approvals.md)

## 练习数据

已确认给相同 spender 的 X 代币授权，用户将支付资产改成 Y。

## 交付

给出两个授权各自的状态。

<details>
<summary>参考解法</summary>

X 的授权独立保留。读取 Y 的额度和余额，按 Y 的合约、当前链和实际消费方判断是否需要新授权。

</details>
