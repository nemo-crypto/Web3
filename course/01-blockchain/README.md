# 区块链与交易基础

[课程首页](../../README.md) · [所有阶段](../README.md)

从区块浏览器开始追踪一笔交易，再比较 Bitcoin、Ethereum 和 Solana 的账本、费用与确认规则。

**适合** 初学者

**阶段验收** 能追踪一笔示例转账，解释地址、Gas、回执和最终性。

## 第一次读这个阶段

1. [公链与区块浏览器](01-public-blockchains.md)
2. [交易回执、Gas 与失败](07-transaction-lifecycle.md)
3. [区块浏览器 · 用五步读懂一条交易](09-read-an-explorer.md)

## 按问题选读

- **查一笔转账是否执行、何时入账**　[交易回执、Gas 与失败](07-transaction-lifecycle.md) → [区块浏览器 · 用五步读懂一条交易](09-read-an-explorer.md)
- **比较各链的账本和确认规则**　[账户模型、UTXO 与状态](03-accounts-utxo.md) → [共识、分叉与最终性](05-consensus-finality.md) → [Bitcoin、Ethereum 与 Solana](06-btc-eth-sol.md)

## 课程目录

| 课程 | 学习成果 |
| --- | --- |
| [公链与区块浏览器](01-public-blockchains.md) | 用区块浏览器跟踪一笔公开交易，说明节点做了什么以及交易何时可以确认。 |
| [哈希、签名与 Merkle 证明](02-hash-signatures-merkle.md) | 用文件摘要、钱包消息和交易的包含证明，辨认哈希、签名与 Merkle 证明各自提供的证据。 |
| [账户模型、UTXO 与状态](03-accounts-utxo.md) | 对照 Bitcoin 找零和 EVM 余额变化，画出两种账本模型如何记录同一笔付款。 |
| [Layer 1 与结算](04-layer-1.md) | 用一笔链上交易串起执行、共识、结算和数据可用性，再看扩容把工作移到了哪里。 |
| [共识、分叉与最终性](05-consensus-finality.md) | 根据区块确认与重组风险，给账单定义检测到付款、确认到账和业务交付的门槛。 |
| [Bitcoin、Ethereum 与 Solana](06-btc-eth-sol.md) | 用账户模型、费用、最终性与工具生态比较 Bitcoin、Ethereum 和 Solana。 |
| [交易回执、Gas 与失败](07-transaction-lifecycle.md) | 从提交记录、成功或失败的回执和实际 Gas 支出，判断一笔转账走到了哪一步。 |
| [Bitcoin 支付通道与 Lightning](08-bitcoin-lightning.md) | 用付款通道的容量和方向余额分析 Lightning 路由，并定位链上结算发生在哪一步。 |
| [区块浏览器 · 用五步读懂一条交易](09-read-an-explorer.md) | 拿到交易哈希后，核对网络、回执、日志与确认深度，整理可交给客服的证据。 |
| [Bitcoin PSBT · 多人交易如何从草稿走到广播](10-bitcoin-psbt.md) | 读一份 Bitcoin PSBT 草稿，检查输入、收款、找零、手续费和仍缺少的签名。 |
| [Gas 报价与费用上限 · 给交易页一个可解释的数字](11-fee-estimates-and-limits.md) | 拆开 Gas 限额、预估支出和实际扣费，给交易确认页设计可核对的费用展示。 |
