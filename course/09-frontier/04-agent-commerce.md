<a id="top"></a>

# Agentic Commerce 与 AP2：智能体代购时，怎样证明用户授权

[← 学习总目录](../../README.md) · [近期热点导航](../../reference/frontier-reading-notes.md)

> **学习目标**：区分购物意图、订单授权和付款授权，理解 AP2、x402 与 Agent 身份机制的分工。
>
> **建议先读**：[x402](02-x402.md)、[ERC-8004 与 KYA](03-agent-identity.md)、[账户抽象](../02-wallets/07-account-abstraction.md)。
>
> **资料核验**：2026-11-09 已读取 AP2 官方首页与规范。首页列有 2025-09-16 发布公告、v0.2 与 FIDO 相关入口；本文按当前 Checkout / Payment Mandate 体系教学，不混用旧版术语。未取得关键词实时搜索量。

## 先看一个场景

消费者同意代理在预算之内购买指定商品。订单条件变化时，代理要知道哪些选择仍在原授权范围。

**读完试一试**

列出商品、金额、有效期、授权撤回与付款证明字段。

<details>
<summary>展开本篇目录</summary>

- [1. Agentic Commerce 不只是“AI 帮我点购买”](#section-1)
- [2. 为什么需要两类 Mandate](#section-2)
- [3. 一次自主采购的流程](#section-3)
- [4. 预算 800 的机票案例](#section-4)
- [5. AP2、x402、A2A、ERC-8004 怎么配合](#section-5)
- [6. 签名证据不等于自动解决争议](#section-6)
- [7. 自测与参考答案](#section-7)
- [8. 官方资料与继续搜索](#section-8)

</details>

---


<a id="section-1"></a>

## 1. Agentic Commerce 不只是“AI 帮我点购买”

Agentic Commerce 通常指智能体参与发现商品、比较条件、协商、下单与付款等商业流程。难点不只是生成一个购物清单，而是把自然语言需求变成可验证、可追责的授权。

用户说“帮我找一张周五的便宜机票”，不等于已经同意任何航班、任何价格和任何退改条件。即使模型理解正确，商户和支付处理方也需要证据证明本次扣款没有越权。

AP2（Agent Payments Protocol）提供这类 Agent 商务授权与支付衔接机制。它不是一种代币，也不只服务加密资产付款，官方资料包含卡支付与 x402 相关示例。

<a id="section-2"></a>

## 2. 为什么需要两类 Mandate

| 授权对象 | 主要表达什么 | 应由谁理解和核验 |
| --- | --- | --- |
| Checkout Mandate | 商品、商户和结账内容的约束或最终授权 | 购物 Agent、商户等 |
| Payment Mandate | 对支付工具、金额等付款条件的约束或授权 | 凭证提供者、支付网络及处理方等 |

当前规范区分 **Open** 与 **Closed** 阶段。Open 描述尚未确定具体订单时的约束；Closed 绑定最终结账或付款。它们使用可验证的签名对象，使参与方能够检查条件与关联关系。

这不同于把聊天记录截图交给商户。自然语言可作为用户界面，但执行器需要有明确字段和可执行的约束检查。

<a id="section-3"></a>

## 3. 一次自主采购的流程

```mermaid
flowchart LR
    A[用户设定预算和商品约束] --> B[形成可验证的开放授权]
    B --> C[Agent 找到具体商户与订单]
    C --> D[核验订单满足约束]
    D --> E[形成绑定订单的付款授权]
    E --> F[处理付款并保存回执]
```

用户在场的流程可以逐次确认；用户不在场时，系统更依赖预先设定的约束、授权有效期和撤销机制。两种模式不能用同一张“自动购买”按钮说明所有责任。

授权完成与实际付款成功仍是不同状态。库存变化、付款被拒、网络超时和商户取消都需要明确处理。

<a id="section-4"></a>

## 4. 预算 800 的机票案例

假设用户允许购买某天 A 城到 B 城的直飞航班，最高总价 800，必须包含行李且允许按指定条件退改。Agent 找到票价 760，但另收 60 手续费，总价为 820。

订单不满足预算，不能因为模型判断“只超一点点”就付款。如果另一张票总价 790，却不包含行李，也不符合原授权。

正确做法是拒绝越权订单、继续寻找或向用户申请新的具体授权。每次修改预算都应产生新的可追踪依据，不能静默改写旧条件。

<a id="section-5"></a>

## 5. AP2、x402、A2A、ERC-8004 怎么配合

| 机制 | 关注的问题 | 没有单独解决的问题 |
| --- | --- | --- |
| A2A | Agent 之间怎样协作通信 | 用户是否授权花钱 |
| AP2 | 订单与付款是否得到明确授权 | 商品质量、物流和全部争议处理 |
| x402 | 请求与支付材料怎样衔接 | 完整购物委托关系 |
| ERC-8004 | 怎样发现 Agent 与评估信任信号 | 本次交易的具体授权 |

它们可以组合，但不需要每个产品都使用全部协议。AP2 的官方示例使用某些开发工具，也不表示协议只允许这些工具或模型。

<a id="section-6"></a>

## 6. 签名证据不等于自动解决争议

签名与关联哈希可以帮助复核“批准的是什么”，但误导商品描述、未发货、退票条件和退款仍需要业务与法律流程。当前 AP2 规范也将部分争议处理、留存与取回要求放在规范范围之外。

系统应保存必要的订单版本、授权与回执，限制敏感付款资料的传播；不能为“方便审计”把完整个人信息公开上链。

<a id="section-7"></a>


[动手练习 · 代购价格变化后怎样核对原授权](../../reference/workshop-agent-purchase-receipt.md)


[动手练习 · 两笔待确认代购怎样检查剩余预算](../../reference/workshop-agent-budget-remaining.md)


[动手练习 · 如何用审计记录解释一笔已批准代购](../../reference/workshop-agent-approval-audit.md)


[动手练习 · 代购页面刷新后如何恢复确认请求](../../reference/workshop-agent-request-identifier.md)


[动手练习 · 授权过期后收到旧确认结果怎么办](../../reference/workshop-agent-expired-payment-approval.md)


[动手练习 · 怎样核对智能体付款回执与已授权金额](../../reference/workshop-agent-final-receipt-match.md)


[动手练习 · 数量变化但总价没超限时怎样检查原授权](../../reference/workshop-agent-authorization-scope-quantity.md)


[动手练习 · 代购付款超时后怎样避免重复预留](../../reference/workshop-agent-order-retry-budget.md)


[动手练习 · 报价版本变动后怎样核对确认范围](../../reference/workshop-agent-merchant-quote-version.md)


[动手练习 · 并发请求时为 Agent 支出预留额度](../../reference/workshop-agent-commerce-daily-meter-reserve.md)


[动手练习 · 为过期 Agent 订单释放预算预留](../../reference/workshop-agent-commerce-request-expiry-ledger.md)

## 7. 自测与参考答案

**问题**：用户授权最高消费 800，Agent 能否把同一授权拆成两笔各 700 的付款？

**答案**：要看授权的次数与累计额度语义。若意图是单次订单或总预算 800，就必须在执行层检查累计使用与重放，不能只看每笔小于 800。

**练习**：为“自动补购办公用品”写出商户、品类、单次与累计预算、有效期、退款条件，以及需要重新征求用户授权的变化。

<a id="section-8"></a>

## 8. 官方资料与继续搜索

- [AP2 官方首页](https://ap2-protocol.org/)：定位、授权概念及当前标准化入口。
- [AP2 规范](https://ap2-protocol.org/ap2/specification/)：角色、Mandate、验证与争议证据边界。
- [AP2 官方仓库](https://github.com/google-agentic-commerce/AP2)：规范与示例，不将演示代码当成完整商用系统。
- **检索词**：`Agentic Commerce`、`Agent Payments Protocol AP2`、`Checkout Mandate`、`Payment Mandate`、`AP2 vs x402`。

---

[← 学习总目录](../../README.md) · [近期热点导航](../../reference/frontier-reading-notes.md) · [回到顶部](#top)

---

[上一课 · ERC-8004 与智能体身份](03-agent-identity.md) · [下一课 · 数字身份与真人证明](05-identity-and-pop.md)
