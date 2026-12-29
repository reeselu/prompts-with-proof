[All cases](../README.md) · [中文首页](../README.zh-CN.md) · [How we compared](../METHOD.md)

# Rank customer problems without counting the same customer four times

**Product / E** · Tie · keep the short prompt

Two accounts want scheduled reports. Only one has an unresolved export issue, but the risk warrants checking it first. Both versions get there. The long one keeps row IDs for an audit.

## Copy the short prompt

```text
Which product problem should we fix next? Rank the issues in this
inbox and give the team a short rationale and a next step.
```

Append your own material, or use the sample below.

<details>
<summary>中文提示词 · 同一客户催四次，优先级就该更高吗？</summary>

想要定时报表的有两家，导出缺数据的只剩一家。两版都建议优先核查导出问题。想沿原记录逐行复核时，长版更方便。

```text
下一个最该解决的产品问题是什么？
按优先级排列这些反馈，
给团队一段简短的理由和下一步行动建议。
```

在后面贴上你的材料。中文为改写版，本次对照使用英文。

受影响的客户数只能反映范围，严重程度还要单独判断。

</details>

## Same input for both prompts

```text
Inbox: 01 Ash at Kite: Please add dark mode. 02 Ben at Kite: +1 for
dark mode. 03 Dee at Luna: Export drops the last invoice. 04 Ash at
Kite: Dark mode ETA? 05 Jo at North: Our last invoice is missing in
CSV. 06 Bo at Pine: Can we schedule reports? 07 Sam at Vale:
Scheduled reports, please. 08 Dee at Luna: Correction, the invoice
was filtered out. All good here. 09 Sales: Reposting Kite’s request
for dark mode.
```

**What to look for** · Count independent accounts, handle the retraction, distinguish demand from severity, and specify a check.

## Detailed prompt

```text
Which product problem should we fix next? Reconstruct the latest
unresolved need per account. Collapse coworkers, forwards and
follow-ups into one vote per account per issue. Cite row IDs,
including any retractions. Rank by distinct open accounts.
Separately flag the most consequential credible failure and the
smallest check that could change your recommendation. If priorities
diverge, tell us what to do first and why.
```

## Short prompt output

1. **Missing invoice in CSV** — North has one unresolved report. Luna withdrew its report. A missing invoice could distort financial records. Reproduce North’s export with its filters and compare the CSV against the invoice list.
2. **Scheduled reports** — Two independent customers, Pine and Vale, requested this. Ask both what they send, when, and to whom.
3. **Dark mode** — Four messages trace back to one customer, Kite. Confirm whether it blocks anyone’s work.

Investigate the export first. If the filters explain it, move scheduled reports to the top.

## Detailed prompt output

1\. Scheduled reports — 2 accounts. Pine (06), Vale (07).<br>
2\. Dark mode — 1 account. Kite (01, 02, 04, 09).<br>
2\. Missing CSV invoice — 1 account. North (05). Luna retracted its report (03, 08).

Investigate North first. An incomplete financial export could cause billing errors. Compare North’s final eligible invoice against the CSV using identical filters. If it’s missing, fix export integrity first. If filtering explains it, prioritize scheduled reports.

## Where this can fail

Account counts measure reach. They cannot tell you how much damage the problem causes.

---

[Compare another pair](../README.md) · [Browse the collection](../COLLECTION.md) · [Submit a counterexample](../CONTRIBUTING.md)
