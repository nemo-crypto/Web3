# 读取函数返回整数时如何验收展示

[回到对应课程](../course/03-development/01-evm-and-contracts.md)

## 练习数据

读取接口返回原始整数 12500，ABI 返回类型是 uint256，业务配置精度为 3。

## 交付

计算展示值并写出配置核验项。

<details>
<summary>参考解法</summary>

显示 12.5。ABI 只说明数值类型，另外核对该读数的业务精度、地址、链和块高。

</details>
