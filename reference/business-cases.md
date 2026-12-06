# Web3 业务案例库

用一张订单、一次钱包授权或一笔交易练习排查问题。先定位业务状态，再核对回执、额度或付款记录，最后选择重试、等待确认或转人工处理。案例中的订单、哈希和金额均为教学样例。

如果正在处理交易类工单，先抄下当前系统显示的状态，再记录支持这个状态的证据。最后用案例中的处理顺序检查是否漏掉确认、重复事件或人工处理。

| 业务问题 | 对应课程 |
| --- | --- |
| Papertrade 亏损后，如何核算可继续交易的 USDC | [Papertrade 亏损发行与 USDC 分润](../course/07-markets/21-papertrade-protocol.md) |
| 手机切回站点后钱包连接没恢复 | [移动钱包连接](../course/02-wallets/10-qr-wallet-connect.md) |
| 断开钱包后代币额度仍生效 | [钱包权限检查](../course/02-wallets/11-approval-review.md) |
| 加速交易后需要追踪替换哈希 | [交易前端状态机](../course/03-development/09-transaction-ui-state-machine.md) |
| L2 提现发起后，L1 如何确认到账 | [Rollup 提现](../course/04-scaling/10-rollup-withdrawal-operation.md) |
| 同一收款通知回调数次导致重复发货风险 | [商户收银台](../course/05-payments/12-checkout-and-fulfillment.md) |
| 两个入口同时提交同一张票的核销请求 | [链上票务](../course/08-applications/13-ticketing-and-redemption.md) |

课程站提供案例筛选、证据清单、操作顺序与自测。进一步动手验证可进入[交互实验室](practice-lab.md)。
