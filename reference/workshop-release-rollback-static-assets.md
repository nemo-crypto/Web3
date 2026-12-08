# 回退页面后怎样验证脚本版本也匹配

[回到对应课程](../course/03-development/08-dapp-release.md)

## 练习数据

发布 F2 后回退到 F1，页面 HTML 已标 F1。监控发现部分访问请求仍加载 F2 的脚本。

## 交付

列出两个核对点和恢复后的验证。

<details>
<summary>参考解法</summary>

检查 HTML 实际引用的脚本指纹，以及 CDN 是否仍缓存旧 HTML 或错误响应。会话分别从新窗口和已有标签页加载，验证脚本和 HTML 的版本都符合发布清单。

</details>
