# 交易费用预估增加后怎样对照用户授权

[回到对应课程](../course/01-blockchain/11-fee-estimates-and-limits.md)

## 练习数据

两次估算使用相同的 50,000 gas。预估单价从 18 gwei 变为 24 gwei，产品要求超过 0.001 ETH 的估算重新确认。

## 交付

复算两次费用并判断当前动作。

<details>
<summary>参考解法</summary>

第一次为 0.0009 ETH，第二次为 0.0012 ETH。按题设，第二次超过确认门槛，应显示新估算并要求重新确认。最终费用使用回执的实际读数。

</details>
