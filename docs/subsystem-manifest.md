# 子系统注册表 · 字段全表

> 真源文件：`shell/config/subsystems.json`（`version` / `schema` / `subsystems[]`）
> 这份表与框架层（`autobuddy-framework`）的 `SUB_META` 六字段对齐：前者是**外壳注册表**（管菜单与入口），后者是**调度契约**（管模型怎么指挥它）。

---

## 一、必填字段（3 个）

| 字段 | 类型 | 说明 |
|---|---|---|
| `id` | string | 唯一 ID，小写 + 连字符（如 `my-agent`）。决定 iframe 的 DOM id（`page-<id>`）与菜单项的 `data-page` |
| `name` | string | 菜单显示名 |
| `path` | string | 入口地址：相对仓库根的本地路径（`subsystems/my-agent/index.html`）或以 `http(s)://` 开头的外链 |

---

## 二、可选字段

| 字段 | 类型 | 默认 | 说明 |
|---|---|---|---|
| `icon` | string | `fa-cube` | Font Awesome 图标类名（`fa-robot` / `fa-home` / `fa-chart-line`…） |
| `desc` | string | 无 | 一句话说明；渲染为菜单项 `title`（悬停提示） |
| `enabled` | boolean | `true` | `false` 不渲染到菜单（保留在表里，仍可被 `loadPage(id)` 直接调到） |
| `order` | number | `99` | 排序，**小的靠左**；可为小数（如 `13.5`）用来插进已有序列 |
| `public` | boolean | `false` | `true` = 免授权直接解锁；`false` 且接入方没放行 → 点开走「预览」占位页 |
| `badge` | string | 无 | 菜单右上角小标文案（如 `NEW` / `CORE`） |
| `badgeColor` | string | `var(--accent)` | 小标背景：颜色或 CSS 渐变 |
| `cmd` | string | 无 | **指挥提示词**。用户点这个子系统时，交给模型的指令（见下节） |

> 未识别的字段一律忽略 —— 接入方可以放自己的扩展字段（如 `perms` / `tenant`），外壳不管。

---

## 三、与框架 `SUB_META` 六字段的对应

框架层（`autobuddy-framework`）的子系统契约是六字段：`ico / name / desc / cmd / url / live`。

| 框架 `SUB_META` | 本外壳注册表 | 关系 |
|---|---|---|
| `ico` | `icon` | 同义（本仓用 `fa-*` 类名） |
| `name` | `name` | 同名 |
| `desc` | `desc` | 同名 |
| `cmd` | `cmd` | 同名（**指挥提示词**，不是描述） |
| `url` | `path` | 同义；本仓 `path` 可写相对路径 |
| `live` | `enabled` | 近义：框架 `live` 是**运行时**在线状态，本仓 `enabled` 是**配置**是否显示 |

🔑 **`cmd` 是给模型用的指挥词**：写成「帮我看一下」和写成「针对以下业务场景，从候选中选出最匹配的一个，并说明理由」，模型表现差一个档次。
本外壳只做「注册 + 菜单 + 路由」，**不执行模型调度** —— 要把 `cmd` 真交给模型，请接框架层（见 [architecture.md](architecture.md) 第三节）。

---

## 四、示例（最小可用）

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

带徽章 + 指挥词：

```json
{
  "id": "my-reporter",
  "name": "周报助手",
  "icon": "fa-file-lines",
  "path": "subsystems/my-reporter/index.html",
  "desc": "把本周任务汇总成周报",
  "cmd": "根据以下任务记录生成一份周报，分「完成/进行中/阻塞」三段",
  "enabled": true,
  "order": 5,
  "public": true,
  "badge": "NEW",
  "badgeColor": "linear-gradient(135deg,#00e5ff,#7c4dff)"
}
```

---

## 五、`id` 命名约定

▪ 小写字母、数字、连字符（`my-agent`），不要中文、空格、斜杠
▪ 决定 DOM id `page-<id>`、菜单 `data-page="<id>"`
▪ 与子系统目录名一致（`subsystems/<id>/index.html`）是好习惯，但不强制 —— 一切以 `path` 为准
