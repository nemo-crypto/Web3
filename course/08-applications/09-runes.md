<a id="top"></a>

# 符文 Runes：基于比特币 UTXO 的同质化代币规则

[课程首页](../../README.md) · [本阶段](README.md)

> **学习目标**：理解 Runes 的发行、铸造和转移，区分 Runes、铭文、BRC-20 与 THORChain 的 RUNE。
>
> **建议先读**：[铭文](08-inscriptions.md)。

## 先看一个场景

一笔 Bitcoin 交易里的输出除了 BTC 金额，还可被 Runes 索引解释为代币分配。

**读完试一试**

把 UTXO、分配规则和基础地址余额拆开解释。

<details>
<summary>展开本篇目录</summary>

- [1. 先区分两个容易混淆的名字](#section-1)
- [2. Runes 把什么记录在哪里](#section-2)
- [3. 三种核心操作](#section-3)
- [4. UTXO 分配的手算例子](#section-4)
- [5. 与 BRC-20、铭文比较](#section-5)
- [6. THORChain 的 RUNE 是什么](#section-6)
- [7. 钱包与索引器需要检查什么](#section-7)
- [8. 自测与参考答案](#section-8)
- [9. 延伸阅读](#section-9)

</details>

---


<a id="section-1"></a>

## 1. 先区分两个容易混淆的名字

Bitcoin **Runes** 是围绕比特币 UTXO 设计的同质化代币协议；**RUNE** 是 THORChain 生态中的资产符号。中文都可能出现“符文”译法，但两者不是同一个协议或代币。

原稿主要讲 THORChain，本篇按与铭文相邻的学习语境解释 Bitcoin Runes，并在后文保留 THORChain 的区别说明。

<a id="section-2"></a>

## 2. Runes 把什么记录在哪里

Runes 使用比特币交易中的协议消息（常称 runestone）表达相关操作，消息承载于特定格式的 `OP_RETURN` 输出。代币余额按规则关联到 UTXO，由兼容索引器解析与跟踪。

比特币节点验证基础交易是否符合共识规则；Runes 索引器进一步解释代币语义。不能把所有代币规则都说成 Bitcoin Core 原生验证的智能合约逻辑。

<a id="section-3"></a>

## 3. 三种核心操作

| 操作 | 常用名称 | 作用 |
| --- | --- | --- |
| 创建代币定义 | Etching | 定义符文及允许的参数 |
| 按条款领取新增量 | Minting | 在允许窗口和条件内铸造 |
| 分配至交易输出 | Transfer / Edicts | 指定输入余额怎样分配 |

符文可有 divisibility 等参数，影响显示精度；铸造条件由发行规则决定。名称、展示符号与协议内部标识也不能混为一谈，资产核对应使用协议标识与实际交易。

<a id="section-4"></a>

## 4. UTXO 分配的手算例子

假设一个可花费输出里按索引规则记有 100 单位某符文，用户想发送 30 单位，并保留 70 单位。

构造新交易时，要同时安排 BTC 的手续费与找零，以及符文的输出分配。正确结果可以是输出 A 得到 30、输出 B 得到 70；BTC 数量与符文数量属于两套不同计量，不能相互代替。

如果未显式分配，可能按协议默认规则处理；某些格式错误会形成 cenotaph，相关符文可能被销毁。不能依靠普通 BTC 转账钱包“猜测”资产应去哪里。

<a id="section-5"></a>

## 5. 与 BRC-20、铭文比较

| 维度 | Ordinals 铭文 | BRC-20 | Runes |
| --- | --- | --- | --- |
| 主要用途 | 内容与特定聪关联 | 通过铭文规则表达同质化代币 | 基于 UTXO 分配同质化代币 |
| 数据组织 | 铭文封装内容 | 特定格式文本铭文 | Runestone 消息 |
| 状态解释 | Ordinal 与铭文索引 | BRC-20 索引规则 | Runes 索引规则 |
| 操作注意 | 聪的转移与 UTXO 选择 | 有效操作与转移流程 | 输出分配、消息有效性 |

这些都是协议层的区别，不等于对某类资产价值的排序。手续费、钱包兼容和市场深度仍要逐项考察。

<a id="section-6"></a>

## 6. THORChain 的 RUNE 是什么

THORChain 是另一套跨链流动性协议体系，RUNE 在其流动性与网络经济机制中发挥作用。它涉及原生资产跨链交换、节点和金库等机制，不是 Bitcoin Runes 的通用手续费代币。

不要因为浏览器或交易所展示了“RUNE”就认为它能管理所有符文。操作前核对网络、资产标识和产品文档，比只看中文名称可靠。

<a id="section-7"></a>

## 7. 钱包与索引器需要检查什么

开发者需要按明确协议版本解析消息，正确处理铸造条件、分配、烧毁和重组；钱包需要区分普通 UTXO 与包含符文的 UTXO。

显示余额时记录索引进度和数据来源。若两个服务显示不同，应检查所用区块高度、协议版本与交易解析，而不是立即认定链上余额被篡改。

<a id="section-8"></a>


[动手练习 · 怎样汇总钱包多个 UTXO 上的 Runes 余额](../../reference/workshop-rune-balance-utxo.md)

## 8. 自测与参考答案

**问题**：一个 UTXO 的 BTC 很少，是否说明里面的符文数量也少？

**答案**：不是。BTC 金额和协议解析出的符文数量没有这样的比例关系。

**练习**：为“发送 30、保留 70”的例子画出输入与输出，并单独标出 BTC 手续费从哪里支付。

<a id="section-9"></a>

## 9. 延伸阅读

- [跨链桥](../04-scaling/04-bridges.md)、[流动性池](../06-defi/02-liquidity-pools.md)。
- [Ordinals / Runes 文档](https://docs.ordinals.com/runes.html)、[THORChain 文档](https://docs.thorchain.org/)。

---

[← 返回学习导航](../../README.md) · [回到顶部](#top)

---

[上一课 · Bitcoin Ordinals 与铭文](08-inscriptions.md) · [下一课 · 代币供给、解锁与激励](10-tokenomics.md)
