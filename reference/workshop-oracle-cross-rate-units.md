# 用两个报价换算第三个币对时如何验算

[回到对应课程](../course/03-development/06-oracles.md)

## 练习数据

一个报价是每 A 值 4 USD，另一个是每 B 值 2 USD，两个报价都通过同步检查。

## 交付

算出每 A 的参考 B 数量。

<details>
<summary>参考解法</summary>

4 USD/A 除以 2 USD/B 得 2 B/A。记录两份来源和快照，成交报价另按实际场所的费率及深度计算。

</details>
