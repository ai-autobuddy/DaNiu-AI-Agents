# DaNiu-AI Agents

> **一个外壳，装下很多智能体。** 这是集成客户端（外壳）的开源实现：顶栏那一条子系统菜单栏，就是「可插拔智能体」的排版基座 —— 加一条注册项，就多一个智能体。

[English](README.en.md) ｜ 简体中文

---

## 这是什么

`daniu-ai-agents` 是 **DaNiu-AI 集成客户端的外壳层**（界面与排版基座），与
[`autobuddy-framework`](https://github.com/ai-autobuddy/autobuddy-framework)（独立版 / 能力层）组成**双仓**：

| | `autobuddy-framework` | `daniu-ai-agents`（本仓） |
|---|---|---|
| 定位 | 能力层：任务总线 / 子系统宿主 / 编排 / 通知 / 权限闸 / 自愈 | 外壳层：**顶栏排版基座** + 子系统注册 + 路由 + 主题/OEM/多语言 |
| 一句话 | 让链路跑顺 | 让智能体住进来，而且一眼看出还能住更多 |
| 面向 | 想单拿某个能力的开发者 | 想做一个「一个壳装很多智能体」产品的团队 |

> AutoBuddy 只是**其中一个智能体**，住在这条顶栏菜单的某一格里 —— 不是外壳本身。

---

## 界面长什么样（三层）

```
① 顶部菜单栏（壳自身能力）   品牌 · 浏览器 · 操作权限 ｜ 编辑 · 窗口 · 帮助 · 关于
② 子系统菜单栏（第二个顶栏）  [首页] [加子系统] [示例子系统] …   ← 一个智能体一格
③ 子系统视图区              当前选中的子系统页面（iframe）
```

菜单栏是**单行、不换行、可横滚**的：`config/subsystems.json` 里加一条，顶栏自动多一格，不用改一行 JS。

### 实拍截图（浅色主题）

| 外壳主视图 | 点开另一个子系统 |
| --- | --- |
| ![shell light](docs/images/shell-light.png) | ![subsystem switch](docs/images/shell-subsystem-switch.png) |

| 手机端抽屉（≤760px） |
| --- |
| ![mobile drawer](docs/images/shell-mobile-drawer.png) |

---

## 快速开始（≤ 2 分钟）

```bash
git clone https://github.com/ai-autobuddy/daniu-ai-agents.git
cd daniu-ai-agents
npm start                    # → http://127.0.0.1:8090/shell/
```

看顶栏菜单的清单（不开浏览器也能看）：

```bash
node examples/minimal-shell/run.js
```

自检与测试：

```bash
npm run verify               # 只读自检：注册表 / 路径 / 门面文件 / 无商业残留
npm test                     # node --test：注册表 / 排序 / 解锁 / 路由 / 静态服务器冒烟
```

**环境要求**：Node.js ≥ 18；**零运行时依赖**（`npm install` 只装仓库自身，无第三方包）。

---

## 加一个自己的智能体（三步）

```
① subsystems/<id>/index.html              把页面放进去（纯静态即可）
② shell/config/subsystems.json            加一条注册项（必填 id / name / path）
③ 刷新外壳                                顶栏多一格，点开即进你的智能体
```

```json
{
  "id": "my-agent",
  "name": "我的智能体",
  "icon": "fa-robot",
  "path": "subsystems/my-agent/index.html",
  "desc": "一句话说明它干什么",
  "enabled": true,
  "order": 4,
  "public": true
}
```

详见 [docs/add-a-subsystem.md](docs/add-a-subsystem.md)；字段全表见 [docs/subsystem-manifest.md](docs/subsystem-manifest.md)。

---

## 仓库速览

| 路径 | 说明 |
|---|---|
| `shell/` | 外壳：`index.html`（顶栏 + 菜单 + 路由）、`config/`（注册表 · OEM）、`js/theme.js`、`shared/js/`（i18n · event-bus）、`locales/`、`assets/`（本地 Font Awesome） |
| `subsystems/` | 示例子系统：`welcome`（首页）、`how-to-add`（加子系统指引）、`template`（最小模板）、`preview`（未解锁占位页） |
| `docs/` | 架构与规范：`architecture.md` / `add-a-subsystem.md` / `subsystem-manifest.md` / `theme-and-oem.md` |
| `examples/minimal-shell/` | 最小可运行示例（`run.js` 打印顶栏菜单预览） |
| `tests/` | `node --test` 用例（注册表契约 / 静态服务器冒烟） |
| `scripts/` | `serve.js`（零依赖静态服务器）、`verify.js`（只读自检） |

---

## 开源边界

**进这个仓**：外壳（顶栏 / 菜单 / 路由 / 主题 / 抽屉 / i18n 骨架）、注册表 schema、示例子系统与模板、接入规范。

**不进这个仓**：商业子系统实现、账号体系与登录链路、网关与凭据、计费与租户数据、品牌资产。

> 一句话：**开「壳 + 排版基座 + 插拔规范 + 示例」，不开「业务实现 + 账号 + 计费 + 凭据」。**

---

## 与框架层的关系

▪ 能力（任务总线 / 调度 / 编排 / 通知 / 权限）只在 [`autobuddy-framework`](https://github.com/ai-autobuddy/autobuddy-framework) —— 本仓不复制一份。
▪ 排版（顶栏 / 菜单 / 路由 / 主题）只在本仓 —— 框架仓不再新增这类文件。
▪ 子系统注册表字段与框架 `SUB_META` 六字段对齐（`icon↔ico` `path↔url` `enabled↔live` 等），详见 [docs/subsystem-manifest.md](docs/subsystem-manifest.md)。

---

## 许可

Apache License 2.0 —— 见 [LICENSE](LICENSE)。第三方组件许可见 [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md)。
「DaNiu-AI」「大牛 AI」名称与标识不在开源许可范围内（见 [NOTICE](NOTICE)）。
