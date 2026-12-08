# 多签换人后怎样复查待执行提案

[回到对应课程](../course/02-wallets/09-multisig-and-session-keys.md)

## 练习数据

旧配置是 A、B、C 三名签名人，阈值为 2。提案已有 A、B 签名。钱包随后用 D 替换 B，阈值仍为 2。

## 交付

按当前配置判断达标与否，并列出复查步骤。

<details>
<summary>参考解法</summary>

只剩 A 符合当前名单。先检查合约当前 nonce 是否仍与提案匹配，复核链、钱包地址、调用目标和参数。若旧 nonce 已消费则重新建案，再收集当前签名人的有效签名。

</details>
