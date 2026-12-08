# NFT 二级交易 · 版税、平台费与转让

[课程首页](../../README.md) · [本阶段](README.md)

> **学完能做到**：区分链上版税接口、市场收取逻辑和卖家净收。

## 先看一个场景

创作者想在二手成交时获得版税。藏家通过一个交易市场成交，另一次直接转让给其他钱包。两种操作的资产转移相同，但收费证据不同。

## 以模拟订单对照

| 项目 | 示例 |
| --- | --- |
| 二级成交价格 | 100 单位 |
| 平台服务费 | 2 单位 |
| 按规则报告的版税 | 5 单位 |
| 卖家净收 | 若本次均扣除以上费用，则为 93 单位 |

ERC-2981 可为给定成交价格提供版税接收者与金额信息，市场是否支付还取决于执行规则和服务支持。普通转让也可能不携带售价。许可内容和第三方收费规则需要另行核对。

## 动手练习

制作二手成交、普通转让和使用不同结算资产的 3 份预览。分别写出用户可见的价格、服务费、版税与实际到账依据。


[动手练习 · 二级交易到账后，怎样核算卖家、平台和创作者分账](../../reference/workshop-royalty-fee-breakdown.md)


[动手练习 · 报价显示版税建议时怎样核对实际分账](../../reference/workshop-royalty-optional-sale-record.md)


[动手练习 · 销售和版税分别用不同币种时怎样记账](../../reference/workshop-nft-royalty-currency.md)


[动手练习 · 版税不同于预估时怎样完成对账](../../reference/workshop-nft-royalty-sale-allocation.md)


[动手练习 · NFT 成交时买方预算怎样合计网络费](../../reference/workshop-nft-sale-network-fee-accounting.md)


[动手练习 · 用整数计算二手销售版税](../../reference/workshop-nft-royalty-rounding-order.md)

## 自测

NFT 支持 royaltyInfo，是否能推断每次转让都会支付版税？

<details>
<summary>查看参考答案</summary>

该接口提供版税信息。只有交易流程按相应规则结算才会产生支付证据，转让和成交要分开识别。

</details>

[ERC-2981 NFT 版税标准](https://eips.ethereum.org/EIPS/eip-2981)

---

[上一课 · 链上票务 · 转让、核销与退款](13-ticketing-and-redemption.md) · [下一课 · 治理委托 · 快照票权、委托人与执行结果](15-governance-vote-delegation.md)
