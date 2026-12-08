# 取消一种资产的授权后怎样检查其他额度

[回到对应课程](../course/02-wallets/11-approval-review.md)

## 练习数据

同一个 spender 可使用代币 X 的 30 单位及代币 Y 的 50 单位。用户只提交并确认 X 的撤销。

## 交付

写出两项预期额度和可复核字段。

<details>
<summary>参考解法</summary>

X 为 0，Y 仍为 50。按链、代币合约、owner、spender 分开读，保留撤销回执和最新读数所在区块。

</details>
