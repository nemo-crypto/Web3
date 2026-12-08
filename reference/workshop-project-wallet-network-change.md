# 钱包读取器怎样验收链变更后的活动列表

[回到对应课程](../course/10-projects/01-project-wallet-reader.md)

## 练习数据

用户从链 A 切换到链 B，地址文本相同。之前 A 的列表有 8 条，B 的查询尚未完成。

## 交付

写出等待状态及收到 B 后的验收。

<details>
<summary>参考解法</summary>

显示已切至 B、活动加载中。A 的历史只能按 A 的网络展示。拿到 B 的结果后，核对每条链接指向 B 的浏览器，并忽略迟到的 A 响应。

</details>
