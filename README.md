<div align="center">
  <img src="shell/assets/logo.png" width="88" alt="DaNiu-AI Agents logo" />
</div>

<h1 align="center">DaNiu-AI Agents</h1>

<p align="center"><strong>AI 集成智能体大厦 —— 一个外壳，装下整座智能体大厦</strong><br/>
由 AutoBuddy 底座驱动　｜　顶栏排版基座 · 子系统注册表 · 路由 · 主题 / OEM / 多语言</p>

<p align="center">
<a href="README.md"><b>中文</b></a> ・ <a href="README.en.md"><b>English</b></a>
</p>

<div align="center">

<a href="LICENSE" target="_blank" rel="noopener noreferrer"><img src="https://img.shields.io/badge/License-Apache%202.0-0F6E56?style=flat-square" alt="License" /></a>
<a href="https://github.com/ai-autobuddy/DaNiu-AI-Agents" target="_blank" rel="noopener noreferrer"><img src="https://img.shields.io/badge/Version-v0.1.0-185FA5?style=flat-square" alt="Version" /></a>
<a href="https://nodejs.org/" target="_blank" rel="noopener noreferrer"><img src="https://img.shields.io/badge/Node-%E2%89%A518-339933?style=flat-square&amp;logo=node.js&amp;logoColor=white" alt="Node" /></a>
<a href="https://github.com/ai-autobuddy/DaNiu-AI-Agents" target="_blank" rel="noopener noreferrer"><img src="https://img.shields.io/badge/Dependencies-0%20runtime-0EA5E9?style=flat-square" alt="Zero runtime dependencies" /></a>
<a href="https://github.com/ai-autobuddy/DaNiu-AI-Agents/pulls" target="_blank" rel="noopener noreferrer"><img src="https://img.shields.io/badge/PRs-welcome-D4537E?style=flat-square" alt="PRs welcome" /></a>

</div>

<div align="center">

<a href="#三快速开始从跑通到挂上第一个智能体"><b>▶️ 三分钟跑起来</b></a> ・ <a href="docs/add-a-subsystem.md">🧩 加一个智能体</a> ・ <a href="docs/architecture.md">📘 架构说明</a> ・ <a href="#五工作原理一条注册项到一格菜单">⚙️ 工作原理</a> ・ <a href="https://www.daniu-ai.com/client/">🖥️ 在线体验</a>

</div>

<p align="center"><sub>💡 按住 <b>Ctrl</b>（macOS 为 <b>⌘</b>）点击链接，可在新标签页打开，不离开本页</sub></p>

---

## 📌 项目介绍

**DaNiu-AI Agents 是「AI 集成智能体大厦」的开源外壳实现。**

它不是又一个单点智能体，也不是一套聊天界面 —— 它是**一条顶栏菜单的排版基座**：在这条单行菜单里，**一个智能体占一格**，每一格里住着一个独立的智能体子系统，点开就在视图区里运行，彼此互不干扰。

**大厦的三块地基**

