# 两种包装资产的赎回入口怎样区分

[回到对应课程](../course/04-scaling/13-canonical-and-wrapped-assets.md)

## 练习数据

钱包持有 X 和 Y 各 5 单位，两者都标为包装 BTC，由不同协议发行。用户希望赎回 X。

## 交付

为确认页列出资产和路线字段。

<details>
<summary>参考解法</summary>

按链与合约定位 X，核对发行方指定的赎回入口、目标地址、预计费用和时间。Y 保留独立余额及其自己的赎回状态。

</details>
