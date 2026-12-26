# 加一个子系统 · 三步

> 这份文档回答一个具体问题：**我写了一个智能体页面，怎么让它出现在顶栏那条菜单里？**

---

## 三步（全程零构建、零依赖）

### ① 把页面放进去

```
subsystems/<你的id>/index.html
```

`id` 用小写字母 + 连字符（如 `my-agent`），这个目录就是你的智能体「家」。
页面可以是纯静态 HTML，也可以是 iframe、外链、SPA —— 外壳只负责把它显示在视图区里。

### ② 在注册表里加一条

打开 `shell/config/subsystems.json`，在 `subsystems` 数组里加：

```json
{
  "id": "my-agent",
  "name": "我的智能体",
  "icon": "fa-robot",
  "path": "subsystems/my-agent/index.html",
  "desc": "一句话说明它干什么（悬停提示）",
  "enabled": true,
  "order": 4,
  "public": true
}
```

**只有三个字段是必填的**：`id` / `name` / `path`。其余都有默认值：

| 字段 | 缺省行为 |
|---|---|
| `icon` | `fa-cube` |
| `enabled` | 视为 `true` |
| `order` | 排最后（99） |
| `public` | 视为 `false`（走「预览」分支，除非接入方在 `isUnlocked()` 里放行） |

`path` **相对仓库根**写（`subsystems/...`），不是相对 `shell/` —— 因为外壳页在 `shell/index.html`，而路由用 `path` 原样建 iframe。

> 外壳里的 `resolvePath()` 会按当前页面的层级自动补 `../`（`shell/` 下一层 → `../subsystems/...`），
> 所以你只管按「仓库根」写，不用关心外壳页住在第几层。外链（`https://...`）与 `/` 开头的绝对路径原样使用。

### ③ 刷新外壳

```
npm start        # http://127.0.0.1:8090/shell/
```

顶栏就多一格，点开即进你的智能体。

---

## 可选字段

| 字段 | 作用 | 示例 |
|---|---|---|
| `badge` | 菜单右上角小标 | `"NEW"` |
| `badgeColor` | 小标背景（CSS 颜色或渐变） | `"linear-gradient(135deg,#00e5ff,#7c4dff)"` |
| `desc` | 悬停提示 | `"一句话说明"` |
| `cmd` | 指挥提示词（交给模型调用时用，见下） | `"针对以下业务场景选择最合适的一个，并说明理由"` |

> 🔑 `cmd` 不是描述，是**指挥提示词**。用户点这个子系统时，框架会把 `cmd` + 用户输入一起交给模型。
> 写成「帮我看一下」和写成「针对以下业务场景，从候选中选出最匹配的一个并说明理由」，模型表现差一个档次。

完整字段表（含与框架 `SUB_META` 六字段的对应）见 [subsystem-manifest.md](subsystem-manifest.md)。

---

## 几个常见问题

**Q：菜单里看不到我的格子？**
① `enabled` 是不是 `false`？② `order` 是不是被排到很后面（菜单可横滚，箭头会提示）？③ JSON 有没有写错（逗号、引号）—— 看浏览器 Console 有没有 `[shell] 读取 config/subsystems.json 失败`。

**Q：页面白屏？**
`path` 写成了相对 `shell/` 的路径。它是**相对仓库根**的：`subsystems/<id>/index.html`。

**Q：想让这个子系统需要授权才能打开？**
把 `public` 设为 `false`，并在 `shell/index.html` 的 `isUnlocked(sub)` 里接你自己的鉴权逻辑 —— 本示例外壳**默认全部解锁**，所以不改动时 `public:false` 也能打开。

**Q：子系统的页面怎么和外壳通信？**
同源的话可以直接 `window.parent.postMessage({type:'...'}, '*')`；外壳侧可在 `shell/index.html` 里加 `message` 监听。事件总线在 `shell/shared/js/event-bus.js`（`on/off/emit`）。

**Q：能不能不写页面，直接挂一个外链？**
可以：`"path": "https://example.com/my-agent"` —— `loadPage` 会直接用这个 URL 建 iframe。
（注意：外链条目在别人的站点里，能不能嵌取决于对方的 `X-Frame-Options` / CSP。）

---

## 检查清单

▪ 新页面是合法 HTML（有 `<!DOCTYPE html>` 与 `</html>`）
▪ `id` 在注册表里唯一
▪ `path` 指向的文件确实存在（`npm run verify` 会替你查）
▪ `npm test` 全绿（注册表、排序、路由、模板页四组用例）
