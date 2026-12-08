# 为什么两种顺序运行转账测试应得到同样结果

[回到对应课程](../course/03-development/02-solidity-testing.md)

## 练习数据

测试 A 修改余额，测试 B 独立检查初始余额。两个用例共用一套测试数据。

## 交付

设计运行顺序和值的断言。

<details>
<summary>参考解法</summary>

每个用例从相同夹具启动或恢复快照。分别执行 A 后 B 和 B 后 A，断言 B 始终看到初始余额，A 结束时看到预期变动。

</details>
