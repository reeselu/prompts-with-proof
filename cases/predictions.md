[All cases](../README.md) · [中文首页](../README.zh-CN.md) · [How we compared](../METHOD.md)

# Turn a memo into forecasts you can check later

**Research / H** · Tie · keep the short prompt

Both preserve the three forecasts. The short version separates the revenue goal explicitly. Fabric adds a useful verification column and gives the denominator for the mobile metric.

## Copy the short prompt

```text
Extract the predictions from this memo so our team can check them
later.
```

Append your own material, or use the sample below.

<details>
<summary>中文提示词 · 把老板的预测整理成日后能核查的清单</summary>

两版都正确提取了三项预测。短版单列了营收目标，Fabric 版还写清了如何核验手机端注册占比。

```text
请提取这份备忘录中的预测，
方便团队日后逐项核验。
```

在后面贴上你的材料。中文为改写版，本次对照使用英文。

核验前先约定活跃团队的定义和每周从哪一天开始。

</details>

## Same input for both prompts

```text
Memo dated 4 March 2026. We reached 600 active teams in February. I
give us a 70% chance of passing 900 active teams by the end of June.
If the mobile release ships by May 1, I expect at least 30% of June
signups to come from phones. We aim to double revenue. I suspect
weekly support tickets will fall below 40 by the end of July.
```

**What to look for** · Preserve conditions, dates, thresholds and confidence. Exclude goals and historical results from the forecasts.

## Source prompt

Open [Fabric · extract_predictions](https://github.com/danielmiessler/Fabric/blob/4f51c7e8f8b838cb6eb5f9f1db9ce6e82d5f0113/data/patterns/extract_predictions/system.md). Paste the full pattern and put the memo after its final input marker. The upstream text stays with its author.

## Short prompt output

**Forecasts recorded on 4 March 2026**

| Deadline or period | Prediction | Confidence | Condition |
|---|---|---|---|
| By 30 June 2026 | Active teams exceed 900. | 70% | None |
| June 2026 | Phones account for at least 30% of June signups. | “I expect” | Mobile release ships by 1 May 2026. If it ships later or never ships, mark this forecast inapplicable. |
| By 31 July 2026 | Weekly support tickets fall below 40. | “I suspect” | None |

The memo reports 600 active teams in February as a past result. Doubling revenue is a goal, with no deadline or baseline specified.

## Fabric prompt output

- Active teams will exceed 900 by June 30, 2026.
- If mobile ships by May 1, phones will account for ≥30% of June signups.
- Weekly support tickets will fall below 40 by July 31, 2026.

| Prediction | Confidence | Date | How to Verify |
|---|---|---|---|
| Active teams will exceed 900. | 70% | June 30, 2026 | Check whether active team counts exceed 900 by the deadline. |
| If mobile ships by May 1, phones will account for ≥30% of June signups. | Expected, unquantified | June 30, 2026 | Confirm release by May 1, then divide June phone signups by total June signups. |
| Weekly support tickets will fall below 40. | Suspected, unquantified | July 31, 2026 | Check whether weekly support ticket volume drops below 40 by the deadline. |

## Where this can fail

Define “active team” and the start of a reporting week before scoring the forecasts.

---

[Compare another pair](../README.md) · [Browse the collection](../COLLECTION.md) · [Submit a counterexample](../CONTRIBUTING.md)
