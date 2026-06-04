# Claude Code 交接文档

## 项目背景

当前仓库用于承接肖沫的产品设计与网页原型工作，重点包含「半年度时光作品展」和「朋友圈 AI 助理」两个方向。

本次交接最重要的是继续开发半年度时光作品展。用户已经确定希望采用「线上美术馆风」来优化正式展厅页面，但首页首屏基本已经设计好，后续不要推翻首页结构。

## 当前仓库结构

```text
.
├── README.md
├── CLAUDE_HANDOFF.md
├── museum-overrides.css
├── style-preview.html
├── index-museum-preview.html
├── moments-ai-app.html
├── moments-ai-replica.html
├── 朋友圈AI助理-产品说明.md
├── time-gallery-exhibition/
│   ├── index.html
│   ├── works.js
│   ├── assets/
│   ├── covers/
│   ├── qr/
│   ├── scripts/
│   ├── README.md
│   ├── operation-guide.md
│   ├── project-blueprint.md
│   ├── feishu-export-template.csv
│   ├── feishu-field-mapping.md
│   └── works-data-template.json
└── one-company-content-workbench/
```

## 半年度时光作品展

正式项目副本位于：

```text
time-gallery-exhibition/
```

核心文件：

- `time-gallery-exhibition/index.html`：正式页面，包含首页、信封弹窗、作品展区、作品墙、时间漂流、入馆流程、提交入口。
- `time-gallery-exhibition/works.js`：作品数据。
- `time-gallery-exhibition/scripts/build-works-from-feishu-csv.js`：从飞书 CSV 生成作品数据的脚本。
- `museum-overrides.css`：已经整理好的线上美术馆风覆盖样式。
- `index-museum-preview.html`：已经引用 `museum-overrides.css` 的预览版，可先打开看效果。

## 用户已确认的视觉方向

用户不想要三种风格混在一起，也不想要重新做一个独立页面。当前明确方向：

- 使用「线上美术馆风」。
- 保留原来首页设计。
- 重点优化后续模块：
  - 作品展区
  - 策展人说
  - 参观路径 / 入馆流程
- 视觉关键词：
  - 白盒展厅
  - 展墙
  - 展签
  - 大留白
  - 克制高级
  - 肖沫红作为小面积品牌锚点

## 已完成内容

1. 生成过三风格预览页，后来用户选择「线上美术馆风」。
2. 创建 `style-preview.html`，当前是线上美术馆风方向页。
3. 基于原 `index.html` 复制出 `index-museum-preview.html`。
4. 编写 `museum-overrides.css`，用于覆盖优化：
   - `#zones` 作品展区
   - `.method-section` 策展人说图文区域
   - `.wall-section` 精选作品墙
   - `.badges-section` 时间漂流
   - `#timeline` 入馆流程 / 参观路径
   - `.submit-band` 结尾提交区

## 下一步建议

推荐 Claude Code 下一步直接做：

1. 打开 `index-museum-preview.html`，确认线上美术馆风预览。
2. 将 `museum-overrides.css` 的内容合并进 `time-gallery-exhibition/index.html` 的 `<style>` 末尾。
3. 根据用户反馈继续微调：
   - 作品展区是否更像展馆导览
   - 策展人说是否更像展览导览信
   - 入馆流程是否更像参观路径
4. 如果要部署，优先把 `time-gallery-exhibition/` 作为静态站点根目录。

## 给 Claude Code 的建议提示词

```text
请继续开发这个仓库里的半年度时光作品展项目。

正式项目在 time-gallery-exhibition/。
请不要推翻首页首屏，只把后续模块统一成线上美术馆风：
作品展区、策展人说、精选作品墙、时间漂流、入馆流程。

参考文件：
- style-preview.html：线上美术馆风视觉方向。
- index-museum-preview.html：基于原页面的预览副本。
- museum-overrides.css：可迁移到正式 index.html 的覆盖样式。

优先保持静态 HTML/CSS/JS，不引入框架。
```

## 注意事项

- 当前页面是静态站点，直接用浏览器打开 HTML 即可。
- `works.js` 是作品数据来源，作品墙由脚本动态渲染。
- 后续若接飞书数据，优先使用 `time-gallery-exhibition/scripts/build-works-from-feishu-csv.js`。
- 不要提交 `.DS_Store`、`node_modules/`、`.next/`、`dist/`。
