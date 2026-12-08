# 区块浏览器 · 用五步读懂一条交易

[课程首页](../../README.md) · [本阶段](README.md)

> **学完能做到**：从哈希、网络、回执、日志与确认状态中提取业务证据。

## 先看一个场景

客服收到用户发来的截图，上面写着「Success」，用户却没有看到充值到账。客服要从交易哈希查原始记录，分别回答交易是否执行、转了哪种资产、交易目标是否与订单匹配。

## 核验顺序

| 步骤 | 查看 | 记录 |
| --- | --- | --- |
| 1 | 浏览器所对应的网络 | 链 ID 与订单指定网络是否一致 |
| 2 | From、To 与交易 value | 发送账户、目标合约、原生币转账的金额 |
| 3 | 状态与所在区块 | 回执状态、区块号、区块哈希、确认口径 |
| 4 | 代币 Transfer 日志 | 日志发出合约、接收地址、原始整数、日志索引 |
| 5 | 业务订单与账务 | 目标地址、资产标识、已入账记录和异常工单 |

调用 ERC-20 合约时，交易的 To 往往是代币合约或路由，代币实际接收人可位于日志中。浏览器的展示标签有助于定位；后台记账仍需核对合约地址和网络。

## 像读一张收据那样读回执

下面是精简的模拟记录，地址及日志字段用可读名称表示。

~~~text
网络        教学链 A
交易目标    Token 合约 T1
回执状态    Success
区块        1008
日志 4      T1 Transfer → 商户地址，25000000
日志 5      T1 Transfer → 返佣地址，1000000
代币精度    6
~~~

订单约定在教学链 A 向商户支付 T1 的 25 单位。读取顺序是：先看回执执行成功，再看日志 4 的发出合约是 T1、收款人是商户，最后将 25,000,000 除以 1,000,000，得到 25。日志 5 属于返佣。即使它和付款共用一条交易哈希，也要按不同接收方和不同日志序号处理。

浏览器上方看到的「To = T1」是交易调用目标。实际代币接收方可在 Transfer 日志里查看。若订单仍显示等待，继续核对平台的确认口径和入账记录。

## 动手练习

模拟同一哈希下两条 Transfer，一条给商户 25 单位，一条给返佣账户 1 单位。为这两条记录分别写下去重键，说明哪条匹配订单。仅在第二条确认时不得改变该订单。


[动手练习 · 用回执核对收款代币和事件](../../reference/workshop-explorer-receipt.md)


[动手练习 · 怎样用回执核对一次合约部署](../../reference/workshop-explorer-contract-creation.md)


[动手练习 · 一笔交易发出多条 Transfer 时如何核对账单](../../reference/workshop-explorer-token-log-choice.md)


[动手练习 · 区块浏览器与订单时间不一样时怎样对照](../../reference/workshop-explorer-log-confirmation.md)


[动手练习 · 回执成功但预期业务日志缺失时怎样验收](../../reference/workshop-explorer-no-event-result.md)


[动手练习 · 为什么外层交易金额为零仍可能收到代币](../../reference/workshop-explorer-event-vs-outer-value.md)


[动手练习 · 分别记录交易上链和达到确认门槛的时间](../../reference/workshop-explorer-timestamp-vs-confirmation.md)

## 自测

发现回执成功，但匹配的 Transfer 来自同名代币的另一个合约，应怎么处理？

<details>
<summary>查看参考答案</summary>

按订单登记的链 ID、合约地址和接收人核对，放入人工核验队列，保留哈希、日志序号和失败原因。名称相同的代币无法替代订单约定的资产。

</details>

[以太坊 JSON-RPC 与回执](https://ethereum.org/developers/docs/apis/json-rpc/)

---

[上一课 · Bitcoin 支付通道与 Lightning](08-bitcoin-lightning.md) · [下一课 · Bitcoin PSBT · 多人交易如何从草稿走到广播](10-bitcoin-psbt.md)
