# 按位置复核两层 Merkle 证明

[回到对应课程](../course/01-blockchain/02-hash-signatures-merkle.md)

## 练习数据

使用有序拼接哈希的四叶树 `[A,B,C,D]`。待核对叶子为 C，它的同层兄弟为 D，上一层兄弟为 `H(A || B)`。

## 交付

写出两步计算式和可信根的来源。

<details>
<summary>参考解法</summary>

先计算 `right = H(C || D)`，再计算 `root = H(H(A || B) || right)`。按该树规定的编码执行，将结果与可信区块头或应用已确认的根核对。

</details>
