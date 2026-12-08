# 交易完成后怎样核对剩余额度

[回到对应课程](../course/02-wallets/11-approval-review.md)

## 练习数据

普通有限授权起始 80，授权合约成功消费 35。题设按消费额减少额度。

## 交付

给出剩余额度并写出核对方法。

<details>
<summary>参考解法</summary>

预期剩余 45。用同一条链的代币、所有者和 spender 读取确认后的额度，保留区块和交易哈希。

</details>
