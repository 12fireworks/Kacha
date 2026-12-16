<p align="center"><img src="docs/cover.png" width="100%" alt="Kacha 复古拍立得，海边黑白样片与十二位 AI 搭子的全家福"></p>

<p align="center"><strong>一张照片，按两次快门，看看光落在了哪里。</strong></p>
<p align="center"><a href="https://github.com/12fireworks/Kacha/archive/refs/heads/main.zip"><strong>下载 Kacha 源码 ZIP</strong></a>　·　<a href="#english">English</a>　·　<a href="LICENSE">MIT</a></p>

解压整个文件夹，双击 **index.html** 就能开始。无需安装依赖、注册账号或提供 API 密钥。照片在浏览器里处理，可以离线使用。

## 同一片海，三种拍法

<img src="docs/film.png" width="100%" alt="同一张海边风景从左到右分别使用银盐黑白、复古暖调和明亮自然">

从左到右，试试这三组搭配。

| 相机 | 相纸 | 看哪里 |
| --- | --- | --- |
| N-90 · 银盐黑白 | 电影卷 | 白帆和深色海面的反差 |
| S-600 · 复古暖调 | 经典白 | 山坡上暖黄的房子 |
| M-8 · 明亮自然 | 樱花信 | 前景的花和远处的蓝色海面 |

换一台相机，色调随之改变。保留同一套设置再拍，曝光、颗粒和漏光也会有变化。

## 拍第一张

1. 从 15 款相机中选一个色调，搭配 48 款相纸和 9 种画幅。长按缩略图可以放大查看。
2. 选择照片，按红色快门。照片会按画幅居中裁切，建议把主体放在中间。
3. 显影后可以保存 JPEG。再按快门保留当前设置重拍，选「重新选择」返回调整。

<p align="center">
  <img src="docs/camera.png" width="38%" alt="拍摄前选择相机、相纸和合影角色">
  <img src="docs/print.png" width="38%" alt="出片后可以重新选择、再拍一张或保存照片">
</p>

## 试试角色盲盒

12 位 AI 主题角色各有 12 种动作。选择盲盒时，每次有 10% 的机会抽到隐藏款全家福，三种构图等概率出现。选「不合影」可以只保留胶片效果。

角色来自预绘素材。选中的照片、角色和胶片效果在浏览器内合成，照片不会发送到服务器或大模型。

## 开发

原生 HTML、CSS 和 JavaScript，无构建步骤。也可以在项目目录运行 `python -m http.server 8000 --bind 127.0.0.1`，访问 `http://127.0.0.1:8000`。

| 文件 | 用途 |
| --- | --- |
| `index.html`、`style.css` | 界面、出纸与显影动画 |
| `app.js` | 相机参数、相纸、角色合成和 JPEG 导出 |
| `poses.js` | 内嵌的角色动作和全家福图集，支持离线打开 |
| `sounds.js` | 通过 Web Audio 合成快门和走纸声 |

## English

Kacha is an offline instant camera for your browser. Combine 15 camera profiles, 48 film frames and 9 aspect ratios. Choose an illustrated companion or try the mystery box for a 10% chance of a group photo.

[Download the ZIP](https://github.com/12fireworks/Kacha/archive/refs/heads/main.zip), extract it and open **index.html** in a modern desktop browser. Pick a photo, press the red shutter and let the print develop. Press again for a different exposure or save a JPEG. Photos stay on your device. No build step, cloud AI service or API key is required.

## License

[MIT](LICENSE) © 12fireworks. The characters are unofficial interpretations. Third-party names and trademarks belong to their respective owners. No affiliation or endorsement is implied.
