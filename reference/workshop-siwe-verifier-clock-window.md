# 登录签名的生效时间和到期时间

[回到对应课程](../course/02-wallets/05-sign-in-with-ethereum.md)

## 练习数据

SIWE 消息 10:00 UTC 签发，`not-before` 为 10:02，`expiration-time` 为 10:07。服务端校验时间固定为 10:01:30、10:04 和 10:07:01 三组独立用例。

## 交付

对三个用例作出时间校验结论，并补充防重放条件。

<details>
<summary>参考解法</summary>

仅 10:04 处于有效窗口。用服务端的 UTC 时钟统一判断，并校验域名、URI、链、签名和本会话 nonce。通过校验时原子地消费 nonce，防止重复登录请求。

</details>
