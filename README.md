# 周饶君 · 个人可视化作品集

独立的 GitHub Pages 静态网站，展示 AI 产品、FDE、游戏产品与 HR 数字化经历，以及 Talent Mapping RAG 开源项目。

## 公开地址

部署后访问：`https://zraojun-rgb.github.io/zraojun-portfolio/`

## 本地构建

```bash
npm ci
npm run build:pages
```

## 内容维护

- 个人资料、经历、项目、指标与技能：`client/src/data/portfolio.ts`
- 首页组合：`client/src/pages/home/index.tsx`
- 颜色与动效：`client/src/pages/home/home.css`
- 头像、公司 Logo 与简历：`public/assets/`

新增作品时，在 `PROJECTS` 中追加一个对象并设置 `categories`、`details` 和可选的 `link`；筛选、卡片和详情弹窗会自动更新。没有真实 Demo 或成果数据时，不要虚构链接或指标。后续维护可直接复用 [UPDATE_PROMPT.md](UPDATE_PROMPT.md)。

## 部署

网站通过 `gh-pages` 分支发布到 GitHub Pages，仓库的 Pages Source 设为 **Deploy from a branch → gh-pages / (root)**。更新内容后执行 `npm run build:pages`，再将 `dist/` 发布到 `gh-pages` 分支即可。

公司标识归各品牌所有，仅用于说明个人经历，不代表企业背书。
