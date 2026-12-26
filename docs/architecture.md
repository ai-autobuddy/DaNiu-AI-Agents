# 架构 · 外壳与顶栏排版基座

> 这份文档说明：**一个「一个壳装很多智能体」的客户端，界面是怎么划分的**，以及为什么顶栏那一条菜单栏不是「某个产品的界面」，而是**框架基座层的排版设计**。

---

## 一、三层界面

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

| 层 | 文件 | 管什么 |
|---|---|---|
| ① 顶部菜单栏 | `shell/index.html` 里的 `.app-menubar` | 壳自己的能力（浏览器/权限/编辑/窗口/帮助/关于），**与子系统无关** |
| ② 子系统菜单栏 | `shell/index.html` 的 `navMenu` ＋ `shell/config/subsystems.json` | **你要装多少个智能体，这里就有多少格** |
| ③ 视图区 | `#pageContainer`（iframe） | 当前子系统页面，一子系统一个 iframe，互不干扰 |

---

## 二、为什么这叫「基座层排版」

▪ **一个智能体 = 一格菜单**：`config/subsystems.json` 里加一条注册项，顶栏就自动多一格 —— 不需要改任何 JS。
▪ **AutoBuddy 只是其中一格**：独立版框架（`autobuddy-framework`）是「一个智能体」，集成版外壳是「一排格子」；AutoBuddy 可以住在其中任何一格，也可以换成别的。
▪ **排版规则是框架给的，不是产品给的**：菜单排序、徽章、锁态、横向滚动、手机端抽屉 —— 这些规则由外壳基座提供，接入方只管注册自己的智能体。

> 一句话：**独立版把「一个能力」做深；集成版把「很多智能体的排版」做宽。** 两个仓分工由此而来。

---

## 三、子系统菜单栏的三条设计规则（别改坏）

### 1. 单行、不换行、可横滚

`.topbar-nav` 是 `display:flex; overflow-x:auto; height:100%` —— 菜单再多也是**单行**，不换行、不塌陷。
27 项时在 1360 宽屏下会溢出约 1000px，所以配套三件套：

| 件 | 作用 |
|---|---|
| `.nav-ind` 自绘指示条 | 原生滚动条被隐藏；自绘 3px 细条，长度＝视口 25%，随 `scrollLeft` 平移，**可按住拖动** |
| `.nav-arrow.left/right` | 左右渐隐箭头，溢出时浮现，点击按「下一个菜单项的位置」滚动（不是滚一屏） |
| `.shell-burger` + 抽屉 | ≤760px 手机端：菜单收进左抽屉，汉堡开关 |

### 2. 一格子 = 一条注册项

菜单完全由 `config/subsystems.json` 驱动：`id / name / icon / path / enabled / order / badge / badgeColor / public`。
排序用 `order`（小的在左），`enabled:false` 不渲染，`public:true` 免授权解锁。

### 3. 路由不另立一份

`path` 就是入口：`loadPage(id)` 直接取注册项的 `path` 建 iframe。
（早期版本还维护一份 `pages{}` 映射，导致「两处登记、漏一处就白屏」—— 本仓已删掉这份重复。）

注册表的 `path` 按**仓库根**书写（`subsystems/<id>/index.html`），建 iframe 前由 `resolvePath()` 按外壳页所在层级补 `../`，
所以外壳搬到别的目录层级也不会批量白屏。

---

## 四、加载时序

```
DOMContentLoaded
  └─ loadSubsystems()
       ├─ fetch config/subsystems.json
       ├─ filter(enabled) → sort(order) → renderMenu()
       └─ loadPage(第一项)  → 建 iframe、切显示
```

`.nav-ind` 的 `update()` 除了 `scroll` 和 `resize`，还会在首屏后短轮询 24 次 × 500ms —— 因为菜单是异步渲染的，必须等 DOM 到位才能量宽度。

---

## 五、接入方要动的地方（就两处）

| 想改什么 | 改哪儿 |
|---|---|
| 加自己的智能体 | `shell/config/subsystems.json` 加一条 ＋ `subsystems/<id>/index.html` |
| 换品牌/主题/语言 | `shell/config/oem.json`；`shell/js/theme.js`（5 档）；`shell/locales/*.json` |

详见 [add-a-subsystem.md](add-a-subsystem.md) 与 [theme-and-oem.md](theme-and-oem.md)。
