# 主题 · 品牌（OEM）· 多语言

## 一、主题：5 档

`shell/js/theme.js` 提供五档主题，**纯 localStorage 记忆，零依赖**：

| 档 | `data-theme-mode` | 实际外观 |
|---|---|---|
| 跟随系统 | `system` | 读 `prefers-color-scheme` |
| 深色 | `dark` | 默认 |
| 浅色 | `light` | `html[data-theme="light"]` 覆盖 `--bg` 等变量 |
| 暗夜蓝 | `midnight` | 深色变体（当前沿用深色变量） |
| 护眼暖灰 | `warm` | 深色变体（当前沿用深色变量） |

**切换**：

```js
Theme.apply('light');   // 立即生效并记住
Theme.current();        // 读当前档
Theme.init();           // 启动时按记忆应用 —— 外壳 shell/index.html 里已在加载 theme.js 后调用
```

> 外壳页的加载顺序是：`js/theme.js` → `shared/js/event-bus.js` → `shared/js/i18n.js` → `Theme.init()`，
> 所以在任何业务脚本里都能直接 `Theme.apply('light')`。

### 主题会跟着进子系统

`Theme.apply()` 除了改外壳自己的 `data-theme`，还会**广播给所有 iframe 里的子系统页**：

| 情况 | 怎么同步 |
|---|---|
| 同源 iframe（`subsystems/...`） | 直接写它的 `documentElement[data-theme]`；iframe 晚加载时在 `load` 事件补一次 |
| 跨源 iframe | `postMessage({type:'daniuai:theme', theme, mode})`，对方自己监听即可 |

子系统页想跟着换色，只需在自己的 `<style>` 里写一组浅色变量：

```css
html[data-theme="light"]{ --bg:#f6f8fc; --text:#1b2330; --dim:#5a6b82; --accent:#0a84ff; }
```

不写也不会坏 —— 只是那页保持它自己的配色。

主题实现是**CSS 变量**：`--bg` `--bg-2` `--text` `--text-dim` `--accent` `--accent-2` `--line` `--line-soft` `--radius`。
要加自己的主题：在 `shell/index.html` 的 `<style>` 里加一条 `html[data-theme="xxx"]{ --bg:…; --text:…; }`，再在 `THEMES` 数组里登记即可。

> 想接「切换主题的下拉控件」，可在顶部菜单栏 `帮助 → 设置` 里挂一个 `<select>`，调用 `Theme.apply(value)`。

---

## 二、品牌（OEM）

`shell/config/oem.json`：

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

接入方读它即可替换：顶栏左上角品牌名（`#mbBrandName`）、品牌标（`#mbBrandTag`）、「关于」弹窗里的系统名。
本仓默认 `enabled:false`（保持中性示例，不含任何品牌资产）。

---

## 三、多语言

`shell/locales/` 下三份扁平 key 的 JSON：

```
zh-CN.json  /  en-US.json  /  zh-TW.json
```

用法（`shell/shared/js/i18n.js`）：

```js
await I18n.load('en-US');
I18n.t('nav.subsystems');          // "Subsystems"
I18n.t('common.ok', 'Got it');     // 取不到就回退到第二参
```

`I18n.lang` 是当前语言码。要加语言：加一份同结构的 `<code>.json` 即可。

---

## 四、字体与图标

▪ 图标：**Font Awesome Free 6.5.1**，已随仓库放进 `shell/assets/fontawesome/`（`css/all.min.css` + 三个 woff2）
   许可：图标 CC BY 4.0 / 字体 SIL OFL 1.1 / 代码 MIT —— 见 `THIRD-PARTY-NOTICES.md`
▪ 字体：不打包任何字体文件，用系统字体栈（`Segoe UI` / `-apple-system` / `PingFang SC` / `Microsoft YaHei`）
▪ 全部图标都用**线性描边**（`stroke=currentColor`）风格，不用实心大色块 —— 这是本项目的界面原则
