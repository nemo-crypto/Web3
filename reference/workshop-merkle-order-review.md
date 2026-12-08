# Merkle 路径为什么要保留左右顺序

[回到对应课程](../course/01-blockchain/02-hash-signatures-merkle.md)

## 练习数据

教材用有序二叉树，四片叶子依次是 A、B、C、D。父节点哈希先拼左子节点，再拼右子节点。

## 交付

写出验证 C 的两个兄弟节点及它们的位置。

<details>
<summary>参考解法</summary>

先把 C 与右侧 D 拼接得到右子树哈希。再把左侧子树 H(A||B) 放在前面，右子树哈希放在后面，重算根。交换左右会改变输入，不能通用地复用到采用有序拼接的树。

</details>
