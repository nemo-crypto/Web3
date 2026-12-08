# 换收款入口后还需要重新授权吗

[回到对应课程](../course/02-wallets/03-signatures-approvals.md)

## 练习数据

用户给代币 T 的 spender A 授权 100。新的结账入口由 spender B 调用。另一个网络也部署了同名代币。

## 交付

说明用哪组字段查询额度，判断旧授权能否复用。

<details>
<summary>参考解法</summary>

对当前链的代币合约读取 allowance(owner, B)。授权绑定 owner 和 spender，A 的额度不会自动转给 B，另一条链的读数也不能混用。按实际消费额度展示确认，记录读数所在区块。

</details>
