[All cases](../README.md) · [中文首页](../README.zh-CN.md) · [How we compared](../METHOD.md)

# Test demand before writing software

**Startups / G** · Short prompt preferred

A booking at a stated fee tests willingness to pay more directly than forwarding a free report. The shorter answer also spots the difference between “no need this week” and “no demand.”

## Copy the short prompt

```text
Design a quick test of demand for this idea before I build it. Tell
me what to do and how to tell whether to keep going.
```

Append your own material, or use the sample below.

<details>
<summary>中文提示词 · 一行代码都没写，怎么验证付费需求？</summary>

愿意按明示价格预订下一份报告，比转发免费报告更接近付费意愿。本周恰好不用交报告的人，也不能直接算拒绝。

```text
在动手开发前，
帮我设计一个快速验证需求的实验。
告诉我具体怎么做，
看到什么结果才值得继续。
```

在后面贴上你的材料。中文为改写版，本次对照使用英文。

周五才收材料，可能来不及当周交付和确认复购。应提前收件。示例中的门槛只是建议，没有实际联系客户。

</details>

## Same input for both prompts

```text
Idea: A service that converts messy podcast transcripts into
timestamped sponsor reports. I can reach six independent podcasters
this week. I have no software yet and no budget. Hosts say they like
the idea.
```

**What to look for** · Look for a credible signal of demand, a feasible test with six hosts, and a decision rule.

## Detailed prompt

```text
Design a quick test of demand for this idea before I build it. Pick
the riskiest assumption. Offer a manual version inside the stated
constraints. Write the exact ask a prospect would receive. Count
only a costly action that tests the assumption. Define the
denominator, deadline, stop rule and next decision before seeing
results. Identify one plausible false positive and how to rule it
out. Label proposed thresholds as choices, not evidence.
```

## Short prompt output

Ask all six hosts when they next owe a sponsor a report. Offer to prepare one free by hand. Quote your fee for subsequent reports upfront.

Ask for a real transcript and episode audio by Friday. Send back a simple report listing each sponsor, ad timestamp, and spoken mention. Ask hosts to book their next report at the quoted fee.

Keep testing manually if at least two hosts send files and one books a paid follow-up. Otherwise, find out what stopped them. If few have sponsor reporting obligations, test with hosts who do before judging demand.

## Detailed prompt output

Riskiest assumption: Hosts will trust the report enough to send it to sponsors.

Ask all six hosts Monday:

“Have a sponsor report due this week? Send me your raw transcript and audio by Tuesday. I’ll manually create a free timestamped report by Thursday. If you send it, share redacted delivery confirmation by Friday.”

Count only verified deliveries against pre-existing sponsor obligations, excluding courtesy forwards.

Proposed decision thresholds, not evidence: Stop Friday. Two or more of six deliveries justify a paid manual pilot. One warrants interviews. Zero means shelve the idea. No software yet.

## Where this can fail

Friday is too late to collect files and still test a second booking that week. Move intake earlier. The sample cutoffs are proposals. No customers were contacted.

---

[Compare another pair](../README.md) · [Browse the collection](../COLLECTION.md) · [Submit a counterexample](../CONTRIBUTING.md)
