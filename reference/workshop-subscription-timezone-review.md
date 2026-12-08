# 更换地区后如何核对订阅续费时间

[回到对应课程](../course/05-payments/11-subscriptions-and-invoices.md)

## 练习数据

订阅周期以 UTC 00:00 切换。用户所在地区为 UTC+8。

## 交付

换算周期开始时间并设计一条验收。

<details>
<summary>参考解法</summary>

当地为当天 08:00。保存服务端 UTC 边界，界面按用户时区展示。测试 07:59:59 和 08:00:00 分别属于不同周期。

</details>
