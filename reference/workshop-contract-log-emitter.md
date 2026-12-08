# 调用地址和事件发出地址不同时怎样核对

[回到对应课程](../course/03-development/03-ethers-sdk.md)

## 练习数据

用户调用路由 R。回执中的 Transfer 来自代币 T，另一条同名日志来自 U。

## 交付

说明该如何为 T 的转账定位记录。

<details>
<summary>参考解法</summary>

按预期代币 T 的地址和事件定义解码，核对付款方向和金额。路由地址用于解释顶层调用，事件发出者用于筛选实际转账。

</details>
