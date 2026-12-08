# 切换 NFT 后如何处理上一张图片的迟到结果

[回到对应课程](../course/08-applications/01-nft-metadata-and-ipfs.md)

## 练习数据

页面从作品 A 切换到 B。B 的标题已加载，A 的图片请求此时才返回。

## 交付

写出 B 的图片状态和验收。

<details>
<summary>参考解法</summary>

在 B 的媒体加载完成前显示占位。媒体请求与 CID 或作品版本绑定，A 的迟到结果只属于 A。测试切换速度较快时标题和图片仍匹配。

</details>
