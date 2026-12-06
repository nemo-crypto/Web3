# 钱包、身份与签名

[课程首页](../../README.md) · [所有阶段](../README.md)

从密钥备份与恢复读到钱包连接、登录和代币授权，练习核对每一步的账户、网络和权限。

**适合** 用户与产品开发者

**阶段验收** 能画出钱包登录和代币授权的两条独立流程。

## 第一次读这个阶段

1. [钱包类型与资产控制权](01-wallet-types.md)
2. [连接钱包与账户切换](04-connect-wallet.md)
3. [签名、授权额度与撤销](03-signatures-approvals.md)

## 按问题选读

- **做钱包登录和移动端恢复**　[连接钱包与账户切换](04-connect-wallet.md) → [SIWE 与后端登录会话](05-sign-in-with-ethereum.md) → [移动钱包连接 · 二维码、唤起与恢复](10-qr-wallet-connect.md)
- **核对签名、额度和批量调用**　[签名、授权额度与撤销](03-signatures-approvals.md) → [钱包权限检查 · 从连接到撤回](11-approval-review.md) → [钱包批量调用 · 多步授权和执行如何组合](13-wallet-batched-calls.md)

## 课程目录

| 课程 | 学习成果 |
| --- | --- |
| [钱包类型与资产控制权](01-wallet-types.md) | 用密钥控制、签名、广播与恢复四个环节判断钱包由谁操作，以及服务商退出后会发生什么。 |
| [私钥、助记词与账户恢复](02-keys-backup-and-recovery.md) | 区分助记词、私钥和解锁凭证，演练设备遗失后如何验证并恢复自己的账户。 |
| [签名、授权额度与撤销](03-signatures-approvals.md) | 查看钱包弹窗里的链、权限对象、额度和时效，并核对撤销之后的链上状态。 |
| [连接钱包与账户切换](04-connect-wallet.md) | 设计钱包连接、登录、账户和网络切换后的状态，让界面随钱包身份及时更新。 |
| [SIWE 与后端登录会话](05-sign-in-with-ethereum.md) | 用 SIWE 的域、nonce 与时间字段验证登录，再处理会话过期和切换地址。 |
| [MPC 钱包与阈值签名](06-mpc-wallets.md) | 从签名门槛、分片备份和恢复流程评估 MPC 钱包，并与链上多签对照。 |
| [账户抽象、ERC-4337 与 EIP-7702](07-account-abstraction.md) | 从一笔 UserOperation 看 Bundler、Paymaster、EIP-7702 和会话密钥各自承担的工作。 |
| [Passkey 与嵌入式钱包](08-passkeys.md) | 沿登录、签名和账户恢复三步核对 Passkey 钱包的控制权和设备更换路径。 |
| [多签、会话密钥与团队授权](09-multisig-and-session-keys.md) | 给多人金库设计签名门槛与自动付款权限，列出日常操作及撤销流程。 |
| [移动钱包连接 · 二维码、唤起与恢复](10-qr-wallet-connect.md) | 用桌面扫码和手机唤起场景，设计会话建立、切回应用与连接超时后的恢复流程。 |
| [钱包权限检查 · 从连接到撤回](11-approval-review.md) | 以账户、链、代币和授权对象为线索核对剩余额度，并确认撤回结果。 |
| [ENS 与名称解析 · 收款别名怎样变成地址](12-ens-address-resolution.md) | 把 ENS 名称解析成具体地址，付款前复核目标网络、解析结果与缓存时效。 |
| [钱包批量调用 · 多步授权和执行如何组合](13-wallet-batched-calls.md) | 检查钱包是否支持批量调用及原子执行，并为拒签、部分执行或能力不足设计处理方式。 |
