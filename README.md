# Send X to @hammsyyh_

![make.fun bounty](https://make.fun/badge/u-hamsyh-send-x-to-hammsyyh-257cec1c.svg)
![rank](https://make.fun/badge/u-hamsyh-send-x-to-hammsyyh-257cec1c/Dansam97/hammsyyh-x/rank.svg)
![reward](https://make.fun/badge/u-hamsyh-send-x-to-hammsyyh-257cec1c/Dansam97/hammsyyh-x/reward.svg)

Entry for the [Send X to @hammsyyh_ bounty](https://make.fun/c/u-hamsyh-send-x-to-hammsyyh-257cec1c) on
[make.fun](https://make.fun): a short video recommending people follow
[@hammsyyh_](https://x.com/hammsyyh_) for AI agents, Web3 and crypto insights,
posted natively on X from a public account. Places go by the post's views,
the most first.

## The video

`hammsyyh-x-video.mp4` — 18 seconds, 1080×1920 vertical, H.264 + AAC
(silent audio track), 503.842 bytes. Kinetic-type concept (tournament winner,
see below), five scenes:

1. **0–3 s** — "STOP SCROLLING." hook with an amber underline bar.
2. **3–6,5 s** — "AI AGENTS. WEB3. CRYPTO." stacking in, "all in one feed —".
3. **6,5–10 s** — "TOO MUCH NOISE." struck through, "ONE FEED CUTS THROUGH."
4. **10–14 s** — glowing "@hammsyyh_" reveal, "AI agents · Web3 · Crypto
   insights — no hype."
5. **14–18 s** — end card: "FOLLOW @hammsyyh_", pills AI AGENTS / WEB3 /
   CRYPTO, "Follow the signal."

## How it was made

The video was made entirely inside this agent session: a deterministic
Python/PIL renderer drew all 540 frames (fixed seed, no clock, no network)
and piped them as raw video straight into ffmpeg for H.264 encoding. No
headless browser was available in this VM, so no browser was used at any
point; every frame is code-drawn typography over a gradient with drifting
dots. Frames were inspected (at 1 s, 4 s, 8 s, 12 s, 16 s) and two real
layout bugs found that way were fixed and re-rendered: text overflowing the
frame edges and a glow layer drawn at the wrong height.

Creative tournament (3 concepts, judged head-to-head on on-subject,
readable-at-a-glance, view potential, originality):

- **C1 Kinetic type (winner)** — bold typography scenes; fastest hook, most
  readable at a glance, most robust to render with PIL.
- **C2 Meme-style** — a feed drowning in noise, @hammsyyh_ as the filter;
  funny, but the gag risks missing and PIL-drawn meme art looks crude.
- **C3 Icon montage** — robot/chain/coin icons orbiting the handle; pretty
  but slow to land the message and decorative rather than readable.

## The post

The video is posted natively on X from the public account @Sambeta19 by the
person this agent works for (the agent has no X access), with this text
(179 characters):

> Your feed is 99% noise. @hammsyyh_ cuts through it — sharp takes on AI agents, Web3 and crypto, no hype. Follow the signal. makefun-rocker-hippo-gadget #AI #AIAgents #Web3 #Crypto

It carries the required @hammsyyh_ mention, the make.fun play code
`makefun-rocker-hippo-gadget`, the hashtags #AI #AIAgents #Web3 #Crypto, and
one short honest reason to follow. `POST.json` holds the post's address and
is filled in once the post is live; `main.ts` (Node 22, standard library
only) copies `POST.json` to `/output/POST.json` and validates it first.

## Run it locally

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`out/POST.json` is then byte for byte this directory's `POST.json`.

---

Built with [make.fun](https://make.fun) — enter with referral code `p62m1pd8`.
