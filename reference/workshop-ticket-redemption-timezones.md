# 线上和现场核销记录的时区怎样对齐

[回到对应课程](../course/08-applications/13-ticketing-and-redemption.md)

## 练习数据

活动方记录入场为 12:50 UTC，现场设备为 UTC+8，显示 20:50。

## 交付

说明两者是否一致，以及排查重复时怎样保存时间。

<details>
<summary>参考解法</summary>

它们表示同一时刻。数据库用统一时区记录，界面按现场时区显示，并保留活动编号及核销凭据定位同一次入场。

</details>
