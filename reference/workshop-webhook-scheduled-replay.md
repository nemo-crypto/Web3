# 手动重放已处理通知时怎样验收

[回到对应课程](../course/03-development/13-webhook-delivery.md)

## 练习数据

运维重放事件 E，接收方此前已完成订单更新并写入处理记录。

## 交付

写出两侧日志变化及应保持的业务结果。

<details>
<summary>参考解法</summary>

发送方增加一次投递尝试。接收方按 E 的标识返回既有结果，订单与履约记录均不再增加。

</details>
