# 怎样判断两条通知是否属于同一业务事件

[回到对应课程](../course/03-development/13-webhook-delivery.md)

## 练习数据

两条投递日志的尝试 ID 不同，但业务事件 ID 都是 E1。处理结果都返回成功。

## 交付

给出投递和订单两个层面的核对。

<details>
<summary>参考解法</summary>

日志保留两次投递尝试，并用 E1 关联。订单只保留一次由 E1 触发的状态更新，重复响应可返回已处理结果。

</details>