▪ **底座** —— [`autobuddy-framework`](https://github.com/ai-autobuddy/autobuddy-framework) 负责让链路跑顺：任务总线、调度、编排、统一通知、权限确认、自愈、多端分发
▪ **大厦** —— 本仓负责让智能体住进来：顶栏排版基座、子系统注册表、路由、主题广播、OEM 品牌、多语言
▪ **住户** —— 接入方把自己的智能体做成一个子系统页面，加一条注册项就完成入驻

三者拼在一起，才是**真正的 AI 集成智能体**：不是把多个模型塞进同一个对话框，而是把多个各有所长的智能体子系统，装进同一套界面骨架，由同一个底座统一调度、统一交付 —— **通过 AutoBuddy 底座，驱动整个 AI 集成智能体生态的建设**。

> 🟢 **一句话**：AutoBuddy 底座负责「活怎么跑顺」，本仓负责「智能体住哪儿、怎么排成一条菜单」，接入方负责「我这一格做什么」。

![DaNiu-AI Agents 外壳主视图](docs/images/shell-light.png)

<p align="center"><sub>🖼️ 图 1　集成客户端外壳主视图（浅色主题实拍）：顶部菜单栏（壳自身能力）＋ 子系统菜单栏（一个智能体一格）＋ 视图区</sub></p>

### 🧾 项目速览

| 项目 | 内容 |
| --- | --- |
| 🏷️ 名称 | `DaNiu-AI-Agents` |
| 🎯 定位 | AI 集成智能体大厦的外壳层：顶栏排版基座 ＋ 可插拔子系统注册表 ＋ 路由 / 主题 / OEM / 多语言（不含智能体业务实现） |
| 📜 许可 | Apache-2.0（商标与品牌资产不在授权范围内） |
| 🟩 运行时 | Node.js ≥ 18；纯静态前端（HTML / CSS / JS，**零运行时依赖、零构建**） |
| 🔖 版本 | `v0.1.0` ・ 首个公开版本：外壳基座 ＋ 子系统插拔规范 |
| 📦 当前批次 | 53 个文件 / 719 KB（含本地 Font Awesome 6.5.1）・ 4 个示例子系统 ・ 10 项测试 |
| 👥 面向 | 想让多个智能体共用一个入口的团队 ・ 智能体能力提供方 ・ 要做集成客户端 / OEM 的开发者 |

> 🖼️ **关于本文截图**：以下图片取自外壳真机运行界面，**均为浅色主题实拍**，用于说明交互形态；界面内计数随版本变化，公开口径以<a href="https://www.daniu-ai.com/autobuddy/whitepaper.html" target="_blank" rel="noopener noreferrer">商业白皮书 V5.0</a>为准。

### 🔗 相关链接

| ・ 资源 | ・ 地址 |
| --- | --- |
| 🌐 **官网** | <a href="https://autobuddy.com.cn/" target="_blank" rel="noopener noreferrer">https://autobuddy.com.cn/</a> |
| 🖥️ **网页版真实体验** | <a href="https://daniu-ai.com/autobuddy/" target="_blank" rel="noopener noreferrer">https://daniu-ai.com/autobuddy/</a> |
| 🧩 **集成客户端演示版** | <a href="https://www.daniu-ai.com/client/" target="_blank" rel="noopener noreferrer">https://www.daniu-ai.com/client/</a> |
| 📘 商业白皮书 V5.0 | <a href="https://www.daniu-ai.com/autobuddy/whitepaper.html" target="_blank" rel="noopener noreferrer">https://www.daniu-ai.com/autobuddy/whitepaper.html</a> |
| 📖 操作文档 | <a href="https://daniu-ai.com/autobuddy/docs/" target="_blank" rel="noopener noreferrer">https://daniu-ai.com/autobuddy/docs/</a> |
| 💻 本仓库 | <a href="https://github.com/ai-autobuddy/DaNiu-AI-Agents" target="_blank" rel="noopener noreferrer">https://github.com/ai-autobuddy/DaNiu-AI-Agents</a> |
| 🧱 **同组织另一仓** `autobuddy-framework`（底座：任务总线 ・ 调度 ・ 编排 ・ 权限 ・ 自愈） | <a href="https://github.com/ai-autobuddy/autobuddy-framework" target="_blank" rel="noopener noreferrer">https://github.com/ai-autobuddy/autobuddy-framework</a> |

<p align="center">
  <a href="https://www.daniu-ai.com/client/" target="_blank" rel="noopener noreferrer">
    <img src="docs/images/shell-subsystem-switch.png" alt="顶栏切换子系统实拍" width="900" />
  </a>
</p>

<p align="center"><sub>▲ <b>顶栏切换实拍</b>：点开另一个子系统，菜单项与视图区同步切换（浅色主题）。点击图片即可进入 <a href="https://www.daniu-ai.com/client/" target="_blank" rel="noopener noreferrer">www.daniu-ai.com/client/</a></sub></p>

> 💡 **新标签打开**：按住 **Ctrl**（macOS 为 **⌘**）点击任意链接，可在新标签页打开，不离开本页。

### 💬 交流群

| 群 | 群号 |
| --- | --- |
| 💬 AutoBuddy-OPC 开源交流 Q 群 | **1137207843** |
| 🔀 大模型中转调度站交流 Q 群 | **1067994827** |
| 🔑 源头 Token 自助采购 Q 群 | **1127592429** |

### 🎯 它解决什么问题

| ・ 痛点 | ・ 本仓的答案 |
| --- | --- |
| 🔴 **智能体越做越多，入口越碎**：每个智能体一套界面、一条菜单、一个网址 | 一条顶栏菜单统一收编 —— 一个智能体一格，单行不换行、可横滚 |
| 🟠 **每加一个智能体都要改一次外壳代码** | 一条 JSON 注册项即入驻，不改一行 JS、不重新构建 |
| 🟡 **风格七国八制**：深浅色、字号、配色各写各的 | 主题 5 档统一广播，换一档跟着进每一个子系统页 |
| 🟣 **换品牌 / 换语言要重做一遍前端** | OEM 品牌一处替换 ＋ 三语骨架，字体图标本地离线 |
| 🔵 **手机端菜单挤成一团** | ≤760px 自动收进左抽屉，汉堡开关一按即开 |
| 🟢 **底座能力有了，却没有「大堂」** | 与底座双仓分工：框架管链路，本仓管门面与排版 |

### 👥 谁适合用

| 对象 | 能拿走什么 |
| --- | --- |
| 🧠 手里有多个 AI 智能体的团队 | 每个智能体一格菜单，共用一套顶栏、主题、多语言 |
| 🧩 智能体能力提供方 | 按注册规范做成子系统页面，住进任何一套兼容外壳 |
| 🏗️ 要做集成客户端 / OEM 的开发者 | 排版基座 ＋ 主题 / OEM / 多语言 ＋ 4 个示例，拿去改品牌即可 |
| 📚 想读源码、提改进建议的工程师 | 53 个文件 719 KB，零依赖零构建，可读、可提 Issue、可提 PR |

### 📑 ✨ 你会得到什么

- 🏛️ **一壳多智能体**：一条顶栏装下整座大厦，加一格就多一个智能体上岗
- ⚡ **注册即生效**：`config/subsystems.json` 加一条，不改 JS、不重新构建
- 🎨 **主题广播**：5 档主题换一次，外壳与所有 iframe 子系统一起换
- 🧭 **菜单三件套**：自绘指示条（可拖）＋ 左右渐隐箭头 ＋ 手机端抽屉
- 🪶 **零依赖零构建**：`npm start` 即开，无第三方包、无打包步骤
- 🔌 **与底座同契约**：注册表字段与框架 `SUB_META` 六字段一一对齐

---

## 目录

🟢 外壳能力　🔵 工作原理　🟠 核心优势　🟣 生态规模　🛡️ 数据安全　🖼️ 实拍截图

| 📖 章节 | 📖 章节 | 📖 章节 | 📖 章节 |
| --- | --- | --- | --- |
| 📌 项目介绍 | 🧭 [一、这是什么](#一这是什么) | 🧱 [二、边界](#二边界开源外壳不开源智能体业务) | ▶️ [三、快速开始](#三快速开始从跑通到挂上第一个智能体) |
| 🏗️ [四、为什么需要集成智能体大厦](#四为什么需要集成智能体大厦) | ⚙️ [五、工作原理](#五工作原理一条注册项到一格菜单) | 🚀 [六、优势在哪里](#六优势在哪里) | 📦 [七、仓库结构](#七仓库结构) |
| 📊 [八、实测参数](#八实测参数) | 🌐 [九、生态规模](#九生态规模) | 🔌 [十、接入路径](#十接入路径) | 🎬 [十一、典型剧本](#十一典型剧本) |
| 🛡️ [十二、数据私有化与合规](#十二数据私有化与合规) | 🗺️ [十三、路线图](#十三路线图) | 🤝 [十四、参与共建](#十四参与共建) | 📄 [十五、许可证与致谢](#十五许可证与致谢) |

---

## 一、这是什么

单个智能体是**一间铺面**：有自己的界面、自己的入口、自己的账号；多个智能体并列，就是**一条街的铺面**，用户得一家一家逛。集成智能体是**一座大厦**：一个门进去，一条顶栏排开，每格住着一个智能体，换一格就换一个智能体 —— 门面是统一的，铺面各做各的。

DaNiu-AI Agents 就是这座大厦的**骨架与门面**：

```
┌──────────────────────────────────────────────────────────────┐
│ ① 顶部菜单栏  .app-menubar（32px）                            │  壳自身能力
│    品牌 · 浏览器 · 操作权限 ｜ 编辑 · 窗口 · 帮助 · 关于        │
├──────────────────────────────────────────────────────────────┤
│ ② 子系统菜单栏  .topbar > navMenu（44px）   ← 第二个顶栏       │  你的智能体
│    [首页] [加子系统] [示例子系统] …  ← 一个智能体一格           │
├──────────────────────────────────────────────────────────────┤
│ ③ 子系统视图区  #pageContainer（iframe 切换）                  │
│    当前选中的子系统页面                                        │
└──────────────────────────────────────────────────────────────┘
```

> **A shell that houses an entire building of AI agents.** One top bar, one slot per agent — the layout foundation, subsystem registry, routing, theming and i18n of an integrated agent client, driven by the AutoBuddy framework underneath.

△ 它是「AI 集成智能体」的**外壳层**，不是又一个聊天工具
・ 它不与任何智能体比能力，它负责**让每个智能体都有自己那一格**
○ 智能体越多，这座大厦越值钱

**它服务的产品形态 ——「一人公司」（One-Person Company, OPC）**：由一个人（或极小团队）运营、借助 AI 与自动化工具完成全流程的商业主体。一人公司不是「一个人干所有事」，而是「一个人调用一整个部门」—— 而每个部门，就是这座大厦里的一格智能体。判断标准只有一句：**如果你休假一个月，业务是否还能运转？**

---

## 二、边界：开源外壳，不开源智能体业务

| ✅ 开放（外壳层） | ✕ 不在本仓库（业务与账号层） |
| --- | --- |
| 外壳：顶栏、子系统菜单栏、路由、视图区、抽屉、主题、多语言骨架 | 各子系统的业务实现与私有代码 |
| 子系统注册表 schema 与字段契约 | 账号体系、登录注册与激活码 |
| 示例子系统与最小模板 | 网关、模型路由与对接凭据 |
| 接入规范与文档 | 计费、租户数据与运营数据 |
| OEM 品牌替换机制 | 品牌资产与商标使用权 |

> 门面可以共享，铺面各有产权。我们开放的是「能装下无数智能体的那座大厦」，而不是大厦里每一家的生意。

本仓库**不包含**任何智能体的业务实现，也**不包含**可独立运行的完整产品。相关公开信息以白皮书附录 B 为准。

### 🧱 两个仓，两层楼

| 仓 | 层次 | 管什么 |
| --- | --- | --- |
| [`autobuddy-framework`](https://github.com/ai-autobuddy/autobuddy-framework) | **底座（框架层）** | 宿主生命周期、任务调度、流程编排、权限确认、自愈、多端分发 |
| `DaNiu-AI-Agents`（本仓） | **外壳层（大厦）** | 顶栏排版基座 ＋ 可插拔子系统注册表（一个智能体一格菜单） |

> 底座管「活怎么跑顺」，外壳管「智能体住哪儿、怎么排成一条菜单」。两者都开源，但都不含商业子系统实现。

---

## 三、快速开始：从跑通到挂上第一个智能体

这一章只做一件事：让你在两分钟内**看到这条顶栏菜单真的在干活**，并且知道下一个智能体该放在哪。

### 🚀 3.1 三十秒确认环境

```bash
git clone https://github.com/ai-autobuddy/DaNiu-AI-Agents.git
cd DaNiu-AI-Agents
npm start                    # → http://127.0.0.1:8090/shell/
```

`npm start` 只做一件事：起一个零依赖静态服务器，把 `shell/` 与 `subsystems/` 原样端出来。

```bash
curl http://127.0.0.1:8090/health   # {"ok":true,"name":"daniu-ai-agents","version":"0.1.0"}
```

▪ `npm run verify` 克隆后实测输出：`注册表 3 项 · 字段与路径检查通过`、`门面与骨架文件检查通过`、`外壳无商业残留检查通过`、`模块头检查通过`、`仓库：53 文件 / 719 KB` —— 看到 `✅ 全部通过` 就说明环境对了
▪ `npm test` 跑 10 项契约与冒烟用例：注册表字段 / 排序 / 解锁 / 路由 / 静态服务器冒烟
▪ 端口可用 `PORT` 覆盖（如 `PORT=8091 npm start`）；默认只监听 `127.0.0.1`
▪ **零运行时依赖**：`npm install` 不装任何第三方包，克隆完即可运行

也可以不开浏览器，直接看顶栏菜单长什么样：

```bash
npm run example      # 打印注册表里的菜单清单（3 项）
```

### 🧩 3.2 挂上你的第一个智能体（三步）

① **把页面放进去** —— `subsystems/<你的id>/index.html`（纯静态即可，也可以是 `https://` 外链）
② **在注册表里加一条** —— `shell/config/subsystems.json` 的 `subsystems` 数组里追加一条注册项
③ **刷新外壳** —— 顶栏多一格，点开即进你的智能体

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

**只有三个字段是必填的**：`id` / `name` / `path`。其余字段都有缺省值 —— 完整字段表见第五节 5.3 与 [docs/subsystem-manifest.md](docs/subsystem-manifest.md)。

**三个容易踩的点**

▪ `path` 相对**仓库根**写（`subsystems/...`），不是相对 `shell/` —— 外壳里的 `resolvePath()` 会按外壳页所在层级自动补 `../`
▪ `cmd` 不是描述，是**指挥提示词**：写成「帮我看一下」和写成「针对以下业务场景，从候选中选出最匹配的一个并说明理由」，模型表现差一个档次
▪ 菜单里看不到新格子？先查 JSON 有没有写错（逗号、引号），再看浏览器 Console 有没有 `[shell] 读取 config/subsystems.json 失败`

### 🧭 3.3 接下去你的三条路

| ・ 你想做的 | ・ 往下看什么 | ・ 起点文件 |
| --- | --- | --- |
| 只想加一个智能体进来 | 三步注册 ＋ 字段全表 | [docs/add-a-subsystem.md](docs/add-a-subsystem.md) |
| 要做一个完整集成客户端（换品牌 / 主题 / 语言） | OEM 与主题 | [docs/theme-and-oem.md](docs/theme-and-oem.md)、`shell/config/oem.json` |
| 要让这一格真的被调度、被编排、被交付 | 接底座框架 | [`autobuddy-framework`](https://github.com/ai-autobuddy/autobuddy-framework) 的[接入指南](https://github.com/ai-autobuddy/autobuddy-framework/blob/main/docs/integration-guide.md) |

---

## 四、为什么需要集成智能体大厦

### 🧩 三种形态：单智能体、多智能体并列、集成智能体大厦

| 形态 | 长什么样 | 用户怎么用 | 上限在哪 |
| --- | --- | --- | --- |
| L1 单智能体 | 一个对话框 ＋ 一套自己的界面 | 记住它的入口和用法 | 能力止于它自己 |
| L2 多智能体并列 | 多个独立产品，各有菜单与账号 | 开 N 个窗口、记 N 套操作 | 体验割裂，入口越用越乱 |
| L3 集成智能体大厦 | 一套外壳 ＋ 一条顶栏 ＋ N 个智能体格子 | 进一个门，换一格就换一个智能体 | 能力随住户增加而增长 |

> 单点智能体比谁更聪明；集成智能体大厦比谁**装得下更多、排得更顺**。

### 📦 △ 每加一个智能体，都要重复解决的六件事

| ○ 工程问题 | ○ 本仓已提供 | ○ 接入方因此不必再造 |
| --- | --- | --- |
| 菜单与入口 | 子系统菜单栏 ＋ 注册表驱动渲染 | 自己写导航、排序、徽章、锁态 |
| 路由与视图隔离 | 一子系统一个 iframe，`path` 即入口 | 自己写路由表与页面容器 |
| 菜单溢出 | 单行横滚 ＋ 自绘指示条 ＋ 渐隐箭头 | 自己处理换行塌陷与滚动条 |
| 主题与配色 | 5 档主题 ＋ CSS 变量 ＋ 跨 iframe 广播 | 每个子系统各写一套深浅色 |
| 多语言与图标 | 3 语骨架 ＋ 本地 Font Awesome 离线 | 自己接 CDN、自己翻译菜单 |
| 品牌与 OEM | `oem.json` 一处替换品牌名 / 系统名 | 换一个客户就重做一遍前端 |

> 好的外壳不是让自己更漂亮，而是让住进来的每一个智能体，都比它单独存在时更完整。

### 🏛️ ○ 三种角色，边界不越界

| 角色 | 负责什么 | 关键特征 |
| --- | --- | --- |
| AutoBuddy 底座（框架层） | 任务总线、调度、编排、通知、权限确认、自愈、多端分发 | 不碰界面排版，只管链路跑顺 |
| 本仓（外壳层） | 顶栏排版基座、注册表、路由、主题、OEM、多语言 | 不碰业务实现，只管智能体住哪儿 |
| 子系统智能体（住户） | 自己那一格的业务能力与页面 | 不碰调度与门面，只管把自己的事做好 |

> 大厦能装多少住户，不取决于某一格做得多强，而取决于**骨架有没有为下一格留好位置**。

### 🔄 ○ 能力与源码映射

下表把外壳能力对应到本仓库里**真实存在**的源码位置，方便按模块认领与阅读。

| ○ 能力 | 本仓库对应位置 | 做了什么 |
| --- | --- | --- |
| 顶部菜单栏 | `shell/index.html` `.app-menubar` | 壳自身能力：浏览器 / 操作权限 / 编辑 / 窗口 / 帮助 / 关于 |
| 子系统菜单栏 | `shell/index.html` `navMenu` ＋ `shell/config/subsystems.json` | 注册表驱动渲染、排序、徽章、锁态 |
| 菜单横滚三件套 | `shell/index.html` `.nav-ind` / `.nav-arrow` / `.shell-burger` | 自绘指示条可拖拽、左右渐隐箭头、手机端抽屉 |
| 路由与视图区 | `shell/index.html` `loadPage()` / `resolvePath()` / `#pageContainer` | `path` 即入口，一子系统一个 iframe |
| 主题系统 | `shell/js/theme.js` | 5 档主题、localStorage 记忆、跨 iframe 广播 |
| 品牌与 OEM | `shell/config/oem.json` | 品牌名 / 品牌标 / 系统名一处替换 |
| 多语言 | `shell/shared/js/i18n.js` ＋ `shell/locales/*.json` | 扁平 key、三语、缺 key 回退 |
| 事件总线 | `shell/shared/js/event-bus.js` | 外壳与子系统之间 `on / off / emit` |
| 本地静态服务器 | `scripts/serve.js` | 零依赖、`/health` 探活、端口可覆盖 |
| 只读自检 | `scripts/verify.js` | 注册表 / 路径 / 门面文件 / 无商业残留 |

---

## 五、工作原理：一条注册项到一格菜单

这是整套外壳最核心的一张时序图：**在注册表里加一条 JSON，怎么变成顶栏上的一格、又怎么变成视图区里的一个页面**。看懂它，就知道自己的智能体该放在哪一步。

### ⚙️ 5.1 加载时序

```
DOMContentLoaded
  └─ loadSubsystems()
       ├─ fetch config/subsystems.json
       ├─ filter(enabled) → sort(order) → renderMenu()
       └─ loadPage(第一项)  → 建 iframe、切显示
```

▪ 菜单渲染是**异步**的：`.nav-ind` 的 `update()` 除了 `scroll` 和 `resize`，还会在首屏后短轮询 24 次 × 500ms —— 必须等 DOM 到位才能量宽度
▪ 注册表读不到也不会白屏：Console 打印 `[shell] 读取 config/subsystems.json 失败`，菜单保持空态
▪ 首次进入默认加载排序后的**第一项**，点哪一格就 `loadPage(id)` 切哪一格

### 📐 5.2 顶栏排版基座的三条设计规则（别改坏）

| 规则 | 怎么做 | 为什么 |
| --- | --- | --- |
| 单行、不换行、可横滚 | `.topbar-nav` 是 `display:flex; overflow-x:auto` | 菜单再多也是单行，不换行、不塌陷 |
| 一格子 = 一条注册项 | 菜单完全由 `config/subsystems.json` 驱动 | 加智能体不用改 JS |
| 路由不另立一份 | `path` 就是入口，`loadPage(id)` 直接取 | 早期版本另有 `pages{}` 映射，两处登记、漏一处就白屏，本仓已删 |

菜单溢出时配套的**三件套**：

| 件 | 作用 |
| --- | --- |
| `.nav-ind` 自绘指示条 | 原生滚动条被隐藏；自绘 3px 细条，长度＝视口 25%，随 `scrollLeft` 平移，**可按住拖动** |
| `.nav-arrow.left/right` | 左右渐隐箭头，溢出时浮现，点击按「下一个菜单项的位置」滚动（不是滚一屏） |
| `.shell-burger` ＋ 抽屉 | ≤760px 手机端：菜单收进左抽屉，汉堡开关 |

![手机端抽屉实拍](docs/images/shell-mobile-drawer.png)

<p align="center"><sub>🖼️ 图 2　手机端抽屉（≤760px 实拍）：菜单收进左抽屉，点一格换一个智能体</sub></p>

### 🗂️ 5.3 注册表：一条 JSON 到一格菜单

`shell/config/subsystems.json` 是整个外壳的**唯一菜单真源**（`version` / `schema` / `subsystems[]`）。渲染逻辑按 `enabled` 过滤、按 `order` 排序，然后一格一格画出来：

| 字段 | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| `id` | string | 必填 | 唯一 ID，小写 ＋ 连字符（如 `my-agent`）。决定 iframe 的 DOM id（`page-<id>`）与菜单项的 `data-page` |
| `name` | string | 必填 | 菜单显示名 |
| `path` | string | 必填 | 入口地址：相对仓库根的本地路径，或以 `http(s)://` 开头的外链 |
| `icon` | string | `fa-cube` | Font Awesome 图标类名（`fa-robot` / `fa-home` / `fa-chart-line`…） |
| `desc` | string | 无 | 一句话说明，渲染为菜单项 `title`（悬停提示） |
| `enabled` | boolean | `true` | `false` 不渲染到菜单（保留在表里，仍可被 `loadPage(id)` 直接调到） |
| `order` | number | `99` | 排序，**小的靠左**；可为小数（如 `13.5`）用来插进已有序列 |
| `public` | boolean | `false` | `true` = 免授权直接解锁；`false` 且接入方没放行 → 点开走「预览」占位页 |
| `badge` | string | 无 | 菜单右上角小标文案（如 `NEW` / `CORE`） |
| `badgeColor` | string | `var(--accent)` | 小标背景：颜色或 CSS 渐变 |
| `cmd` | string | 无 | **指挥提示词**。用户点这一格时交给模型的指令（见 5.9） |

> 未识别的字段一律忽略 —— 接入方可以放自己的扩展字段（如 `perms` / `tenant`），外壳不管。

### 🧭 5.4 路由与视图区：一子系统一个 iframe

| 机制 | 做法 | 效果 |
| --- | --- | --- |
| 路径解析 | `resolvePath()` 按外壳页所在层级自动补 `../` | 外壳搬到别的目录层级也不会批量白屏 |
| 视图隔离 | 每个子系统一个 `<iframe id="page-<id>">` | 样式与脚本互不污染，一页崩了不影响外壳 |
| 切换 | `loadPage(id)` 切显示，同时同步菜单选中态与指示条位置 | 点一格换一个智能体 |
| 外链 | `path` 写 `https://...` 直接建 iframe | 不写页面也能挂一个外部智能体（受对方 `X-Frame-Options` / CSP 限制） |

### 🎨 5.5 主题广播：换一档，跟着进子系统

`shell/js/theme.js` 提供五档主题，**纯 localStorage 记忆，零依赖**：

| 档 | `data-theme-mode` | 实际外观 |
| --- | --- | --- |
| 跟随系统 | `system` | 读 `prefers-color-scheme` |
| 深色 | `dark` | 默认 |
| 浅色 | `light` | `html[data-theme="light"]` 覆盖 `--bg` 等变量 |
| 暗夜蓝 | `midnight` | 深色变体（当前沿用深色变量） |
| 护眼暖灰 | `warm` | 深色变体（当前沿用深色变量） |

`Theme.apply()` 除了改外壳自己的 `data-theme`，还会**广播给所有 iframe 里的子系统页**：

| 情况 | 怎么同步 |
| --- | --- |
| 同源 iframe（`subsystems/...`） | 直接写它的 `documentElement[data-theme]`；iframe 晚加载时在 `load` 事件补一次 |
| 跨源 iframe | `postMessage({type:'daniuai:theme', theme, mode})`，对方自己监听 |

子系统页想跟着换色，只需在自己的 `<style>` 里写一组浅色变量；不写也不会坏，只是那页保持自己的配色：

```css
html[data-theme="light"]{ --bg:#f6f8fc; --text:#1b2330; --dim:#5a6b82; --accent:#0a84ff; }
```

主题实现是 **CSS 变量**：`--bg` `--bg-2` `--text` `--text-dim` `--accent` `--accent-2` `--line` `--line-soft` `--radius`。要加自己的主题：在 `shell/index.html` 的 `<style>` 里加一条 `html[data-theme="xxx"]{ … }`，再在 `THEMES` 数组里登记即可。

### 🏷️ 5.6 品牌（OEM）与多语言

`shell/config/oem.json` 一个文件管三处品牌位：

```json
{
  "version": "1.0.0",
  "oem": {
    "enabled": true,
    "brandName": "Your-Brand",
    "brandTag": "Agents",
    "copyrightCompany": "Your Company",
    "systemName": "Your-Brand Agents"
  }
}
```

读它即可替换：顶栏左上角品牌名（`#mbBrandName`）、品牌标（`#mbBrandTag`）、「关于」弹窗里的系统名。本仓默认 `enabled:false`（保持中性示例，不含任何品牌资产）。

多语言在 `shell/locales/` 下三份**扁平 key** 的 JSON（`zh-CN` / `zh-TW` / `en-US`），由 `shell/shared/js/i18n.js` 加载：

```js
await I18n.load('en-US');
I18n.t('nav.subsystems');          // "Subsystems"
I18n.t('common.ok', 'Got it');     // 取不到就回退到第二参
```

要加语言：加一份同结构的 `<code>.json` 即可。

### 🔤 5.7 图标与字体：本地离线、线性描边

▪ 图标：**Font Awesome Free 6.5.1** 已随仓库放进 `shell/assets/fontawesome/`（`css/all.min.css` ＋ 三个 woff2），**不走 CDN**
▪ 字体：不打包任何字体文件，用系统字体栈（`Segoe UI` / `-apple-system` / `PingFang SC` / `Microsoft YaHei`）
▪ 全部图标都用**线性描边**（`stroke=currentColor`）风格，不用实心大色块 —— 这是本项目的界面原则

### 🔌 5.8 与底座的字段契约

框架层（`autobuddy-framework`）的子系统契约是六字段：`ico / name / desc / cmd / url / live`。本仓注册表是它的**超集基础**：

| 框架 `SUB_META` | 本仓注册表 | 关系 |
| --- | --- | --- |
| `ico` | `icon` | 同义（本仓用 `fa-*` 类名） |
| `name` | `name` | 同名 |
| `desc` | `desc` | 同名 |
| `cmd` | `cmd` | 同名（**指挥提示词**，不是描述） |
| `url` | `path` | 同义；本仓 `path` 可写相对路径 |
| `live` | `enabled` | 近义：框架 `live` 是**运行时**在线状态，本仓 `enabled` 是**配置**是否显示 |

### 🧠 5.9 底座驱动：外壳把指挥权交给框架

本外壳只做「注册 ＋ 菜单 ＋ 路由」，**不执行模型调度**。注册项里的 `cmd` 是**指挥提示词** —— 用户点了这一格，外壳把 `cmd` ＋ 用户输入一起交出去，由底座决定这次活怎么跑：

| 环节 | 谁在做 | 做了什么 |
| --- | --- | --- |
| 用户点了一格 | 本仓（外壳） | 找到该格注册项，把 `cmd` ＋ 用户输入交出去 |
| 这一格怎么被调度 | 底座（框架层） | 任务总线排队、编排拆步、通知回传、敏感动作二次确认 |
| 这一格做什么 | 住户（子系统智能体） | 自己那一格的业务能力与页面 |
| 结果落在哪儿 | 底座 ＋ 住户 | 产物落用户本机；外壳只负责显示与切换 |

接上底座之后，这座大厦才从「一排能点的页面」变成「**一套会被调度的智能体生态**」—— 手机端远程指挥、断点续跑、过程可见，都由底座提供（见框架仓 5.10 跨端通信与 5.8 容错自愈）。

---

## 六、优势在哪里

### 🔌 6.1 一张表看懂

| 维度 | 传统自建做法 | DaNiu-AI Agents |
| --- | --- | --- |
| 加一个智能体 | 改外壳代码、加路由、加菜单 | 加一条 JSON 注册项 |
| 菜单一多 | 换行、塌陷、滚动条难看 | 单行横滚 ＋ 自绘指示条 ＋ 渐隐箭头 |
| 主题 | 每个子系统各写一套深浅色 | 5 档统一广播进 iframe |
| 多语言 | 各页面各自翻译 | 3 语骨架 ＋ 缺 key 回退 |
| 品牌 / OEM | 换一个客户重做一遍前端 | `oem.json` 一处替换 |
| 手机端 | 菜单挤成一团 | ≤760px 自动收进左抽屉 |
| 依赖 | 打包器、框架、CDN | 零运行时依赖、零构建、图标本地离线 |
| 与调度层 | 自己写一套胶水 | 与底座同字段契约，接上即可调度 |

### 📐 6.2 九条核心优势

① 🏛️ **一壳多智能体** —— 一条顶栏装下整座大厦，加一格就多一个智能体上岗
② ⚡ **注册即生效** —— 一条 JSON 注册项，不改 JS、不重新构建
③ 🎨 **主题广播** —— 换一档主题，外壳与所有 iframe 子系统一起换
④ 🧭 **菜单三件套** —— 指示条可拖、箭头渐隐、手机端抽屉
⑤ 🪶 **零依赖零构建** —— `npm start` 即开，无第三方包、无打包步骤
⑥ 🏷️ **OEM 一处替换** —— 品牌名、品牌标、系统名一个文件搞定
⑦ 🔌 **与底座同契约** —— `SUB_META` 六字段一一对齐，接上即可被调度
⑧ 📱 **手机端可用** —— ≤760px 自动抽屉，不是缩小版桌面
⑨ 🛡️ **开源边界清晰** —— 只开外壳与规范，不开业务、账号、计费、凭据

---

## 七、仓库结构

| 路径 | 内容 | 数量 |
| --- | --- | --- |
| `shell/` | 外壳：`index.html`（顶栏 ＋ 菜单 ＋ 路由 ＋ 主题变量）、`config/`（注册表 · OEM）、`js/theme.js`、`shared/js/`（i18n · event-bus）、`locales/`（三语）、`assets/`（logo ＋ 本地 Font Awesome） | 1 页 ＋ 3 脚本 |
| `subsystems/` | 示例子系统：`welcome`（首页）・ `how-to-add`（加子系统指引）・ `template`（最小模板）・ `preview`（未解锁占位页） | 4 个 |
| `docs/` | [文档索引](docs/README.md) ＋ 架构 / 加子系统 / 注册表字段 / 主题与 OEM ＋ 3 张实拍 | 5 篇 ＋ 3 图 |
| `examples/minimal-shell/` | 最小可运行示例：`run.js` 打印顶栏菜单预览 | 2 |
| `tests/` | `node --test` 用例：注册表与路由契约 / 静态服务器冒烟 | 2 个文件 10 项 |
| `scripts/` | `serve.js`（零依赖静态服务器）・ `verify.js`（只读自检） | 2 |
| `licenses/fontawesome/` | Font Awesome 许可原文 | 1 |
| `LICENSE` `NOTICE` `THIRD-PARTY-NOTICES.md` | Apache-2.0 正文、4(d) 声明、第三方署名清单 | 3 |
| `CONTRIBUTING.md` `SECURITY.md` `CODE_OF_CONDUCT.md` `CHANGELOG.md` | 贡献指南、安全策略、行为准则、变更日志 | 4 |
| `.github/` | Issue 三套模板、PR 模板、持续集成流水线、依赖自动更新 | 7 |

△ **示例不是产品**：`subsystems/` 下的 4 个页面是**示例与模板**，不是产品功能；删掉它们外壳照常跑（注册表里删掉对应项即可）。

---

## 八、实测参数

以下为本仓库**当前批次**的实测口径，用于说明外壳的规模与设计取舍。数字以 `npm run verify` 与 `npm test` 的实时输出为准。

| 维度 | 参数 | 要点 |
| --- | --- | --- |
| 文件规模 | 53 个文件 / 719 KB | 含本地 Font Awesome 6.5.1（约 300 KB） |
| 外壳页 | `shell/index.html` 708 行 | 顶栏 ＋ 菜单 ＋ 路由 ＋ 主题变量 ＋ 交互，单文件可读 |
| 运行时依赖 | 0 个 | 克隆即可跑，无第三方包、无构建步骤 |
| 运行时 | Node.js ≥ 18 | 仅用于起静态服务器与跑测试；页面本身是纯静态 |
| 界面层数 | 3 层 | 顶部菜单栏 32px ・ 子系统菜单栏 44px ・ 视图区 iframe |
| 注册表字段 | 11 个（必填 3） | `id` `name` `path` 必填，其余有缺省 |
| 主题 | 5 档 | 跟随系统 / 深色 / 浅色 / 暗夜蓝 / 护眼暖灰 |
| 语言 | 3 种 | 简体中文 / 繁體中文 / English |
| 移动端断点 | 760px | 菜单收进左抽屉 |
| 指示条轮询 | 24 次 × 500ms | 等异步渲染的菜单到位后量宽度 |
| 图标 | Font Awesome Free 6.5.1 | 本地离线，线性描边风格 |
| 示例子系统 | 4 个 | welcome ・ how-to-add ・ template ・ preview |
| 测试 | 10 项 | 注册表契约 / 排序 / 解锁 / 路由 / 服务器冒烟 |

> 数字随版本迭代只增不减；参数出处与字段名见[商业白皮书 V5.0](https://www.daniu-ai.com/autobuddy/whitepaper.html)附录 B。

### 📌 哪些不属于外壳层

| 类别 | 典型内容 | 为什么不在外壳层 |
| --- | --- | --- |
| **调度与执行** | 任务总线、编排、通知、权限确认、自愈 | 这些是底座（框架层）的职责，外壳不复制一份 |
| **智能体业务** | 各子系统的业务实现与私有代码 | 住户的事由住户自己做，外壳只给格子 |
| **账号与计费** | 登录注册、激活码、订阅、租户数据 | 与排版无关，且涉及商业数据 |
| **品牌资产** | Logo、商标、品牌字体 | 默认 OEM 关闭，保持中性示例 |

接入方若需要类似能力，在自己的项目或底座层实现即可 —— 外壳提供的注册表、主题广播与事件总线都留有钩子，不必改动外壳本身。

---

## 九、生态规模

以下为 **AutoBuddy 产品与生态**的公开数据，用于说明这座大厦服务的场景规模；**这些资产不随本仓库分发**。出处：白皮书 V5.0 第 1、9 章与附录 A。

| 项目 | 公开口径 | 说明 |
| --- | --- | --- |
| 「一人公司」组织方式 | 6 大部门 / 21 个子系统 | 每个子系统都是大厦里的一格「可随时上岗的商业岗位」 |
| 对外能力唯一口径 | 251 / 238 / 155 / 29 | 行业专家 / 技能 / 插件 / MCP 连接器 |
| 自动化模板 · 知识库条目 | 150 / 261 | 开箱可用的流程配方与知识资产 |
| 集成模型规模 | 300+ 精选模型 | 平台统一接入；对外选择口径仍为 `auto` + 自定义 |
| 集成生态资源 | 3000+ 工具 ・ 7 万+ 技能 ・ 1500+ 插件 ・ 4 亿+ 知识库文件 | 外部优质资源已由平台统一集成 |
| 沉淀行业 | 20+ | 跨行业方法论与配方 |

| 生态板块 | 子系统数 | 一句话 |
| --- | --- | --- |
| 算力底座 | 3 | 让一人公司拥有大厂级算力 |
| 内容工厂 | 2 | 让一人公司拥有内容生产线 |
| 获客增长 | 5 | 让一人公司拥有增长团队 |
| 私人 AI 机器人 | 5 | 让一人公司 7×24 运转 |
| 顶级智能体生态 | 5 | 让一人公司用上国际顶流 |
| 学习成长 | 1 | 让一人公司持续进化 |

> 这 21 个子系统在本仓里对应的，就是**顶栏菜单上的 21 格**；本仓不提供它们的实现，只提供让它们各就各位的排版基座。

---

## 十、接入路径

### 🧾 10.1 三步接入

① **放置页面** —— `subsystems/<id>/index.html`（本地页面或 `http(s)://` 外链均可）
② **登记一条** —— `shell/config/subsystems.json` 加一条注册项（必填 `id` / `name` / `path`）
③ **刷新外壳** —— 顶栏多一格，点开即进你的智能体

接入后自动获得：顶栏菜单项 ・ 排序与徽章 ・ iframe 视图隔离 ・ 主题广播 ・ 多语言骨架 ・ 手机端抽屉 ・ 自检与测试覆盖。

> 📘 完整分步指南见 [docs/add-a-subsystem.md](docs/add-a-subsystem.md)；字段全表见 [docs/subsystem-manifest.md](docs/subsystem-manifest.md)；架构说明见 [docs/architecture.md](docs/architecture.md)。下面这节是速查版。

### 🏁 10.2 扩展点规范

| 扩展点 | 字段数 | 结构 |
| --- | --- | --- |
| 子系统注册项 | 11（必填 3） | `id` `name` `path` ＋ `icon` `desc` `enabled` `order` `public` `badge` `badgeColor` `cmd` |
| 品牌 OEM `oem.json` | 5 | `enabled` `brandName` `brandTag` `copyrightCompany` `systemName` |
| 主题档位 `THEMES` | 5 | `system` `dark` `light` `midnight` `warm` |
| 语言包 `locales/*.json` | 3 份 | `zh-CN` `zh-TW` `en-US`（扁平 key） |
| 事件总线 | 3 个方法 | `on` `off` `emit` |

### 🔗 10.3 与框架 `SUB_META` 六字段对齐

| 框架 `SUB_META` | 本仓注册表 | 说明 |
| --- | --- | --- |
| `ico` | `icon` | 图标类名 |
| `name` | `name` | 显示名 |
| `desc` | `desc` | 一句话说明 |
| `cmd` | `cmd` | 指挥提示词 |
| `url` | `path` | 入口地址 |
| `live` | `enabled` | 运行时在线 / 配置是否显示 |

> 要让某一格真的被调度，把同一条注册项按 `SUB_META` 交给框架即可 —— 字段一一对应，不用重写一份。

### 🗣️ 10.4 与外壳通信

| 需求 | 怎么做 |
| --- | --- |
| 同源页面通信 | `window.parent.postMessage({type:'...'}, '*')`，外壳侧加 `message` 监听 |
| 事件广播 | `shell/shared/js/event-bus.js`（`on` / `off` / `emit`） |
| 跟随主题 | 监听 `daniuai:theme`（跨源），或直接读 `document.documentElement.dataset.theme`（同源） |
| 切换语言 | `I18n.load('en-US')` / `I18n.t(key, fallback)` |
| 需要授权才能打开 | `public: false` ＋ 在 `isUnlocked(sub)` 里接自己的鉴权逻辑 |

---

## 十一、典型剧本

### ✅ 11.1 四套实战剧本

| 剧本 | 适合 | 怎么搭 | 产出 |
| --- | --- | --- | --- |
| 一人公司总控台 | 独立创业者 | 首页 welcome ＋ 六大部门子系统各占一格 ＋ 自动化子系统 | 一个门进，六个部门随叫随到 |
| 第三方智能体市集 | 智能体能力提供方 | 每家一个 `subsystems/<vendor-agent>/`，注册表按 `order` 排位 | 一座大厦装下多家智能体 |
| 垂直行业客户端（OEM） | 行业服务商 | 改 `oem.json` 品牌 ＋ 主题档位 ＋ 语言包 | 贴自己牌子的集成客户端 |
| 内部工具门户 | 企业内部 IT | 把已有内部系统用外链 `path` 挂进顶栏 | 一个入口收编所有内部工具 |

### 🧩 11.2 四种集成形态

| 形态 | 入口方式 | 关键说明 |
| --- | --- | --- |
| 本地静态子系统 | `path: subsystems/<id>/index.html` | 最常用，零构建 |
| 外链子系统 | `path: https://...` | 不写页面也能挂；受对方 `X-Frame-Options` / CSP 限制 |
| 需要授权的子系统 | `public: false` ＋ 自己的 `isUnlocked()` | 示例外壳默认全解锁，接自己的鉴权逻辑 |
| 带指挥词的子系统 | 加 `cmd` | 点这一格时把 `cmd` ＋ 用户输入一起交给模型 |

### 🏗️ 11.3 里程碑

| 阶段 | 标志性事件 | 完成判据 |
| --- | --- | --- |
| M1 外壳基座 | 三层界面 ＋ 注册表驱动 ＋ 菜单三件套 | 3 项注册即可跑通 ✅ |
| M2 主题与 OEM | 5 档主题广播 ＋ 品牌可替换 ＋ 三语骨架 | 换档子系统跟着换色 ✅ |
| M3 规范与文档 | 架构 / 加子系统 / 字段 / 主题四篇 ＋ 自检与测试 | `npm run verify` ＋ `npm test` 全绿 ✅ |
| M4 与底座联调 | 外壳注册项 ↔ 框架 `SUB_META` 双向对齐 | 一条 `cmd` 能驱动一次真实调度 |
| M5 生态入驻 | 首批第三方智能体按规范入驻 | 至少 3 家外部智能体上架 |

---

## 十二、数据私有化与合规

### 🎭 12.1 外壳本身就是「本地优先」

| 设计 | 具体做法 | 挡的是什么 |
| --- | --- | --- |
| 纯静态外壳 | 无后端、无数据库、无账号体系 | 没有服务器，就没有数据可被收集 |
| 无统计脚本 | 自检脚本逐项扫描 `goatcounter` 等统计域名 | 页面不会悄悄上报访问 |
| 无外链依赖 | 图标字体随仓库本地离线，不走 CDN | 不会因 CDN 泄露访问者信息 |
| 本地存储最小化 | 只把主题档位记在 `localStorage` | 不留业务数据、不留行为轨迹 |
| 自检即合规 | `npm run verify` 查「无商业残留」四项 | 每次改动都被机器复核 |

> 判断一套外壳是否真把数据交给你，别看它承诺了什么，看它**请求了哪些域名、写了哪些本地存储**。

### 📑 12.2 ✅ 四条红线

| 红线 | 本仓的做法 |
| --- | --- |
| 不内置账号与计费 | 外壳不含登录、激活码、订阅、租户数据 |
| 不内置模型与凭据 | 不接模型路由、不存任何 Key |
| 不收集行为数据 | 无统计脚本、无埋点、无外链请求 |
| 宁缺勿编 | 文档里的参数均为实测或白皮书口径，标清出处 |

---

## 十三、路线图

| 阶段 | 目标 | 状态 |
| --- | --- | --- |
| 阶段一 · 外壳基座公开 | 三层界面、注册表驱动、菜单三件套、主题 / OEM / 多语言 | ✅ 本仓库：53 文件 / 719 KB 已开放 |
| 阶段二 · 示例与文档补齐 | 架构、加子系统、字段表、主题与 OEM 四篇 ＋ 自检与测试 | 🟢 已完成 |
| 阶段三 · 与底座联调示例 | 外壳注册项 ↔ 框架 `SUB_META` 的真实调度示例 | ○ 按批次推进 |
| 阶段四 · 首批第三方智能体入驻共创 | 外部团队按规范做成子系统并在生态中公示 | ○ 时间待定 |
| 阶段五 · 外壳与生态共治 | 由社区共同演进排版规范与注册表 schema | ○ 时间待定 |

> 我们承诺方向不变，不承诺具体日期。

---

## 十四、参与共建

### 📖 参与前先读这三份

| 文档 | 什么时候读 | 内容 |
| --- | --- | --- |
| <a href="CONTRIBUTING.md" target="_blank" rel="noopener noreferrer">`CONTRIBUTING.md`</a> | 只要你想提 Issue 或 PR | 仓库边界、代码风格、提交信息规范、自检清单、不接受的内容 |
| <a href="SECURITY.md" target="_blank" rel="noopener noreferrer">`SECURITY.md`</a> | 你发现了安全漏洞 | 走私密公告通道，不要开公开 Issue；含处理时限与范围界定 |
| <a href="CODE_OF_CONDUCT.md" target="_blank" rel="noopener noreferrer">`CODE_OF_CONDUCT.md`</a> | 任何时候 | 参与本项目的言行底线与举报渠道 |

变更记录见 <a href="CHANGELOG.md" target="_blank" rel="noopener noreferrer">`CHANGELOG.md`</a>；Issue 三套模板（缺陷 / 建议 / 提问）与 PR 模板已随仓库提供，提的时候按模板填即可。

### ✅ 共建规则

・ 欢迎提交 Issue 反馈外壳层问题，或提 PR 改进排版基座、示例与文档
・ 贡献前请先阅读 `THIRD-PARTY-NOTICES.md`；提交的代码采用 Apache-2.0 许可，请确保有权提交且不含第三方受限代码
・ 请勿在 PR 中引入智能体的业务实现、生产配置、密钥或用户数据
・ 修改注册表字段前，请同步更新 `docs/subsystem-manifest.md` 与框架 `SUB_META` 对照表
・ 所有 PR 会经过持续集成：`npm run verify`、`npm test`、行尾统一 LF、凭据特征扫描、门面文件完整性。**CI 全绿才合并**

**常见问题**

| 问题 | 回答 |
| --- | --- |
| 这个仓库能直接跑起完整产品吗？ | 不能。本仓只开放外壳与规范；智能体业务实现与账号体系不在本仓库 |
| 为什么 `npm start` 只有一个静态服务器？ | 外壳是纯静态的，不需要后端；要后端与调度能力请接底座框架 |
| 可以改 `shell/index.html` 里的菜单栏规则吗？ | 可以，但请先读 [docs/architecture.md](docs/architecture.md) 第三节的三条规则，改坏会导致菜单塌陷或白屏 |
| 想用自己的品牌发布，要改哪里？ | `shell/config/oem.json`（品牌名 / 品牌标 / 系统名）＋ `shell/js/theme.js`（默认档）＋ `shell/locales/`（语言包） |
| 能挂外部的智能体页面吗？ | 可以，`path` 写 `https://...` 即可（受对方 `X-Frame-Options` / CSP 限制） |

---

## 十五、许可证与致谢

△ **代码**：<a href="LICENSE" target="_blank" rel="noopener noreferrer">Apache License 2.0</a> ｜ 商标与品牌资产不在授权范围内，见 `NOTICE`
・ **第三方组件**：完整许可原文见 <a href="licenses/fontawesome/LICENSE.txt" target="_blank" rel="noopener noreferrer">`licenses/fontawesome/LICENSE.txt`</a> 与 <a href="THIRD-PARTY-NOTICES.md" target="_blank" rel="noopener noreferrer">`THIRD-PARTY-NOTICES.md`</a>（Font Awesome Free 6.5.1：图标 CC BY 4.0 ・ 字体 SIL OFL 1.1 ・ 代码 MIT）
○ **致谢**：外壳的排版基座来自 AutoBuddy 集成客户端的真实工程实践；图标字体来自 Font Awesome 开源项目，我们保留原作者署名

---

<div align="center">

![Made with](https://img.shields.io/badge/Made%20with-%F0%9F%92%9A%20by%20DaNiu%20AI-0F6E56?style=flat-square)

DaNiu-AI Agents ・ DaNiu AI Intelligent Technology ・ 2026

<a href="https://autobuddy.com.cn/" target="_blank" rel="noopener noreferrer">官网</a> ・ <a href="https://www.daniu-ai.com/autobuddy/whitepaper.html" target="_blank" rel="noopener noreferrer">商业白皮书</a> ・ <a href="https://daniu-ai.com/autobuddy/docs/" target="_blank" rel="noopener noreferrer">操作文档</a>

</div>
