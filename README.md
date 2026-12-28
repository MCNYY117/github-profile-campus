# GitHub Profile Campus

这是 [NYY 的 GitHub 个人主页](https://github.com/MCNYY117) 的源码。一根网线从 WAN 入口穿过防火墙、核心交换机和接入交换机，最后接到显示器上。设备之间的三行字写职业经历，屏幕里展示网络拓扑、三维园区和业务系统之间的关系。

[在线效果](https://github.com/MCNYY117) · [查看静态版](https://github.com/MCNYY117/MCNYY117/blob/main/reduced-motion.md) · [技术分享](docs/HOW-IT-WORKS.md) · [下载交互预览](https://github.com/MCNYY117/github-profile-campus/releases/latest/download/NYY-preview.html) · [手机布局](docs/NYY-mobile.png) · [交给 AI 改造](docs/AI-GUIDE.md) · [历史版本](examples/)

[![NYY 主页静态预览，点击查看实际动画](docs/NYY-network.png)](https://github.com/MCNYY117)

桌面和手机主页都默认播放动画，即使系统启用了「减少动态效果」也会播放。如需静止画面，可在主页底部点「查看静态版」。静态版保留了返回动画版和查看三维模型的链接。

## 从哪里开始

| 你想做什么 | 建议从这里开始 |
| --- | --- |
| 想知道一张 SVG 里的园区为什么会转 | [从三维模型到 282 帧动画](docs/HOW-IT-WORKS.md)，附原始画面、网线动效示例和可运行的检查代码。 |
| 先看看效果 | 下载上方的 HTML 文件，用浏览器打开。点「放大园区」后拖动模型，或用左右方向键切换场景。 |
| 换成自己的简介 | 编辑 [profile.json](profile.json)，然后运行 `npm run build`。 |
| 只借鉴网线和设备的设计 | 看 [hardware.mjs](src/hardware.mjs) 里的 `wire`、`hardware` 和 `compactHardware`。 |
| 改成机房、实验室或自己的工作台 | 先读 [改造说明](docs/CUSTOMIZE.md)，再改模型和镜头。 |
| 让 AI 帮忙 | [示例提示词](docs/AI-GUIDE.md) 涵盖换文案、改画面和发布前检查。 |

## 第一次运行

使用 Node.js 20 或更高版本。仓库附带预渲染帧。只改文字、SVG 或切换时间时，不需要安装浏览器或第三方依赖。

```sh
git clone https://github.com/MCNYY117/github-profile-campus.git
cd github-profile-campus
npm run build
```

在浏览器打开 `dist/NYY-preview.html`。交互预览默认播放完整动画。点「减少动效」后，指示灯停止闪烁，连线上的流光消失，园区仍会依次展示五个视角，切换时省去旋转过渡。想停下来读标注，可以点「暂停动效」。

只想看自己的版本时，编辑 [profile.json](profile.json) 后再次构建并刷新页面。运行 `npm test` 会重新构建并检查桌面、手机、动画时间线和 STL 文件。

| 配置 | 怎么填 |
| --- | --- |
| `name`、`role` | 短昵称、职业或技术方向。标题预留的位置适合缩写和简短职称。 |
| `stack` | 两行技术栈，每行一个字符串。 |
| `intro` | 三句话，每句分成两段。桌面端拼接显示，手机端按分段换行。 |
| `description` | 描述画面和图中关系，供无法加载图片或使用读屏工具的人阅读。 |

比如，把 `intro` 中的一项写成 `["维护 Linux 服务，", "也写工具简化日常巡检。"]`。保留前半句末尾的标点。建议在「手机预览」里确认每行文字都能放下。

## 发布到自己的 GitHub 主页

使用本地构建的 `dist/profile/`，或下载 [NYY-profile.zip](https://github.com/MCNYY117/github-profile-campus/releases/latest/download/NYY-profile.zip)，解压后打开 `profile/`。压缩包另附许可文件，交互预览 `NYY-preview.html` 可单独下载。

1. 在与你用户名同名的公开仓库中，把 `profile/` 内的七个文件放在默认分支根目录。动画版用 `README.md`、`NYY-network.svg` 和 `NYY-mobile.svg`，静态版用 `reduced-motion.md`、`NYY-network-still.svg` 和 `NYY-mobile-still.svg`。两版共用 `smart-campus.stl`。
2. 已有主页时，先备份，再把生成的 `<picture>`、外层链接和「查看静态版」入口合并到自己的 README。保留原内容和需要的授权说明。
3. 提交后从个人资料页检查桌面和手机显示，试一次动画版与静态版之间的跳转，确认两边都能打开模型。详见 [GitHub 个人资料 README 文档](https://docs.github.com/en/account-and-profile/how-tos/profile-customization/managing-your-profile-readme)。

GitHub 按屏幕宽度选择对应的自包含 SVG，在窄屏切换为纵向布局。点击画面可打开 STL 模型。彩色 WebGL、手动拖动、放大和调速都在本地 HTML 预览里。页面内的楼宇和设备是示意模型。

## 修改三维场景

```sh
npm ci
npm run install:browser
npm run render
npm test
```

如果已有合适的 Chromium，可以把环境变量 `CHROME_BIN` 指向浏览器可执行文件，跳过 `npm run install:browser`。详细的文件对应关系、镜头计算方法和常见故障见 [改造说明](docs/CUSTOMIZE.md)。

<details>
<summary>查看模型的四处细节</summary>

![模型近景，包含机柜、吸顶 AP、玻璃电梯和入口对讲](docs/NYY-details.png)

</details>

## 许可

Copyright © 2026 NYY ([MCNYY117](https://github.com/MCNYY117))。本项目采用 [GNU GPL 第 3 版](LICENSE)（`GPL-3.0-only`）。允许商用。对外分发受 GPL 覆盖的修改版时，请保留版权与许可声明，说明修改和日期，按 GPLv3 提供相应源码。完整条款以 [LICENSE](LICENSE) 为准。
