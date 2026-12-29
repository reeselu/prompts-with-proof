[All cases](../README.md) · [中文首页](../README.zh-CN.md) · [How we compared](../METHOD.md)

# Did the redesign improve conversion?

**Data / A** · Tie · keep the short prompt

Both found the reversal. At the old traffic mix the result is 13.4%, even though the headline rate rose to 29.6%. The longer prompt earns its space if a teammate needs to audit the arithmetic.

## Copy the short prompt

```text
Did conversion improve after the redesign? Give the team a short
readout, with the numbers and your recommendation.
```

Append your own material, or use the sample below.

<details>
<summary>中文提示词 · 改版后转化率涨了，功劳该算给谁？</summary>

两版都发现两个渠道各自的转化率都下降了。按原来的流量比例重算，新转化率只有 13.4%。需要别人复核算式时，再用长版。

```text
改版后转化率提高了吗？
给团队一段简短结论，
附上关键数字和你的建议。
```

在后面贴上你的材料。中文为改写版，本次对照使用英文。

遇到某个渠道只在一个时期出现，先确定怎么处理，再做加权。

</details>

## Same input for both prompts

```text
Data: Completed signups / visitors. Before: search 80/200, social
80/800. After: search 280/800, social 16/200. No experiment was run.
```

**What to look for** · Check the overall and channel rates, recompute with the old traffic mix, and avoid a causal claim.

## Detailed prompt

```text
Did conversion improve after the redesign? Give the team a short
readout and a recommendation. Rebuild each overall rate from counts.
Compare like-for-like segments, then hold the earlier mix fixed and
recalculate the later rate. Show the arithmetic. If the directions
disagree, explain the reversal in everyday language. Separate what
the numbers establish from what would require a controlled test. If
the input cannot support a calculation, name the missing field.
```

## Short prompt output

Overall conversion rose from 16% (160/1,000) to 29.6% (296/1,000). But search fell from 40% to 35%, and social fell from 10% to 8%. Search, the higher-converting channel, grew from 20% to 80% of visitors. At the old traffic mix, the new rates would yield 13.4%, down 2.6 percentage points.

We can’t attribute either change to the redesign. Run a randomized A/B test within each channel before declaring a win.

## Detailed prompt output

Overall conversion rose from (80+80)/(200+800) = 16% to (280+16)/(800+200) = 29.6%. Both segments declined. Search fell from 80/200 = 40% to 280/800 = 35%. Social fell from 80/800 = 10% to 16/200 = 8%.

At the earlier traffic mix, later conversion was (200×35% + 800×8%)/1,000 = 13.4%, down 2.6 percentage points. Search visitors converted more often and grew from 20% to 80% of traffic, masking both declines.

Run a randomized A/B test within each channel before crediting or blaming the redesign.

## Where this can fail

If a channel appears in only one period, ask how to handle it before reweighting.

---

[Compare another pair](../README.md) · [Browse the collection](../COLLECTION.md) · [Submit a counterexample](../CONTRIBUTING.md)
