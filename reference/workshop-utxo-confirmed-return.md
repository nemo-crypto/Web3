# 找零确认后怎样更新可用余额

[回到对应课程](../course/01-blockchain/03-accounts-utxo.md)

## 练习数据

交易花掉 30,000 sat，收款人为 18,000 sat，费为 600 sat。钱包另有未使用的 8,000 sat。

## 交付

计算找零确认前后的可用余额，题设只接受已确认输出。

<details>
<summary>参考解法</summary>

找零为 11,400 sat。确认前可用 8,000 sat，确认后为 19,400 sat。已经作为输入使用的旧输出不再计入。

</details>
