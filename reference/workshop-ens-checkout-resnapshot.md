# 付款确认时处理 ENS 解析结果变化

[回到对应课程](../course/02-wallets/12-ens-address-resolution.md)

## 练习数据

用户输入 `example.eth` 后，预览解析为 A。确认页刷新时，付款网络对应地址记录变为 B。

## 交付

设计确认页显示内容和重新确认条件。

<details>
<summary>参考解法</summary>

暂停签名，展示域名、币种、旧地址 A 和新地址 B。通过可信渠道核对收款方后，由用户重新确认 B。记录最终采用的地址和解析区块，签名前确认钱包请求使用 B。

</details>
