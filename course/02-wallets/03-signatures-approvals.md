# 签名、授权额度与撤销

[课程首页](../../README.md) · [本阶段](README.md)

> **学完能做到**：判断钱包弹窗将授予怎样的链上或链下权限。

## 先看一个场景

DApp 请求为某合约授予额度，然后用户取消兑换。已经写入链上的额度仍可存在。用户应能查询和撤销对应 spender 的授权。

## 核心原理

链上交易改变状态，消息签名可在不同协议内产生登录或可执行授权。ERC-20 allowance 是代币持有人授予 spender 的额度，ERC-2612 Permit 可以由签名授权并提交上链。

## 需要区分的概念

普通消息用途由验证规则定义；EIP-712 用结构化字段改进展示；Permit 的域、额度、nonce 和截止时间参与签名；revoke 是单独的状态变更。

## 把三个弹窗按时间排好

小林想在演示商店用 25 USDC 购买一张票。先看到连接请求，然后允许收款合约使用最多 25 USDC。授权交易成功后，他在购买弹窗里取消了付款。到这里，商店没收到钱，收款合约仍可能持有这 25 USDC 的使用额度。

| 动作 | 你同意了什么 | 之后怎么核对 |
| --- | --- | --- |
| 连接钱包 | 站点在这次会话里可以读取获准的地址 | 查看当前连接账号 |
| 签名登录 | 在约定的网站和时效内证明账号控制权 | 查看网站登录会话 |
| 代币授权 | 某个 spender 可在额度内使用指定代币 | 查询链、代币、持有人和 spender 的 allowance |
| 发送购买交易 | 请求执行购买动作 | 查看成功回执、实际扣款和订单状态 |

**spender** 指获准代为使用代币的地址，通常是一个合约。**allowance** 是允许它使用的额度。**Permit** 让某些代币用一份签名表达授权，之后可由另一方提交执行。它可能没有立即扣 Gas，仍需核对资产、spender、额度、有效期和使用次数。取消购买和撤销授权各有自己的过程。

## 动手练习

读取模拟授权的链、代币地址、spender、额度、deadline。按 spender 比对授权表，在模拟环境执行撤销，随后再次查询 allowance。


[动手练习 · 换收款入口后还需要重新授权吗](../../reference/workshop-allowance-contract-matrix.md)


[动手练习 · 授权确认页怎样展示额度的变化](../../reference/workshop-approval-permit-display.md)


[动手练习 · 还没提交的授权签名过期时怎样提示](../../reference/workshop-permit-expiration-ui.md)


[动手练习 · 授权确认后切换待购买的资产需要复查什么](../../reference/workshop-wallet-permit-dependent-asset.md)


[动手练习 · 用代币精度读懂授权额度](../../reference/workshop-signature-display-token-decimals.md)

## 自测

钱包说本次签名没有 Gas，表示它不会影响资产吗？

<details>
<summary>查看参考答案</summary>

签名的用途要由数据及验证者决定。可执行 Permit 或订单可由其他提交者上链，用户仍应核对范围和截止时间。

</details>

## 延伸阅读

- [EIP-712](https://eips.ethereum.org/EIPS/eip-712)
- [ERC-2612](https://eips.ethereum.org/EIPS/eip-2612)

---

[上一课 · 私钥、助记词与账户恢复](02-keys-backup-and-recovery.md) · [下一课 · 连接钱包与账户切换](04-connect-wallet.md)
