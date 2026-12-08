# 为什么外层交易金额为零仍可能收到代币

[回到对应课程](../course/01-blockchain/09-read-an-explorer.md)

## 练习数据

已成功执行的交易外层原生币 `value=0`。回执包含商户白名单 USDC 合约的 `Transfer`，`to` 为订单地址，原始金额为 `7250000`。该代币有 6 位小数。

## 交付

计算到账金额，并列出入账时要保存的链上证据。

<details>
<summary>参考解法</summary>

实际收到 7.25 USDC。存储 chain ID、代币合约、交易哈希、log index、目标地址和原始金额，达到业务确认门槛后入账。

</details>
