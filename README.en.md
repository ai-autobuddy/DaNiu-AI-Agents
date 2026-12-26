# DaNiu-AI Agents

> **One shell, many agents.** This is the open-source implementation of the integrated client shell: the subsystem menu bar (the second top bar) is the layout foundation for pluggable agents — add one registry entry, get one more agent.

English ｜ [简体中文](README.md)

---

## What this is

`daniu-ai-agents` is the **shell layer** (UI and layout foundation) of the DaNiu-AI integrated client. It pairs with
[`autobuddy-framework`](https://github.com/ai-autobuddy/autobuddy-framework) (the standalone edition / capability layer) to form a **two-repository** setup:

| | `autobuddy-framework` | `daniu-ai-agents` (this repo) |
|---|---|---|
| Role | Capability layer: task bus / subsystem host / orchestration / notification / approval gate / self-heal | Shell layer: **top-bar layout foundation** + subsystem registry + routing + theme/OEM/i18n |
| In one line | Makes the chain run smoothly | Lets agents move in — and makes it obvious many more can |
| For | Developers who want one specific capability | Teams building "one shell, many agent subsystems" products |

> AutoBuddy is **just one agent** living in one slot of this menu bar — not the shell itself.

---

## The UI in three layers

```
(1) Top menu bar (shell capabilities)   Brand · Browser · Permissions | Edit · Window · Help · About
(2) Subsystem menu bar (second top bar) [Home] [Add a subsystem] [Sample] ...  <- one slot per agent
(3) Subsystem view area                 the currently selected subsystem page (iframe)
```

The menu bar is **single-line, no wrapping, horizontally scrollable**: add one entry to `config/subsystems.json` and the top bar gains one slot — without touching a single line of JS.

### Screenshots (light theme)

| Shell main view | Switching to another subsystem |
| --- | --- |
| ![shell light](docs/images/shell-light.png) | ![subsystem switch](docs/images/shell-subsystem-switch.png) |

| Mobile drawer (<=760px) |
| --- |
| ![mobile drawer](docs/images/shell-mobile-drawer.png) |

---

## Quick start (<= 2 minutes)

```bash
git clone https://github.com/ai-autobuddy/daniu-ai-agents.git
cd daniu-ai-agents
npm start                    # -> http://127.0.0.1:8090/shell/
```

Preview the top-bar menu list without a browser:

```bash
node examples/minimal-shell/run.js
```

Self-check and tests:

```bash
npm run verify               # read-only check: registry / paths / docs / no business residue
npm test                     # node --test: registry / ordering / unlock / routing / server smoke
```

**Requirements**: Node.js >= 18; **zero runtime dependencies** (`npm install` pulls no third-party packages).

---

## Add your own agent (3 steps)

```
(1) subsystems/<id>/index.html            drop the page in (plain static is fine)
(2) shell/config/subsystems.json          add one registry entry (id / name / path required)
(3) reload the shell                      the top bar gains a slot; click it to open your agent
```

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

See [docs/add-a-subsystem.md](docs/add-a-subsystem.md) and the full field table in [docs/subsystem-manifest.md](docs/subsystem-manifest.md).

---

## Repository map

| Path | What it is |
|---|---|
| `shell/` | The shell: `index.html` (top bar + menu + routing), `config/` (registry, OEM), `js/theme.js`, `shared/js/` (i18n, event-bus), `locales/`, `assets/` (local Font Awesome) |
| `subsystems/` | Sample subsystems: `welcome`, `how-to-add`, `template` (minimal), `preview` (locked placeholder) |
| `docs/` | Architecture and specs: `architecture.md` / `add-a-subsystem.md` / `subsystem-manifest.md` / `theme-and-oem.md` |
| `examples/minimal-shell/` | Minimal runnable example (`run.js` prints the top-bar menu preview) |
| `tests/` | `node --test` cases (registry contract / static server smoke) |
| `scripts/` | `serve.js` (zero-dependency static server), `verify.js` (read-only self-check) |

---

## Open-source boundary

**In this repo**: the shell (top bar / menu / routing / theme / drawer / i18n skeleton), the registry schema, sample subsystems and template, integration specs.

**Not in this repo**: commercial subsystem implementations, account system and login flow, gateway and credentials, billing and tenant data, brand assets.

> In one line: **we open the shell + layout foundation + plugin spec + samples, never the business logic + accounts + billing + credentials.**

---

## Relation to the framework repo

- Capabilities (task bus / scheduling / orchestration / notification / permissions) live only in [`autobuddy-framework`](https://github.com/ai-autobuddy/autobuddy-framework) — this repo does not copy them.
- Layout (top bar / menu / routing / theme) lives only here — the framework repo no longer adds such files.
- Registry fields align with the framework `SUB_META` six fields (`icon<->ico`, `path<->url`, `enabled<->live`, ...). See [docs/subsystem-manifest.md](docs/subsystem-manifest.md).

---

## License

Apache License 2.0 — see [LICENSE](LICENSE). Third-party licenses in [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).
The "DaNiu-AI" / "大牛 AI" names and marks are not covered by the open-source license (see [NOTICE](NOTICE)).
