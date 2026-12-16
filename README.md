<p align="center"><img src="docs/kacha-portrait.png" width="100%" alt="Kacha 复古拍立得 · 和 AI 搭子合影"></p>

<p align="center"><strong>天天和你聊天的 AI，站在你身边会摆什么姿势？</strong></p>
<p align="center">选一张自己的照片，邀请 ChatGPT、Claude、Gemini 或另外九位搭子入镜。按下快门，让相纸慢慢显影。</p>

<p align="center"><a href="https://github.com/12fireworks/Kacha/archive/refs/heads/main.zip"><strong>下载 Kacha ZIP</strong></a>　·　<a href="#english">English</a>　·　<a href="LICENSE">MIT</a></p>

<img src="docs/chatgpt-claude-gemini.png" width="100%" alt="同一位短发模特，分别和 ChatGPT、Claude、Gemini拍出的三张彩色合影">

| ChatGPT | Claude | Gemini |
| :---: | :---: | :---: |
| M-11 · 薄荷冷调 | GO · 暖阳柔光 | L-I · 浓彩暗角 |
| 薄荷格 · 1:1 | 向日葵 · 3:4 | 星夜 · 4:3 |

## 拍一张，再拍一张

<p align="center">
  <img src="docs/demo.gif" width="42%" alt="实际操作演示：选择相机和 Claude，按下快门，相纸滑出并显影">
  <img src="docs/print.png" width="42%" alt="显影完成，Claude 和模特一起入镜">
</p>

1. **打开相机**　下载并解压整个 ZIP，在现代桌面浏览器打开 `index.html`。无需安装依赖、注册或填写 API 密钥。
2. **挑选搭子**　左右滑动选择相机、相纸和角色，长按缩略图查看大图。相纸自带默认画幅，也可以从 9 种比例里另选。
3. **按下红色快门**　选一张人物居中的照片。显影后按「保存照片」导出 JPEG，或再按快门试试新姿势。曝光、颗粒和漏光也会跟着变化。

照片只在本机处理。Kacha 把预绘的角色和你的照片放在一起，再对整张画面应用胶片效果。断网也能拍，照片不会发给任何大模型。

## 翻翻收藏册

<details>
<summary><strong>01　相机柜 · 15 款机型与各自的色调</strong></summary>

![相机外观、型号与色调](docs/cameras.png)

</details>

<details>
<summary><strong>02　相纸册 · 48 款边框与相纸样张</strong></summary>

![相纸目录，点开图片可放大查看](docs/papers.png)

</details>

<details open>
<summary><strong>03　合影搭子 · 12 位角色，每位 12 种动作</strong></summary>

![ChatGPT、Claude、Gemini、DeepSeek、Grok、豆包、Kimi、千问、元宝、文心一言、GLM 和 MiniMax](docs/friends.png)

</details>

<details>
<summary><strong>04　隐藏款 · 点开看三张全家福</strong></summary>

选「盲盒」时，每次按快门都有 **10%** 的机会抽到全家福。集体合照、左右探头、四角围拍三种构图等概率出现。想给大家留位置，拍摄时把脸放在画面中间。

![同一位模特与十二位搭子的三种全家福构图](docs/family.png)

</details>

## 开发

原生 HTML、CSS 和 JavaScript，无构建步骤。也可以在项目目录运行 `python -m http.server 8000 --bind 127.0.0.1`，访问 `http://127.0.0.1:8000`。

| 文件 | 用途 |
| --- | --- |
| `index.html`、`style.css` | 界面、出纸与显影动画 |
| `app.js` | 相机参数、相纸、角色合成和 JPEG 导出 |
| `poses.js` | 内嵌的角色动作和全家福图集，支持离线打开 |
| `sounds.js` | 通过 Web Audio 合成快门和走纸声 |

| `assets/` | 品牌标志、相机、角色头像和相纸预览图 |
| `docs/` | 本页使用的演示与图鉴 |

## English

**Take an instant photo with the AI companion you chat with every day.** Pick one of 12 illustrated characters, or try the mystery box for a 10% chance of a group shot. Each character has 12 poses. Mix 15 camera profiles, 48 film frames and 9 aspect ratios.

[Download Kacha](https://github.com/12fireworks/Kacha/archive/refs/heads/main.zip), extract the folder and open `index.html` in a modern desktop browser. Choose a portrait, press the red shutter and watch the print develop. Press again for a different pose or save a JPEG.

The characters are pre-drawn. All compositing happens in your browser, even offline. No account, API key or photo upload to a server is required.

## License

[MIT](LICENSE) © 12fireworks. The characters are unofficial interpretations. Third-party names and trademarks belong to their respective owners. No affiliation or endorsement is implied.
