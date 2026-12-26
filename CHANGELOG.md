# 更新日志

本文件记录 DaNiu-AI Agents 外壳仓的版本变更。格式参照 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/)。

---

## [0.1.0] · 2026-12-26

首个公开版本：集成客户端外壳（排版基座 + 子系统插拔规范）。

### 新增

▪ `shell/` 外壳：顶部菜单栏（浏览器 / 操作权限 / 编辑 / 窗口 / 帮助 / 关于）＋ 子系统菜单栏 `navMenu` ＋ iframe 视图区
▪ 子系统注册表 `shell/config/subsystems.json`（`id / name / icon / path / desc / enabled / order / badge / badgeColor / public / cmd`）
▪ 顶栏菜单横向滚动三件套：自绘指示条 `.nav-ind`（可拖拽）＋ 左右渐隐箭头 ＋ 手机端汉堡抽屉
▪ 主题 5 档（`shell/js/theme.js`）—— 换档会同步广播给 iframe 里的子系统页；最小 i18n（`shell/shared/js/i18n.js`）；事件总线（`shell/shared/js/event-bus.js`）
▪ 示例子系统：`welcome` / `how-to-add` / `template` / `preview`
▪ 文档：`docs/architecture.md` · `add-a-subsystem.md` · `subsystem-manifest.md` · `theme-and-oem.md`
▪ 本地 Font Awesome Free 6.5.1（离线可用）
▪ 零依赖静态服务器 `scripts/serve.js`（`npm start` → `http://127.0.0.1:8090/shell/`）
▪ 自检 `npm run verify` 与 `node --test` 用例

### 设计要点

▪ **路由不再重复登记**：注册表的 `path` 直接就是入口（去掉了旧版的 `pages{}` 映射）
▪ **注册即生效**：加一条 JSON 就多一格菜单，不改 JS
▪ **开源边界**：只开外壳与规范；商业子系统实现、账号体系、网关凭据、计费数据一律不进仓
