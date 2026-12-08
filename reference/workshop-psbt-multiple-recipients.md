# 同一笔 PSBT 含两位收款人时怎样复查

[回到对应课程](../course/01-blockchain/10-bitcoin-psbt.md)

## 练习数据

输入 80,000 sat，计划分别给 A 35,000 和 B 30,000，另有自己的找零 13,800。

## 交付

复算总支付和费用。

<details>
<summary>参考解法</summary>

对外支付 65,000 sat，费用 1,200 sat。签名前逐个核对两个收款地址与金额，确认找零归属。

</details>
