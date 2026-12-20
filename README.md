<p align="center">
  <a href="https://12fireworks.github.io/Kacha/"><img src="docs/kacha.jpg" width="100%" alt="Kacha 复古拍立得 · 和 12 位 AI 搭子拍一张全家福，点击打开相机"></a>
</p>

<p align="center"><strong>天天和你聊天的 AI，站到你身边会摆什么姿势？</strong></p>
<p align="center">从相册挑一张照片，叫上喜欢的搭子。按下红色快门，等相纸慢慢显影。</p>

<p align="center">
  <a href="https://12fireworks.github.io/Kacha/"><strong>在线拍一张</strong></a>　·　
  <a href="https://github.com/12fireworks/Kacha/releases/latest/download/Kacha.zip">下载离线版</a>　·　
  <a href="README.en.md">English</a>
</p>

**照片留在你的设备上。** 浏览器在本机把预绘角色和照片合成，再一起上色、加颗粒和漏光。网页版按需读取搭子素材，不上传照片，也不调用大模型。无需注册或填写 API 密钥。

## 一张照片，三次快门

![同一张照片分别配上 ChatGPT 的薄荷格、Claude 的向日葵和 Gemini 的星夜相纸](docs/chatgpt-claude-gemini.png)

| ChatGPT | Claude | Gemini |
| :---: | :---: | :---: |
| M-11 薄荷冷调 | GO 暖阳柔光 | L-I 浓彩暗角 |
| 薄荷格 · 1:1 | 向日葵 · 3:4 | 星夜 · 4:3 |

## 试试你的第一张合影

1. [打开相机](https://12fireworks.github.io/Kacha/)，在第三排把「不合影」换成一位搭子，或选「盲盒」。三排都能左右滑，长按可看大图。
2. 点「选择照片」，挑一张人物居中、两侧稍有留白的照片。照片会按所选画幅居中裁切。
3. 按左下角的红色快门。等相纸显影，点「保存照片」下载 JPEG。想换个姿势，再按一次快门就行。

<p align="center">
  <img src="docs/demo.gif" width="42%" alt="操作演示，从选择相机和 Claude 到按下快门、出纸、显影">
  <img src="docs/print.png" width="42%" alt="显影完成，Claude 出现在照片里">
</p>

**想拍封面那张全家福？** 选「盲盒」才有机会。每次有 **10%** 的概率遇到 12 位搭子一起入镜，三种构图等概率出现。

<details>
<summary>偷看三种全家福构图</summary>

![集体合照、左右探头、四角围拍](docs/family.png)

</details>

## 翻翻相机包

每位搭子有 **12 种动作**。重拍时，姿势、曝光和漏光都会变化。选相机可以换色调，换相纸会带出默认画幅，也可以从 **9 种比例** 里另选。

<details>
<summary><strong>12 位搭子</strong>　从 ChatGPT 到 MiniMax</summary>

![ChatGPT、Claude、Gemini、DeepSeek、Grok、豆包、Kimi、千问、元宝、文心一言、GLM 和 MiniMax](docs/friends.png)

</details>

<details>
<summary><strong>15 款相机</strong>　看机身和色调</summary>

![15 款相机的外观、型号与色调](docs/cameras.png)

</details>

<details>
<summary><strong>48 款相纸</strong>　翻看 8 个系列</summary>

![经典、马卡龙、胶片、浪漫、手账、自然、梦幻和四季相纸样张](docs/papers.png)

</details>

## 离线拍照和本地开发

[下载 Kacha.zip](https://github.com/12fireworks/Kacha/releases/latest/download/Kacha.zip)，**完整解压**，用桌面浏览器打开 `index.html`。相机、相纸、搭子和全家福都在包里，断网也能拍。

<details>
<summary><strong>想改一台自己的相机？</strong>　查看源码入口</summary>

项目使用原生 HTML、CSS 和 JavaScript，无需安装依赖或构建。要修改源码，可以 [下载源码](https://github.com/12fireworks/Kacha/archive/refs/heads/main.zip) 或克隆本仓库。

| 想改的地方 | 从这里开始 |
| --- | --- |
| 机身、布局、出纸和显影 | [index.html](index.html) · [style.css](style.css) |
| 色调、相纸、盲盒、合影和导出 | [app.js](app.js) |
| 角色动作和全家福 | [poses.js](poses.js) 按需加载 [assets/poses/](assets/poses/) 下的 21 份图集 |
| 快门声和走纸声 | [sounds.js](sounds.js) 使用 Web Audio 合成音效 |

保留 [assets/](assets/) 的目录结构。要通过 HTTP 预览，可在项目根目录运行以下命令，然后打开 [本地相机](http://127.0.0.1:8000/)。

```sh
python -m http.server 8000 --bind 127.0.0.1
```

</details>

---

**还想拆一包卡？** [Lumora · 浮光图鉴](https://github.com/12fireworks/Lumora) 把 AI 搭子画成了 24 张收藏卡。[去拆一包](https://12fireworks.github.io/Lumora/)

**创作 · 焱为光12.fireworks** · [MIT 许可](LICENSE) · [版本记录](https://github.com/12fireworks/Kacha/releases) · [反馈问题](https://github.com/12fireworks/Kacha/issues)

角色是以 AI 产品为灵感的非官方拟人创作。产品名称和商标归各自权利人所有，本项目与相关品牌无官方合作或隶属关系。
