<div align="center">
  <img src="shell/assets/logo.png" width="88" alt="DaNiu-AI Agents logo" />
</div>

<h1 align="center">DaNiu-AI Agents</h1>

<p align="center"><strong>The AI integrated-agent building — one shell that houses an entire building of agents</strong><br/>
Driven by the AutoBuddy foundation　｜　Top-bar layout foundation · Subsystem registry · Routing · Theme / OEM / i18n</p>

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

<a href="#3-quick-start-from-first-run-to-your-first-agent-slot"><b>▶️ Run it in 3 minutes</b></a> ・ <a href="docs/add-a-subsystem.md">🧩 Add an agent</a> ・ <a href="docs/architecture.md">📘 Architecture</a> ・ <a href="#5-how-it-works-from-one-registry-entry-to-one-menu-slot">⚙️ How it works</a> ・ <a href="https://www.daniu-ai.com/client/">🖥️ Live demo</a>

</div>

<p align="center"><sub>💡 Hold <b>Ctrl</b> (<b>⌘</b> on macOS) and click any link to open it in a new tab without leaving this page</sub></p>

---

## 📌 Introduction

**DaNiu-AI Agents is the open-source shell implementation of the AI integrated-agent building.**

It is not yet another single agent, and not a chat UI — it is the **layout foundation of one top bar**: in that single-line menu, **each agent occupies one slot**, and each slot houses an independent agent subsystem that runs in the view area and never interferes with its neighbours.

**Three foundations of the building**

