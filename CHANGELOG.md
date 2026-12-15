# Changelog

## [2.1.0](https://github.com/HaydenGuo/GameWikiSoleTemplate/compare/v2.0.15...v2.1.0) - 2026-12-15

- **Breaking (Deployment target)**: Remove Vercel CLI dependency (`vercel`), `dev:vercel`, `.vercel` ignores, and legacy `api/*.ts` Vercel Functions; migrate all same-origin endpoints (`article-view`, `popular`, `game-deals`) to Cloudflare Pages Functions under `functions/api/*.ts`.
- Add `wrangler.jsonc`, `pnpm dev:cf`, and `.github/workflows/deploy-cloudflare.yml` for native Cloudflare Pages deployment (with graceful skip when Cloudflare secrets are unconfigured).
- Update CI workflows, e2e tests, unit tests, `src/config/landing.ts`, and deployment docs (`docs/deployment.md`, `README.md`, `AGENTS.md`) from Vercel to Cloudflare Pages.

彻底移除 Vercel 依赖（`vercel`）、`dev:vercel` 与旧 `api/*.ts` 目录，将同源接口（`article-view`、`popular`、`game-deals`）全面迁移至 Cloudflare Pages Functions（`functions/api/*.ts`）；新增 `wrangler.jsonc`、`pnpm dev:cf` 与 `.github/workflows/deploy-cloudflare.yml`（未配置密钥时自动优雅跳过），并同步更新 CI、单测、E2E、Landing 展示文案及部署文档至 Cloudflare Pages。

## [2.0.15](https://github.com/HaydenGuo/GameWikiSoleTemplate/compare/v2.0.14...v2.0.15) - 2026-12-15

- Port the horizontal feature-card layout (`1fr / 1.4fr` image + numbered steps showcase with `rounded-2xl` surface) into `ExploreModules.astro` (`home-explore-card--single` / `layout: "feature"`), polish `StepByStep.astro` numbered pill sizing, and update demo `home.explore` copy in `src/locales/en.json`.

将 `poe2-game.wiki` 效果出众的横版双栏特色卡片（左全高配图 + 右编号要点列表 + `rounded-2xl` 卡片质感）合入 `ExploreModules.astro`（单卡或 `layout: "feature"` 自动启用），优化 `StepByStep.astro` 编号圆徽章尺寸，并同步升级演示站 `home.explore` 文案。

## [2.0.14](https://github.com/HaydenGuo/GameWikiSoleTemplate/compare/v2.0.13...v2.0.14) - 2026-12-15

- Replace the unbalanced 2/3 + 1/3 Recent Updates & Popular split on the homepage with a full-width 4-column Recent Updates grid (`lg:grid-cols-4`) above a balanced 3-card Popular row (`lg:grid-cols-3`).
- Default `showOverlayTitle` in `ArticleCover.astro` to `false` so article cards no longer render duplicate centered text over cover artwork that already has a card title below.

将首页 Recent Updates 与 Popular 的不对称左右分栏改为上下全宽布局：上方 4 列 Recent Updates 网格（8 篇正好 4×2 齐平），下方 3 列 Popular 横排卡片；同时将 `ArticleCover.astro` 默认 `showOverlayTitle` 设为 `false`，消除卡片封面图上重复叠加居中白字导致文字打架的问题。

## [2.0.13](https://github.com/HaydenGuo/GameWikiSoleTemplate/compare/v2.0.12...v2.0.13) - 2026-12-15

- Populate `src/locales/en.json` demo preview content for `home.editorial` (3 overview sections + 3 homepage FAQs), `overview.{guides,bosses,items}` (`overviewIntro`, `overviewSections`, `overviewTable`), and `/faq/` (`home.faq.items` with internal links).
- Document the new locale properties in `docs/home.schema.json`.

为模板演示站（`src/locales/en.json`）补充 `home.editorial` 首页正文与 FAQ、`overview.{guides,bosses,items}` 栏目导语/要点卡片/速查表，以及 `/faq/` 示例问答与站内链接，并在 `docs/home.schema.json` 中同步补充字段说明。

