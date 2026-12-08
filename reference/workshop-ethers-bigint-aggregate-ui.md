# 在前端保留高位代币余额精度

[回到对应课程](../course/03-development/03-ethers-sdk.md)

## 练习数据

两条链分别返回同一口径 USDC 余额 `9007199254740993n` 与 `7n`，精度都为 6。

## 交付

给出整数合计和格式化结果，并描述类型选择。

<details>
<summary>参考解法</summary>

用 bigint 求和得到 `9007199254741000n`，用 `formatUnits(total, 6)` 显示 `9007199254.741`。传输时可使用十进制整数字符串，避免用 JS Number 接收原始值。

</details>
