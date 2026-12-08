# 一笔交易发出多条 Transfer 时如何核对账单

[回到对应课程](../course/01-blockchain/09-read-an-explorer.md)

## 练习数据

交易向商户发出两个代币事件。合约 X 转 5，合约 Y 转 10。两个代币都显示同一符号，订单指定 Y。

## 交付

写出应采信的到账额和事件索引。

<details>
<summary>参考解法</summary>

只按 Y 合约向指定地址的事件核对，得到 10。保存链、交易哈希、区块哈希和该日志的索引。

</details>
