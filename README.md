# fe-test

基于 [Next.js](https://nextjs.org)（`create-next-app`）的前端练习项目：多栏面板工作台，支持拖拽调整顺序与显示/隐藏面板。

## 项目简介

首页展示三块可配置面板（地图、音乐、聊天等占位内容）。使用 **@dnd-kit** 做横向排序，关闭的面板仍保留在逻辑顺序中，再次打开时位置与排序规则一致。主面板区通过 `next/dynamic` 懒加载客户端组件，并带有加载骨架屏。

### 完成了以下要求：
1. 使用 Nextjs 框架，使用 Tailwindcss
2. 右侧 3 面板在浏览器宽度小的时候可以左右滑动，左侧固定
3. 面板可以点击(x)关闭，关闭后左侧图标变成透明灰色，点击左侧按钮可以打开/关闭
4. 使用 DNDKit 开发，三个面板可以顶部左右拖动实现类似 https://master--5fc05e08a4a65d0021ae0bf2.chromatic.com/?path=/story/presets-sortable-horizontal--basic-setup 的效果
5. 拖拽排序后左侧的图标也要排序，拽动松手要动画自然
6. 图标使用 https://heroicons.com/ 图标为: MapIcon, MusicalNoteIcon, ChatBubbleBottomCenterIcon, XMarkIcon

### Demo：

#### Video：
<video src="./screenshot/demo.mp4" controls playsinline width="100%" style="max-width: 960px;"></video>

若无法内嵌播放，请直接打开：[demo.mp4](./screenshot/demo.mp4)

#### Images：

**基础布局**（三栏面板 + 左侧固定导航）

![基础布局](./screenshot/base.png)

**拖拽排序**（拖动面板标题栏重排）

![拖拽排序](./screenshot/sorting.png)

**排序结果**（调整顺序后的栏与侧栏图标）

![排序结果](./screenshot/sorted.png)

**窄屏横向滚动**（主区域可左右滑动，侧栏固定）

![窄屏横向滚动](./screenshot/scrollable.png)

## 技术栈

- **框架**：Next.js 16（App Router）、React 19
- **样式**：Tailwind CSS 4
- **交互**：@dnd-kit（core / sortable）、Heroicons

## 本地开发

安装依赖后启动开发服务器：

```bash
pnpm install
pnpm dev
```

在浏览器打开 [http://localhost:3000](http://localhost:3000) 查看页面。

常用脚本：`pnpm build` 生产构建，`pnpm start` 启动生产服务，`pnpm lint` 运行 ESLint。

主要页面与组件：`src/app/page.tsx`、`src/components/PanelBoard.tsx`、`src/components/PanelBoardDynamic.tsx`，面板 ID 与顺序逻辑见 `src/lib/panelOrder.ts`、`src/lib/panelMeta.tsx`。

---

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
