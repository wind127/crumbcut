# Crumb Cut

**English** · [简体中文](README.zh-CN.md) · **[Beat 96.19](https://wind127.github.io/crumbcut/?lang=en#CC2601-9619)** · [17-second trailer](press/分你一半-竖屏实机.mp4) · [Play in Chinese](https://wind127.github.io/crumbcut/?lang=zh) · [Quick start](#quick-start)

**That cookie is missing a bite. Where would you cut it?** Challenge a friend to split five snacks between two cats with one straight line each. Take turns on one phone or send the same five puzzles to a friend and compare scores.

<p align="center">
  <a href="https://wind127.github.io/crumbcut/?lang=en#CC2601-9619"><img src="press/实机1-曲奇.png" width="49%" alt="First round with a bite missing from the top right of the cookie"></a>
  <a href="https://wind127.github.io/crumbcut/?lang=en#CC2601-9619"><img src="press/实机2-分食.png" width="49%" alt="The cats receive 57.12% and 42.88%, for a score of 85.76"></a>
</p>

## Quick start

**One-line setup prompt** for a local AI assistant

```text
Install https://github.com/wind127/crumbcut offline in a new folder, use a separate browser profile to open CC2601, verify the bite at the top right of the first cookie and a score after one cut, then return the local game path.
```

[Play CC2601](https://wind127.github.io/crumbcut/?lang=en#CC2601-9619). **Drag across the snack and release.** Both cats get a percentage and your first score appears. No account needed.

**Offline** · [Download the standard ZIP](https://github.com/wind127/crumbcut/releases/download/v1.0.1/CrumbCut-Web.zip), extract it into a new folder and open `index.html`. In a checkout, open `dist/index.html`.

1. Open the menu at the top left, enter **`CC2601`** and select **Join**. The first cookie has a bite missing at the top right.
2. Drag a line across the cookie and release. Check both cats’ percentages and your score before moving on to the next plate.

Keep the same file path and browser profile for saved scores. Back up before upgrading and test in a separate profile. To share offline results, send the scorecard, six-character ID and [web link](https://wind127.github.io/crumbcut/?lang=en).

## Looks fair. Ready to let go?

Drag a line with your finger or mouse. Pick a cut in the first image before you look at the second. **Double the smaller percentage to get your score.** Here the orange cat gets 57.12% and the black cat gets 42.88%, earning you 85.76 points. Your final score is the average of five rounds, with a maximum of 100.

- **Challenge a friend.** Open [the five rounds from the trailer](https://wind127.github.io/crumbcut/?lang=en#CC2601-9619) or enter `CC2601` at the top left. Save your [scorecard](press/战绩卡-CC2601.png), copy the invitation, share it with friends or start a rematch on the same device. [Scan to play on mobile](press/扫码挑战-CC2601.png). The QR code opens the game in Chinese. Tap **EN** to switch to English.
- **Keep playing.** Change the challenge at the top left or try endless mode with three hearts. On a keyboard, press an arrow key to bring up the cutting line. Left and right move it, up and down rotate it, and Space cuts or continues.

The `#CC2601-9619` in a shared link encodes the six-character challenge ID and the target score multiplied by 100. When playing offline or in an embed, include the public URL and challenge ID separately. Scores are for fun and have no server verification. The game measures an 840 × 840 pixel mask, so small differences in how browsers draw edges may affect the result. Clearing site data can erase your language, sound settings and high score.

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

The packaging command uses the version in `package.json` and writes three ZIPs and `SHA256SUMS.txt` to `release/v1.0.1/`. If files with the same names and different contents already exist, use `npm run package -- release/check` for a fresh directory. The [GitHub release](https://github.com/wind127/crumbcut/releases/tag/v1.0.1) also offers `CrumbCut-1.0.1.zip` with source, assets and both game packages.

Run `node qa/covers.cjs`, `node qa/invite.cjs` and `node qa/trailer.cjs` from the root to produce covers, the invitation poster and video in `qa/results/`. Video requires FFmpeg with H.264 and AAC support. Set `FFMPEG_PATH` to specify the executable. The QR matrix in `qa/qr.json` points to the current public challenge. Regenerate and verify it if the domain changes.

## Test coverage

- Desktop Edge and emulated mobile viewports covered mouse, touch, keyboard, portrait and landscape layouts, language switching, endless mode and invalid input.
- Opening the link and entering CC2601 manually both scored 96.19 with the same input. The PNGs were byte-for-byte identical. Checks also covered the public page and first cut while signed out, and decoding the poster QR code.
- TapTap tests used simulated callbacks. Testing on physical devices is still pending for iOS Safari, TapTap and the in-app browser in WeChat. If sharing is unavailable, press and hold to save the scorecard, then send it with the challenge ID.
