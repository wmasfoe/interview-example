# Lanqi Fluid 官网

面向海外访客的英文 Astro 官网。页面由构建生成，询价入口为可点击的邮箱和电话。

## 本地开发

使用 Node.js 24（可运行 `nvm use`）和 npm。

```sh
npm ci
npm run dev
```

开发服务默认地址为 `http://localhost:4321`。

```sh
npm run check
npm run build
npm run preview
```

构建产物位于 `dist/`，按目录组织页面，例如 `dist/products/lq-ro/index.html`。`dist/404.html` 可由静态服务器作为 404 响应页提供。

## 页面与资料来源

| 页面 | 路径 |
| --- | --- |
| 首页 | `/` |
| 产品列表 | `/products/` |
| 自动软水设备 | `/products/lq-s/` |
| 反渗透纯水设备 | `/products/lq-ro/` |
| 智能加药系统 | `/products/lq-d/` |
| 关于 | `/about/` |
| 联系 | `/contact/` |

产品资料在 `src/data/catalog.ts`，公司信息、联系方式和服务条款在 `src/data/company.ts`。英文内容来自[题目附带的虚构企业素材](https://github.com/ClustaAI/fullstack-interview/blob/main/02-website/company-profile.md)。省略了有冲突的成立年份和缺乏佐证的行业排名。设备图片由 ImageGen 生成，产品页标注为示意图。代码使用 Codex 协助开发。

## 域名与索引

默认构建用于本地预览，页面带 `noindex, follow`。设置 `SITE_URL` 后生成正式域名对应的 canonical、分享元数据，以及企业和面包屑 JSON-LD。只有明确启用 `SITE_INDEXABLE` 才会生成站点地图、在 `robots.txt` 声明其网址，并移除公开页面的 `noindex`。

生产构建前需要用经审核的企业资料替换示例内容、可用的邮箱和电话，核对图片，并将 `src/data/company.ts` 中的 `demonstration` 设置为 `false`。随后通过 `.env` 或构建环境变量指定正式域名。

```sh
SITE_URL=https://www.example.com SITE_INDEXABLE=true npm run build
```

将示例 URL 换成实际 HTTPS 域名。VPS 部署是第二阶段，部署输入为 `dist/`。静态服务应保留目录路由和 `404` 状态，避免将未知路径回退到首页。

## 构建验收

- 直接访问每个页面，检查标题、内部链接、图片和联系方式。检查未知路径返回 `404`。
- 从 `/products/lq-ro/` 的原始 HTML 核对 LQ-RO10 的 `10 t/h`、`≥ 98%`、`70–75%` 和 `11 kW`。检查详情页的型号与表头关联，以及 LQ-D 数据保存期限。
- 检查正式构建的 canonical、`robots.txt`、`sitemap.xml` 和 JSON-LD。用真实域名上线后再验证第三方平台和目标市场可达性。
