# manubti

<img src="assets/mascot.png" alt="ManuBTI mascot · 曼曼" width="280" align="right" />

[English](README.md) | **简体中文**

ManuBTI 是一个开源、可在本地运行的文化视角测验组件。测验包含 12 道
自我评估题，将回答者映射到 27 种复合世界观之一。这些世界观的灵感来自
中国六个少数民族的医学传统：藏族、蒙古族、维吾尔族、傣族、苗族和壮族。

> **哪一种民族传统的世界观，最契合你的灵魂？**

**Manu** 是一项文化教育项目，探索六种民族医学世界观如何从不同角度理解
人的气质、健康观念以及人与自然的联结。

ManuBTI 是一种**文化视角**，不是人格测验，也不是医学评估。27 种结果均为
融合六种传统意象的文学画像。

> ### 🌐 想要完整体验？
> 本仓库只打包了测验部分。完整的 Manu 网站——Six Lenses 翻转卡片 + ManuBTI 测验 + AI 文化导游对话——已上线 **[manu6lenses.win](https://manu6lenses.win)**（免费、无需注册）。源码：**[Qinging-wu/manu-6lenses](https://github.com/Qinging-wu/manu-6lenses)**。

---

## 这是什么

本仓库将 ManuBTI 打包为一个**零依赖、无需构建、可独立运行的静态组件**。
把相关文件放入任意网页项目即可运行：

- 🌐 **本地运行**：直接打开 `index.html`，或用静态服务器托管目录
- 📦 **嵌入网页**：复制 `index.html`、`styles.css`、`data.js` 和 `quiz.js`
- 🎓 **学习或二次开发**：所有题目、类型和人格画像都以普通 JavaScript
  对象的形式保存在 `data.js` 中

测验内容（题目、选项与人格画像）是 **Qinging_267**（GitHub：
`Qinging-wu`）的原创文化教育作品，采用 CC BY 4.0 许可。详情见
`CONTENT_LICENSE.md` 与 `SOURCE.md`。

### 不包含什么

| 内容 | 状态 |
|---|---|
| ManuBTI 12 题测验 | ✅ 完整 |
| “今日 ManuBTI”结果卡片 | ✅ 已包含 |
| 文化深度介绍页面 | ❌ 未包含 |
| 网络请求 | ❌ 无 |
| 运行依赖 | ❌ 无 |
| 构建步骤 | ❌ 无 |

---

## 快速开始

### 1. 运行本地演示

任意静态服务器都可以：

```bash
cd manubti
python -m http.server 8000
# 在浏览器中打开 http://localhost:8000/
```

也可以直接双击 `index.html`，无需服务器。

仓库内置的 `scripts/start.{sh,cmd}` 会启动服务器，并自动在默认浏览器中
打开演示页面：

> [!IMPORTANT]
> **使用内置启动脚本前，请安装 Node.js 14 或更新版本，并确保包含 `npm`
> 和 `npx`。**第一次运行时，`npx` 会从 npm 下载 `http-server`，因此需要
> 能够访问 npm registry。若 npm 不可用或被代理阻断，请直接双击
> `index.html`，或改用其他静态服务器。

```bash
# macOS / Linux / WSL
bash scripts/start.sh 8765

# Windows
cmd /c "scripts\start.cmd 8765"
```

脚本会依次检查 8765 至 8769 端口，启动 `http-server`，确认页面可访问，
然后在标准输出的最后一行打印 URL。

### 2. 嵌入自己的网页

```html
<link rel="stylesheet" href="path/to/manubti/styles.css" />

<!-- 入口卡片 -->
<div id="bttiEntry" class="btti-entry" style="cursor:pointer">
  <div class="btti-icon">🌿</div>
  <div class="btti-title">发现你的 ManuBTI</div>
  <div class="btti-sub">12 道题 · 3 分钟</div>
</div>

<!-- 测验弹层 -->
<div class="quiz-overlay" id="quizOverlay">
  <div class="quiz-panel">
    <div class="quiz-progress-wrap">
      <div class="quiz-progress-text" id="quizProgressText">1 / 12</div>
      <div class="quiz-progress-bar">
        <div class="quiz-progress-fill" id="quizProgressFill" style="width:8%"></div>
      </div>
    </div>
    <div class="quiz-content" id="quizContent"></div>
  </div>
</div>

<!-- 今日结果卡片（可选） -->
<div class="today-card" id="todayCard">
  <div class="today-emoji" id="todayEmoji"></div>
  <div class="today-info">
    <div class="today-label">今日 ManuBTI</div>
    <div class="today-name" id="todayName"></div>
    <div class="today-subs" id="todaySubs"></div>
  </div>
  <button class="today-close">✕</button>
</div>

<script src="path/to/manubti/data.js"></script>
<script src="path/to/manubti/quiz.js"></script>
```

`quiz.js` 会在 `DOMContentLoaded` 时自动绑定 `#bttiEntry` 的点击事件，
无需额外接线。

### 3. 作为 npm / ES Module 使用

```js
import { DIMENSIONS, QUESTIONS, PERSONALITIES } from 'manubti/data.js';
// 可自行编写 React、Vue 等组件，渲染 QUESTIONS，
// 再通过 PERSONALITIES 查询最终结果。
```

> **注意：**`data.js` 和 `quiz.js` 目前以传统 `<script>` 标签加载，并暴露
> `window.MANU_DATA` 与 `window.MANU_QUIZ`。如需原生 ES Module，请将
> IIFE 改写为 `export`。

---

## 六种传统

ManuBTI 的三个维度——内在节奏、内在温度和联结方式——受到六种民族医学
传统的启发。每一种传统都是经过数百年发展、至今仍在实践的诊疗与哲学体系。

| 传统 | 英文名称 | 核心意象 |
|---|---|---|
| 🏔️ 藏医 | Tibetan · Sowa Rigpa | 三种能量，尤其是 `rlung` 风 |
| 🐎 蒙医 | Mongolian · Mongol Emnelge | 三根、五元与草原节律 |
| 🐫 维医 | Uyghur · Uyghur Tibbi | 四体液、四气质与丝路融合 |
| 🌿 傣医 | Dai · Tai Lue Medicine | 风、火、水、土四元素与热带节律 |
| 🌺 苗医 | Miao · Hmong Medicine | 冷热二元与山地个体性 |
| 🌾 壮医 | Zhuang · Cuengh Medicine | “三道两路”与气血感知的流通 |

### 🏔️ 藏医（Sowa Rigpa）

藏医是世界上历史悠久且体系化的医学传统之一，以《四部医典》为经典，强调
`rlung`（风）、`mkhris pa`（赤巴）和 `bad kan`（培根）三种能量的平衡。
在 ManuBTI 中，`rlung` 是“内在节奏”维度的核心隐喻，象征使万物活动的风。

### 🐎 蒙医（Mongol Emnelge）

蒙医植根于草原游牧生活，与藏医共享“三根”和“五元”等理论基础，同时在
长期牧区实践中发展出自身特点。ManuBTI 取其辽阔、律动与自立的草原意象。

### 🐫 维医（Uyghur Tibbi）

维医是丝绸之路上的医学融合体，吸收了希腊—阿拉伯医学、波斯、阿拉伯及
中亚知识，以四体液及寒、热、干、湿四种气质理解健康。ManuBTI 由此构建
“内在温度”维度中的沙漠烈焰与冰川清寒。

### 🌿 傣医（Tai Lue Medicine）

傣医形成于西双版纳的热带环境，也受到南传佛教医药文献影响，以风、火、水、
土四元素理解身体平衡。ManuBTI 取其“水”的意象：流动、适应且滋养。

### 🌺 苗医（Hmong Medicine）

苗医是跨越长期山地迁徙而保存下来的口传传统，以冷热二元理解疾病和草药，
并强调体质、季节与环境所形成的个体差异。ManuBTI 以“独行客”表达这种
独立、敏锐且安于深山的姿态。

### 🌾 壮医（Cuengh Medicine）

壮医发源于广西地区，以“三道两路”理解气、谷、水及相关通路的流动。健康
依赖这些通道保持通畅。ManuBTI 由此提炼出“桥接者”：联结气血、感觉与人群。

六种传统为同一种人类经验提供不同视角。测验从每个维度选出一个类型——
一种节奏、一种温度和一种联结方式——组合为 27 种可能的世界观。

---

## 计分规则

12 道题分为三个固定区块：

| 题号 | 维度 | 选项键值 |
|---|---|---|
| Q1–Q4 | 内在节奏 | wind / mountain / steppe |
| Q5–Q8 | 内在温度 | desertFlame / glacierSage / riverBreeze |
| Q9–Q12 | 联结方式 | bridgeBuilder / riverWeaver / loneWalker |

每答一题，所选选项的索引会为对应维度加一分。完成 Q12 后：

1. 对三个维度各自的 `[0, 0, 0]` 执行 `argmax`；平分时选择索引较小者，
   与 `indexOf` 的行为一致
2. 拼接三个获胜键值，得到 `rhythm-temperature-connection`
3. 使用该键值查询 `PERSONALITIES`；27 种组合均已定义

示例：`wind-desertFlame-bridgeBuilder` → **草原之火 · Prairie Fire Wind · 🔥**

---

## 文件结构

```text
manubti/
├── README.md           ← 英文主文档
├── README.zh-CN.md     ← 当前简体中文文档
├── LICENSE             ← MIT 软件许可证
├── CONTENT_LICENSE.md  ← CC BY 4.0 测验内容许可证
├── SOURCE.md           ← 创作者署名与来源
├── SKILL.md            ← 可移植的 Agent Skill 入口
├── AGENTS.md           ← 项目级 agent 指令
├── agents/
│   └── openai.yaml     ← Codex / ChatGPT desktop 元数据
├── .cursor/
│   └── rules/
│       └── manubti.mdc ← Cursor 项目规则
├── index.html          ← 演示页面
├── styles.css          ← 弹层、进度与结果样式
├── data.js             ← DIMENSIONS、QUESTIONS、PERSONALITIES
├── quiz.js             ← 浏览器端测验引擎
├── package.json        ← npm 启动配置
└── scripts/
    ├── start.sh        ← macOS / Linux / WSL 启动脚本
    ├── start.cmd       ← Windows cmd 入口
    ├── start.ps1       ← Windows PowerShell 实现
    ├── stop.sh         ← POSIX 停止脚本
    └── stop.cmd        ← Windows 停止脚本
```

---

## Agent 框架兼容性

本 Skill 有意采用纯命令行流程：启动静态 HTTP 服务器，然后在默认浏览器中
打开 URL。任何能够启动进程的 agent 框架都可以使用。

仓库本身就是 Skill 目录。可以将它复制或链接到 agent 的 skills 目录，也可以
直接在 IDE 中打开。不同框架的发现方式如下：

> **OpenCode 注意：**`.opencode/skill/`（单数）是旧路径，无法作为 Skill
> 被发现。请使用 `.opencode/skills/`（复数）。

> [!IMPORTANT]
> 通过 `scripts/start.{sh,cmd}` 启动需要 Node.js 14+ 以及 `npm` / `npx`。
> 第一次运行会从 npm 下载 `http-server`，因此需要访问 npm registry。

| 框架 | 发现方式 | 使用方法 |
|---|---|---|
| **OpenCode** | 读取 `.opencode/skills/<name>/SKILL.md` 等兼容路径 | 将仓库链接或复制到 `.opencode/skills/manubti/` |
| **Claude Code** | 读取 `.claude/skills/<name>/SKILL.md` | 安装到 `.claude/skills/manubti/` |
| **Codex / ChatGPT desktop** | 读取 `.agents/skills/<name>/SKILL.md`，Codex 也读取 `AGENTS.md` | 安装到 `.agents/skills/manubti/`，或直接打开仓库 |
| **Cursor** | 读取 `.cursor/skills/<name>/SKILL.md`，本仓库另含项目规则 | 安装到 `.cursor/skills/manubti/`，或直接打开仓库 |
| **Aider / Continue / Cline** | 读取根目录 `AGENTS.md` | 打开仓库并要求 agent 在本地运行 ManuBTI |
| **手动运行** | 不需要框架 | 直接执行对应系统的启动脚本 |

### 常用触发语

- `启动 ManuBTI 本地版`
- `manubti 本地运行`
- `在本地起个 ManuBTI`
- `把 manubti 跑起来`
- `再做一次 ManuBTI`
- `run manubti locally`
- `start the local ManuBTI`
- `manubti`

### Agent 的行为

1. 从端口 8765 开始启动本地 HTTP 服务器；被占用时最多尝试到 8769
2. 验证演示页面可以访问
3. 在默认浏览器中打开 URL
4. 打印 URL，然后等待用户自行完成测验
5. 如果用户主动贴回结果，agent 会从 `data.js` 查询并读出对应人格画像

### 所有框架共同遵守的限制

- ❌ 不使用浏览器自动化或 Playwright 点击页面
- ❌ 不抓取页面 DOM
- ❌ 不主动要求用户贴回结果
- ❌ 不调用外部 API；结果由 `data.js` 确定性查询
- ✅ 优先运行 `scripts/start.{sh,cmd}`，并把 URL 交给用户
- ✅ 用户主动提供结果时，从 `PERSONALITIES` 读取相应 `desc`

### 停止本地服务器

```bash
# macOS / Linux / WSL
bash scripts/stop.sh 8765

# Windows
cmd /c "scripts\stop.cmd 8765"
```

如果服务器是在终端中手动启动，也可以直接按 `Ctrl+C` 停止。

---

## 路线图

- [x] 国际化：英文 UI 与题目，可根据浏览器自动识别，也可手动切换
- [x] 27 种人格画像的英文文学化转创（`desc_en`）
- [ ] ES Module 导出（`export const DIMENSIONS = ...`）
- [ ] React / Vue 包装组件
- [ ] 题库 JSON Schema 校验
- [ ] 计分算法单元测试

---

## 鸣谢

- 测验内容（题目、类型与 27 种人格画像）是 **Qinging_267**（GitHub：
  `Qinging-wu`）的原创文化教育作品，采用 CC BY 4.0 许可
- 本仓库代码采用 MIT 许可，详见 `LICENSE`
- 本项目的目标是让任何人都能离线使用、研究与嵌入 ManuBTI

## 许可证

软件代码、样式、agent 指令与启动脚本采用 [MIT License](LICENSE)。

`data.js` 中的 12 道题、答案选项及 27 种人格画像是 Qinging_267 的原创
作品，采用 [CC BY 4.0](CONTENT_LICENSE.md) 许可。再次使用时必须注明作者、
链接许可证，并说明所作改动。

---

> 本测评始终以**文化**而非医学方式提问。Manu 是一项文化教育产品，
> 绝非健康建议。
