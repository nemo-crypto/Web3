# 为 NFT 元数据验证可取回性

[回到对应课程](../course/08-applications/01-nft-metadata-and-ipfs.md)

## 练习数据

NFT 指向同一个 CID。网关 A 能读到元数据，网关 B 暂时超时。发布检查要求能从两份独立副本取回相同数据。

## 交付

判断发布检查状态并写出后续验证动作。

<details>
<summary>参考解法</summary>

当前仅确认一份可达，检查尚未通过。核对独立副本是否真正固定了该 CID，分别重新取回并验证数据和 CID 对应，记录验证时间及结果。

</details>
