# 元数据返回成功但不是期望格式时怎样验收

[回到对应课程](../course/08-applications/01-nft-metadata-and-ipfs.md)

## 练习数据

网关对元数据地址返回 200，正文是 HTML 错误页，作品名从旧缓存可读。

## 交付

设计验证状态以及缓存展示。

<details>
<summary>参考解法</summary>

标为本次元数据解析失败。可展示上次核验的作品名和旧版本信息。重试后检查返回类型、JSON 字段和对应 CID。

</details>
