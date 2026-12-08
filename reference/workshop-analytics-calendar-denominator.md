# 按自然日计算链上产品的次日留存

[回到对应课程](../course/03-development/11-onchain-analytics.md)

## 练习数据

UTC 周一首次活跃地址为 A、B、C、D。周二活跃地址为 B、D、E。活跃定义为本应用成功确认的交易。

## 交付

计算周一 cohort 次日留存，并说明跨午夜去重方法。

<details>
<summary>参考解法</summary>

回访交集为 B、D，分母为周一首批 4 个地址，次日留存为 50%。按确认时间切 UTC 日期，在每日与 cohort 内分别去重。

</details>
