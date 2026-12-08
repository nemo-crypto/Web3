# 提现状态工单怎样还原三次操作

[回到对应课程](../course/04-scaling/10-rollup-withdrawal-operation.md)

## 练习数据

用户提供 L2 发起交易、证明交易和 L1 领取交易，三笔均已执行成功。

## 交付

列出业务完成前的交叉验证。

<details>
<summary>参考解法</summary>

逐步按提现标识对齐三笔记录，检查相关网络、目标地址、资产数量和实际领取记录。最后按确认规则标记到账。

</details>
