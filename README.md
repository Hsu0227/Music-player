# Music Player Web

一个使用 React 和 Vite 制作的网页音乐播放器。可以浏览并播放本地歌曲、创建播放列表，并在当前播放列表中切换歌曲。

**[🎵 Live Demo](https://hsu0227.github.io/Music-player/)**

## 功能

- 浏览全部歌曲并播放
- 播放、暂停、上一首、下一首
- 拖动进度条跳转歌曲位置
- 调整播放音量
- 创建、展开和删除播放列表
- 搜索歌曲并添加到播放列表，也可以从列表中移除歌曲
- 从播放列表点歌后，上一首、下一首和自动续播都会按照该列表的顺序进行
- 播放列表保存在浏览器的 `localStorage` 中
- 支持窄屏布局

## 技术栈

- React
- Vite
- React Router
- 原生 HTML Audio API
- CSS

## 本地运行

需要安装 Node.js 和 npm。

```bash
npm install
npm run dev
```

启动后，打开终端输出的本地开发地址即可使用。

## 其他命令

```bash
npm run build    # 创建生产版本，输出到 dist/
npm run preview  # 本地预览生产版本
npm run lint     # 运行 ESLint 检查
```

## 添加歌曲

1. 将音频文件放到 `public/Songs/`。
2. 在 `src/contexts/MusicContext.jsx` 的歌曲列表中添加一项，填写歌曲 ID、标题、歌手、音频路径和显示时长。

例如：

```js
{
  id: 15,
  title: "歌曲名称",
  artist: "歌手名称",
  url: "/Songs/song-name.mp3",
  duration: "3:45",
}
```

`url` 必须与 `public/Songs/` 中的文件名对应。路径中的空格、标点和全角/半角字符都要准确匹配。

## 项目结构

```text
public/
  Songs/                 音频文件
src/
  components/            导航栏、播放器、歌曲列表和播放列表
  contexts/MusicContext.jsx
                         歌曲、播放状态和播放列表状态
  App.jsx                页面路由与整体布局
  index.css              全局与组件样式
```
