# 相邻两条记录的证明哪些部分可以复用

[回到对应课程](../course/01-blockchain/02-hash-signatures-merkle.md)

## 练习数据

有序二叉树有 8 片叶子，要独立验证前两片 A 和 B。

## 交付

指出两份证明共享的节点及各自的第一步。

<details>
<summary>参考解法</summary>

A 的第一个兄弟是 B，B 的第一个兄弟是 A，拼接顺序均为 A 在左、B 在右。剩余两层的兄弟子树一致。每条证明仍需绑定相应位置及可信根。

</details>
