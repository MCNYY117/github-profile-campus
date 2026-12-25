# 历史版本

三个例子保留了从机柜接线到楼宇与网络拓扑的设计过程。图中的设备、布局和系统关系仅供演示。

在仓库根目录运行所选版本的命令，再用浏览器打开对应目录中的 `NYY-preview.html`。重复运行只会更新该示例的 README、图像、模型和预览，仓库首页保持不变。

## 一体版

这个版本只需 Node.js。[make.mjs](integrated/make.mjs) 复用机柜和电脑图形，为桌面和手机分别生成深浅两套 SVG。点击预览图可旋转查看三维接线模型。

```sh
node examples/integrated/make.mjs
node examples/integrated/preview.mjs
```

## 智能楼宇版

[render.mjs](building/render.mjs) 用无头浏览器从不同角度渲染楼宇。[screen.mjs](building/screen.mjs) 把 WebP 帧嵌入 SVG，并将设备标注投影到画面上。

楼宇版和拓扑版共用以下依赖，安装一次即可。

```sh
npm ci
npm exec -- playwright-core install chromium
```

生成楼宇模型、动画帧和预览。

```sh
node examples/building/render.mjs
node examples/building/preview.mjs
```

## 网络拓扑版

[topology.mjs](topology/topology.mjs) 用实线表示物理连接，用虚线表示服务器承载的服务。对比[楼宇版](building/screen.mjs)和[拓扑版](topology/screen.mjs)的布局，可以看到如何为窄屏重新安排图形与标注。

安装上方的共用依赖后，可单独运行拓扑版。

```sh
node examples/topology/render.mjs
node examples/topology/preview.mjs
```
