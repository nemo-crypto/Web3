# 订单何时达到六次确认

[回到对应课程](../course/01-blockchain/05-consensus-finality.md)

## 练习数据

交易在第 120 块打包，当前链头为 124，入块计作第一次确认。

## 交付

算出当前确认数和最早放行高度。

<details>
<summary>参考解法</summary>

目前 5 次，链头到 125 时有 6 次。放行时还要核对该交易仍位于规范链且到账数据匹配。

</details>
