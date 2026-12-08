# 一个分页令牌如何绑定过滤范围

[回到对应课程](../course/03-development/05-graphql-indexing.md)

## 练习数据

导出请求原来只看账户 A，之后用户改成 A 和 B，界面仍保留旧游标。

## 交付

给出服务端校验和页面恢复条件。

<details>
<summary>参考解法</summary>

游标绑定查询范围和快照。扩大账户范围后从新查询的第一页开始，验证旧响应不会追加到新结果。

</details>
