# 收到替代回执后如何更新前端交易状态

[回到对应课程](../course/03-development/09-transaction-ui-state-machine.md)

## 练习数据

用户提交交易 H1，随后钱包返回同 nonce 的 H2。H2 已成功上链，但 H2 的目标和 calldata 与 H1 不同。

## 交付

确定原业务状态，并写出界面应记录的证据。

<details>
<summary>参考解法</summary>

保留 H1 与 H2 的关联，标记原提交被其他调用替换。核对 H2 的链、发送方、nonce、目标和回执后展示替代状态。原业务仅在发现对应操作的有效回执后才能转为完成。

</details>
