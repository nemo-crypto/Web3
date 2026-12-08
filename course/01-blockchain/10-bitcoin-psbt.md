# Bitcoin PSBT · 多人交易如何从草稿走到广播

[课程首页](../../README.md) · [本阶段](README.md)

> **学完能做到**：识别输入、输出、找零、手续费和签名完成度。

## 先看一个场景

工作室的 Bitcoin 金库由多人保管。经办人准备交易草稿，审批者在不同设备上核对交易并贡献签名。经办人不能仅凭某个人返回了文件就认为已经可以花费资金。

## 理解四个对象

| 对象 | 问什么 |
| --- | --- |
| 待花费输入 | 哪些 UTXO 要被整体花费，脚本的条件是什么 |
| 计划输出 | 每位接收方拿到多少，哪一个输出是找零 |
| 部分签名交易 | 有没有提供各签名端核对交易所需的信息 |
| 最终交易 | 满足授权规则后才生成可广播的交易 |

PSBT 是部分签名 Bitcoin 交易的标准化交换格式。多个角色可以按需组合准备、签名、合并和最终化步骤。收到部分签名时，先比较交易主体与预期草稿，再核对哪些输入仍缺签名。

## 样例验算

模拟输入为 100,000 和 50,000 sats，目标输出 120,000 sats，找零 28,500 sats。输入减全部输出后的手续费是 1,500 sats。手续费率仍需结合交易虚拟字节大小计算。保管端应独立确认找零确实由预期金库控制。


[动手练习 · 离线签名前，怎样核对一笔练习 PSBT 的找零](../../reference/workshop-psbt-output-check.md)


[动手练习 · PSBT 签署前怎样复算费率](../../reference/workshop-psbt-fee-rate-review.md)


[动手练习 · 选择不创建小额找零时如何复核费用](../../reference/workshop-psbt-dust-option.md)


[动手练习 · 同一笔 PSBT 含两位收款人时怎样复查](../../reference/workshop-psbt-multiple-recipients.md)


[动手练习 · 两版 PSBT 的手续费变化来自哪里](../../reference/workshop-psbt-fee-change-policy.md)


[动手练习 · 收款金额很小时怎样看手续费占比](../../reference/workshop-psbt-fee-share-review.md)


[动手练习 · 签署后发现虚拟大小变化，怎样复核实际费率](../../reference/workshop-psbt-expected-weight-recalc.md)


[动手练习 · 输出排序变化后如何核对原支付意图](../../reference/workshop-psbt-output-order-review.md)


[动手练习 · 从 PSBT 输出还原实际付款和找零](../../reference/workshop-psbt-payment-output-sum.md)


[动手练习 · 签名完成后复算 Bitcoin 费率](../../reference/workshop-psbt-final-vsize-review.md)


[动手练习 · 签名前核对两个输入的输出索引](../../reference/workshop-psbt-input-outpoint-review.md)

## 自测

某审批方回传 PSBT，为什么还要再次检查接收方和找零？

<details>
<summary>查看参考答案</summary>

签名审批应围绕已核对的交易计划。合并前核对输入和所有输出，并检查签名覆盖范围和完成情况，避免把另外一份草稿误认为本次计划。

</details>

[BIP-174 PSBT 规范](https://github.com/bitcoin/bips/blob/master/bip-0174.mediawiki)

---

[上一课 · 区块浏览器 · 用五步读懂一条交易](09-read-an-explorer.md) · [下一课 · Gas 报价与费用上限 · 给交易页一个可解释的数字](11-fee-estimates-and-limits.md)
