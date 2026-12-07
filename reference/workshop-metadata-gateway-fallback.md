# NFT 图片打不开时，怎样区分元数据错误和网关问题

[回到对应课程](../course/08-applications/01-nft-metadata-and-ipfs.md)

## 练习数据

合约 tokenURI 为 ipfs 地址。第一个网关返回超时，第二个可取得同一个 CID 的 JSON；JSON 内的图片链接却返回 404。

## 交付

按顺序列出检查点，并写出页面状态。

<details>
<summary>参考解法</summary>

先从合约核对 tokenURI，再用可用网关获取同一 CID 的内容。第二个网关成功说明元数据仍可取得。单独提取并核对 image 字段的 CID、路径与可用性。页面可以保留已核验标题，图片位置显示加载失败。

</details>