▪ **The foundation** — [`autobuddy-framework`](https://github.com/ai-autobuddy/autobuddy-framework) keeps the pipeline running: task bus, scheduling, orchestration, unified notification, permission confirmation, self-healing, multi-device delivery
▪ **The building** — this repo lets agents move in: top-bar layout foundation, subsystem registry, routing, theme broadcast, OEM branding, i18n
▪ **The tenants** — integrators turn their own agents into a subsystem page; one registry entry completes the move-in

Only when the three are put together do you get a **truly integrated AI agent**: not several models stuffed into one chat box, but several specialised agent subsystems housed in one interface skeleton, dispatched and delivered by one foundation — **driving the whole integrated-agent ecosystem through the AutoBuddy foundation**.

> 🟢 **In one line**: the AutoBuddy foundation keeps the pipeline running, this repo decides where agents live and how they line up in a menu, and integrators decide what their own slot does.

![DaNiu-AI Agents shell main view](docs/images/shell-light.png)

<p align="center"><sub>🖼️ Figure 1 — Integrated client shell main view (light theme, real screenshot): top menu bar (shell capabilities) + subsystem menu bar (one slot per agent) + view area</sub></p>

### 🧾 At a glance

| Item | Detail |
| --- | --- |
| 🏷️ Name | `DaNiu-AI-Agents` |
| 🎯 Position | Shell layer of the AI integrated-agent building: top-bar layout foundation + pluggable subsystem registry + routing / theme / OEM / i18n (no agent business logic) |
| 📜 License | Apache-2.0 (trademarks and brand assets are not licensed) |
| 🟩 Runtime | Node.js ≥ 18; pure static front end (HTML / CSS / JS, **zero runtime dependencies, zero build**) |
| 🔖 Version | `v0.1.0` — first public release: shell foundation + subsystem plugin spec |
| 📦 This batch | 53 files / 719 KB (including local Font Awesome 6.5.1) · 4 sample subsystems · 10 tests |
| 👥 For | Teams giving many agents one entry point · agent capability providers · developers building an integrated client / OEM |

> 🖼️ **About the screenshots**: the images below come from the real running shell. **All are light-theme real screenshots**, used to illustrate interaction patterns; on-screen counts change between versions — for public figures refer to the <a href="https://www.daniu-ai.com/autobuddy/whitepaper.html" target="_blank" rel="noopener noreferrer">business whitepaper V5.0</a>.

### 🔗 Related links

| Resource | URL |
| --- | --- |
| 🌐 **Website** | <a href="https://autobuddy.com.cn/" target="_blank" rel="noopener noreferrer">https://autobuddy.com.cn/</a> |
| 🖥️ **Live web demo** | <a href="https://daniu-ai.com/autobuddy/" target="_blank" rel="noopener noreferrer">https://daniu-ai.com/autobuddy/</a> |
| 🧩 **Integrated client demo** | <a href="https://www.daniu-ai.com/client/" target="_blank" rel="noopener noreferrer">https://www.daniu-ai.com/client/</a> |
| 📘 Business whitepaper V5.0 | <a href="https://www.daniu-ai.com/autobuddy/whitepaper.html" target="_blank" rel="noopener noreferrer">https://www.daniu-ai.com/autobuddy/whitepaper.html</a> |
| 📖 Operation docs | <a href="https://daniu-ai.com/autobuddy/docs/" target="_blank" rel="noopener noreferrer">https://daniu-ai.com/autobuddy/docs/</a> |
| 💻 This repository | <a href="https://github.com/ai-autobuddy/DaNiu-AI-Agents" target="_blank" rel="noopener noreferrer">https://github.com/ai-autobuddy/DaNiu-AI-Agents</a> |
| 🧱 **Sibling repository** `autobuddy-framework` (foundation: task bus · scheduling · orchestration · permissions · self-healing) | <a href="https://github.com/ai-autobuddy/autobuddy-framework" target="_blank" rel="noopener noreferrer">https://github.com/ai-autobuddy/autobuddy-framework</a> |

<p align="center">
  <a href="https://www.daniu-ai.com/client/" target="_blank" rel="noopener noreferrer">
    <img src="docs/images/shell-subsystem-switch.png" alt="Switching subsystems from the top bar, real screenshot" width="900" />
  </a>
</p>

<p align="center"><sub>▲ <b>Switching from the top bar</b>: click another subsystem and both the menu slot and the view area switch (light theme). Click the image to open <a href="https://www.daniu-ai.com/client/" target="_blank" rel="noopener noreferrer">www.daniu-ai.com/client/</a></sub></p>

> 💡 **Open in a new tab**: hold **Ctrl** (**⌘** on macOS) and click any link to open it without leaving this page.

### 💬 Community

| Group | Number |
| --- | --- |
| 💬 AutoBuddy-OPC open-source QQ group | **1137207843** |
| 🔀 LLM relay station QQ group | **1067994827** |
| 🔑 Source token self-service QQ group | **1127592429** |

### 🎯 The problem it solves

| Pain point | This repo's answer |
| --- | --- |
| 🔴 **The more agents you build, the more fragmented the entry points**: each has its own UI, menu and URL | One top-bar menu collects them all — one agent per slot, single line, no wrap, horizontally scrollable |
| 🟠 **Every new agent means editing the shell code** | One JSON registry entry completes the move-in — no JS edit, no rebuild |
| 🟡 **Style chaos**: dark/light, font size, colours all written separately | 5 themes broadcast once and follow into every subsystem page |
| 🟣 **Rebranding or re-localising means rewriting the front end** | One-place OEM branding + a three-language skeleton, icon fonts bundled offline |
| 🔵 **On mobile the menu collapses into a mess** | At ≤760px it folds into a left drawer behind a hamburger button |
| 🟢 **The foundation exists, but there is no lobby** | A two-repo division: the framework runs the pipeline, this repo runs the facade and layout |

### 👥 Who it's for

| Audience | What you take away |
| --- | --- |
| 🧠 Teams holding several AI agents | One menu slot per agent, sharing one top bar, theme and i18n |
| 🧩 Agent capability providers | Ship a subsystem page per the registry spec and move into any compatible shell |
| 🏗️ Developers building an integrated client / OEM | Layout foundation + theme / OEM / i18n + 4 samples; swap the brand and ship |
| 📚 Engineers who want to read the source and improve it | 53 files / 719 KB, zero dependencies and zero build — readable, issue-able, PR-able |

### 📑 ✨ What you get

- 🏛️ **One shell, many agents**: one top bar houses the whole building; add a slot, add an agent on duty
- ⚡ **Register and it works**: one entry in `config/subsystems.json`, no JS edit, no rebuild
- 🎨 **Theme broadcast**: switch once and the shell plus every iframe subsystem switches with it
- 🧭 **The menu trio**: a draggable indicator bar, fading arrows, and a mobile drawer
- 🪶 **Zero dependencies, zero build**: `npm start` is all it takes
- 🔌 **Same contract as the foundation**: registry fields map one-to-one onto the framework's six `SUB_META` fields

---

## Table of contents

🟢 Shell capabilities　🔵 How it works　🟠 Core advantages　🟣 Ecosystem scale　🛡️ Data safety　🖼️ Real screenshots

| Section | Section | Section | Section |
| --- | --- | --- | --- |
| 📌 Introduction | 🧭 [1. What it is](#1-what-it-is) | 🧱 [2. Boundaries](#2-boundaries-open-shell-not-agent-business-logic) | ▶️ [3. Quick start](#3-quick-start-from-first-run-to-your-first-agent-slot) |
| 🏗️ [4. Why an integrated agent building](#4-why-an-integrated-agent-building) | ⚙️ [5. How it works](#5-how-it-works-from-one-registry-entry-to-one-menu-slot) | 🚀 [6. Advantages](#6-advantages) | 📦 [7. Repo layout](#7-repo-layout) |
| 📊 [8. Measured parameters](#8-measured-parameters) | 🌐 [9. Ecosystem scale](#9-ecosystem-scale) | 🔌 [10. Integration paths](#10-integration-paths) | 🎬 [11. Typical playbooks](#11-typical-playbooks) |
| 🛡️ [12. Data privacy & compliance](#12-data-privacy--compliance) | 🗺️ [13. Roadmap](#13-roadmap) | 🤝 [14. Contributing](#14-contributing) | 📄 [15. License & credits](#15-license--credits) |

---

## 1. What it is

A single agent is **one shopfront**: its own UI, its own entry point, its own account. Several agents standing side by side are **a street of shopfronts** — users have to visit them one by one. An integrated agent is **a building**: one door, one top bar, one slot per agent; switch slots and you switch agents — the facade is shared, each shopfront keeps its own business.

DaNiu-AI Agents is the **skeleton and facade** of that building:

```
+--------------------------------------------------------------+
| (1) Top menu bar  .app-menubar (32px)                        |  shell capabilities
|     Brand · Browser · Permissions | Edit · Window · Help · About
+--------------------------------------------------------------+
| (2) Subsystem menu bar  .topbar > navMenu (44px)  <- 2nd bar |  your agents
|     [Home] [Add a subsystem] [Sample] ...  <- one slot each  |
+--------------------------------------------------------------+
| (3) Subsystem view area  #pageContainer (iframe switch)      |
|     the currently selected subsystem page                    |
+--------------------------------------------------------------+
```

> **A shell that houses an entire building of AI agents.** One top bar, one slot per agent — the layout foundation, subsystem registry, routing, theming and i18n of an integrated agent client, driven by the AutoBuddy framework underneath.

△ It is the **shell layer** of an integrated agent client, not another chat tool
▪ It does not compete with any agent on capability; it makes sure **every agent has its own slot**
○ The more agents it houses, the more the building is worth

**The product form it serves — the One-Person Company (OPC)**: a business run by one person (or a very small team) that completes its whole pipeline with AI and automation. An OPC does not mean one person doing everything — it means one person **calling an entire department**, and each department is one agent slot in this building. The only test: **if you take a month off, does the business still run?**

---

## 2. Boundaries: open shell, not agent business logic

| ✅ Open (shell layer) | ✕ Not in this repo (business & account layer) |
| --- | --- |
| The shell: top bar, subsystem menu bar, routing, view area, drawer, theme, i18n skeleton | Business implementations and private code of each subsystem |
| Subsystem registry schema and field contract | Account system, login / signup, activation codes |
| Sample subsystems and the minimal template | Gateway, model routing, integration credentials |
| Integration spec and docs | Billing, tenant data, operational data |
| OEM branding mechanism | Brand assets and trademark rights |

> The facade can be shared; each shopfront has its own title deed. What we open is the building that can house countless agents, not the business of every tenant inside it.

This repository contains **no** agent business implementation and **no** standalone runnable product. For public information see Appendix B of the whitepaper.

### 🧱 Two repositories, two layers

| Repository | Layer | Owns |
| --- | --- | --- |
| [`autobuddy-framework`](https://github.com/ai-autobuddy/autobuddy-framework) | **Foundation (framework layer)** | Host lifecycle, task scheduling, workflow orchestration, permission confirmation, self-healing, multi-device delivery |
| `DaNiu-AI-Agents` (this repo) | **Shell layer (the building)** | Top-bar layout foundation + pluggable subsystem registry (one agent per menu slot) |

> The foundation runs the pipeline; the shell decides where agents live and how they line up in a menu. Both are open source, and neither contains commercial subsystem implementations.

---

## 3. Quick start: from first run to your first agent slot

This chapter does one thing: let you **see the top-bar menu actually working** in under two minutes, and know where the next agent goes.

### 🚀 3.1 Confirm the environment in 30 seconds

```bash
git clone https://github.com/ai-autobuddy/DaNiu-AI-Agents.git
cd DaNiu-AI-Agents
npm start                    # -> http://127.0.0.1:8090/shell/
```

`npm start` does exactly one thing: start a zero-dependency static server that serves `shell/` and `subsystems/` as they are.

```bash
curl http://127.0.0.1:8090/health   # {"ok":true,"name":"daniu-ai-agents","version":"0.1.0"}
```

▪ `npm run verify` output right after cloning: `注册表 3 项 · 字段与路径检查通过`, `门面与骨架文件检查通过`, `外壳无商业残留检查通过`, `模块头检查通过`, `仓库：53 文件 / 719 KB` — once you see `✅ 全部通过`, the environment is right
▪ `npm test` runs 10 contract and smoke cases: registry fields / ordering / unlock / routing / static server smoke
▪ The port can be overridden with `PORT` (e.g. `PORT=8091 npm start`); it binds `127.0.0.1` only
▪ **Zero runtime dependencies**: `npm install` pulls no third-party packages; clone and run

You can also inspect the menu without a browser:

```bash
npm run example      # print the menu list from the registry (3 entries)
```

### 🧩 3.2 Add your first agent (3 steps)

① **Drop the page in** — `subsystems/<your-id>/index.html` (plain static is fine, an `https://` link also works)
② **Add one registry entry** — append to the `subsystems` array in `shell/config/subsystems.json`
③ **Reload the shell** — the top bar gains a slot; click it to open your agent

```json
{
  "id": "my-agent",
  "name": "My Agent",
  "icon": "fa-robot",
  "path": "subsystems/my-agent/index.html",
  "desc": "One line about what it does",
  "enabled": true,
  "order": 4,
  "public": true
}
```

**Only three fields are required**: `id` / `name` / `path`. Everything else has a default — for the full table see section 5.3 and [docs/subsystem-manifest.md](docs/subsystem-manifest.md).

**Three easy-to-hit pitfalls**

▪ Write `path` relative to the **repository root** (`subsystems/...`), not to `shell/` — `resolvePath()` inside the shell prepends `../` according to the shell page's depth
▪ `cmd` is not a description, it is a **command prompt**: "take a look" and "pick the most suitable one from the candidates for the scenario below and explain why" perform a whole level apart
▪ New slot missing from the menu? Check the JSON first (commas, quotes), then look for `[shell] 读取 config/subsystems.json 失败` in the console

### 🧭 3.3 Three paths from here

| What you want | Read next | Starting point |
| --- | --- | --- |
| Just add one agent | 3-step registration + full field table | [docs/add-a-subsystem.md](docs/add-a-subsystem.md) |
| Build a full integrated client (brand / theme / language) | OEM and theme | [docs/theme-and-oem.md](docs/theme-and-oem.md), `shell/config/oem.json` |
| Make that slot really scheduled, orchestrated and delivered | Connect the foundation | The [`autobuddy-framework`](https://github.com/ai-autobuddy/autobuddy-framework) [integration guide](https://github.com/ai-autobuddy/autobuddy-framework/blob/main/docs/integration-guide.md) |

---

## 4. Why an integrated agent building

### 🧩 Three forms: single agent, side-by-side agents, integrated agent building

| Form | What it looks like | How users use it | Where the ceiling is |
| --- | --- | --- | --- |
| L1 Single agent | One chat box + its own UI | Remember its entry point and usage | Capability ends with itself |
| L2 Side-by-side agents | Several standalone products, each with its own menu and account | Open N windows, learn N workflows | Fragmented experience, entry points pile up |
| L3 Integrated agent building | One shell + one top bar + N agent slots | One door in; switch a slot, switch an agent | Capability grows with the tenants |

> Single agents compete on who is smarter; an integrated agent building competes on **how much it can house and how well it lines up**.

### 📦 △ Six things every agent has to redo

| Engineering problem | Already provided here | What integrators no longer rebuild |
| --- | --- | --- |
| Menu and entry points | Subsystem menu bar + registry-driven rendering | Navigation, ordering, badges, lock state |
| Routing and view isolation | One iframe per subsystem, `path` is the entry | Route tables and page containers |
| Menu overflow | Single-line scroll + custom indicator + fading arrows | Wrapping collapse and ugly scrollbars |
| Theme and colours | 5 themes + CSS variables + cross-iframe broadcast | A dark/light set per subsystem |
| i18n and icons | 3-language skeleton + offline local Font Awesome | CDN wiring and menu translations |
| Brand and OEM | One `oem.json` swap of brand / system name | Rewriting the front end per client |

> A good shell does not make itself prettier; it makes every agent that moves in more complete than it was on its own.

### 🏛️ ○ Three roles, no overstepping

| Role | Owns | Key trait |
| --- | --- | --- |
| AutoBuddy foundation (framework layer) | Task bus, scheduling, orchestration, notification, permission confirmation, self-healing, multi-device | Never touches UI layout; only keeps the pipeline running |
| This repo (shell layer) | Top-bar layout foundation, registry, routing, theme, OEM, i18n | Never touches business logic; only decides where agents live |
| Subsystem agents (tenants) | The business capability and page of their own slot | Never touches scheduling or the facade; just do their own job well |

> How many tenants a building can house depends not on how strong one slot is, but on **whether the skeleton left room for the next slot**.

### 🔄 ○ Capability-to-module map

The table maps shell capabilities to code that **really exists** in this repository, so modules can be claimed and read one by one.

| Capability | Location in this repo | What it does |
| --- | --- | --- |
| Top menu bar | `shell/index.html` `.app-menubar` | Shell capabilities: browser / permissions / edit / window / help / about |
| Subsystem menu bar | `shell/index.html` `navMenu` + `shell/config/subsystems.json` | Registry-driven rendering, ordering, badges, lock state |
| Menu scroll trio | `shell/index.html` `.nav-ind` / `.nav-arrow` / `.shell-burger` | Draggable indicator, fading arrows, mobile drawer |
| Routing and view area | `shell/index.html` `loadPage()` / `resolvePath()` / `#pageContainer` | `path` is the entry; one iframe per subsystem |
| Theme system | `shell/js/theme.js` | 5 themes, localStorage memory, cross-iframe broadcast |
| Brand and OEM | `shell/config/oem.json` | One-place swap of brand name / brand tag / system name |
| i18n | `shell/shared/js/i18n.js` + `shell/locales/*.json` | Flat keys, three languages, fallback on missing key |
| Event bus | `shell/shared/js/event-bus.js` | `on / off / emit` between shell and subsystems |
| Local static server | `scripts/serve.js` | Zero dependencies, `/health` probe, overridable port |
| Read-only self-check | `scripts/verify.js` | Registry / paths / facade files / no commercial residue |

---

## 5. How it works: from one registry entry to one menu slot

This is the core sequence of the whole shell: **how one JSON entry in the registry becomes a slot in the top bar, and then a page in the view area**. Understand it and you know which step your own agent belongs to.

### ⚙️ 5.1 Load sequence

```
DOMContentLoaded
  └─ loadSubsystems()
       ├─ fetch config/subsystems.json
       ├─ filter(enabled) → sort(order) → renderMenu()
       └─ loadPage(first item)  → create iframe, show it
```

▪ Menu rendering is **asynchronous**: besides `scroll` and `resize`, `.nav-ind`'s `update()` short-polls 24 times × 500ms after first paint — the DOM must exist before widths can be measured
▪ A missing registry never white-screens the app: the console prints `[shell] 读取 config/subsystems.json 失败` and the menu stays empty
▪ The first visit loads the **first item** after ordering; clicking any slot calls `loadPage(id)`

### 📐 5.2 Three design rules of the top-bar layout foundation (do not break them)

| Rule | How | Why |
| --- | --- | --- |
| Single line, no wrap, scrollable | `.topbar-nav` is `display:flex; overflow-x:auto` | No matter how many slots, it stays one line and never collapses |
| One slot = one registry entry | The menu is driven entirely by `config/subsystems.json` | Adding an agent never touches JS |
| Routing is not duplicated | `path` is the entry; `loadPage(id)` reads it directly | Early versions kept a `pages{}` map: two registrations, one missed, white screen — removed |

The **trio** that ships with an overflowing menu:

| Piece | Role |
| --- | --- |
| `.nav-ind` custom indicator | Native scrollbar hidden; a 3px bar, 25% of the viewport, moves with `scrollLeft`, **draggable** |
| `.nav-arrow.left/right` | Fading arrows that appear on overflow; a click scrolls to the next menu item (not a full screen) |
| `.shell-burger` + drawer | At ≤760px: the menu folds into a left drawer behind a hamburger button |

![Mobile drawer, real screenshot](docs/images/shell-mobile-drawer.png)

<p align="center"><sub>🖼️ Figure 2 — Mobile drawer (≤760px, real screenshot): the menu folds into a left drawer; tap a slot, switch an agent</sub></p>

### 🗂️ 5.3 Registry: from one JSON entry to one menu slot

`shell/config/subsystems.json` is the **single source of truth for the menu** (`version` / `schema` / `subsystems[]`). Rendering filters by `enabled`, sorts by `order`, then draws slot by slot:

| Field | Type | Default | Meaning |
| --- | --- | --- | --- |
| `id` | string | required | Unique ID, lowercase + hyphen (e.g. `my-agent`). Decides the iframe DOM id (`page-<id>`) and the item's `data-page` |
| `name` | string | required | Menu display name |
| `path` | string | required | Entry: a repo-root-relative local path, or an `http(s)://` link |
| `icon` | string | `fa-cube` | Font Awesome class (`fa-robot` / `fa-home` / `fa-chart-line` ...) |
| `desc` | string | none | One-liner rendered as the item `title` (hover tooltip) |
| `enabled` | boolean | `true` | `false` hides it from the menu (still reachable via `loadPage(id)`) |
| `order` | number | `99` | Sort key, **smaller goes left**; decimals (e.g. `13.5`) insert into an existing sequence |
| `public` | boolean | `false` | `true` = unlocked without authorisation; `false` and not released by the host → opens the preview placeholder |
| `badge` | string | none | Small label at the top-right of the item (e.g. `NEW` / `CORE`) |
| `badgeColor` | string | `var(--accent)` | Badge background: a colour or a CSS gradient |
| `cmd` | string | none | **Command prompt** handed to the model when the user clicks this slot (see 5.9) |

> Unknown fields are ignored — integrators can keep their own extension fields (`perms` / `tenant` ...); the shell does not care.

### 🧭 5.4 Routing and view area: one iframe per subsystem

| Mechanism | How | Effect |
| --- | --- | --- |
| Path resolution | `resolvePath()` prepends `../` per the shell page's depth | Moving the shell to another directory level never white-screens in bulk |
| View isolation | One `<iframe id="page-<id>">` per subsystem | Styles and scripts never pollute each other; one broken page never breaks the shell |
| Switching | `loadPage(id)` toggles visibility and syncs the selected state and indicator | Click a slot, switch an agent |
| External link | `path: https://...` builds the iframe directly | Host an external agent without writing a page (subject to its `X-Frame-Options` / CSP) |

### 🎨 5.5 Theme broadcast: switch once, follows into subsystems

`shell/js/theme.js` offers five themes with **pure localStorage memory, zero dependencies**:

| Mode | `data-theme-mode` | Appearance |
| --- | --- | --- |
| Follow system | `system` | Reads `prefers-color-scheme` |
| Dark | `dark` | Default |
| Light | `light` | `html[data-theme="light"]` overrides `--bg` and friends |
| Midnight blue | `midnight` | Dark variant (currently shares the dark variables) |
| Warm grey | `warm` | Dark variant (currently shares the dark variables) |

Besides setting the shell's own `data-theme`, `Theme.apply()` **broadcasts to every subsystem page inside iframes**:

| Case | How it syncs |
| --- | --- |
| Same-origin iframe (`subsystems/...`) | Writes its `documentElement[data-theme]` directly; retries on the iframe `load` event if it loads late |
| Cross-origin iframe | `postMessage({type:'daniuai:theme', theme, mode})`; the page listens for it |

A subsystem page that wants to follow only needs a set of light variables in its own `<style>`; without it nothing breaks, the page simply keeps its own palette:

```css
html[data-theme="light"]{ --bg:#f6f8fc; --text:#1b2330; --dim:#5a6b82; --accent:#0a84ff; }
```

Theming is built on **CSS variables**: `--bg` `--bg-2` `--text` `--text-dim` `--accent` `--accent-2` `--line` `--line-soft` `--radius`. To add your own theme, add `html[data-theme="xxx"]{ … }` to the `<style>` in `shell/index.html` and register it in the `THEMES` array.

### 🏷️ 5.6 Brand (OEM) and i18n

One file, `shell/config/oem.json`, owns three brand positions:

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

Read it to replace: the brand name in the top-left (`#mbBrandName`), the brand tag (`#mbBrandTag`), and the system name in the About dialog. This repo ships with `enabled:false` (a neutral sample, no brand assets).

i18n lives in three **flat-key** JSON files under `shell/locales/` (`zh-CN` / `zh-TW` / `en-US`), loaded by `shell/shared/js/i18n.js`:

```js
await I18n.load('en-US');
I18n.t('nav.subsystems');          // "Subsystems"
I18n.t('common.ok', 'Got it');     // falls back to the second argument
```

To add a language: add a `<code>.json` with the same structure.

### 🔤 5.7 Icons and fonts: offline, line-stroke

▪ Icons: **Font Awesome Free 6.5.1** ships inside `shell/assets/fontawesome/` (`css/all.min.css` + three woff2 files) — **no CDN**
▪ Fonts: no font files are bundled; the system stack is used (`Segoe UI` / `-apple-system` / `PingFang SC` / `Microsoft YaHei`)
▪ All icons use a **line-stroke** style (`stroke=currentColor`), never solid colour blocks — a project-wide UI principle

### 🔌 5.8 Field contract with the foundation

The framework layer (`autobuddy-framework`) defines a six-field subsystem contract: `ico / name / desc / cmd / url / live`. This repo's registry is its **superset base**:

| Framework `SUB_META` | This registry | Relation |
| --- | --- | --- |
| `ico` | `icon` | Synonym (this repo uses `fa-*` classes) |
| `name` | `name` | Same |
| `desc` | `desc` | Same |
| `cmd` | `cmd` | Same (**command prompt**, not a description) |
| `url` | `path` | Synonym; `path` may be relative here |
| `live` | `enabled` | Close: framework `live` is the **runtime** online state; here `enabled` is **configuration** visibility |

### 🧠 5.9 Driven by the foundation: the shell hands dispatch over

This shell only does registration, menu and routing — it **never dispatches models**. The `cmd` in a registry entry is a **command prompt**: when the user clicks that slot, the shell hands `cmd` plus the user's input over, and the foundation decides how the work runs:

| Step | Who | What happens |
| --- | --- | --- |
| User clicks a slot | This repo (shell) | Finds the entry, hands out `cmd` + user input |
| How that slot is scheduled | The foundation (framework layer) | Task-bus queueing, step orchestration, notification, second confirmation for sensitive actions |
| What that slot does | The tenant (subsystem agent) | Its own business capability and page |
| Where results land | Foundation + tenant | Artifacts land on the user's own machine; the shell only displays and switches |

Once connected, the building turns from "a row of clickable pages" into **a scheduled agent ecosystem** — remote control from mobile, resume after interruption, visible progress all come from the foundation (see sections 5.10 and 5.8 of the framework README).

---

## 6. Advantages

### 🔌 6.1 At a glance

| Dimension | Typical self-built approach | DaNiu-AI Agents |
| --- | --- | --- |
| Add an agent | Edit shell code, add a route, add a menu item | Add one JSON registry entry |
| Many menu items | Wrapping, collapse, ugly scrollbars | Single-line scroll + custom indicator + fading arrows |
| Theme | Each subsystem writes its own dark/light set | 5 themes broadcast into iframes |
| i18n | Every page translates on its own | 3-language skeleton + fallback on missing key |
| Brand / OEM | Rebuild the front end per client | One `oem.json` swap |
| Mobile | The menu collapses into a mess | Auto drawer at ≤760px |
| Dependencies | Bundler, framework, CDN | Zero runtime deps, zero build, offline icons |
| Dispatch layer | Write your own glue | Same field contract as the foundation; connect and dispatch |

### 📐 6.2 Nine core advantages

① 🏛️ **One shell, many agents** — one top bar houses the whole building; add a slot, add an agent
② ⚡ **Register and it works** — one JSON entry, no JS edit, no rebuild
③ 🎨 **Theme broadcast** — switch once, the shell and every iframe subsystem follow
④ 🧭 **The menu trio** — draggable indicator, fading arrows, mobile drawer
⑤ 🪶 **Zero dependencies, zero build** — `npm start` is all it takes
⑥ 🏷️ **One-place OEM** — brand name, brand tag, system name in one file
⑦ 🔌 **Same contract as the foundation** — six `SUB_META` fields aligned one-to-one
⑧ 📱 **Mobile ready** — a real drawer at ≤760px, not a shrunken desktop
⑨ 🛡️ **Clear open-source boundary** — the shell and the spec only; no business, accounts, billing or credentials

---

## 7. Repo layout

| Path | Contents | Count |
| --- | --- | --- |
| `shell/` | The shell: `index.html` (top bar + menu + routing + theme variables), `config/` (registry, OEM), `js/theme.js`, `shared/js/` (i18n, event-bus), `locales/` (three languages), `assets/` (logo + local Font Awesome) | 1 page + 5 scripts |
| `subsystems/` | Sample subsystems: `welcome` (home), `how-to-add` (guide), `template` (minimal), `preview` (locked placeholder) | 4 |
| `docs/` | [Doc index](docs/README.md) + architecture / add-a-subsystem / manifest / theme-and-oem + 3 screenshots | 5 docs + 3 images |
| `examples/minimal-shell/` | Minimal runnable example: `run.js` prints the menu preview | 2 |
| `tests/` | `node --test` cases: registry and routing contract / static server smoke | 2 files, 10 cases |
| `scripts/` | `serve.js` (zero-dependency static server), `verify.js` (read-only self-check) | 2 |
| `licenses/fontawesome/` | Font Awesome license text | 1 |
| `LICENSE` `NOTICE` `THIRD-PARTY-NOTICES.md` | Apache-2.0 text, 4(d) notice, third-party attributions | 3 |
| `CONTRIBUTING.md` `SECURITY.md` `CODE_OF_CONDUCT.md` `CHANGELOG.md` | Contributing guide, security policy, code of conduct, changelog | 4 |
| `.github/` | Three issue templates, PR template, CI workflow, dependency updates | 7 |

△ **Samples are not the product**: the 4 pages under `subsystems/` are **samples and templates**, not product features; delete them and the shell still runs (just remove their registry entries).

---

## 8. Measured parameters

The figures below are **measured on the current batch** of this repository and describe its scale and design trade-offs. Live numbers come from `npm run verify` and `npm test`.

| Dimension | Value | Note |
| --- | --- | --- |
| File scale | 53 files / 719 KB | Including local Font Awesome 6.5.1 (~300 KB) |
| Shell page | `shell/index.html`, 708 lines | Top bar + menu + routing + theme variables + interactions in one readable file |
| Runtime dependencies | 0 | Clone and run; no third-party packages, no build step |
| Runtime | Node.js ≥ 18 | Only to serve statically and run tests; the page itself is pure static |
| UI layers | 3 | Top menu bar 32px · subsystem menu bar 44px · iframe view area |
| Registry fields | 11 (3 required) | `id` `name` `path` required; the rest have defaults |
| Themes | 5 | Follow system / dark / light / midnight / warm |
| Languages | 3 | Simplified Chinese / Traditional Chinese / English |
| Mobile breakpoint | 760px | The menu folds into a left drawer |
| Indicator polling | 24 × 500ms | Measures widths once the async menu is in place |
| Icons | Font Awesome Free 6.5.1 | Local and offline, line-stroke style |
| Sample subsystems | 4 | welcome · how-to-add · template · preview |
| Tests | 10 | Registry contract / ordering / unlock / routing / server smoke |

> Numbers only grow with versions; sources and field names are in Appendix B of the <a href="https://www.daniu-ai.com/autobuddy/whitepaper.html" target="_blank" rel="noopener noreferrer">business whitepaper V5.0</a>.

### 📌 What is not shell layer

| Category | Typical content | Why not in the shell layer |
| --- | --- | --- |
| **Scheduling and execution** | Task bus, orchestration, notification, permission confirmation, self-healing | These belong to the foundation (framework layer); the shell does not copy them |
| **Agent business** | Business implementations and private code of subsystems | Tenants do their own job; the shell only provides the slot |
| **Accounts and billing** | Login / signup, activation codes, subscriptions, tenant data | Unrelated to layout, and involves commercial data |
| **Brand assets** | Logo, trademarks, brand fonts | OEM is disabled by default to stay a neutral sample |

Integrators needing such capabilities implement them in their own project or in the foundation layer — the registry, theme broadcast and event bus all leave hooks, so the shell itself need not change.

---

## 9. Ecosystem scale

The figures below are **public data about the AutoBuddy product and ecosystem**, describing the scale of scenarios this building serves; **these assets are not distributed with this repository**. Source: whitepaper V5.0, chapters 1 and 9 and Appendix A.

| Item | Public figure | Note |
| --- | --- | --- |
| "One-Person Company" organisation | 6 departments / 21 subsystems | Each subsystem is one slot in the building: a "commercial role ready to go on duty" |
| Single public capability figure | 251 / 238 / 155 / 29 | Industry experts / skills / plugins / MCP connectors |
| Automation templates · knowledge entries | 150 / 261 | Ready-to-use workflow recipes and knowledge assets |
| Integrated models | 300+ curated models | Unified platform access; the public choice is still `auto` + custom |
| Ecosystem resources | 3000+ tools · 70k+ skills · 1500+ plugins · 400M+ knowledge files | External quality resources already integrated by the platform |
| Industries covered | 20+ | Cross-industry methodologies and recipes |

| Ecosystem segment | Subsystems | In one line |
| --- | --- | --- |
| Compute foundation | 3 | Enterprise-grade compute for a one-person company |
| Content factory | 2 | A content production line for a one-person company |
| Growth & acquisition | 5 | A growth team for a one-person company |
| Private AI robots | 5 | 24/7 operation for a one-person company |
| Top-tier agent ecosystem | 5 | World-class agents for a one-person company |
| Learning & growth | 1 | Continuous evolution for a one-person company |

> Those 21 subsystems correspond to **21 slots on the top bar** in this shell; this repository does not provide their implementations, only the layout foundation that puts each in its place.

---

## 10. Integration paths

### 🧾 10.1 Three-step integration

① **Place the page** — `subsystems/<id>/index.html` (a local page or an `http(s)://` link)
② **Register one entry** — add a registry entry in `shell/config/subsystems.json` (`id` / `name` / `path` required)
③ **Reload the shell** — the top bar gains a slot; click it to open your agent

You get for free: a top-bar slot ・ ordering and badges ・ iframe view isolation ・ theme broadcast ・ i18n skeleton ・ mobile drawer ・ self-check and test coverage.

> 📘 Full step-by-step guide in [docs/add-a-subsystem.md](docs/add-a-subsystem.md); full field table in [docs/subsystem-manifest.md](docs/subsystem-manifest.md); architecture in [docs/architecture.md](docs/architecture.md). The section below is the quick-reference version.

### 🏁 10.2 Extension point spec

| Extension point | Fields | Structure |
| --- | --- | --- |
| Subsystem registry entry | 11 (3 required) | `id` `name` `path` + `icon` `desc` `enabled` `order` `public` `badge` `badgeColor` `cmd` |
| Brand OEM `oem.json` | 5 | `enabled` `brandName` `brandTag` `copyrightCompany` `systemName` |
| Theme modes `THEMES` | 5 | `system` `dark` `light` `midnight` `warm` |
| Locale files `locales/*.json` | 3 | `zh-CN` `zh-TW` `en-US` (flat keys) |
| Event bus | 3 methods | `on` `off` `emit` |

### 🔗 10.3 Alignment with framework `SUB_META` six fields

| Framework `SUB_META` | This registry | Note |
| --- | --- | --- |
| `ico` | `icon` | Icon class |
| `name` | `name` | Display name |
| `desc` | `desc` | One-line description |
| `cmd` | `cmd` | Command prompt |
| `url` | `path` | Entry address |
| `live` | `enabled` | Runtime online / configuration visibility |

> To make a slot really dispatchable, hand the same entry to the framework as `SUB_META` — the fields correspond one-to-one, no second copy needed.

### 🗣️ 10.4 Talking to the shell

| Need | How |
| --- | --- |
| Same-origin page messaging | `window.parent.postMessage({type:'...'}, '*')`; listen for `message` on the shell side |
| Event broadcast | `shell/shared/js/event-bus.js` (`on` / `off` / `emit`) |
| Follow the theme | Listen for `daniuai:theme` (cross-origin) or read `document.documentElement.dataset.theme` (same-origin) |
| Switch language | `I18n.load('en-US')` / `I18n.t(key, fallback)` |
| Require authorisation | `public: false` + your own logic in `isUnlocked(sub)` |

---

## 11. Typical playbooks

### ✅ 11.1 Four real-world playbooks

| Playbook | For | How to build it | Outcome |
| --- | --- | --- | --- |
| One-person company console | Solo founders | Home welcome + one slot per department + automation subsystems | One door in; six departments on call |
| Third-party agent marketplace | Agent capability providers | One `subsystems/<vendor-agent>/` per vendor, ordered by `order` | One building housing many vendors' agents |
| Vertical-industry client (OEM) | Industry service providers | Swap `oem.json` brand + theme mode + locale files | An integrated client under your own brand |
| Internal tool portal | Enterprise IT | Hang existing internal systems on the top bar via external `path` | One entry point for every internal tool |

### 🧩 11.2 Four integration forms

| Form | Entry | Note |
| --- | --- | --- |
| Local static subsystem | `path: subsystems/<id>/index.html` | Most common, zero build |
| External subsystem | `path: https://...` | No page needed; subject to `X-Frame-Options` / CSP |
| Authorised subsystem | `public: false` + your own `isUnlocked()` | The sample shell unlocks everything by default |
| Subsystem with a command prompt | add `cmd` | Clicking the slot hands `cmd` + user input to the model |

### 🏗️ 11.3 Milestones

| Stage | Milestone | Done when |
| --- | --- | --- |
| M1 Shell foundation | Three UI layers + registry-driven menu + menu trio | 3 registry entries run end to end ✅ |
| M2 Theme and OEM | 5-theme broadcast + swappable brand + three-language skeleton | Switching theme follows into subsystems ✅ |
| M3 Spec and docs | Four docs (architecture / add-a-subsystem / manifest / theme) + self-check and tests | `npm run verify` + `npm test` all green ✅ |
| M4 Foundation integration | Shell registry ↔ framework `SUB_META` aligned both ways | One `cmd` drives one real dispatch |
| M5 Ecosystem onboarding | First third-party agents onboard per the spec | At least 3 external agents listed |

---

## 12. Data privacy & compliance

### 🎭 12.1 The shell is local-first by design

| Design | How | What it blocks |
| --- | --- | --- |
| Pure static shell | No backend, no database, no account system | No server means no data to collect |
| No analytics | The self-check scans for `goatcounter` and other analytics hosts | The page never phones home |
| No external dependencies | Icon fonts ship offline with the repo, no CDN | No visitor information leaks via a CDN |
| Minimal local storage | Only the theme mode is stored in `localStorage` | No business data, no behavioural trace |
| Self-check as compliance | `npm run verify` checks the four "no commercial residue" rules | Every change is machine-reviewed |

> To judge whether a shell truly hands data back to you, do not read its promises — read **which hosts it requests and what it writes to local storage**.

### 📑 12.2 ✅ Four red lines

| Red line | How this repo complies |
| --- | --- |
| No built-in accounts or billing | No login, activation codes, subscriptions or tenant data |
| No built-in models or credentials | No model routing, no stored keys |
| No behavioural data collection | No analytics, no tracking, no external requests |
| Never invent facts | Every figure in the docs is measured or from the whitepaper, with the source named |

---

## 13. Roadmap

| Stage | Goal | Status |
| --- | --- | --- |
| Stage 1 · Shell foundation public | Three UI layers, registry-driven menu, menu trio, theme / OEM / i18n | ✅ This repository: 53 files / 719 KB open |
| Stage 2 · Samples and docs | Four docs (architecture, add-a-subsystem, manifest, theme) + self-check and tests | 🟢 Done |
| Stage 3 · Foundation integration sample | A real dispatch sample bridging shell registry ↔ framework `SUB_META` | ○ Rolling out by batch |
| Stage 4 · First third-party agent onboarding | External teams ship subsystems per the spec and get listed | ○ Date TBD |
| Stage 5 · Shell and ecosystem co-governance | The community evolves the layout spec and registry schema together | ○ Date TBD |

> We commit to the direction, not to specific dates.

---

## 14. Contributing

### 📖 Read these three first

| Document | When to read it | Contents |
| --- | --- | --- |
| <a href="CONTRIBUTING.md" target="_blank" rel="noopener noreferrer">`CONTRIBUTING.md`</a> | Whenever you open an issue or PR | Repo boundaries, code style, commit conventions, checklist, what is not accepted |
| <a href="SECURITY.md" target="_blank" rel="noopener noreferrer">`SECURITY.md`</a> | You found a security issue | Use the private advisory channel, not a public issue; includes SLAs and scope |
| <a href="CODE_OF_CONDUCT.md" target="_blank" rel="noopener noreferrer">`CODE_OF_CONDUCT.md`</a> | Always | Conduct baseline and reporting channels |

Change history is in <a href="CHANGELOG.md" target="_blank" rel="noopener noreferrer">`CHANGELOG.md`</a>; three issue templates (bug / feature / question) and a PR template ship with the repo.

### ✅ Ground rules

・ Issues about the shell layer and PRs improving the layout foundation, samples and docs are welcome
・ Read `THIRD-PARTY-NOTICES.md` before contributing; submitted code is licensed under Apache-2.0, so make sure you have the right to submit it and it contains no restricted third-party code
・ Never include agent business implementations, production configuration, keys or user data in a PR
・ When changing registry fields, update `docs/subsystem-manifest.md` and the framework `SUB_META` mapping together
・ Every PR runs CI: `npm run verify`, `npm test`, LF line endings, credential pattern scan, facade file integrity. **Merge only when CI is green**

**FAQ**

| Question | Answer |
| --- | --- |
| Does this repo run the full product? | No. It opens the shell and the spec only; agent business logic and accounts are not here |
| Why does `npm start` only serve static files? | The shell is pure static and needs no backend; for backend and dispatch connect the foundation framework |
| Can I change the menu bar rules in `shell/index.html`? | Yes, but read the three rules in section 3 of [docs/architecture.md](docs/architecture.md) first — breaking them collapses the menu or white-screens the app |
| I want to publish under my own brand. What do I change? | `shell/config/oem.json` (brand name / tag / system name) + `shell/js/theme.js` (default mode) + `shell/locales/` (locale files) |
| Can I host an external agent page? | Yes, set `path` to `https://...` (subject to its `X-Frame-Options` / CSP) |

---

## 15. License & credits

△ **Code**: <a href="LICENSE" target="_blank" rel="noopener noreferrer">Apache License 2.0</a> ｜ trademarks and brand assets are not licensed, see `NOTICE`
・ **Third-party components**: full license texts in <a href="licenses/fontawesome/LICENSE.txt" target="_blank" rel="noopener noreferrer">`licenses/fontawesome/LICENSE.txt`</a> and <a href="THIRD-PARTY-NOTICES.md" target="_blank" rel="noopener noreferrer">`THIRD-PARTY-NOTICES.md`</a> (Font Awesome Free 6.5.1: icons CC BY 4.0 · fonts SIL OFL 1.1 · code MIT)
○ **Credits**: the layout foundation comes from real engineering practice on the AutoBuddy integrated client; icon fonts come from the Font Awesome open-source project, with attribution retained

---

<div align="center">

![Made with](https://img.shields.io/badge/Made%20with-%F0%9F%92%9A%20by%20DaNiu%20AI-0F6E56?style=flat-square)

DaNiu-AI Agents ・ DaNiu AI Intelligent Technology ・ 2026

<a href="https://autobuddy.com.cn/" target="_blank" rel="noopener noreferrer">Website</a> ・ <a href="https://www.daniu-ai.com/autobuddy/whitepaper.html" target="_blank" rel="noopener noreferrer">Whitepaper</a> ・ <a href="https://daniu-ai.com/autobuddy/docs/" target="_blank" rel="noopener noreferrer">Docs</a>

</div>
