# 共识、分叉与最终性

[课程首页](../../README.md) · [本阶段](README.md)

> **学完能做到**：用不同确认层级设计账务入账规则。

## 先看一个场景

支付服务看见交易处于最新区块便开始履约，随后链头改变，这笔交易消失或尚未重新打包。订单需要能够回到待确认。

## 核心原理

共识让节点选择共同接受的历史。分叉可能导致短期历史变化；确认深度与最终性取决于具体协议。协议最终性和应用接受风险的时点应分开记录。

## 需要区分的概念

交易哈希用于追踪；区块哈希标识某段历史上的位置；区块高度表示顺序；最终性或安全标签需要按网络语义解释。

## 看一笔付款怎样被「确认」

小林付给商店一笔模拟付款。商店在高度 100 的区块 A 找到这条记录。稍后收到同一高度的区块 B，A 不再属于当前接受的历史，B 又没有这笔付款。此时商店撤回 A 对应的暂定入账，并继续跟踪付款是否重新出现。若交易稍后被收进高度 101 的区块 C，确认进度按 C 重新判断。

| 页面文案 | 目前能确认什么 |
| --- | --- |
| 等待确认 | 已看到交易或执行记录，尚未达到产品入账规则 |
| 重新确认中 | 原观察结果受到链重组影响，需要重新找回执 |
| 已入账 | 满足商店定义的确认规则，并有一条有效入账记录 |

**最终性**用来描述协议在什么条件下把某段历史视为最终。商店的发货条件是业务规则。两种条件应分别保存，方便解释为什么浏览器已经看到交易，订单还显示等待。

## 动手练习

设计 observed、confirmed、finalized 状态。保存区块哈希与高度，处理重组时先撤回暂定记录再重放已有事件。


[动手练习 · 区块确认数到了，订单为什么还在等待](../../reference/workshop-confirmation-lag.md)


[动手练习 · 节点切换后如何处理落后的确认读数](../../reference/workshop-finality-height-reset.md)


[动手练习 · 订单何时达到六次确认](../../reference/workshop-finality-required-depth.md)


[动手练习 · 订单等待时间怎样区分两个阶段](../../reference/workshop-confirmation-report-time.md)


[动手练习 · 同一批订单为什么在不同时间放行](../../reference/workshop-confirmations-mixed-batch-depth.md)


[动手练习 · 最终确认高度已到时怎样处理缺失的回执](../../reference/workshop-finality-receipt-missing.md)


[动手练习 · 批次提交交易已入块时怎样评估确认条件](../../reference/workshop-confirmation-actual-batch.md)


[动手练习 · 跨越最终确认边界时如何划分索引进度](../../reference/workshop-finality-readmodel-checkpoint.md)


[动手练习 · 重组后重新计算交易确认次数](../../reference/workshop-consensus-branch-confirmation-reset.md)

## 自测

区块高度相同，可以认为记录是同一个区块吗？

<details>
<summary>查看参考答案</summary>

要比较区块哈希及其父链。发生重组时，相同高度可能对应不同区块。

</details>

## 延伸阅读

- [Ethereum PoS 文档](https://ethereum.org/developers/docs/consensus-mechanisms/pos/)
- [Bitcoin 交易指南](https://developer.bitcoin.org/devguide/transactions.html)

---

[上一课 · Layer 1 与结算](04-layer-1.md) · [下一课 · Bitcoin、Ethereum 与 Solana](06-btc-eth-sol.md)
