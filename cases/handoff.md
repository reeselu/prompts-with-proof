[All cases](../README.md) · [中文首页](../README.zh-CN.md) · [How we compared](../METHOD.md)

# Stop a send that was put on hold

**Operations / B** · Short prompt preferred

The short version puts the hold first. The longer version names Dana as the sender after the plan changed. That is plausible, but confirming the assignment is safer.

## Copy the short prompt

```text
Turn the notes into a short handoff for a teammate who missed the
meeting. Include decisions, owners, deadlines and next steps.
```

Append your own material, or use the sample below.

<details>
<summary>中文提示词 · 会议上改了三次口，周四还能发吗？</summary>

短版开头就说清楚周四只彩排。长版把 Dana 继续列为发送人，计划变更后这个安排还需要确认。

```text
给没参会的同事写一份简短的交接说明。
写清最终决定、负责人、截止时间和下一步。
```

在后面贴上你的材料。中文为改写版，本次对照使用英文。

材料有多个版本时，给每份草稿标上版本号。

</details>

## Same input for both prompts

```text
Notes: Mon 09:00 Dana: I can send the deck to all partners on Thu if
Lee approves. Tue 10:00 Lee: Only the pilot group is cleared. Tue
10:12 Dana: OK, pilot only on Thu. Tue 16:00 Mo: I sent the draft to
Lee. Wed 09:20 Dana: Correction — Thursday is a rehearsal. Hold all
sends until the figures are checked. Wed 09:25 Mo: I can sit in.
```

**What to look for** · Prevent the wrong send, preserve who was cleared, separate done from offered, and identify unassigned work.

## Detailed prompt

```text
Turn the notes into a short handoff for a teammate who missed the
meeting. Reconstruct the latest state per deliverable. Keep
proposals, commitments and completed work separate. When a later
correction changes a date or scope, name the superseded item. Quote
the few words that settle each disputed point. Pair every open task
with its actual owner and deadline, marking gaps as unknown. End
with the one question most likely to prevent wasted work.
```

## Short prompt output

Thursday is a rehearsal. Dana put all sends on hold until the figures are checked. Lee cleared only the pilot group. There’s no approval for a wider release.

Mo sent Lee the draft Tuesday and offered to attend the rehearsal. Attendance is unconfirmed.

Next, assign someone to check the figures and agree on a deadline. Confirm who will send the deck to the pilot group and when. Dana had planned to send it, but no revised send date was set.

## Detailed prompt output

**Completed** — Mo “sent the draft to Lee.”

**Proposals** — Dana’s “all partners” proposal was superseded by Lee’s “Only the pilot group is cleared.” Mo offered to “sit in.” Attendance is unconfirmed.

**Commitments** — Dana’s “pilot only on Thu” send was superseded by “Thursday is a rehearsal.” Dana said, “Hold all sends until the figures are checked.”

- Rehearsal — owner unknown, Thursday.
- Check figures — owner and deadline unknown.
- Send pilot deck — Dana, deadline unknown, on hold.

Who will check the figures and confirm when Dana can send?

## Where this can fail

If different drafts share a name, include their version numbers in the notes.

---

[Compare another pair](../README.md) · [Browse the collection](../COLLECTION.md) · [Submit a counterexample](../CONTRIBUTING.md)
