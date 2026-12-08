# 退款确认通知重发时怎样验收订单状态

[回到对应课程](../course/10-projects/07-project-build-checkout.md)

## 练习数据

订单已付款 24，之后确认一次 6 的退款，同一事件再送达两次。

## 交付

写出报表净额和重放断言。

<details>
<summary>参考解法</summary>

净收为 18，退款总额为 6。三次通知关联同一退款事件，最终只生成一条有效退款分录。

</details>
