# 同一款钱包怎样向用户解释三条链的交易费用

[回到对应课程](../course/01-blockchain/06-btc-eth-sol.md)

## 练习数据

用户在比特币钱包看到 sat/vB，在以太坊钱包看到 gwei，在 Solana 钱包看到 lamports。三个数字都出现在发送确认页。

## 交付

写出每个数字表示的单位，并列出确认页应给出的最终费用字段。

<details>
<summary>参考解法</summary>

sat/vB 是比特币费率，要乘交易虚拟大小。gwei 可用于表达以太坊每单位 gas 的价格，要结合 gas 用量及链上费用规则。lamports 是 SOL 最小单位，Solana 费用估算可直接以该单位呈现。确认页同时展示使用的链、原生币总费用和估算时点。

</details>
