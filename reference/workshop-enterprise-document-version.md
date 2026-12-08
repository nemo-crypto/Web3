# 合同更新后怎样复核旧版存证

[回到对应课程](../course/08-applications/11-enterprise-and-credentials.md)

## 练习数据

合作方提交 PDF v2，而链上存证关联 v1 的文件哈希。业务要求能回溯各自签署的版本。

## 交付

写出验证动作及应保存的记录。

<details>
<summary>参考解法</summary>

按协议所用算法分别重算两版文件哈希。按已保存的版本号、签署时间和链上交易核对 v1。将 v2 作为独立版本重新走签署和存证流程。

</details>
