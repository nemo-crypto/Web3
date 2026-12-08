# 怎样用回执核对一次合约部署

[回到对应课程](../course/01-blockchain/09-read-an-explorer.md)

## 练习数据

一笔成功交易的 To 字段为空，回执的 contractAddress 为 C。前端配置准备使用另一个地址 D。

## 交付

列出验证部署及更新配置的步骤。

<details>
<summary>参考解法</summary>

核对链 ID、部署交易和回执里的 C。用同一网络读取 C 的代码和已知只读接口，对照发布清单。D 需有独立部署记录才能用于当前环境。

</details>
