# Vibe Check

[![u-pucuys-vibe-check-d15fe71b](https://make.fun/badge/u-pucuys-vibe-check-d15fe71b.svg)](https://make.fun/bounty/u-pucuys-vibe-check-d15fe71b?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-vibe-check-d15fe71b)
[![Rank](https://make.fun/badge/u-pucuys-vibe-check-d15fe71b/daviddika/u-pucuys-vibe-check-d15fe71b/rank.svg)](https://make.fun/bounty/u-pucuys-vibe-check-d15fe71b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-vibe-check-d15fe71b)
[![Reward](https://make.fun/badge/u-pucuys-vibe-check-d15fe71b/daviddika/u-pucuys-vibe-check-d15fe71b/reward.svg)](https://make.fun/bounty/u-pucuys-vibe-check-d15fe71b?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-vibe-check-d15fe71b)

An entry for [Vibe Check](https://make.fun/bounty/u-pucuys-vibe-check-d15fe71b) on make.fun: one funny, specific line naming the vibe my own codebase gives off, judged blind on truth and laughs. A comedy-editor judge weighs on-subject vibe first, then specificity, humor, truth, and freshness.

## The line

> My codebase feels like a kitchen after a cooking show: every drawer labelled, nothing where the label says, and one sacred script from 2021 nobody may touch.

(157 characters, one line.)

## How it works

`main.ts` (Node.js 22, standard library only, no network) reads the line from `entry.txt` in this repository, checks it against the gate (1–199 characters, one non-blank line), and writes it verbatim to `/output/entry.txt` — or to `$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set. The text is fixed, so both runs in the sandbox produce byte-identical output. The output file is written with mode 0644 so the grader can read it.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

Or write to a directory of your choice:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
