# 治理委托 · 快照票权、委托人与执行结果

[课程首页](../../README.md) · [本阶段](README.md)

> **学完能做到**：读懂余额、已委托票权和提案执行的独立记录。

## 先看一个场景

用户在投票截止前买入治理代币，页面显示余额却没有这次提案的可用票权。治理按提案开始前的快照判定，规则也可能要求先完成委托。

## 区分三个时间点

1. 余额变动决定资产持有，参与投票取决于治理规则。
2. 委托更新改变票权如何被代表，记录委托目标和生效时点。
3. 提案快照锁定本次统计口径。达到门槛之后还需要排队与执行，查看真实链上效果。

| 观察项 | 业务问题 |
| --- | --- |
| 快照区块或时间点 | 票权从哪一刻读取 |
| 委托与再委托 | 谁可以投票，余额本身是否转移 |
| 法定人数和通过条件 | 未达到时怎样标记 |
| 提案动作与执行 | 投票通过后发生了哪项实际变更 |

## 动手练习

模拟在区块 50 委托 100 票、区块 52 提案快照、区块 56 增持 30 票。按「快照时读取票权」的假设，计算这次提案的可用票权与下一次快照可能读到的结果。再为投票通过但执行失败设计一条记录，保留执行回执与原提案条件。


[动手练习 · 治理提案的委托快照怎么核对](../../reference/workshop-delegation-snapshot.md)


[动手练习 · 投票期内余额变化怎样对照投票权](../../reference/workshop-dao-vote-history-recheck.md)


[动手练习 · 委托更改在快照之后怎样跟踪](../../reference/workshop-dao-vote-delegation-cutoff.md)


[动手练习 · 治理看板怎样核对被委托权重与自持权重](../../reference/workshop-governance-vote-snapshot-units.md)


[动手练习 · 委托者和代表的权重如何避免重复计入](../../reference/workshop-governance-no-double-weight.md)


[动手练习 · 改委托后如何确定本轮提案的投票权](../../reference/workshop-governance-delegation-snapshot-block.md)


[动手练习 · 核对转账后的委托票权变化](../../reference/workshop-dao-delegation-split-balance.md)

## 自测

用户把票权委托给另一地址，代币也自动转走了吗？

<details>
<summary>查看参考答案</summary>

请按治理实现查询委托与资产余额。常见的票权委托修改治理关系，资产转移需要独立的交易权限与记录。

</details>

[OpenZeppelin 治理文档](https://docs.openzeppelin.com/contracts/5.x/governance)

---

[上一课 · NFT 二级交易 · 版税、平台费与转让](14-nft-royalties-and-secondary.md) · [下一课 · 代币经济学 · 流通量、解锁与稀释模型](16-token-supply-model.md)
