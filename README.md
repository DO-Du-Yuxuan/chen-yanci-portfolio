# 陈燕赐作品集

陈燕赐的个人作品集，展示 AI 视觉设计、品牌视频与商业短视频作品。

## 技术栈

- React 19
- Vite 8
- GSAP
- GitHub Pages

## 本地开发

需要 Node.js 22 或更高版本。

```bash
npm install
npm run dev
```

## 发布

执行 `npm run build` 后，构建结果会写入并提交到 `docs/`。在 GitHub 仓库中进入 **Settings → Pages**，选择 **Deploy from a branch**，分支选 `main`、目录选 `/docs`，然后点击保存。以后每次更新内容后，重新执行构建并提交 `docs/` 即可手动发布。

站点使用仓库子路径 `/chen-yanci-portfolio/`，图片和视频路径已适配该路径。

## 媒体资源

作品媒体均保存在 `public/assets/` 中，构建时会原样复制到静态站点。新增媒体后，更新 `app/page.tsx` 中的作品数据即可。
