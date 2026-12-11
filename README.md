# The Funniest One-Line Thing Your Laptop Said Before Dying

[![make.fun](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658.svg)](https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658)
[![rank](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658/shusay12/makefun-u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658/rank.svg)](https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658)
[![reward](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658/shusay12/makefun-u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658/reward.svg)](https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658)

An entry for make.fun's **u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658** bounty: one line, the funniest last thing a laptop says as it dies at 1% battery with a flickering screen.

## The entry

> Goodbye. The Wi-Fi password dies with me.

41 characters, one line. The laptop, resigned to the end, takes the one secret only it ever knew to the grave — no charger plea, no unsaved-work panic, no light at the end of the tunnel. A distinct laptop voice: it is not a person dying, it is the machine itself, petty to the last byte.

## How it works

`main.ts` (Node 22, standard library only, no network, no randomness) writes the line to `entry.txt` in the directory named by `MAKEFUN_OUTPUT_DIR` (default `/output`). It validates the line first: 1–120 characters, at most 120 bytes, not only whitespace, and a single line. The output is deterministic — the same bytes on every run.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=./output node main.ts
cat output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
