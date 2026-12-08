# 发布前核对 ABI 与已确认部署产物

[回到对应课程](../course/03-development/10-release-deployment-review.md)

## 练习数据

新网页把 `redeem(uint256)` 编进 ABI。该环境的部署产物声明用户应调用 `redeem(uint256,address)`。

## 交付

列出发布检查和失败时保留的证据。

<details>
<summary>参考解法</summary>

对照环境链 ID、部署地址和经验证的部署产物，比较完整函数签名。用正式前端构建产物生成 calldata 并在对应环境模拟。发现不一致时阻止发布，记录构建 commit、部署版本和失败调用。

</details>
