# 解析超时和名称没有地址时怎样分别提示

[回到对应课程](../course/02-wallets/12-ens-address-resolution.md)

## 练习数据

请求 A 成功返回没有目标地址，请求 B 因节点超时没有得到结果。

## 交付

给出两种提示与恢复动作。

<details>
<summary>参考解法</summary>

A 提示当前记录未设置地址，B 提示暂时无法核验并提供重试。两种状态都应等待可确认的目标地址后继续付款。

</details>