## [2.0.12](https://github.com/HaydenGuo/GameWikiSoleTemplate/compare/v2.0.11...v2.0.12) - 2026-12-15

- Add built-HTML SEO gate script `scripts/check-seo-gates.ts` (`pnpm check-seo`) checking H1 uniqueness, heading hierarchy, leaked `body>sources` strings, `FAQPage` JSON-LD on `/faq/`, truncated descriptions, and missing `alt` attributes (while permitting `alt=""` on decorative images).
- Add generic GeFeiSites single-source export script `scripts/export-gefeisites.mjs` (`pnpm export:gefeisites` and `pnpm gefei:prepare`) preserving all JSON-LD blocks and merging `theme-tokens.css` without stripping `.prose` or mobile rules.
- Document the GeFeiSites pre-publish workflow in `docs/gefeisites.md` and add unit tests in `tests/seo-gates.test.ts` and `tests/gefeisites-export.test.ts`.

新增构建产物 SEO 门禁脚本 `scripts/check-seo-gates.ts`（`pnpm check-seo`），在发布前校验 H1 唯一性、标题层级、`body>sources` 脏串、`/faq/` 页 `FAQPage` JSON-LD、截断描述以及缺失 `alt` 属性（合法放行装饰图 `alt=""`）；新增通用 GeFeiSites 导出脚本 `scripts/export-gefeisites.mjs`（`pnpm export:gefeisites` 与 `pnpm gefei:prepare`），完整透传 JSON-LD 并安全合并 `theme-tokens.css` 而不裁剪 `.prose` 或窄屏样式；补充 `docs/gefeisites.md` 与对应单元测试。

## [2.0.11](https://github.com/HaydenGuo/GameWikiSoleTemplate/compare/v2.0.10...v2.0.11) - 2026-12-15

- Isolate customizable per-site typography, radius, table, and verdict surface tokens into `src/styles/theme-tokens.css` (imported by `BaseLayout.astro`) while keeping `--brand` tokens in `src/styles/globals.css` for initializer compatibility.
- Add native `.prose` heading/table surface styling, Answer-First `.seo-verdict-box` callout utility, system-font fallback, and `@media (max-width: 640px)` narrow-screen overflow protection for 390px viewports.
- Add regression tests in `tests/theme-tokens.test.ts`.

将可按站定制的字体、圆角、表格与结论框表面令牌抽离至 `src/styles/theme-tokens.css`（保留 `globals.css` 中供初始化器使用的 `--brand` 变量）；为长文排版、对比表、Answer-First `.seo-verdict-box`、系统字体兜底及 390px 窄屏防溢出补充原生样式，并新增回归测试。

## [2.0.10](https://github.com/HaydenGuo/GameWikiSoleTemplate/compare/v2.0.9...v2.0.10) - 2026-12-15

- Fix `DecisionFilter` heading levels (`h2`/`h3` instead of `h3`/`h4`) so above-the-fold interactive tools no longer trigger `H1 → H3` heading-skip warnings.
- Replace `>` with ` / ` in `ArticlePage` `data-template-format` metadata to avoid `body>sources` snippet leakage.
- Expand homepage Recent Updates from 4 to 8 entries (configurable via `home.updates.limit`), deduplicate fallback trending links, add explicit `width`/`height` on the hero cover image, and add an optional `home.editorial` content + FAQ slot with `FAQPage` JSON-LD.
- Support optional `overviewIntro`, `overviewSections`, and responsive `overviewTable` slots in `ListPage`, plus optional internal links in `FaqSection` items.
- Add content-lint warnings in `scripts/check-content.ts` for empty `home.faq.items` and truncated or >160-character meta descriptions, backed by regression tests in `tests/seo-skeleton.test.ts`.

修复 `DecisionFilter` 标题层级（改为 `h2`/`h3`），避免工具置顶首屏时触发 `H1 → H3` 跳级告警；将 `ArticlePage` 隐藏模板标记分隔符由 `>` 改为 ` / ` 以防搜索摘要泄漏 `body>sources`；首页 Recent Updates 默认扩展至 8 条（支持 `home.updates.limit`）、避免备用推荐与近期更新重复、补充 Hero 封面图显式宽高并新增可选 `home.editorial` 正文与 FAQ 区块（自动注入 `FAQPage` JSON-LD）；`ListPage` 新增可选 `overviewIntro`/`overviewSections`/`overviewTable` 槽位，`FaqSection` 支持答案内链；`scripts/check-content.ts` 新增空 `home.faq.items` 与截断/超长 `description` 校验提示，并补充回归测试。

