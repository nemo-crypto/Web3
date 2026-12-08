# NFT 更换元数据后怎样核对缓存

[回到对应课程](../course/08-applications/01-nft-metadata-and-ipfs.md)

## 练习数据

区块 80 返回 CID A，区块 90 返回 CID B。浏览器仍显示 CID A 对应的图片。

## 交付

设计刷新前后的核验顺序。

<details>
<summary>参考解法</summary>

先在目标链读取区块 90 的 tokenURI，再获取 CID B 的元数据及图片地址。缓存按 CID 或不同版本键保存，展示更新前后对应的快照。

</details>
