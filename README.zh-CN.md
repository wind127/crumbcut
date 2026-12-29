# 分你一半 · Crumb Cut

[English](README.md) · **简体中文** · **[挑战 96.19 分](https://wind127.github.io/crumbcut/?lang=zh#CC2601-9619)** · [17 秒实机预告](press/分你一半-竖屏实机.mp4) · [Play in English](https://wind127.github.io/crumbcut/?lang=en) · [快速开始](#快速开始)

**曲奇缺了一口，还从正中间切吗？** 和朋友比比眼力，给两只猫平分五盘点心，每盘只能划一刀。一部手机能轮流玩，隔得再远也能用同一个题号比分。

<p align="center">
  <a href="https://wind127.github.io/crumbcut/?lang=zh#CC2601-9619"><img src="press/实机1-曲奇.png" width="49%" alt="第一盘，右上角缺了一口的曲奇"></a>
  <a href="https://wind127.github.io/crumbcut/?lang=zh#CC2601-9619"><img src="press/实机2-分食.png" width="49%" alt="松手后两只猫分到 57.12% 和 42.88%，得 85.76 分"></a>
</p>

## 快速开始

**一键部署 Prompt**　复制给本机 AI 助手。

```text
请将 https://github.com/wind127/crumbcut 离线安装到新目录，用独立浏览器配置打开 CC2601，核对首盘曲奇右上角的缺口和切开后的得分，再返回本机游戏路径。
```

[打开 CC2601](https://wind127.github.io/crumbcut/?lang=zh#CC2601-9619)，**按住拖过点心，松手切开**。两只猫各自分到的比例和第一盘得分会马上出现，无需注册。

**离线玩**　[下载普通版 ZIP](https://github.com/wind127/crumbcut/releases/download/v1.0.1/CrumbCut-Web.zip)，解压到新目录后双击 `index.html`。已有源码可直接打开 `dist/index.html`。

1. 点左上角菜单，输入 **`CC2601`**，点「开始」。首盘曲奇的右上角应有一块缺口。
2. 按住拖过曲奇，松手切开。看到两只猫分到的比例和本盘得分后，再点「下一盘」。

要保留纪录，继续用同一浏览器配置打开原路径下的文件。更新前先备份，另用独立浏览器配置试运行。离线比拼时把战绩卡、六位题号和[网页版入口](https://wind127.github.io/crumbcut/?lang=zh)一起发给朋友。

## 看着挺公平，松手才知道

用手指或鼠标拖出一条线。先看左图，想好这一刀从哪儿下手，再看右图。**小份占比翻倍就是本盘得分**。示例里橘猫分到 57.12%，黑猫只有 42.88%，这刀拿到 85.76 分。五盘取平均，满分 100。

- **同题比一比**　打开[预告片里的五盘](https://wind127.github.io/crumbcut/?lang=zh#CC2601-9619)，或在左上角输入 `CC2601`。结算后可保存[战绩卡](press/战绩卡-CC2601.png)、复制挑战文案、分享给朋友或同机再战。[手机扫码挑战](press/扫码挑战-CC2601.png)
- **一直玩下去**　左上角可以换题，也能进三颗心的无尽模式。用键盘时，先按方向键调出切线，左右平移，上下旋转，再按空格切分或继续。

分享链接里的 `#CC2601-9619` 包含六位题号和目标分乘以 100 的结果。嵌入其他平台或离线游玩时，请另外附上公开链接和挑战码。分数只供娱乐，未做服务端验证。计分基于 840 × 840 像素遮罩，不同浏览器绘制边缘时可能略有差异。语言、声音和最高分保存在本机，清理站点数据后可能丢失。

## 交付内容

2026 年 12 月 13 日发布的公开网页只包含普通版游戏。未发帖、未提交赛事或平台审核、未开通收款或真实广告。没有经过真实流量或收入测试。

- `press/首发手册.md` 给出可直接使用的视频配文、首轮测试目标及平台要求。`press` 内含 17 秒竖版实机预告、同题二维码海报、战绩卡、实机截图及六张中英文封面。[下载 MP4](https://github.com/wind127/crumbcut/raw/refs/heads/main/press/分你一半-竖屏实机.mp4)。视频用自动化指针操作录制，演示成绩 96.19 分，触点提示、配乐和部分音效为后期制作。
- `CrumbCut-Web.zip` 只有根目录入口，无广告，适合普通静态托管、网页游戏发行测试。其他平台需要单独审核。
- `CrumbCut-TapTap-Test.zip` 仅用于 TapTap H5 开发版联调。只有宿主具备对应能力时才出现自选广告换肤入口。见 `tap/联调说明.md`。不用于无广告赛事。
- `src` 为独立源码，点心和猫的绘图、声音合成、切分、计分、交互均在本地执行。使用 OpenAI Codex 辅助生成。未引入第三方图像文件、外部脚本或统计服务。网站托管平台可能有自身的访问日志。

## 从源码构建和测试

在项目根目录使用 Node.js 20 或更高版本。运行 `node build.cjs` 可生成独立的 `dist/index.html`，无须安装依赖。`npm run build` 还会生成单独的 `tap/test/index.html`。

浏览器测试需要本机安装 Microsoft Edge。打包需要 Python 3.9 或更高版本，并能在命令行运行 `python`。

```sh
npm ci
npm test
npm run test:live
npm run package
```

`npm test` 检查本地网页与 TapTap 模拟回调。`npm run test:live` 会访问公开网站，跑完两局同题挑战，拦截分享操作以核对链接。可用环境变量 `CRUMBCUT_URL` 指定其他部署地址。

打包命令按 `package.json` 的版本号将三个 ZIP 和 `SHA256SUMS.txt` 写入 `release/v1.0.1/`。如果输出目录已有内容不同的同名文件，可用 `npm run package -- release/check` 换用新目录。也可从[GitHub 发布页](https://github.com/wind127/crumbcut/releases/tag/v1.0.1)下载，完整包 `CrumbCut-1.0.1.zip` 含源码、素材和两个独立游戏包。

在根目录运行 `node qa/covers.cjs`、`node qa/invite.cjs` 和 `node qa/trailer.cjs` 可分别生成封面、挑战海报和视频，输出到 `qa/results/`。视频还需要支持 H.264 和 AAC 的 FFmpeg，可用环境变量 `FFMPEG_PATH` 指定可执行文件。二维码矩阵 `qa/qr.json` 对应当前公开挑战地址，更换域名时需要重新生成并核对。

## 验证范围

- 在桌面 Edge 和移动端模拟视口验证鼠标、触摸、键盘、横竖布局、双语切换、无尽模式与错误输入。
- 链接和手输 CC2601 使用相同操作均得 96.19 分，两次 PNG 字节一致。用无登录会话实测公开地址与第一盘切分，检查海报二维码可解析。
- TapTap 仅做模拟回调测试。微信内置浏览器、iOS Safari 和 TapTap 真机尚未实测。若浏览器限制系统分享，可长按保存战绩卡并附上挑战码。
