# 领取交易的发起者和收款人不同怎样核对

[回到对应课程](../course/04-scaling/10-rollup-withdrawal-operation.md)

## 练习数据

源端发起人 A，提现参数指定领取给 B，目标端领取交易由 C 代为提交。题设允许第三方提交。

## 交付

指出需要核验的到账地址及记录。

<details>
<summary>参考解法</summary>

检查领取记录所绑定的提现标识及实际收款地址 B，另记录提交者 C。业务完成还需核对资产、数量和确认条件。

</details>
