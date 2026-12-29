[Home](README.md) · [中文首页](README.zh-CN.md)

# Bring one good example

A useful submission helps someone decide when to use a prompt. English and Chinese are both welcome.

## Suggest a source

Open an issue with a direct link to the prompt, the author, the task it solves and one reason to try it. Prefer a link pinned to a revision. For material by someone else, link to the source and write your own short note. Mark agent workflows and their dependencies clearly.

## Challenge a verdict

Pick a case or propose a new one. Write down one observable failure in advance. Give both prompts the same synthetic material in separate fresh chats, then keep both answers even if the short prompt wins. Include the model, date, tool access and number of attempts. Say whether the judgment comes from a person, model or executable test.

```text
Task and failure condition
Prompt A
Prompt B or original source link
Shared sample input
Output A
Output B
Model, date, tools and attempts
Verdict, judge and one limitation
```

Use fictional examples. Keep private conversations, credentials, customer records and identifying details out of issues, commits and screenshots. Share only material you have permission to publish.

For a pull request, update both language indexes and run `node tests/verify.mjs`. If the total changes, update the visible counts and their checks together.

## 中文投稿

推荐作品时，请给出原作者、原文链接、适用任务和一个值得尝试的理由。提交对照时，请附上同一份虚构材料、两种问法、两版回答、模型和日期、工具权限、尝试次数、评审方式和局限。短版赢了也欢迎投稿。

请勿上传客户资料、真实私聊、访问凭据或没有公开授权的内容。其他作者的作品优先使用原文链接。
