[![make.fun](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![rank](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/cocolats18-svg/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b-entry/rank.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![reward](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/cocolats18-svg/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b-entry/reward.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)

# One Sentence That Fixes Coding Agents

A tiny program (`main.ts`) that writes one sentence to `/output/entry.txt` — a
system-prompt line for AI coding agents that closes the verification loop:

> Before you call it done, run the tests, read the output, and quote the result — never describe code you have not executed.

The line targets a real failure mode: agents declaring work done on the basis
of code they wrote but never executed. It names the exact behavior instead
(run the tests, read the output, quote the result), so it can be pasted into
a system prompt or `CLAUDE.md` unchanged.

Run it with:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/b42-out-fixes-coding-agents node main.ts
```

Entry for the [make.fun bounty](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b).
