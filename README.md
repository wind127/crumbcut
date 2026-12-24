# Crumb Cut

**Someone took a bite out of the top right corner of the cookie. Would you still cut straight down the middle?**

**English** · [简体中文](README.zh-CN.md) · **[Play now](https://crumb-cut-cats.savory-toad-2430.chatgpt.site/?lang=en)** · [Beat 96.19](https://crumb-cut-cats.savory-toad-2430.chatgpt.site/?lang=en#CC2601-9619) · [17-second trailer](press/分你一半-竖屏实机.mp4) · [Install offline](#install-offline) · [Play in Chinese](https://crumb-cut-cats.savory-toad-2430.chatgpt.site/?lang=zh)

![mode](https://img.shields.io/badge/mode-offline--first-007f72?style=flat-square) [![play](https://img.shields.io/badge/play-Live%20Game-2b7a4b?style=flat-square)](https://crumb-cut-cats.savory-toad-2430.chatgpt.site/?lang=en) [![release](https://img.shields.io/badge/release-v1.0.0-3265bc?style=flat-square)](https://github.com/wind127/crumbcut/releases/tag/v1.0.0)

Send this to the friend who always insists they can cut perfectly equal slices. Two cats, one snack and one straight cut. Lift your finger to see each cat's share. **Who can get closest to 50/50 over five rounds?** Take turns on one phone or play the same challenge from different places.

[![An orange cat and a black cat wait for a cookie. Play all five rounds of challenge CC2601.](press/covers/CrumbCut-en-1920x1080.jpg)](https://crumb-cut-cats.savory-toad-2430.chatgpt.site/?lang=en#CC2601-9619)

## Looks fair. Ready to let go?

Drag a line with your finger or mouse. Pick a cut in the first image before you look at the second. **Double the smaller percentage to get your score.** Here the orange cat gets 57.12% and the black cat gets 42.88%, earning you 85.76 points. Your final score is the average of five rounds, with a maximum of 100.

<p align="center">
  <img src="press/实机1-曲奇.png" width="49%" alt="First round with a bite missing from the top right of the cookie">
  <img src="press/实机2-分食.png" width="49%" alt="The cats receive 57.12% and 42.88%, for a score of 85.76">
</p>

- **Challenge a friend.** Open [the five rounds from the trailer](https://crumb-cut-cats.savory-toad-2430.chatgpt.site/?lang=en#CC2601-9619) or enter `CC2601` at the top left. Save your [scorecard](press/战绩卡-CC2601.png), copy the invitation, share it with friends or start a rematch on the same device. [Scan to play on mobile](press/扫码挑战-CC2601.png). The QR code opens the game in Chinese. Tap **EN** to switch to English.
- **Keep playing.** Change the challenge at the top left or try endless mode with three hearts. On a keyboard, press an arrow key to bring up the cutting line. Left and right move it, up and down rotate it, and Space cuts or continues.

The `#CC2601-9619` in a shared link encodes the six-character challenge ID and the target score multiplied by 100. When playing offline or in an embed, include the public URL and challenge ID separately. Scores are for fun and have no server verification. The game measures an 840 × 840 pixel mask, so small differences in how browsers draw edges may affect the result. Clearing site data can erase your language, sound settings and high score.

## Install offline

**Give this prompt to a local AI assistant.**

```text
Follow “Install offline” in the README at https://github.com/wind127/crumbcut to install the standard edition. Preserve my local scores. Show me where to launch it and how to share the same challenge.
```

1. [Download the standard ZIP](https://github.com/wind127/crumbcut/releases/download/v1.0.0/CrumbCut-Web.zip) and extract it to `Apps/crumbcut/` under your home directory. Double-click `index.html`. It contains the graphics, audio and game logic. From a source checkout, you can also open `dist/index.html`.
2. Keep opening the original file in a regular window of the same browser. The browser stores your language, sound settings and high score. Clearing data may erase them. Back up an existing installation before updating in place. Use a separate browser profile to verify that settings survive reopening, then return the full path to the game.
3. **Play against friends.** Offline, save the scorecard and share the six-character ID with the [web version](https://crumb-cut-cats.savory-toad-2430.chatgpt.site/?lang=en). To use your own domain, place `index.html` at the root of an authorized static site and copy the challenge link from the live page.

## What's included

The public page launched on December 13, 2026 with the standard edition only. There were no promotional posts, competition entries, platform review submissions, live ads or payments. Traffic and revenue remain untested.

- `press/首发手册.md` includes ready-to-use captions, initial test goals and platform requirements. The `press` folder contains the 17-second vertical gameplay trailer, a challenge QR poster, a scorecard, screenshots and six English and Chinese covers. [Download the MP4](https://github.com/wind127/crumbcut/raw/refs/heads/main/press/分你一半-竖屏实机.mp4). Automated pointer input scored 96.19 in the recording. Touch markers, music and some sound effects were added in postproduction.
- `CrumbCut-Web.zip` contains one ad-free entry file at the root for static hosting and web game distribution tests. Other platforms require separate review.
- `CrumbCut-TapTap-Test.zip` is for development testing in TapTap H5 only. The optional rewarded ad for a skin appears only on compatible hosts. See `tap/联调说明.md`. Keep this build out of ad-free competitions.
- `src` contains the standalone source. Snack and cat artwork, synthesized audio, cutting, scoring and input all run locally. OpenAI Codex assisted development. The game uses no third-party image files, external scripts or analytics. The hosting platform may keep its own access logs.

## Build and test

Use Node.js 20 or later in the repository root. Run `node build.cjs` to generate the standalone `dist/index.html` without installing dependencies. `npm run build` also produces a separate `tap/test/index.html`.

Browser tests require Microsoft Edge. Packaging requires Python 3.9 or later, available as `python` on the command line.

```sh
npm ci
npm test
npm run test:live
npm run package
```

`npm test` checks the local game and simulated TapTap callbacks. `npm run test:live` opens the public site, plays two matches on the same challenge and intercepts sharing to check the URL. Set `CRUMBCUT_URL` to test a different deployment.

The packaging command uses the version in `package.json` and writes three ZIPs and `SHA256SUMS.txt` to `release/v1.0.0/`. If files with the same names and different contents already exist, use `npm run package -- release/check` for a fresh directory. The [GitHub release](https://github.com/wind127/crumbcut/releases/tag/v1.0.0) also offers `CrumbCut-1.0.0.zip` with source, assets and both game packages.

Run `node qa/covers.cjs`, `node qa/invite.cjs` and `node qa/trailer.cjs` from the root to produce covers, the invitation poster and video in `qa/results/`. Video requires FFmpeg with H.264 and AAC support. Set `FFMPEG_PATH` to specify the executable. The QR matrix in `qa/qr.json` points to the current public challenge. Regenerate and verify it if the domain changes.

## Test coverage

- Desktop Edge and emulated mobile viewports covered mouse, touch, keyboard, portrait and landscape layouts, language switching, endless mode and invalid input.
- Opening the link and entering CC2601 manually both scored 96.19 with the same input. The PNGs were byte-for-byte identical. Checks also covered the public page and first cut while signed out, and decoding the poster QR code.
- TapTap tests used simulated callbacks. The WeChat browser, iOS Safari and TapTap on real devices remain untested. If the browser restricts native sharing, press and hold to save the scorecard and include the challenge ID.
