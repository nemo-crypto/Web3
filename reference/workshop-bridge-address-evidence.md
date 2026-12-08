# 跨链客服怎样核对目标地址

[回到对应课程](../course/04-scaling/11-cross-chain-support.md)

## 练习数据

源端发送者为 A，目标端预计收款人为 B，用户发来地址 A 在目标链的活动页面。

## 交付

列出优先核对的字段。

<details>
<summary>参考解法</summary>

使用源链交易和消息 ID 查询目标执行，核对目标链、资产及 B 的到账。发送者和目标收款地址分开记录。

</details>
