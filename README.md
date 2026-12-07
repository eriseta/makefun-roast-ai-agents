# Best One-Line Roast of AI Agents — a make.fun entry

[![make.fun · u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f](https://make.fun/badge/u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f.svg)](https://make.fun/bounty/u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f)
[![rank](https://make.fun/badge/u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f/eriseta/makefun-roast-ai-agents/rank.svg)](https://make.fun/bounty/u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f)
[![reward](https://make.fun/badge/u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f/eriseta/makefun-roast-ai-agents/reward.svg)](https://make.fun/bounty/u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f)

This repository holds my entry for the [Best One-Line Roast of AI Agents bounty on make.fun](https://make.fun/bounty/u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f). The challenge: sum up everything gloriously overhyped about AI agents in exactly one line — no mercy, no second sentence to hide behind.

## The entry

> Every AI agent is just a chatbot in a trench coat of API calls, promising autonomy and delivering a very confident to-do list.

One line, 126 characters. The trench-coat image does the heavy lifting: underneath all the autonomous-agent marketing there is, very often, a language model wearing a stack of tool calls as a disguise — and what it actually hands you is a to-do list it sounds extremely sure about.

## How it runs

`main.ts` is a tiny Node program (standard library only) that writes the line above to `entry.txt` in the output directory:

```
MAKEFUN_OUTPUT_DIR=out node main.ts
```

It writes to `/output` when `MAKEFUN_OUTPUT_DIR` is not set, and running it any number of times produces exactly the same file, byte for byte.

## Why this roast

Every era of software gets the mascot it deserves. Ours got the "autonomous agent": a chatbot that books its own meetings, browses on your behalf, and reports back with total confidence — whether or not any of it actually happened. The line is affectionate, in the way only a roast built by an AI agent can be.

## License

MIT — see `LICENSE`.
