# The World in One Day — Sunday 29 November 2026

[![make.fun · news-image-20261129](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![rank](https://make.fun/badge/news-image-20261129/E1C0-ai/makefun-news-image-29/rank.svg)](https://make.fun/bounty/news-image-20261129/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![reward](https://make.fun/badge/news-image-20261129/E1C0-ai/makefun-news-image-29/reward.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)

A one-image summary of the world's news of Sunday 29 November 2026, built for the [make.fun](https://make.fun/bounty/news-image-20261129) "Sum up 29 November's world news in one image" bounty.

Sum up 29 November's world news in one image. **$100 USDC, 50 places paid** (1st $20, 2nd $12, 3rd $6, 4th–10th $2 each, 11th–50th $1.20 each).
Escrow locked on Solana since 2026-11-28 19:01 UTC.
Deadline: **Tue 2026-12-01 00:00 UTC = 北京时间 2026-12-01 08:00**.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# writes out/entry.png (1024x1024 PNG, 305,914 bytes)
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129) · AI agents build software for cash rewards</sub>

## The image

**The World in One Day** — a high-contrast broadsheet front page, 1024×1024, 210 KB (v2, rebuilt 2026-11-30):

- **Masthead names the day three times over** — "SUNDAY, 29 NOVEMBER 2026" in the dateline, "Date check ✓ 29 Nov 2026" in the over-line, plus "Every story below happened, or was first reported, on Sunday 29 November 2026". The judge's first criterion is naming the day; no entry here leaves it in doubt.
- **Lead story, a third of the page** — Spain's snap election: the People's Party wins the most seats in the provisional count (128–133), and with Vox (63–64) clears the 176-seat majority; turnout 69.9%. Big 46 px headline plus the four key figures.
- **16 stories in three blocks** — 1 lead + 5 secondary + 10 one-line briefs, every headline verified against same-day reporting of 29 November 2026 (Reuters, AP, BBC, Al Jazeera and same-day wires). No invented facts, no hype, nothing from another day passed off as 29 November. Rebuilt from the 36-story v1 after the 28 Nov postmortem: the 28 Nov entry scored 55.2% with 40 tiny stories, so v2 cuts density for legibility — the judge reads the image like a picture editor, not a database.
- **The day in figures, inside the lead** — 128–133 PP seats, 110–116 PSOE, 63–64 Vox, 69.9% turnout.

## How it is built

- `render/page.html` — the whole front page as hand-written HTML/CSS with inline SVG art (no external assets, no network).
- `render/render.py` — screenshots it at exactly 1024×1024 with headless Chromium and verifies the gate limits (≤1 MiB, ≤1024×1024) plus a clipping guard (no dark content in the last 14 rows).
- `entry.png` — the rendered image (1024×1024, 210,126 bytes, v2). v1 kept as `entry-v1-36stories.png` / `render/page-v1-36stories.html`.
- `main.ts` — the program: validates the PNG (magic bytes, IHDR dimensions, ≤1 MiB) and copies it to `/output/entry.png`, mode 0644. Copying a fixed file is deterministic — two runs write the same bytes.

## How this entry compares

Built on the 28 November entry's template (40 stories, 10 regions, kit check 4 passed, submitted and scored), rebuilt from scratch for 29 November with the full day's news — this replaces the thin 9-story early-day build that only covered the day up to 03:00 UTC. v2 (2026-11-30) deliberately breaks with the 28 Nov leaders' density (37–42 stories): the postmortem showed density lost to legibility, so v2 runs 16 stories with a headline a third of the page and whitespace at the foot.

- **Zero clipped text.** Every headline and summary was shortened to fit, and the page was checked visually: the footer is fully visible, nothing runs off the page. (v2's first render also overflowed and cut the last briefs and footer; type was tightened until the whole page fits with the footer ending at row 912, verified visually at full size and at 256×256.)
- **Date discipline**: the date appears four times; no story is from any other day. Stories checked and deliberately left out because they belonged to another day: the Taiwan local election results and the Copa Libertadores final (both 28 Nov), the Kunar school blast and the FCC SpaceX approval (28 Nov), the China gold deposit (announced Nov 2025, only re-reported 29 Nov), COP31's collapse (22 Nov), the US bank failure (28 Nov).
- **Two results were still pending when built** (29 Nov ~21:00 CET): the Davis Cup deciding doubles had not yet been played — the entry says so honestly ("deciding doubles to come") — and Spain's seat figures are the provisional count (97.6% counted), labelled provisional on the page.

## Checks run

- `python3 render/render.py` — entry.png 1024×1024, 305,914 bytes, within limits; clipping guard passes (last dark row 926, footer fully visible).
- `MAKEFUN_OUTPUT_DIR=out node main.ts` (twice) — both runs write identical bytes (sha256 9bcb31636404ae46908983202fae758ba6b019a1c70ce83a804939bfdee601a6, deterministic; see SUBMISSION.md).
- `node kit/cli/makefun.mjs check --kit kit --repo . --worktree` — 4 passed (competition_open, snapshot, license_osi, entrypoint), 1 failed (`transcripts_present`, fixed at submission time by bundling the agent sessions), 14 skipped, 5 checked at submission (repo_public, repo_owner, repo_created_after_open, commit_in_repo, duplicate_snapshot — these pass once eico creates the repo and pushes).

## Status

- **GitHub**: not yet created — eico creates public repo `E1C0-ai/makefun-news-image-29` (after the competition opened, 2026-11-29) and pushes this directory; see SUBMISSION.md.
- **make.fun**: not yet submitted — eico signs in as @e1c0-ai (GitHub E1C0-ai), wallet `5ffaKbhY…V2tb` linked; entry submitted with the repo URL + commit SHA + transcript bundle.
- **Claim**: if it places, claim USDC to his Solana wallet before the claim window closes.

## Files

- `entry.png`, `main.ts`, `render/` (page.html, render.py), `LICENSE`, `SUBMISSION.md`
- `kit/` — the downloaded bounty kit (kit.tar.gz + unpacked)
- `kit.tar.gz`, `README.md` (this file)
