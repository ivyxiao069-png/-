# 产品设计项目集合

这个仓库打包了当前工作区内的产品原型、网页预览和半年度时光作品展项目，方便后续用 Claude Code 继续开发。

## 目录说明

- `time-gallery-exhibition/`：半年度时光作品展正式项目副本，包含 `index.html`、`works.js`、素材、飞书字段模板和构建脚本。
- `index-museum-preview.html`：基于原展厅页面复制出的线上美术馆风预览版。
- `style-preview.html`：线上美术馆风视觉方向预览页。
- `museum-overrides.css`：可迁移到正式展厅 `index.html` 的线上美术馆视觉覆盖样式。
- `moments-ai-app.html` / `moments-ai-replica.html`：朋友圈 AI 助理相关 HTML 原型。
- `朋友圈AI助理-产品说明.md`：朋友圈 AI 助理产品说明。
- `one-company-content-workbench/`：内容工作台项目，包含 Vite/Next 相关工程文件。

## 快速打开

半年度时光作品展正式页：

```text
time-gallery-exhibition/index.html
```

线上美术馆风预览：

```text
index-museum-preview.html
```

朋友圈 AI 助理原型：

```text
moments-ai-app.html
```

## 后续重点

1. 把 `museum-overrides.css` 中的样式合并到 `time-gallery-exhibition/index.html` 的 `<style>` 末尾。
2. 继续优化三个模块：作品展区、策展人说、参观路径。
3. 用真实作品图替换当前展品卡的占位视觉。
4. 根据飞书数据更新 `time-gallery-exhibition/works.js`。

更多交接细节见 [CLAUDE_HANDOFF.md](CLAUDE_HANDOFF.md)。
