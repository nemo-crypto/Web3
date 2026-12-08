# 签名完成后复算 Bitcoin 费率

[回到对应课程](../course/01-blockchain/10-bitcoin-psbt.md)

## 练习数据

PSBT 输入合计 120,000 sat，输出合计 118,800 sat。钱包预估为 180 vB，签名定稿后大小为 192 vB。

## 交付

计算最终费用和费率，并与钱包预估比较。

<details>
<summary>参考解法</summary>

手续费一直为 1,200 sat。预估费率约 6.67 sat/vB，定稿费率为 6.25 sat/vB。依据定稿交易的虚拟大小判断是否符合广播条件。

</details>
