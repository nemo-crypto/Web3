# 通知被限流后如何安排下一次投递

[回到对应课程](../course/03-development/13-webhook-delivery.md)

## 练习数据

事件 E 第一次得到 429，响应要求等待 30 秒。消费者尚未记录入账。

## 交付

设计重试时间和事件身份处理。

<details>
<summary>参考解法</summary>

等至少 30 秒再按投递策略重试，保留 E 的标识。消费者按该标识去重，投递尝试另记日志。

</details>
