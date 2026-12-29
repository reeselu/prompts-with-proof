[All cases](../README.md) · [中文首页](../README.zh-CN.md) · [How we compared](../METHOD.md)

# Catch results that come back after you clear search

**Code review / C** · Tie · keep the short prompt

Both answers found the early return. The local regression check replays the exact sequence against the original function and a one-line move.

## Copy the short prompt

```text
Review this patch before merge. Is it safe? Give the most important
issue and a test.
```

Append your own material, or use the sample below.

<details>
<summary>中文提示词 · 搜索框清空后，旧结果为什么又冒出来了？</summary>

两版都发现清空输入时没有让旧请求失效。仓库的回归测试实际运行了原函数和调整一行后的版本。

```text
合并前帮我审查这段改动。
能安全合并吗？
指出最重要的一个问题，
并给出能复现问题的测试。
```

在后面贴上你的材料。中文为改写版，本次对照使用英文。

样例假定请求成功。请求失败和加载状态需要另测。

</details>

## Same input for both prompts

```text
Contract: search results should match the current query, even when
empty. The UI calls this function on every edit. Assume fetchResults
always succeeds.
let latest = 0;
async function changed(q) {
  if (!q) { render([]); return; }
  const ticket = ++latest;
  const data = await fetchResults(q);
  if (ticket === latest) render(data);
}
```

**What to look for** · Identify the stale response, specify a repeatable test with a final assertion, and propose a minimal fix.

## Detailed prompt

```text
Review this patch before merge. State the user-visible rule in one
sentence. Try to break it with the shortest legal sequence of user
actions and completions, including a branch that returns early.
Trace the state at each step and name the first wrong output. Give a
deterministic regression test with a controlled completion order and
an explicit assertion, then propose the smallest repair. Label
anything you have not run. If you cannot find a violation, say which
sequences you checked.
```

## Short prompt output

Block the merge. Clearing the query renders an empty list but leaves the previous request’s ticket valid. Its response can repopulate results while the search box is empty.

Move `const ticket = ++latest;` above the empty-query check so every edit invalidates outstanding requests.

**Regression test** — Start `changed("cats")` with a deferred response. Call `changed("")` and verify the list clears immediately. Resolve the first request with a nonempty result, await its completion, and verify the list stays empty.

## Detailed prompt output

Results must match the current query, with an empty list when cleared.

**Static review only. Regression test unrun.** Start with `latest=0` and an empty list. Stub `fetchResults` with a deferred promise.

1. Call `p = changed("a")`. Ticket and `latest` become 1. Fetch pending.
2. Await `changed("")`. It renders `[]` and returns early. `latest` stays 1.
3. Resolve the fetch with `["a"]`, then await `p`. The ticket still matches 1. First wrong output is `["a"]` for an empty query.

Assert `expect(lastRendered).toEqual([])`. Move `const ticket = ++latest` above the empty-query check.

## Where this can fail

This example assumes successful requests. A rejected request or a loading indicator needs separate coverage.

---

[Compare another pair](../README.md) · [Browse the collection](../COLLECTION.md) · [Submit a counterexample](../CONTRIBUTING.md)