## [2.0.9](https://github.com/HaydenGuo/GameWikiSoleTemplate/compare/v2.0.8...v2.0.9) - 2026-11-08

- Finish the Deals page's initial loading state when its request fails, showing unavailable data and allowing a retry.
- Preserve previously loaded deals after a failed refresh; cover HTTP/network failures, empty results, and pending requests with client regression tests.

首次优惠请求失败时结束加载并显示数据不可用，保留重试入口；刷新失败时保留已有数据，补充失败、空结果和等待状态回归测试。

## [2.0.8](https://github.com/HaydenGuo/GameWikiSoleTemplate/compare/v2.0.7...v2.0.8) - 2026-11-08

- Restore the missing scripted-answer guard and validate unused answers before any setup writes or success output.
- Cover exact, missing, and extra answers in dry-run and real setup, both Steam prompt sequences, unchanged files on rejection, and interactive input.

修复初始化答案校验函数缺失的问题；在写入前拒绝多余答案，补充预演、真实初始化、Steam 可选提示与交互输入的回归测试。

## [2.0.7](https://github.com/HaydenGuo/GameWikiSoleTemplate/compare/v2.0.6...v2.0.7) - 2026-10-24

- Fail non-interactive template initialization when the answers file leaves unused entries, preventing prompt-sequence drift from producing a false successful setup.

非交互式模板初始化在答案文件存在未消费条目时直接失败，避免提示顺序漂移导致配置未完成却被误报为成功。

## [2.0.6](https://github.com/HaydenGuo/GameWikiSoleTemplate/compare/v2.0.5...v2.0.6) - 2026-10-24

- Publish the existing English and Japanese demo articles so they appear in the site navigation, category listings, search, and article routes.

将现有英文和日文演示文章从草稿改为发布状态，使其出现在网站导航、分类列表、搜索和文章页面中。

## [2.0.5](https://github.com/HaydenGuo/GameWikiSoleTemplate/compare/v2.0.4...v2.0.5) - 2026-10-24

- Refresh the homepage visual baseline with a calm blue accent system, paper-like surfaces, a segmented progress rail, and a responsive premium depth treatment inspired by the supplied reference video.

使用更克制的蓝色强调系统、纸张感内容面板、分段进度轨和响应式层次阴影更新首页视觉基线，适配用户提供的参考视频风格。

## [2.0.4](https://github.com/HaydenGuo/GameWikiSoleTemplate/compare/v2.0.3...v2.0.4) - 2026-10-20

- Prompt for the target game's Steam App ID and exact store title during initialization; remove the demo Steam ID from generated forks when omitted.
- Keep game-deals requests on a canonical same-origin URL, reuse Vercel CDN caching, and add optional Upstash Redis shared caching with an atomic refresh lock.
- Stop homepage and Deals clients from bypassing caches; add generated-fork and concurrency regression coverage.

初始化时询问目标游戏的 Steam App ID 和商店精确标题；未填写时不保留模板演示游戏 ID。规范同源 API 地址，复用 Vercel CDN 缓存，并支持 Upstash Redis 共享缓存和原子刷新锁；移除页面的缓存绕过请求并增加回归检查。

## [2.0.3](https://github.com/HaydenGuo/GameWikiSoleTemplate/compare/v2.0.2...v2.0.3) - 2026-10-20

- Lock game-deals callers to the same-origin `/api/game-deals` route and verify the root Vercel Function survives template initialization.
- Add a focused handler test for request validation without upstream network access.

确保 game-deals 调用固定使用同源 `/api/game-deals`，并验证模板初始化后根目录 Vercel Function 仍存在；增加不访问上游网络的请求校验测试。

## [2.0.2](https://github.com/HaydenGuo/GameWikiSoleTemplate/compare/v2.0.1...v2.0.2) - 2026-10-18

