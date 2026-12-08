# 上次连接结果晚于新请求时如何恢复

[回到对应课程](../course/02-wallets/04-connect-wallet.md)

## 练习数据

用户取消了连接请求 A 并发起 B，钱包回调先返回 B 的账户，随后才返回 A 的账户。

## 交付

给出界面保留的会话及回归断言。

<details>
<summary>参考解法</summary>

按当前请求 ID 接受 B。迟到的 A 结果可以写入诊断日志，当前连接仍保持 B。

</details>
