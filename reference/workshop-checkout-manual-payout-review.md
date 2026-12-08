# 退款金额与原付款超出时如何验证

[回到对应课程](../course/10-projects/07-project-build-checkout.md)

## 练习数据

原订单收 45 USDC，一笔 20 的退款已确认，新申请退款 26。规则禁止超过实付。

## 交付

算剩余可退并给出验收。

<details>
<summary>参考解法</summary>

最多再退 25。26 超限，应保留原付款和退款状态。测试重复处理旧退款不会改变剩余可退额度。

</details>
