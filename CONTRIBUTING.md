# 贡献指南

谢谢你想为 DaNiu-AI Agents 出力。这份仓库是**外壳层**（顶栏排版基座 + 子系统插拔规范），体量很小，改动面清晰。

---

## 一、先分清两个仓

| 想改什么 | 去哪个仓 |
|---|---|
| 顶栏 / 菜单 / 路由 / 主题 / 语言包 / 注册表字段 | **本仓** `daniu-ai-agents` |
| 任务总线 / 调度 / 编排 / 通知 / 权限闸 / 自愈 | [`autobuddy-framework`](https://github.com/ai-autobuddy/autobuddy-framework) |

本仓不实现任何「能力」，只负责「壳与排版」。请不要往里加调度/模型路由类代码。

---

## 二、提交前自检（必过）

```bash
npm run verify     # 注册表 / 路径 / 门面文件 / 无商业残留
npm test           # 注册表契约 + 静态服务器冒烟
```

新增子系统时请确认：

▪ `shell/config/subsystems.json` 里那一条：`id` 唯一、`path` 存在
▪ 页面是合法 HTML（有 `<!DOCTYPE html>` 与 `</html>`）
▪ 新文件 LF 行尾（仓库 `.gitattributes` 已设 `* text=auto eol=lf`）
▪ 不引入凭据、统计脚本、内部域名

---

## 三、代码风格

▪ 纯原生 JS（ES5 兼容写法为主），**不引入构建工具、不引第三方运行时依赖**
▪ 图标一律 Font Awesome 线性类名；不写死品牌资产
▪ CSS 用变量（`--bg` `--text` `--accent` …），不要硬编码颜色
▪ 注释写「为什么」，不写「是什么」

---

## 四、提 PR

1. Fork → 新建分支（`feat/xxx` 或 `fix/xxx`）
2. 写清「改了什么 / 为什么 / 怎么验证的」
3. 确认 CI 全绿（Node 18 / 20 / 22）
4. 涉及行为变更请更新 `CHANGELOG.md` 与相关 `docs/`

---

## 五、许可

贡献的代码按 Apache-2.0 授权。提交 PR 即表示你同意以此许可发布。
