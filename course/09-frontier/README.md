# 智能体、隐私与前沿专题

[课程首页](../../README.md) · [所有阶段](../README.md)

按智能体授权、密码与隐私、智能账户、跨链结算四条线补课，结合规范和案例核对权限、状态与证据。

**适合** 进阶读者

**阶段验收** 能写出一个智能体付款或隐私证明案例的接口与信任边界。

## 第一次读这个阶段

1. [AI 与 Web3 的应用分工](01-ai-web3.md)
2. [x402 与 API 付款](02-x402.md)
3. [AI 工具授权 · OAuth、MCP 与钱包权限](15-agent-tool-authorization.md)

## 按问题选读

- **设计智能体 API 付款与商务授权**　[x402 与 API 付款](02-x402.md) → [AP2 与智能体商务授权](04-agent-commerce.md) → [AI 工具授权 · OAuth、MCP 与钱包权限](15-agent-tool-authorization.md)
- **判断 AI 和量子计算对密码系统的影响**　[AI 能破解加密算法吗？](13-ai-crypto-security.md) → [量子计算能破解哪些加密算法？](14-quantum-cryptography-risk.md) → [后量子签名与账户迁移](08-post-quantum.md)
- **评审智能账户授权和签名提示**　[EIP-7702 委托评审 · 看懂钱包的权限变化](16-wallet-delegation-review.md) → [ERC-7730 清晰签名 · 钱包如何解释待签内容](21-clear-signing.md) → [ERC-7715 钱包执行权限 · 给 AI 助手设置付款边界](33-wallet-execution-permissions.md)
- **核对跨链支付到商户发货的确认条件**　[Circle CCTP · 跨链 USDC 怎样完成结算](29-cctp-settlement.md) → [ERC-7786 · 跨链消息网关与业务确认](30-cross-chain-messaging-gateways.md) → [Rollup 支付终局性 · 从看到交易到商户发货](34-rollup-payment-finality.md)

## 课程目录

