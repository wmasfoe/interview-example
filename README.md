# Lanqi Fluid 官网

面向海外访客的英文 Astro 静态官网。站点介绍工业水处理设备，提供三个产品系列的详细规格，并通过邮箱和电话接受联系。正式域名为 `https://velmov.com`。

## 本地开发

使用 Node.js 24（可运行 `nvm use`）和 npm。

```sh
npm ci
npm run dev
```

开发服务默认地址为 `http://localhost:4321`。

```sh
npm run build
npm run preview
```

`npm run build` 先运行 Astro 检查，再生成正式静态站点。本地和 GitHub Actions 使用同一个入口。默认域名为 `https://velmov.com`，内容页允许收录，构建会生成 `sitemap.xml`，并在 `robots.txt` 中声明其地址。

构建产物位于 `dist/`，按目录组织页面，例如 `dist/products/lq-ro/index.html`。`dist/404.html` 可由静态服务器作为 404 响应页提供。运行 `SITE_INDEXABLE=false npm run build` 可生成带 `noindex` 的预览产物。

## 部署到 VPS

GitHub Actions 使用 Node.js 24 构建，然后经 SSH 将 `dist/` 上传到 VPS。VPS 运行 Caddy，由 Caddy 提供静态文件和 HTTPS。

### 初始化服务器

在 Linux VPS 上安装 Caddy、`rsync`、`curl` 和 `flock`（Ubuntu/Debian 的 `util-linux` 包）。以下命令以 Ubuntu/Debian 为例，通过现有的管理账号运行。已经存在 `deploy` 用户时，从 `install` 开始。

```sh
sudo apt update
sudo apt install -y caddy rsync curl util-linux
sudo adduser --disabled-password --gecos '' deploy
sudo install -d -m 0755 -o deploy -g deploy /srv/interview-example /srv/interview-example/releases
sudo install -d -m 0700 -o deploy -g deploy /home/deploy/.ssh
```

在本机生成专用部署密钥。把 `.pub` 文件的内容追加到 VPS 上的 `/home/deploy/.ssh/authorized_keys`，保留该文件中的已有密钥。

```sh
ssh-keygen -t ed25519 -N '' -f ~/.ssh/interview-example-actions -C 'interview-example GitHub Actions'
```

确认 `velmov.com` 解析到 VPS，公网可以访问 `80/443`，GitHub Runner 可以访问部署账号使用的 SSH 端口。把示例站点块合并到服务器的 `/etc/caddy/Caddyfile`，保留已有站点配置。[Caddy 站点配置](deploy/Caddyfile.example)

```sh
sudo chown deploy:deploy /home/deploy/.ssh/authorized_keys
sudo chmod 0600 /home/deploy/.ssh/authorized_keys
sudo caddy validate --config /etc/caddy/Caddyfile
sudo systemctl reload caddy
```

### 配置 GitHub Actions

在仓库 **Settings → Environments** 创建 `production`，将部署分支限制为 `main`。

| 类型 | 名称 | 值 |
| --- | --- | --- |
| 环境 Secret | `VPS_SSH_KEY` | 专用部署私钥 |
| 环境变量 | `VPS_HOST` | Runner 能访问的 VPS 公网 IP 或 SSH 主机名 |
| 环境变量 | `VPS_KNOWN_HOSTS` | 从可信会话核验的 VPS `known_hosts` 记录，使用与 `VPS_HOST` 一致的主机名或 IP |
| 环境变量 | `VPS_PORT` | 默认 `22` |
| 环境变量 | `VPS_USER` | 默认 `deploy` |

可通过可信的 `ssh test` 会话读取 `/etc/ssh/ssh_host_ed25519_key.pub`。`VPS_KNOWN_HOSTS` 中的一行应由 `VPS_HOST`、密钥类型、Base64 公钥组成，以空格分隔。如果 SSH 端口不是 22，主机字段使用 `[主机]:端口`。

进入 **Actions → Deploy website → Run workflow** 可手动发布。工作流在 Runner 生成 `dist/`，从产物中的 `robots.txt` 读取正式域名，将产物上传到独立版本目录，再原子切换 `current`。发布时通过正式 HTTPS 地址验证版本标记、首页、产品页、`404` 和 sitemap。验证失败时恢复上一个版本，首次发布失败时撤下新版本。发布目录会保留，后续可按需清理已停用的旧版本。

首发验证通过后，在 **Settings → Secrets and variables → Actions → Variables** 添加仓库变量 `VPS_AUTO_DEPLOY=true`，让 `main` 后续更新自动部署。手动部署入口仍然可用。[部署工作流](.github/workflows/deploy.yml)

## 使用的 AI 工具

- **OpenAI Codex** 用于梳理需求、开发 Astro 页面和部署脚本，以及运行构建和验证。
- **OpenAI ImageGen** 用于生成首页工业场景和三张产品示意图。产品页标注了示意图，型号和规格取自提供的资料。

## 给客户与交付方的说明

- 当前公司与联系方式使用[提供的虚构企业资料](https://github.com/ClustaAI/fullstack-interview/blob/main/02-website/company-profile.md)。用于实际经营前，请核对产品规格、服务范围、联系方式和图片，再根据实际情况更新演示标识。产品资料位于 [`src/data/catalog.ts`](src/data/catalog.ts)，企业资料位于 [`src/data/company.ts`](src/data/company.ts)。
- 产品系列各有独立 URL，型号、规格和适用条件直接写在 HTML 中，方便访客和抓取工具核对。邮箱与电话是站内的联系入口。
- 正式产物的 canonical、结构化数据和 sitemap 使用 `velmov.com`。示例邮箱使用 `.example`，页面明确标注示例联系方式。公网访问、搜索收录和 AI 引用需要在上线后分别验证。
