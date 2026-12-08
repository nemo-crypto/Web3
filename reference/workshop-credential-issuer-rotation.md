# 发行方换签名密钥后怎样检查旧凭证

[回到对应课程](../course/09-frontier/12-credential-status-revocation.md)

## 练习数据

旧凭证由 K1 签名，新凭证使用 K2。产品约定 K1 在到期前仍可用于验证没撤销的旧凭证。

## 交付

写出两种凭证的核验路径。

<details>
<summary>参考解法</summary>

根据凭证发行时间和密钥标识选对验证记录，再检查受众、时效和撤销。测试旧凭证仍有效以及 K1 失效后的结果。

</details>
