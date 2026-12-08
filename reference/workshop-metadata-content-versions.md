# 怎样核对 NFT 标题和图片来自同一版本

[回到对应课程](../course/08-applications/01-nft-metadata-and-ipfs.md)

## 练习数据

记录 A 引用标题「春」和图片 X，记录 B 更新为标题「秋」和图片 Y。界面短暂展示「秋」和 X。

## 交付

判断问题并设计恢复验收。

<details>
<summary>参考解法</summary>

界面混用了两个元数据版本。以当前 CID 或版本绑定标题与媒体，迟到的 X 加载结果不能更新 B 的图片。

</details>
