<a id="top"></a>

# 流动性池：交易价格如何由储备变化产生

[课程首页](../../README.md) · [本阶段](README.md)

> **学习目标**：手算恒定乘积兑换，区分池深度、LP 收益和无常损失。
>
> **建议先读**：[DeFi](01-defi-overview.md)。本篇以 Uniswap V2 式双资产池为例。

## 先看一个场景

池中储备为 10 ETH 和 20,000 USDC。有人买走 ETH 后，池内 ETH 更少，后续报价会沿曲线改变。

**读完试一试**

分别计算交易后储备、LP 份额和相对直接持币的表现。

<details>
<summary>展开本篇目录</summary>

- [1. 没有对手挂单，为什么还能成交](#section-1)
- [2. 恒定乘积模型](#section-2)
- [3. 加入 0.3% 手续费](#section-3)
- [4. LP 份额与收益](#section-4)
- [5. 无常损失如何计算](#section-5)
- [6. 聚合器怎样选择路径](#section-6)
- [7. 自测与参考答案](#section-7)
- [8. 延伸阅读](#section-8)

</details>

---


<a id="section-1"></a>

## 1. 没有对手挂单，为什么还能成交

流动性提供者（LP）预先把两种资产存入合约，交易者向池中放入一种资产并取走另一种，数量关系由做市规则约束。

可以把池子理解为自动报价的库存。买走某资产越多，剩余库存越少，后续购买的价格通常越高。它不是按某个固定价格无限供应资产。

### 手算前先画两格库存

想象池子现在有 10 个 ETH、20,000 个 USDC。学员把 1,000 USDC 放进池子，希望拿出 ETH。USDC 库存变多，ETH 库存变少。用忽略手续费的恒定乘积模型，原来两格库存相乘是 200,000，加入后 21,000 USDC 对应约 9.52381 ETH 的剩余库存。因此学员取走约 0.47619 ETH。

如果按成交前的池内比例估算，1,000 USDC 看似能换到 0.5 ETH，但一笔兑换会改变库存。用成交总额和实际拿到的数量计算平均结果。下面的正式公式再引入手续费；把两格库存画对，就能检查输入、输出和单位。

<a id="section-2"></a>

## 2. 恒定乘积模型

设池中有 `x = 10 ETH`、`y = 20,000 USDC`，忽略手续费时：

```text
x × y = k = 200,000
池内边际参考价 = y / x = 2,000 USDC/ETH
```

用户投入 1,000 USDC：新的 USDC 储备为 21,000，对应 ETH 储备为 `200,000 / 21,000 ≈ 9.523810`，因此输出约 `0.476190 ETH`。

平均成交价为 `1,000 / 0.476190 ≈ 2,100 USDC/ETH`，高于交易前参考价。这里没有任何攻击，交易本身推动价格就会产生价格影响。

<a id="section-3"></a>

## 3. 加入 0.3% 手续费

V2 式模型按有效输入计算输出：

```text
有效输入 = amountIn × 0.997
amountOut = 有效输入 × reserveOut / (reserveIn + 有效输入)
```

以 USDC 为输入、ETH 为输出，`997 × 10 / (20,000 + 997) ≈ 0.474830 ETH`。手续费仍留在池中，实际储备乘积会增长；“k 永远不变”只是忽略费用等变化时的理想化叙述。

在代码中必须使用原始整数金额和正确精度。USDC 的原始整数单位与 ETH 不同，直接把两个储备相加或比较大小没有经济意义。

<a id="section-4"></a>

## 4. LP 份额与收益

在非初始注资且忽略细节的场景中，按当前比例增加 1 ETH 与 2,000 USDC，池子变成 11 ETH 与 22,000 USDC，新增 LP 份额约为 `1/11 ≈ 9.09%`。

LP 凭证代表按规则赎回资产的权利。V2 常用可替代 LP 代币；集中流动性仓位还包含价格区间等信息，不能统一当作相同的份额模型。

LP 收益需要看手续费和资产组合变化。资产数量增加，不保证用美元计价的价值增加。

<a id="section-5"></a>

## 5. 无常损失如何计算

对于理想化 50/50 恒定乘积池，忽略手续费，价格变化倍率为 r，相对于单纯持有两种资产的表现差异为：

```text
IL = 2 × sqrt(r) / (1 + r) - 1
当 r = 2，IL ≈ -5.72%
```

这不是说 LP 一定亏掉本金 5.72%，而是相对“原样持币”少约 5.72%。绝对盈亏可能为正，也可能为负。名字中的“无常”不意味着损失一定恢复；价格持续偏离或退出时，差异可能持续存在。

集中流动性不能直接套用上述全区间公式。区间外资产可能变成单侧，手续费与风险取决于具体仓位。

<a id="section-6"></a>

## 6. 聚合器怎样选择路径

一个兑换可能经过直达池、多个中间资产，或拆分到不同池子。聚合器应比较**扣除相关费用后的可执行输出**，同时考虑 Gas、代币税、路线可信度和报价过期。

TVL 高不等于当前价格附近深度大。对于集中流动性池，应该检查活跃区间深度。收益聚合器负责资金策略分配，与寻找最佳兑换路线的 DEX 聚合器也不是同一种产品。

<a id="section-7"></a>


[动手练习 · 流动性池加入一笔按比例存款后怎样核对储备](../../reference/workshop-amm-reserve-check.md)


[动手练习 · 池子报价方向互换后如何核对展示](../../reference/workshop-pool-input-output-direction.md)


[动手练习 · 按比例增加池子储备时如何复核报价](../../reference/workshop-pool-liquidity-ratio.md)


[动手练习 · 换方向后怎样区分池子比价与可成交报价](../../reference/workshop-amm-reverse-size.md)


[动手练习 · 按比例取走资金后参考比价怎样变](../../reference/workshop-liquidity-reserve-withdrawal.md)


[动手练习 · 按比例加仓后怎样核对供应份额](../../reference/workshop-amm-liquidity-share-mint.md)


[动手练习 · 储备采用不同小数位时怎样复算池内比价](../../reference/workshop-amm-price-normalization.md)


[动手练习 · 同池子用相同金额时手续费差如何反映到报价](../../reference/workshop-amm-reserve-fee-quote.md)


[动手练习 · 两个池比价相同时为什么还要比较深度](../../reference/workshop-amm-input-share-compare.md)


[动手练习 · 怎样用恒定乘积验证无手续费报价](../../reference/workshop-amm-invariant-fee-free.md)


[动手练习 · 先换入再按原池换回时怎样验证恒定乘积](../../reference/workshop-amm-reverse-trade-fee-free.md)


[动手练习 · 忽略精度时怎样复算带费的教学池报价](../../reference/workshop-amm-swap-fee-effective-quote.md)


[动手练习 · 按池份额计算退出时的双资产到账](../../reference/workshop-amm-proportional-exit-two-reserves.md)

## 7. 自测与参考答案

**问题**：把 1,000 USDC 拆成十笔，在同一个池子连续执行，能自动消除价格影响吗？

**答案**：不能。在没有外部交易补充或重置价格的理想模型里，累计储备变化仍然存在，且可能多付费用。跨时间执行还增加市场风险。

**练习**：把输入改成 100 USDC 和 5,000 USDC，分别计算输出，观察交易量相对储备的比例如何影响成交。

<a id="section-8"></a>

## 8. 延伸阅读

- [滑点](03-slippage.md)、[Uniswap V2 底层与防夹](05-uniswap-v2.md)。
- [Uniswap V2 文档](https://docs.uniswap.org/contracts/v2/overview)。

---

[← 返回学习导航](../../README.md) · [回到顶部](#top)

---

[上一课 · DeFi 全景与资金路径](01-defi-overview.md) · [下一课 · 价格影响、滑点与最低输出](03-slippage.md)
