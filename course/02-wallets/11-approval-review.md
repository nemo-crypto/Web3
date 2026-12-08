# 钱包权限检查 · 从连接到撤回

[课程首页](../../README.md) · [本阶段](README.md)

> **学完能做到**：按账户、网络、代币和授权主体审查用户操作。

## 先看一个场景

用户买完票后点击「断开钱包」。一周后查看代币授权，发现原来的 spender 还有额度。产品应该区分连接状态、站点会话、代币授权和未到期的签名委托。

## 权限检查表

| 观察项 | 如何确认 | 如何结束 |
| --- | --- | --- |
| 钱包连接 | 连接器会话和获准地址 | 结束会话并清理连接器状态 |
| 网站会话 | 服务器是否认可当前身份 | 退出、超时或服务端撤销 |
| ERC-20 授权 | 按链、owner、token、spender 查 allowance | 发送撤销交易并核对执行结果 |
| 待提交的签名授权 | 解析域、nonce、有效期和权限 | 具体失效路径取决于签名协议 |
| 钱包模块 | 查询合约账户的启用模块、角色与限制 | 移除模块或修改规则后再次验证 |

审批页应展示资产与额度，地址预览旁可复制完整地址。按实际调用定义目的合约和费用。前端取消后续兑换时，要明确上一笔授权是否已经上链。

## 带着三张记录判断是否还要处理权限

小林在模拟商店购买 25 单位的票。第一次弹窗是登录，第二次提交了代币授权，第三次准备付款时取消。为了复盘，分别查站点登录状态、代币额度以及本次付款是否已提交。

| 手里看到的材料 | 可以得到的判断 |
| --- | --- |
| 站点已经退出 | 旧会话结束，站点不再据此访问订单 |
| 已确认的授权回执，额度 100 | 指定 spender 在规则允许时仍可动用对应代币 |
| 用户关掉购买弹窗，查不到提交记录 | 继续核对订单与钱包历史，当前没有付款成功证据 |
| 有一份未提交的 Permit 签名 | 按该签名协议检查 nonce、期限和代币，再决定怎样处理 |

钱包里能读到额度的索引是「网络、代币、持有人和 spender」。如果发现 spender 地址对不上，先停下来查部署信息以及原授权回执。练习只用模拟账户和数据。处理后用链上查询复核，而不是依据按钮显示断开来判断。

## 动手练习

为「授权 30 后取消购买」「已有 100 额度再签一笔 Permit」「钱包断开」三条样例记录角色、状态来源和可撤回动作。


[动手练习 · 复核已用过的代币授权](../../reference/workshop-approval-snapshot.md)


[动手练习 · 交易完成后怎样核对剩余额度](../../reference/workshop-allowance-spend-reading.md)


[动手练习 · 取消一种资产的授权后怎样检查其他额度](../../reference/workshop-approval-scope-review.md)


[动手练习 · 余额和授权额度哪一个先限制交易](../../reference/workshop-wallet-allowance-balance.md)


[动手练习 · 授权交易成功后如何核对实际额度](../../reference/workshop-approval-post-confirmation.md)


[动手练习 · 旧授权仍待确认时如何展示生效额度](../../reference/workshop-approval-amount-change-while-pending.md)


[动手练习 · 一个应用有两条兑换路径时怎样核对授权](../../reference/workshop-approval-spender-readiness.md)


[动手练习 · 切换路由器后怎样核对两项授权的风险范围](../../reference/workshop-allowance-second-spender.md)


[动手练习 · 在付款前检查授权签名的截止时间](../../reference/workshop-approval-expired-permit-review.md)


[动手练习 · 用已确认状态核对撤销授权的结果](../../reference/workshop-wallet-approval-revocation-after-submit.md)

## 自测

已将链上 allowance 改为 0，之前留在外部的签名授权一定不能恢复额度吗？

<details>
<summary>查看参考答案</summary>

检查协议规定的签名 nonce 和截止时间。未被消费且仍有效的签名可能可提交，撤销当前 allowance 与令旧签名失效应分别验收。

</details>

[ERC-2612 授权签名](https://eips.ethereum.org/EIPS/eip-2612)

---

[上一课 · 移动钱包连接 · 二维码、唤起与恢复](10-qr-wallet-connect.md) · [下一课 · ENS 与名称解析 · 收款别名怎样变成地址](12-ens-address-resolution.md)
