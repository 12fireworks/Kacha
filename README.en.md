<p align="center">
  <a href="https://12fireworks.github.io/Kacha/"><img src="docs/kacha.jpg" width="100%" alt="Kacha instant camera and a group print with all 12 illustrated AI companions. Open the camera."></a>
</p>

<p align="center"><strong>How would your favorite AI strike a pose?</strong></p>
<p align="center">Pick a photo and a companion, press the red shutter, and watch your print develop.</p>

<p align="center">
  <a href="https://12fireworks.github.io/Kacha/"><strong>Open Kacha</strong></a> ·
  <a href="https://github.com/12fireworks/Kacha/releases/latest/download/Kacha.zip">Offline ZIP</a> ·
  <a href="README.md">简体中文</a>
</p>

**Your photo stays on your device.** Kacha combines your photo with a pre-drawn character in your browser, then adds color, grain and light leaks to the whole frame. The web app fetches artwork as needed. It never uploads your photo or calls an AI model. No account or API key required.

## One portrait, three prints

![The same portrait with ChatGPT on mint checks, Claude among sunflowers and Gemini under stars](docs/chatgpt-claude-gemini.png)

| ChatGPT | Claude | Gemini |
| :---: | :---: | :---: |
| M-11 · Cool mint | GO · Warm glow | L-I · Vivid colors |
| Mint checks · 1:1 | Sunflowers · 3:4 | Starry night · 4:3 |

## Take your first photo

The camera controls are in Chinese. Here’s how to get a print.

1. [Open Kacha](https://12fireworks.github.io/Kacha/). In the third row, switch from **不合影** (solo) to a companion or **盲盒** (mystery box). Swipe any row to browse. Press and hold for a closer look.
2. Tap **选择照片** to pick a photo. Kacha crops from the center, so leave a little room on each side of your face.
3. Press the red shutter at the bottom left. When the print develops, tap **保存照片** to save a JPEG. Press the shutter again for a new pose.

<p align="center">
  <img src="docs/demo.gif" width="42%" alt="Selecting a camera and Claude, pressing the shutter and watching the print develop">
  <img src="docs/print.png" width="42%" alt="The finished print with Claude">
</p>

**Want the cover shot?** Only the mystery box has a **10% chance** of bringing all 12 companions into the picture. Each of the three group layouts is equally likely.

<details>
<summary>Peek at the three group shots</summary>

![A group along the bottom, faces on both sides and a crowd in all four corners](docs/family.png)

</details>

## Inside the camera bag

Each companion has **12 poses**. A retake changes the pose, exposure and light leaks. Each camera has a color profile and each frame has a default crop. You can also choose from **9 aspect ratios**.

<details>
<summary><strong>12 companions</strong> · Meet the cast</summary>

![ChatGPT, Claude, Gemini, DeepSeek, Grok, Doubao, Kimi, Qwen, Yuanbao, ERNIE, GLM and MiniMax](docs/friends.png)

</details>

<details>
<summary><strong>15 cameras</strong> · Compare bodies and color profiles</summary>

![All 15 camera bodies, model numbers and color profiles](docs/cameras.png)

</details>

<details>
<summary><strong>48 frames</strong> · Browse eight collections</summary>

![Classic, pastel, film, romance, scrapbook, nature, dream and seasonal frames](docs/papers.png)

</details>

## Take Kacha offline

[Download Kacha.zip](https://github.com/12fireworks/Kacha/releases/latest/download/Kacha.zip), **extract the entire archive** and open `index.html` in a modern desktop browser. All cameras, frames, poses and group shots work offline.

<details>
<summary><strong>Build your own camera</strong> · Source guide</summary>

Kacha uses plain HTML, CSS and JavaScript. [Download the source](https://github.com/12fireworks/Kacha/archive/refs/heads/main.zip) or clone the repository. There are no dependencies to install or build steps to run.

| To change | Start here |
| --- | --- |
| Camera bodies, layout and print animation | [index.html](index.html) and [style.css](style.css) |
| Film profiles, frames, random draws, compositing and JPEG export | [app.js](app.js) |
| Poses and group shots | [poses.js](poses.js) loads 21 sheets from [assets/poses/](assets/poses/) on demand |
| Shutter and motor sounds | [sounds.js](sounds.js) synthesizes them with Web Audio |

Keep the [assets/](assets/) directory intact. To preview over HTTP, run the following in the project root and open [the local camera](http://127.0.0.1:8000/).

```sh
python -m http.server 8000 --bind 127.0.0.1
```

</details>

---

**Try another project** · [Lumora](https://github.com/12fireworks/Lumora) features 24 collectible cards inspired by AI companions. [Open a pack](https://12fireworks.github.io/Lumora/)

**Created by 焱为光12.fireworks** · [MIT](LICENSE) · [Releases](https://github.com/12fireworks/Kacha/releases) · [Report an issue](https://github.com/12fireworks/Kacha/issues)

The characters are unofficial interpretations of AI products. Names and trademarks belong to their respective owners. The project is independent of the brands depicted.
