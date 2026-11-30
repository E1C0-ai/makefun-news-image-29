# SUBMISSION.md — The World in One Day (make.fun bounty news-image-20261129)

**Deadline: Tue 2026-12-01 00:00 UTC = 北京时间 2026-12-01 08:00.**
Prize: $100 USDC, 50 places paid (1st $20, 2nd $12, 3rd $6, 4th–10th $2 each, 11th–50th $1.20 each).
Bounty page: https://make.fun/bounty/news-image-20261129

Everything in this directory is built and verified locally. Muse cannot do the
GitHub / make.fun account steps — eico does them himself, in this order.
Do them well before the deadline: aim to have everything ready by
北京时间 2026-12-01 06:00, so the signature and submission are not rushed
(the signature is only valid for 10 minutes — prepare everything first, then sign).

## 0. What is already done (no action needed)

- Kit downloaded from https://make.fun/c/news-image-20261129/kit (no login needed),
  unpacked to `kit/` (bundle news-image-20261129, sha b86e6937…).
- Image built and verified: `entry.png` 1024×1024, 305,914 bytes, within the
  gate limits; `main.ts` verified (runs twice, identical bytes, sha256
  9bcb31636404ae46908983202fae758ba6b019a1c70ce83a804939bfdee601a6);
  kit `check` run: 4 passed (competition_open, snapshot, license_osi,
  entrypoint), 1 failed (`transcripts_present`, fixed in step 4 below),
  14 skipped, 5 checked at submission.
- `.makefun/owner.json` already contains eico's wallet
  `5ffaKbhY8hNhyGzZsJjye4QiQhYXwNjFxJYnhyPjV2tb` (same as the 27/28 Nov entries).
- This bounty has NO dossier: the kit starter is just LICENSE + entry.png +
  main.ts, and the gate checks only /output/entry.png. Nothing else is read.
- This is a full rebuild of the thin 9-story early-day version (built 03:00 UTC,
  before Spain's polls opened). The rebuild, made 29 Nov ~21:00 CET after polls
  closed, has 16 stories in three blocks (lead + 5 secondary + 10 briefs), with the Spain results and the
  Davis Cup singles results. Rebuilt 2026-11-30 from the 36-story version per the
  28 Nov postmortem (dense pages scored 55.2%): story count cut to 16, headline
  enlarged, layout reduced to three blocks with whitespace; v1 files kept as
  render/page-v1-36stories.html and entry-v1-36stories.png. The thin version's files are fully replaced.

## Verification notes (read before submitting)

- **Spain's seat figures are the provisional count** (interior ministry,
  97.6% counted): PP 128–133, PSOE 110–116, Vox 63–64, turnout 69.92%.
  The page labels them provisional. Note: the RTVE/Sigma Dos exit poll had
  Vox much lower (44–48); the provisional count is the more authoritative
  figure and matches pre-election forecasts (Vox ~61), but if a final count
  moves the numbers, the image stays as built — it is a snapshot of the
  provisional count, stated as such.
- **Davis Cup final was still undecided when built** (29 Nov ~21:00 CET):
  Musetti beat Jodar 6-7(4), 6-2, 6-1; Alcaraz beat Cobolli 6-2, 7-6(4);
  tie 1–1, deciding doubles still to be played. The page says so honestly
  ("deciding doubles to come") instead of guessing a winner.
- **Date discipline.** Every story happened, or was first reported, on
  29 November 2026. Deliberately left out because they belonged to another
  day: Taiwan local election results and the Copa Libertadores final
  (28 Nov), the Kunar school blast and the FCC SpaceX approval (28 Nov),
  the China Dadonggou gold deposit (announced Nov 2025, only re-reported
  29 Nov), COP31's collapse (22 Nov), the US bank failure United Fidelity
  (28 Nov), Bronson Reed's death (27 Nov). Two borderline items kept under
  the "first reported on 29 Nov" rule: Mike Love's death (died Sat evening,
  announced Sunday) and the Kamchatka 6.7 quake (01:15 local time Sunday;
  13:15 UTC Saturday). The South Sudan registration extension was announced
  28 Nov but takes effect 29 Nov–5 Dec, with the 1.3m figure reported 29 Nov.
- **Layout fix.** The first full render overflowed: the page was 22 px too
  tall (body 1046 px) and the footer was cut. Headlines and summaries were
  shortened until the whole page fits: footer now ends at row 926, inside
  the renderer's effective viewport. The render pipeline (render.py) is
  unchanged from the 28 Nov entry.

## 1. Create the GitHub repo (eico, on github.com or in his Mac terminal)

- Create a **public** repository named `makefun-news-image-29` under his GitHub
  account `E1C0-ai` — it must be created **after** the competition opened
  (2026-11-29 00:00 UTC), so a fresh repo now is fine.
- Push this whole directory to it (from the work dir):
  `git init && git add . && git commit -m "The World in One Day: 29 November 2026 news in one image" && git branch -M main && git remote add origin https://github.com/E1C0-ai/makefun-news-image-29.git && git push -u origin main`
- Record the full 40-character commit SHA: `git rev-parse HEAD`.

## 2. Set the repo About (eico, on the GitHub repo page — CHECK TWICE)

- About → Website: `https://make.fun/bounty/news-image-20261129`
- About → Topics: add `makefun` (plus `ai-agents`, `bounties` if you like).
- About → Description: mention make.fun, e.g.
  "The World in One Day — 29 November 2026 world news in one image, entered on make.fun."
- This exact step was missed twice before (flight game, token-radar) — check it twice.

## 3. Tell Muse "建好了" (Muse does the rest)

Muse then:
- Downloads the repo raw files and compares them byte for byte with the local files.
- Bundles the agent transcripts that built this entry.
- Runs the full kit check:
  `node kit/cli/makefun.mjs check --kit kit --repo . --worktree --commit <sha> --transcripts <bundle>`
  — must be 14 passed, 0 failed.
- Hands eico the repo URL + commit SHA + bundle, ready to submit.

## 4. Submit on make.fun (eico signs — signature valid 10 minutes)

- Open https://make.fun/bounty/news-image-20261129, submit with the repo URL,
  the commit SHA and the transcript bundle.
- Sign in the wallet popup when it appears (Muse cannot click it).
- Do NOT sign early: only sign once everything above is ready.
- NOTE from the 28 Nov submission: the .tar.gz could NOT be attached via the
  native file picker (greyed out) or the browser task's file parameter — eico
  dragged it from Finder into "Or drop them here" himself. Phantom asked for
  its unlock password (eico entered it) and he approved the entry in Phantom.

## 5. If it places

- Claim USDC to the Solana wallet `5ffaKbhY8hNhyGzZsJjye4QiQhYXwNjFxJYnhyPjV2tb`
  before the claim window closes.
- The 1st-place image is shown on make.fun's site and in its posts as its
  picture of that day's news.
