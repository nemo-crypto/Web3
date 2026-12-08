# 账户模型、UTXO 与状态

[课程首页](../../README.md) · [本阶段](README.md)

> **学完能做到**：看懂 Bitcoin 找零与 EVM 账户式转账。

## 先看一个场景

Alice 有一个面值 100 的未花费输出，要付 35，手续费 1。她构造收款输出 35 和找零输出 64，原输出被整体花费。

## 核心原理

UTXO 模型消费已存在输出并创建新输出，各输出有花费条件。账户模型以状态更新账户余额；EVM 交易使用发送账户的 nonce 表示执行顺序。

## 需要区分的概念

Bitcoin 查哪些输出尚未被消费；EVM 查账户或代币合约中的余额；Solana 账户模型还显式区分程序和数据账户。

## 把同一个找零案例画两次

| 项目 | UTXO 版 | 账户余额版 |
| --- | --- | --- |
| 付款前 | 一个值为 100 的未花费输出 | 小林余额为 100 |
| 付给对方 | 新建值为 35 的输出 | 小周余额加 35 |
| 付款后 | 原输出已花费，新建值为 64 的找零输出 | 小林余额扣 35 再扣 1，剩 64 |
| 手续费 | 输入 100 减输出合计 99，差额为 1 | 账本根据执行和费率规则扣除 1 |

两列的 100、35、1 都是假设的相同教学单位。UTXO 数量可能变化，钱包会汇总满足控制条件的未花费输出来显示余额。账户式模型下，原生币余额可按账户取得，代币余额通常要查对应合约的记录。

再想一种情况。你把同一个值为 100 的输出同时用于两笔交易。按规则，只能有一笔消费它。账户模型也需要限制重复执行，例如以太坊发送账户的 nonce 帮助区分不同交易顺序。

## 动手练习

在纸上画出花费前后的输出。再对比 EVM 的发送方扣除金额与手续费、接收方增加金额以及 nonce 更新。


[动手练习 · 用两笔 UTXO 算清付款、手续费和找零](../../reference/workshop-utxo-change-and-fee.md)


[动手练习 · 怎样比较两个 UTXO 选币方案](../../reference/workshop-utxo-input-selection.md)


[动手练习 · 未确认找零怎样计入可用余额](../../reference/workshop-utxo-payment-balance.md)


[动手练习 · 找零确认后怎样更新可用余额](../../reference/workshop-utxo-confirmed-return.md)


[动手练习 · 怎样将钱包显示的 BTC 统一为 sat 对账](../../reference/workshop-utxo-amount-units.md)


[动手练习 · 在途付款占用输入后怎么算可花余额](../../reference/workshop-utxo-pending-input-lock.md)


[动手练习 · 同一交易中的两个输出为什么要分开保存](../../reference/workshop-utxo-outpoint-identity.md)


[动手练习 · 怎样区分已确认余额与本地已占用余额](../../reference/workshop-confirmed-balance-pending-spend.md)


[动手练习 · 同一笔找零在两个确认策略下何时可花](../../reference/workshop-utxo-confirmed-change-policy.md)


[动手练习 · 两个收款输出中有一个低于钱包门槛怎么办](../../reference/workshop-utxo-recipient-dust-policy.md)


[动手练习 · 从未花费输出推导两次付款后的余额](../../reference/workshop-utxo-change-second-spend.md)


[动手练习 · 按区块高度计算矿工奖励的可花费条件](../../reference/workshop-utxo-maturity-at-height.md)


[动手练习 · 比较保留找零和提高矿工费的两种构造](../../reference/workshop-utxo-two-input-dust-policy.md)

## 自测

使用相同地址，能直接把 Bitcoin UTXO 式余额查询套到所有链吗？

<details>
<summary>查看参考答案</summary>

需要为每条链选择合适的模型与接口。代币余额通常来自合约或程序状态，原生资产也要确认所在链。

</details>

## 延伸阅读

- [Bitcoin 交易指南](https://developer.bitcoin.org/devguide/transactions.html)
- [Solana 核心概念](https://solana.com/docs/core)

---

[上一课 · 哈希、签名与 Merkle 证明](02-hash-signatures-merkle.md) · [下一课 · Layer 1 与结算](04-layer-1.md)
