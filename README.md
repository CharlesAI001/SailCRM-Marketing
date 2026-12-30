# SailCRM 官网

面向外贸团队的 SailCRM 产品官网。采用 Astro 构建静态页面；独立的 Node 接收服务（`services/contact/`）使用内置 SQLite 持久化咨询线索、处理幂等重试，并按退避队列发送邮件通知。官网与 SailCRM 核心业务系统独立部署运行。

## 当前页面路由

- `/`：外贸老板与团队痛点导向首页，包含 40 秒全景品牌短片、4 大核心痛点交互实景演示（多口径看账、极简上手、做单提效、零代码配置）、团队提效案例、数据安全与生态连接、全球外贸全链路地球演示、试跑与订阅方案、FAQ 及预约入口。
- `/product/[slug]/`：客户与跟进（`customers`）、询价与报价（`quotation`）、履约与回款（`delivery`）、经营数据（`insights`）、团队协作（`collaboration`）5 个专题交互演示页。
- `/contact/`：预约演示与顾问咨询表单，支持手机、微信、邮箱三种联系渠道及微信快捷弹窗。
- `/privacy/`、`/terms/`、`/data-deletion/`：中英双语隐私政策、服务条款与用户数据删除说明（含 Meta / WhatsApp Business API / Facebook Messenger API 集成合规披露）。
- `/thank-you/`：咨询表单提交成功回执页。
- `/404.html`：未找到页面。

## 本地开发与校验

需要 Node.js 24+ 与 pnpm 10.33.0：

```sh
pnpm install
pnpm dev       # 本地开发预览 http://127.0.0.1:4321/
pnpm check     # Astro 与 TypeScript 类型检查
pnpm test      # 咨询接收服务与备份/状态脚本自动化测试
pnpm build     # 构建静态站点至 dist/
```

未配置真实公开运营资料（`PUBLIC_OPERATOR_NAME`、`PUBLIC_CONTACT_EMAIL`、`PUBLIC_DATA_LOCATION`、`PUBLIC_RETENTION_DAYS`）时，预览环境中的网页表单保持禁用状态并引导微信/邮件联系；开发服务器不代理 `/api/contact`，完整咨询链路可通过 Docker Compose 验证。

## Docker 部署与咨询服务

参照 [.env.example](.env.example) 准备部署环境变量，使用 `docker compose -f infra/compose.yml up -d --build` 启动：

- `PUBLIC_SITE_URL`：正式 HTTPS 域名，用于 canonical、Open Graph 与 sitemap。
- `PUBLIC_OPERATOR_NAME`、`PUBLIC_OPERATOR_NAME_EN`、`PUBLIC_CONTACT_EMAIL`、`PUBLIC_LEGAL_EMAIL`：运营主体中英文名称、支持邮箱与隐私合规邮箱。
- `PUBLIC_WECHAT_ID`、`PUBLIC_WECHAT_QR`（可选）：顾问微信号与二维码图片路径。
- `PUBLIC_DATA_LOCATION`、`PUBLIC_RETENTION_DAYS`：咨询资料保存地区与保留天数（同时驱动接收服务过期记录自动清理）。
- `PUBLIC_ICP_NUMBER`、`PUBLIC_ICP_URL`（可选）：页脚 ICP 备案号与工信部链接。
- `PUBLIC_INDEXABLE`：默认 `false`（预览环境输出 `noindex` 且清空 sitemap）；正式上线设为 `true` 时，构建脚本 `scripts/validate-public-config.mjs` 会校验并拒绝示例域名或占位资料。
- `CONTACT_HASH_SECRET`：至少 16 位的非占位随机密钥，用于限流桶与请求签名。
- `CONTACT_NOTIFY_TO`、`CONTACT_NOTIFY_FROM`、`SMTP_HOST`、`SMTP_PORT`、`SMTP_SECURE`、`SMTP_USER`、`SMTP_PASSWORD`：咨询邮件通知参数。
- `WEB_BIND_PORT`：可选，默认宿主机 `4321`，避免占用 SailCRM 业务系统的 `8080` / `8088`。

### 运维监控与在线备份

- 健康检查：静态站与接收容器内部均提供 `GET /healthz`。
- 通知队列巡检：`docker compose -f infra/compose.yml exec -T contact node scripts/contact-status.mjs`（仅输出待发数量与等待秒数，不暴露客户联系方式；退出码 `2` 表示存在连续失败 ≥4 次的任务）。
- 在线一致性备份：

```sh
docker compose -f infra/compose.yml run --rm --no-deps \
  --volume /absolute/secure-backups:/backups \
  contact node scripts/backup-contact.mjs /backups/contact-backup.sqlite
```

## 文档索引

- [技术架构与留言部署方案](docs/03-技术架构与留言部署方案.md)
- [服务器预览部署说明](docs/10-服务器预览部署.md)
- 早期设计方案与历次改版验收记录已归档至 `docs/archive/`。