| 课程 | 学习成果 |
| --- | --- |
| [AI 与 Web3 的应用分工](01-ai-web3.md) | 用 AI 助手案例区分链上记录、计算验证和模型结果，由此确定需要谁来验收。 |
| [x402 与 API 付款](02-x402.md) | 顺着 HTTP 402 请求跟踪付款授权、验证与结算，并为 API 重试设计去重。 |
| [ERC-8004 与智能体身份](03-agent-identity.md) | 查看智能体的链上注册和声誉记录，判断哪些能力仍需通过外部证据验证。 |
| [AP2 与智能体商务授权](04-agent-commerce.md) | 把购物意图、订单批准和付款授权放进同一个案例，辨认 AP2 与 x402 的分工。 |
| [数字身份与真人证明](05-identity-and-pop.md) | 从账户控制、真人性、唯一性和实名四项判断数字身份方案的保证范围。 |
| [zkTLS 与可验证链下数据](06-zktls.md) | 用 TLS 来源证明与选择性披露解释 zkTLS，检查待验证业务声明的来源与时效。 |
| [FHE、MPC、TEE 与隐私计算](07-fhe-and-privacy.md) | 从密文计算、结果证明、密钥控制和硬件信任比较 FHE、ZK、MPC 与 TEE。 |
| [后量子签名与账户迁移](08-post-quantum.md) | 为旧钱包和协议列出签名、密钥建立与验证规则的后量子迁移清单。 |
| [InfoFi 与注意力激励](09-infofi.md) | 用 Mindshare、评分与奖励记录分析注意力激励，判断结果依赖哪些数据和规则。 |
| [DeSci、科研资助与知识产权](10-desci.md) | 从 BioDAO 资助、研究证据和知识产权权利评估 DeSci 项目。 |
| [可信执行环境与远程证明](11-tee-attestations.md) | 沿硬件证据、验证者和业务策略核对远程证明，了解它能支持的信任判断。 |
| [可验证凭证 · 签发、出示与撤销](12-credential-status-revocation.md) | 核对凭证签发、出示、持有人绑定、状态和撤销，判断业务何时可以接受它。 |
| [AI 能破解加密算法吗？](13-ai-crypto-security.md) | 从一笔拟付款区分凭证泄露、提示注入与密码分析，用钱包策略检查金额和收款方。 |
| [量子计算能破解哪些加密算法？](14-quantum-cryptography-risk.md) | 用实际密码参数与容错资源评估量子演示，分别判断 RSA、椭圆曲线签名和哈希风险。 |
| [AI 工具授权 · OAuth、MCP 与钱包权限](15-agent-tool-authorization.md) | 以退款为例划分 OAuth 工具访问、审批与钱包签名，验证重复提交只对应一条退款记录。 |
| [EIP-7702 委托评审 · 看懂钱包的权限变化](16-wallet-delegation-review.md) | 遇到业务交易回滚时分别核对委托状态和交易回执，并复核清除委托后的权限。 |
| [PeerDAS 与 Blob 扩容](17-peer-das.md) | 顺着纠删编码、数据列、抽样和重建读 PeerDAS，规划 Rollup 的历史归档。 |
| [P-256 与 Passkey 的链上验证](18-passkey-p256-verification.md) | 跟踪 WebAuthn 挑战与 P-256 验证，确认 Passkey 签名怎样绑定链上付款。 |
| [ERC-7579 模块化智能账户](19-modular-smart-accounts.md) | 评审验证器、执行器、Fallback 与 Hook 的职责，测试模块卸载后仍需复核的权限。 |
| [C2PA 内容凭证与 AI 内容溯源](20-content-provenance.md) | 通过内容绑定、签发者与编辑记录核对 C2PA 凭证，并解释凭证缺失时如何展示。 |
| [ERC-7730 清晰签名 · 钱包如何解释待签内容](21-clear-signing.md) | 检查清晰签名描述是否匹配目标链、合约与调用，核对用户看到的授权对象与金额。 |
| [EIP-7825 单笔交易 Gas 上限](22-transaction-gas-cap.md) | 给超过单笔 Gas 限额的业务设计拆批、独立确认和部分成功的恢复流程。 |
| [ERC-3009 签名转账授权与支付对账](23-transfer-with-authorization.md) | 从离线签名和 nonce 追到代提交与链上到账，为 ERC-3009 执行记录和订单对账。 |
| [EIP-7002 验证者退出与提款请求](24-validator-withdrawal-requests.md) | 沿执行层请求、共识处理和验证者状态确认退出进度，按提款地址对账。 |
| [ERC-1271 与 ERC-6492 · 智能钱包如何验证签名](25-smart-wallet-signatures.md) | 检查普通账户、已部署智能钱包和预部署钱包签名，并核对登录 nonce 与会话边界。 |
| [ERC-7540 异步金库 · 从提交请求到领取份额](26-async-tokenized-vaults.md) | 按待处理、可领取和已领取展示异步金库，区分估算份额与实际到账。 |
| [EIP-4788 · 在 EVM 中验证共识层数据](27-beacon-roots-in-evm.md) | 用信标区块根验证 SSZ 证明路径，再检查验证者、时间戳与证明时效。 |
| [EIP-7918 · Rollup 怎样估算 Blob 发布费用](28-blob-fee-reserve.md) | 分别核算执行费用与 Blob 费用，比较两种批次大小和发布等待时间的成本。 |
| [Circle CCTP · 跨链 USDC 怎样完成结算](29-cctp-settlement.md) | 从源链销毁、Circle 签名证明到目标链铸造定位 CCTP 付款进度。 |
| [ERC-7786 · 跨链消息网关与业务确认](30-cross-chain-messaging-gateways.md) | 核对跨链网关、源端发送者与执行记录，验证相同业务消息重复到达时的处理。 |
| [ERC-2612 Permit · 签名额度怎样用于付款](31-permit-and-payment.md) | 跟踪 Permit 签名提交、额度更新与实际转账，复算支付完成时的剩余额度。 |
| [ERC-7093 社交恢复 · 设备丢失后怎样换签名人](32-social-recovery.md) | 用设备遗失案例验证守护人门槛、签名人更换和旧会话授权清理。 |
| [ERC-7715 钱包执行权限 · 给 AI 助手设置付款边界](33-wallet-execution-permissions.md) | 为自动付款写出目标、单笔与累计额度、到期和撤销条件，并验收并发请求。 |
| [Rollup 支付终局性 · 从看到交易到商户发货](34-rollup-payment-finality.md) | 将 OP Stack 确认阶段映射到发货门槛，演练交易重组后的订单恢复。 |
