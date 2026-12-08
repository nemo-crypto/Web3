# 同一份凭证为何在两个应用中得到不同结果

[回到对应课程](../course/09-frontier/12-credential-status-revocation.md)

## 练习数据

应用 A 和 B 都能验证发行方签名。凭证中列出的受众只有 A，并且仍在有效期内。

## 交付

列出两个应用的用途校验结果。

<details>
<summary>参考解法</summary>

A 还要核对状态和业务规则，满足后可接受。B 的受众条件不满足，提示用户为本应用提供相应凭证。

</details>
