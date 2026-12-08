# 在付款前检查授权签名的截止时间

[回到对应课程](../course/02-wallets/11-approval-review.md)

## 练习数据

练习付款使用 EIP-2612。授权截止时间为 15:00 UTC。商户服务在 15:01 准备提交签名，此前这份签名从未上链。

## 交付

判断原签名能否生效，并列出重新签署前要读取的状态。

<details>
<summary>参考解法</summary>

签名已超过截止时间，提交后 `permit` 会失败。重新读取目标链的 token 合约、持有者 nonce、spender 和所需金额，再由用户确认新的截止时间和授权范围。

</details>
