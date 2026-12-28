# GitHub 主页里，一张 SVG 怎么让三维园区转起来？

打开 [我的 GitHub 主页](https://github.com/MCNYY117)，看显示器里的楼慢慢转过一个拐角。刚才还能看到门口的对讲机，几秒钟后，另一侧的生产看板就转到了眼前。镜头会自己走，拖动图片却没法改变角度。点一下整张图，又能打开一个可以自由旋转的模型。

**楼是用代码搭出来的三维模型，主页播放的是提前拍好的画面。** 拿「楼宇通信」转到「工业联网」的这 1.96 秒看，就能分清哪些东西是拍的，哪些是画的。

| 楼宇通信 · 6.40 秒 | 转过一半 · 7.38 秒 | 工业联网 · 8.36 秒 |
| :---: | :---: | :---: |
| <img src="../src/frames/42.webp" width="210" alt="转动前，从楼宇通信一侧看园区"> | <img src="../src/frames/81.webp" width="210" alt="转动中，镜头拉远，露出楼的转角"> | <img src="../src/frames/120.webp" width="210" alt="转动后，看到工业联网一侧"> |
| 42.webp · 54° | 81.webp · 124.5° | 120.webp · 195° |

这是从 [源码里的帧序列](../src/frames/) 直接取出的三个画面。时间从一轮动画开始算，文件从 0 编号。仔细看，设备名称、标注线、显示器边框都不在图里。**只有园区这一小块需要提前渲染。**

## README 到底加载了什么？

[构建脚本](../src/build.mjs#L28-L45) 为个人主页生成了两种布局。把动画版的替代文字缩短后，图片部分的结构就是这样。

```html
<a href="smart-campus.stl">
  <picture>
    <source media="(max-width: 680px)" srcset="NYY-mobile.svg">
    <img width="100%" src="NYY-network.svg" alt="企业 IT 架构与三维园区，点击查看模型">
  </picture>
</a>
```

浏览器按视口宽度选一张 SVG。窄屏版把内容重新排成纵向，电脑端把拓扑和园区并排放。点图时，最外层的链接才会带你去看模型。

两种布局都默认播放动画，不随系统的「减少动态效果」设置自动切换。如需静止画面，点主页底部的「查看静态版」。这个链接打开 `reduced-motion.md`，页面会根据屏幕宽度选择一张单独生成的静态 SVG。

同一套 [园区几何数据](../src/campus.mjs) 有四个去处。

| 在哪里看 | 你能做什么 | 浏览器拿到了什么 |
| --- | --- | --- |
| [个人主页](https://github.com/MCNYY117) | 看楼自动旋转、网线里有光经过 | 一张 SVG，里面有矢量图形、CSS 动画和 282 张 WebP |
| [静态版](https://github.com/MCNYY117/MCNYY117/blob/main/reduced-motion.md) | 停下来读拓扑和设备标注 | 一张静态 SVG，园区、指示灯和连线都保持静止 |
| [点击后打开的模型](https://github.com/MCNYY117/MCNYY117/blob/main/smart-campus.stl) | 拖动旋转，自由选角度 | 一个 STL 文件，由 [GitHub 的 3D 查看器](https://docs.github.com/zh/repositories/working-with-files/using-files/working-with-non-code-files) 展示 |
| [下载交互预览](https://github.com/MCNYY117/github-profile-campus/releases/latest/download/NYY-preview.html) | 本地打开 HTML，拖动、调速、减少动效或暂停 | 带模型、WebGL 渲染器和备用帧的独立网页 |

## 先试一根会发光的网线

![蓝色网线上的一段白光从 CORE 流向 ACCESS](wire.svg)

把 [wire.svg](wire.svg) 保存到本地，用浏览器直接打开。在地址末尾加上 `#still` 并回车，白光就会消失。去掉 `#still` 可以恢复播放。这个小实验用的是 SVG 里的 `:target` 选择器。GitHub 文件预览页的网址片段可能只作用于外层页面，所以主页另提供了独立的静态版。

把同一条曲线画几遍，下面几层负责线缆的轮廓、蓝色外皮和反光。最上面叠一条虚线，只露出一小截白色。以下是示例中控制白光的部分。

```svg
<style>
  @keyframes traffic {
    from { stroke-dashoffset: 24; }
    45%, 100% { stroke-dashoffset: -260; }
  }
  .pulse { animation: traffic 4s linear infinite; }
</style>
<path d="M154 41H293C390 41 370 81 467 81H606" class="pulse"
      fill="none" pathLength="230" stroke="#e6feff"
      stroke-width="4.8" stroke-dasharray="21 263"/>
```

`pathLength` 把整条曲线的长度定为 230 个单位。虚线每画 21 个单位就空出 263 个单位，加起来是 284。偏移量从 24 走到 −260，也刚好走了 284。这样白光从一端进入，从另一端消失，下一轮开始时就看不到跳变。

试着把 `45%` 改成 `80%`。每轮仍是 4 秒，白光通过网线的时间却从 1.8 秒变成了 3.2 秒。主页的 [网线和指示灯](../src/hardware.mjs#L39-L43) 也靠 CSS 控制节奏。灯光只模拟活动状态，不读取真实流量。

## 让三维园区在图片里播放

SVG 通过 `<img>` 嵌入页面时，[浏览器会限制脚本执行和外部资源加载](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Guides/SVG_as_an_image)。这个限制决定了渲染的时机。构建主页文件时就用 WebGL 画好园区，读者打开主页时只需要播放。

1. **搭好楼。** [建模代码](../src/campus.mjs) 用米作单位，Z 轴向上。墙、玻璃、机柜、梯控和道闸共用一套坐标。完整模型有 22,780 个三角面。
2. **沿路线拍摄。** [渲染脚本](../src/render.mjs#L24-L43) 用 Playwright 启动 Chromium，把模型交给 [WebGL 渲染器](../src/engine.mjs#L141-L169) 处理光照、阴影和透明玻璃。每次按镜头参数画出 920 × 920 的画面，再缩小保存成 WebP。
3. **把画面装进 SVG。** [组装代码](../src/screen.mjs#L36-L61) 将每张 WebP 编成 `data:image/webp;base64,…`，放进位置相同的 `<image>` 元素。CSS 用 `steps(1,end)` 切换各帧的 `visibility`。浏览器拿到 SVG 就有了全部画面，无需再请求 282 个文件。

### 停留两秒，为什么只用一张图？

一圈 **20.74 秒**，其中 12.60 秒留给读者看设备标注，镜头实际移动了 8.14 秒。停留期间只要延长当前帧的显示时间。五个停靠画面用 640 × 640，移动中的 277 张用 288 × 288，最清晰的画面留给读者会停下来看细节的地方。

回到开头的三张图，`42.webp` 和 `120.webp` 是停靠画面。中间的 `81.webp` 分辨率低一些，放进主页后显示尺寸和另外两张相同。它只在屏幕上出现约 25 毫秒，肉眼很难单独看清这一帧。

### 转弯时，楼为什么会抖？

早期调镜头时，楼转到斜角就会忽大忽小。长方形建筑正对镜头和斜对镜头时，在画面里占的宽度不同。如果每一帧都按墙的边缘重新缩放，观看者就会感觉镜头在来回推拉。

现在 [镜头函数](../src/lens.mjs#L17-L54) 在前四个视角之间切换时，先拉远，转弯中段固定可见宽度为 22.06 米，快到下一站才推近。转速也按角度算。楼宇通信到工业联网转 141°，用 1.96 秒。接着到机房与会议转 127°，用 1.78 秒。两段平均每秒都转约 72°，看起来就连贯了。

### 标注怎么对准设备？

以「无线覆盖」为例，[标注代码](../src/screen.mjs#L12-L34) 记下 AP 在三维空间中的位置 `[2.78, -3.43, 8.89]`，再用拍摄这一帧时的镜头参数，算出它在桌面版 SVG 上的落点 `(800.19, 633.81)`。圆圈画在这个点上，文字沿引线放到楼外。

转动前标注用 180 毫秒淡出，停稳后下一组再淡入。这样既能读清文字，也不用让十几条引线跟着镜头跑。改模型时如果挪了 AP，记得同步更新 `pins` 里的坐标。

## 为什么点开模型后，玻璃和颜色都变了？

[导出 STL](../src/campus.mjs#L208-L220) 时，只写入三角面的法线和顶点。为了让人看清电梯轿厢，导出时还跳过了 96 个透明玻璃三角面，留下 22,684 个面。主页动画和 STL 都从原始模型生成，二者可以独立使用。

想看带光照、颜色和玻璃的实时模型，可以打开上面的 HTML 预览。[预览程序](../src/preview.mjs#L103-L148) 优先用 WebGL 实时绘制。遇到不支持 WebGL、只有软件渲染或绘制太慢的环境，会[切回 Canvas 2D](../src/preview.mjs#L259-L287)，按拖动进度选取同一批 WebP。

## 自己验证一下

用 Node.js 20 或更高版本，在[项目根目录](../)运行 `npm run build`。把下面的代码保存为根目录下的 `inspect.mjs`，执行 `node inspect.mjs`。检查现成的帧不需要安装浏览器。

```js
import { readFileSync } from 'node:fs'
import { track, timeline } from './src/lens.mjs'

const svg = readFileSync('dist/profile/NYY-network.svg', 'utf8')
const frames = [...svg.matchAll(/data:image\/webp;base64,([^"]+)/g)]
const payload = frames.reduce((sum, match) => sum + match[1].length, 0)
const { count, period, motion } = timeline(track)

console.log('实际嵌入帧数 / 计划帧数', frames.length, count)
console.log('循环秒数 / 移动秒数', period / 1000, motion / 1000)
console.log('Base64 占 SVG 字节数', (100 * payload / Buffer.byteLength(svg)).toFixed(1) + '%')
```

用仓库默认内容构建，三行结果分别是 `282 282`、`20.74 8.14` 和 `97.3%`。Base64 方便把画面装进同一个文件，代价是编码后体积会增加。想让主页加载得更快，先试着调低转场画面的尺寸或质量，压缩几行 SVG 路径能省下的空间很有限。

只改文字或停留时间，重新运行 `npm run build` 就能看效果。改了建筑、镜头路线或采样数量，需要[重新渲染园区](CUSTOMIZE.md)。也可以把这篇文章和 [AI 改造指南](AI-GUIDE.md) 一起交给编程助手，告诉它你想保留哪些动效、换掉哪些内容。
