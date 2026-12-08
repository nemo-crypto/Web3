# Gas 报价与费用上限 · 给交易页一个可解释的数字

[课程首页](../../README.md) · [本阶段](README.md)

> **学完能做到**：区分 gas limit、预估费用、费用上限和回执实际花费。

## 先看一个场景

页面报价「约 0.002 ETH」，钱包确认时却显示「最高可达 0.004 ETH」。用户想知道哪一个会扣，交易排队后报价是否会变。

## 三次读数

| 时点 | 核对字段 | 模拟数值 |
| --- | --- | --- |
| 预估 | 模拟消耗与预估每单位价格 | 64,000 Gas × 25 gwei = 0.0016 ETH |
| 签名前 | gas limit 和单位费上限 | 80,000 × 50 gwei = 0.004 ETH |
| 得到回执后 | gasUsed 和 effectiveGasPrice | 63,200 × 24 gwei = 0.0015168 ETH |

对于 EIP-1559 类型交易，支付的单位费用受 base fee、优先费与总费上限约束。Gas 估算依赖当前状态；如果依赖的池、权限或余额在签名后发生变化，实际执行仍可能失败。Rollup 页面还应确认是否存在另计的数据、发布或服务费用。

## 动手练习

在交易界面写出「预计」「最多」「实际」三套文案。再模拟一笔回退交易，把费用消耗和业务失败分开说明，保留查看回执的入口。


[动手练习 · 从手续费上限算到实际支出](../../reference/workshop-fee-budget.md)


[动手练习 · 交易费用预估增加后怎样对照用户授权](../../reference/workshop-fee-estimate-headroom.md)


[动手练习 · 用回执区分费用上限和实际扣费](../../reference/workshop-fee-cap-vs-receipt.md)


[动手练习 · 如何从 EIP-1559 参数复算有效单价](../../reference/workshop-fee-base-priority-cap.md)


[动手练习 · 提高 gas 上限后实际费用怎么核对](../../reference/workshop-fee-unused-gas.md)


[动手练习 · gas 用量一样时为何两笔扣费不同](../../reference/workshop-fee-receipt-different-prices.md)


[动手练习 · 费用上限低于当前 base fee 时如何解释等待](../../reference/workshop-fee-1559-limit-inclusion.md)


[动手练习 · 授权预算为何同时包含转账额和执行费](../../reference/workshop-fee-declared-and-actual-budget.md)


[动手练习 · 批量测试怎样用两条回执复算网络费](../../reference/workshop-fee-total-from-receipts.md)


[动手练习 · 回执单价用 wei 时怎样换算成 ETH](../../reference/workshop-receipt-fee-unit-conversion.md)


[动手练习 · 区分 EIP-1559 手续费上限与实际扣费](../../reference/workshop-fee-1559-max-reserve.md)


[动手练习 · 基础费超过上限时判断交易是否可打包](../../reference/workshop-fee-1559-base-above-cap.md)

## 自测

Gas limit 为 80,000，是否一定按 80,000 收费？

<details>
<summary>查看参考答案</summary>

用实际消耗与有效单价核对回执。Gas limit 表示执行可使用的上限。准备签名时可用上限估计，而账务以实际发生的费用为基础。

</details>

[EIP-1559 费用市场](https://eips.ethereum.org/EIPS/eip-1559)

---

[上一课 · Bitcoin PSBT · 多人交易如何从草稿走到广播](10-bitcoin-psbt.md) · [下一阶段 · 钱包、身份与签名](../02-wallets/README.md)
