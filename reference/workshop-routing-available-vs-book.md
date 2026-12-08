# 账面余额够用时为什么还不能安排出款

[回到对应课程](../course/05-payments/14-payment-routing-capacity.md)

## 练习数据

通道账面有 150，其中 30 冻结、50 已预留。新申请为 80。

## 交付

计算可用额度和应返回的状态。

<details>
<summary>参考解法</summary>

可用为 150−30−50=70。新申请超过当前额度，可等待已有预留释放或按规则换通道。

</details>