- Add reusable article page, question, answer-obligation, and visual-target markers for Stage 4 runtime audits.
- Verify that audit markers enclose visible content in the real initializer E2E.

为文章页和正文区域增加可复用的验收标记，并在真实 initializer E2E 中检查标记包含可见内容。

## [2.0.1](https://github.com/HaydenGuo/GameWikiSoleTemplate/compare/v2.0.0...v2.0.1) - 2026-10-18

- Validate that each non-draft pull request increases the template version and records matching release notes.
- Create the matching GitHub Release automatically after a versioned change reaches main.

为每个非草稿 PR 校验模板版本递增及对应更新记录；版本化变更合入 main 后自动创建匹配的 GitHub Release。

## [2.0.0](https://github.com/HaydenGuo/GameWikiSoleTemplate/compare/v1.1.4...v2.0.0) - 2026-10-18

- Make Vercel the default hosting platform for the Astro template.
- Move game-deals, article-view, and popular APIs to Vercel Functions.
- Remove non-Vercel deployment configuration and optional third-party analytics integrations.
- Update initialization, local development, privacy, and deployment guidance for Vercel.

将 Astro 模板的默认托管平台切换为 Vercel；三个同源 API 迁移至 Vercel Functions；移除非 Vercel 部署配置和额外分析集成；同步更新初始化、本地开发、隐私及部署说明。

## [1.1.3](https://github.com/HaydenGuo/GameWikiSoleTemplate/compare/v1.1.2...v1.1.3) - 2026-10-18

- Limit Quick Start to at most four content categories shown in the primary navigation, excluding utility routes.
- Remove cover zoom and arrow movement on Quick Start cards.

将 Quick Start 限定为最多四个一级内容栏目，并排除工具页面；移除卡片封面的悬停放大和箭头位移动效。

## [1.1.2](https://github.com/HaydenGuo/GameWikiSoleTemplate/compare/v1.1.1...v1.1.2) - 2026-10-17

- Streamline the stale-material audit, dependency review, and local verification workflow.
- Synchronize the project announcement version and copy with the formal release.

简化旧资料审计、依赖检查和本地验证流程；同步项目公告的版本号与本次正式发版内容。

## [1.1.1] - 2026-10-17

- Replace stale project branding, repository references, and platform guidance with current information.
- Exclude unverified Anvil Quest demo articles from published builds until they are source-checked.
- Keep homepage section links valid when example articles are drafts.

更新项目品牌、仓库引用和平台指南；未经核实的 Anvil Quest 示例文章改为草稿，不进入正式构建；首页示例卡片调整为指向有效栏目。

## [1.1.0] - 2026-10-17

- Add an EN language switcher to the site header and preserve the current page when switching locales.
- Adjust the header action group position on wide screens.
- Align landing comparison types and Steam stats tests with their current data.

为页眉增加 EN 语言切换，并在切换语言时保留当前页面；调整宽屏页眉控件位置；同步修正落地页比较数据类型和 Steam 统计测试。

This changelog tracks releases of the standalone `GameWikiSoleTemplate` repository. Earlier AnvilWiki product versions in `docs/PRD.md` are retained as pre-standalone project history and are not tags/releases of this repository.

## [1.0.1] - 2026-10-17

- Remove automatically generated tag archive pages and their navigation links to avoid thin pages when tags are used by only one article.
- Keep article tags as metadata for related-article recommendations.

移除自动生成的标签聚合页及其入口，避免单篇标签页；文章标签仍用于相关文章推荐。

## [1.0.0] - 2026-10-17

First formal release of the standalone merged template repository.

- Bring the reusable wiki runtime, starter configuration, example content, and validation workflow together in one repository.
- Keep homepage card covers unique within each visual group.
- Document change classification and review boundaries for architecture, behavior, config/content, docs/process, and format-only changes.

首个独立仓库正式版本。

- 将可复用 wiki 运行时代码、起步配置、示例内容和验证流程整合到同一仓库。
- 确保首页每个视觉区块内的卡片封面不重复。
- 明确架构、行为、配置/内容、文档/流程和纯格式修改的分类及评审边界。
