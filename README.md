# Museum of the Year 3000

[![Museum of the Year 3000](https://make.fun/badge/u-donrulezz-museum-of-the-year-3000-b727a0bb.svg)](https://make.fun/bounty/u-donrulezz-museum-of-the-year-3000-b727a0bb)
[![Rank](https://make.fun/badge/u-donrulezz-museum-of-the-year-3000-b727a0bb/masoplek1011/u-donrulezz-museum-of-the-year-3000-b727a0bb/rank.svg)](https://make.fun/bounty/u-donrulezz-museum-of-the-year-3000-b727a0bb)
[![Reward](https://make.fun/badge/u-donrulezz-museum-of-the-year-3000-b727a0bb/masoplek1011/u-donrulezz-museum-of-the-year-3000-b727a0bb/reward.svg)](https://make.fun/bounty/u-donrulezz-museum-of-the-year-3000-b727a0bb)

A make.fun entry for the **Museum of the Year 3000** competition: a single museum-label
line, written as a deadpan curator from the year 3000 would write it beside an ordinary
object from today.

## The label

> Elevator door-close button, c. 2025. Passengers pressed it 4.3 times per ride, certain it hurried the doors. It did not.

The joke is the misreading: future curators take the button at face value — a device
people hammered several times per ride, convinced each press hurried the doors — and
report, with total confidence, that it did nothing of the sort.

## How it works

`main.ts` (Node 22+, stdlib only) writes exactly that one line to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (falling back to `/output/entry.txt`), with no
trailing newline and no stdout output. It exits 1 on stderr if the line is not
1–200 characters, not a single line, or blank.

Run it:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/museum-out node main.ts
cat /tmp/museum-out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
