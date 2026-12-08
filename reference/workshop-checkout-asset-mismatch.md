# 地址与金额相同但资产不符时怎么处理

[回到对应课程](../course/10-projects/07-project-build-checkout.md)

## 练习数据

账单要求合约 X 的 25 USDC。接收地址收到名为 USDC 的 25 单位，但来自合约 Y。

## 交付

确定订单状态和人工核对依据。

<details>
<summary>参考解法</summary>

订单继续等待有效付款，另记一条资产不符的异常。用链、合约、交易和日志位置保留证据，再按业务规则处理。

</details>
