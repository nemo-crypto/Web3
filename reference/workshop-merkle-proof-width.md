# 八条记录的 Merkle 证明需要多少个兄弟节点

[回到对应课程](../course/01-blockchain/02-hash-signatures-merkle.md)

## 练习数据

一棵完整二叉树有 8 条叶子记录，按叶子到根验证其中一条。

## 交付

写出所需兄弟节点数量及每层对应范围。

<details>
<summary>参考解法</summary>

需要 3 个兄弟节点。它们依次代表 1、2、4 条记录。验证仍须取得目标叶子、左右顺序和可信的根。

</details>
