# 价格源币对反向时如何换算

[回到对应课程](../course/03-development/06-oracles.md)

## 练习数据

数据源给出 2.50 USD/A，另一个接口需要 A/USD。

## 交付

求反向价格并说明零值处理。

<details>
<summary>参考解法</summary>

反向价格为 0.4 A/USD。输入价格为零时标记无有效读数，避免求倒数。

</details>
