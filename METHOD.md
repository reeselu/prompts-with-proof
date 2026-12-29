[Home](README.md) · [中文首页](README.zh-CN.md)

# What counts as proof here?

A reader can see the input, the prompts, the outputs and the judgment. A single pair tells you what happened on that example. It cannot establish a general win rate.

## First run · 2026-12-29

- All cases use fictional English inputs. Chinese versions are editorial adaptations and have not been evaluated.
- Generation used separate Codex agent sessions in the GPT-6 family. The exact serving snapshot, sampling parameters and seed were unavailable. No external tools were used to produce the answers.
- Two fresh sessions handled A–D and two others handled E–G. Each session received a batch with one variant per task. We alternated which session received the short version. H used two fresh, single-task sessions.
- A through G used prompts written for this collection. H paired an original short prompt with Fabric’s [extract_predictions](https://github.com/danielmiessler/Fabric/blob/4f51c7e8f8b838cb6eb5f9f1db9ce6e82d5f0113/data/patterns/extract_predictions/system.md) pattern as a user message. We keep a pinned link to the upstream prompt.
- The cases preserve the answer text, with task labels removed and spacing adapted for Markdown. The prompt blocks wrap long lines for readability.
- Separate AI reviewers received the task facts, criteria and answers, with the variant labels and prompts withheld. Some evidence was reformatted or condensed for review. Reviewers could still infer which prompt was more detailed. The criteria were supplied at review time. We have no independent human ratings.
- A tie means both met the practical criteria. We put the shorter prompt first on ties. Dialogue and headline choices reflect editorial taste. A preference does not certify that every instruction was followed.

## Recreate a run

For the closest replay of A–G, use this shared instruction. Each batch appended its tasks in letter order, with an identifier, prompt and sample input for each. Substitute “three” for “four” in the second batch.

```text
Answer the four independent requests below in English, in order.
Use no tools, no preamble, no closing remarks. Start each answer
with its identifier on a line by itself. Stay within 100 words per
answer. Treat each request independently.
```

| Task IDs | Session 1 | Session 2 | Reviewer verdicts |
| --- | --- | --- | --- |
| A B C D | Short, detailed, short, detailed | Detailed, short, detailed, short | Tie, short, tie, detailed |
| E F G | Short, detailed, short | Detailed, short, detailed | Tie, short, short |
| H | Short | Fabric | Tie |

For H, prepend “Use no tools. Return the requested answer only.” to each variant, then add the memo. The Fabric pattern ends with an input marker.

For everyday use, try one task in two fresh chats with the same model and identical material. Write down what would count as a failure before opening either answer. For a stronger challenge, try a second input with one important fact changed.

## What can be checked mechanically?

Run `node tests/verify.mjs` with a recent Node.js release. The suite checks the local links, source pins, case structure, reported tally and selected answer constraints. It also recalculates the traffic example and replays the stale search response. It makes no model calls and cannot judge the quality of prose.

## 中文说明

用同一份虚构材料比较两种问法。每种只跑一次，分别交给不同会话生成。另一个 AI 评审只看题目背景、判断标准和回答，部分内容经过排版或压缩。评审有可能从答案猜出问法。样例少、没有真人评分，也没有跨模型验证。中文提示词是方便使用的改写版。

想自行复试，可以开两个全新对话，使用相同模型和材料。先写下什么情况算失败，再对照两份回答。最后改变一个关键事实，看结果是否跟着变。
