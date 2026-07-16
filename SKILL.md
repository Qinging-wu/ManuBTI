---
name: manubti
description: Launch the local ManuBTI cultural-lens quiz, open it in the user's default browser, and hand the local URL to the user. Use when the user says "启动 ManuBTI 本地版", "manubti 本地运行", "run manubti locally", "start the local ManuBTI", or asks to take or retake the local ManuBTI quiz. The user completes the quiz without agent-driven browser actions. If the user voluntarily shares a result, look up its portrait in data.js. Do not use for general MBTI, 16Personalities, unrelated quizzes, or medical advice.
---

# manubti — local starter + result reader

## TL;DR for the agent

When this skill loads, **launch a local HTTP server** on the `manubti/`
directory and tell the user the URL. The user clicks through the quiz
themselves. When they paste back the result fields, look up the matching
personality portrait in `data.js` and read it out.

You do **not** have a browser tool here. You do **not** touch the page. You
only run server commands and read your own data files.

## 0. Files in this skill (read them, do not modify them)

```
manubti/
├── SKILL.md       ← you are here
├── data.js        ← DIMENSIONS, QUESTIONS, PERSONALITIES (the lookup table)
├── quiz.js        ← the in-browser state machine — for reference only
├── index.html     ← the in-browser demo page — what the user will see
├── styles.css     ← styles for the demo page
├── README.md      ← project context (optional read)
├── SOURCE.md      ← provenance
├── LICENSE        ← MIT software license
└── CONTENT_LICENSE.md ← CC BY 4.0 quiz-content license
```

## 1. Mandatory pre-flight

Before doing anything else:

1. Confirm `data.js`, `index.html`, `styles.css`, `quiz.js` all exist in the
   skill directory. Use `ls` or the equivalent.
2. Confirm a `bash` (or PowerShell) tool is available. You need it for
   `Start-Process` and `Test-NetConnection`.

If `data.js` is missing, stop and tell the user the skill is incomplete.

## 2. Launch the local HTTP server

### 2.1 Pick a port

Default: **`8765`**. If port 8765 is already in use, walk up to
`8766, 8767, 8768, 8769`. Stop after 5 attempts and tell the user.
The bundled `scripts/start.{sh,cmd}` scripts do this port walking for you
— prefer them over inlining shell.

### 2.2 Start the server (use the bundled script)

The skill ships two cross-platform starter scripts:

| Platform | Script | Engine |
|---|---|---|
| Windows | `scripts/start.cmd` | cmd / batch |
| macOS / Linux / WSL | `scripts/start.sh` | POSIX shell |

Both do the same thing:

1. walk ports 8765..8769 looking for a free one
2. launch `npx --yes http-server` in the background on that port
3. verify the demo HTML responds and contains `bttiTitle`
4. open the URL in the user's default browser (Start / `open` / `xdg-open`)
5. print the URL on stdout and exit 0

Run them via the agent's `bash` tool:

```bash
# macOS / Linux / WSL
bash scripts/start.sh 8765

# Windows (PowerShell)
cmd /c "scripts\start.cmd 8765"
```

Capture the **last line of stdout** — that is the URL the user should
visit. If the script exits non-zero, the error message goes to stderr;
surface it to the user.

If you cannot run the bundled script (e.g. sandboxed agent, no shell
access), fall back to inline PowerShell as in §2.4 below — but the bundled
script is the preferred path.

### 2.3 Save the URL for the rest of the run

After §2.2 prints the URL, store it as `<MANUBTI_URL>` for the rest of
this run. Do not re-probe the server; trust the script's own readiness
check.

### 2.4 Inline fallback (only if scripts/start.{sh,cmd} is not runnable)

If the agent cannot invoke the script, the equivalent cross-platform recipe
is:

**Windows / PowerShell:**

```powershell
Start-Process -FilePath "$env:ComSpec" `
  -ArgumentList "/d","/c","npx.cmd --yes http-server -p <port> -c-1 ." `
  -WorkingDirectory "<skill-dir>" -WindowStyle Hidden
Start-Sleep -Seconds 6
Test-NetConnection -ComputerName localhost -Port <port> -InformationLevel Quiet
$html = (Invoke-WebRequest -Uri "http://localhost:<port>/" -UseBasicParsing).Content
if ($html -notmatch "bttiTitle") { throw "demo did not serve" }
Start-Process "http://localhost:<port>/"
```

**macOS:**

```bash
(cd <skill-dir> && npx --yes http-server -p <port> -c-1 . >/tmp/manubti.log 2>&1 &)
sleep 6
curl -fsS "http://localhost:<port>/" | grep -Fq "bttiTitle"
open "http://localhost:<port>/"
```

**Linux:**

```bash
(cd <skill-dir> && npx --yes http-server -p <port> -c-1 . >/tmp/manubti.log 2>&1 &)
sleep 6
curl -fsS "http://localhost:<port>/" | grep -Fq "bttiTitle"
xdg-open "http://localhost:<port>/"
```

The bundled scripts in `scripts/` are preferred in every case where they
can be invoked — they handle port-walking, readiness probing, and
browser-opening in one atomic step.

## 3. Hand the URL to the user

After §2.4 fires, output exactly one message:

```
🜲  ManuBTI 已起好，浏览器已自动打开。

打开 → http://localhost:<MANUBTI_PORT>/

（如果弹窗没出来，直接点上面的链接。）

点 "🌿 Discover Your ManuBTI" 开始作答。12 题，每题三选一。
```

The user clicks through the quiz themselves, reads the result on the page,
and may or may not paste it back. Do **not** ask them to paste anything.
Do **not** prompt for the result. The user knows what to do with the
result — it lives on the page in full, including the long literary
portrait (`desc` in `data.js`).

The server keeps running until §6 cleanup.

## 4. Wait silently

The user is clicking through 12 questions in their browser. You do not
need to do anything. Do **not** ask the user to paste anything back. Do
**not** prompt for the result. The result lives on the page in full,
including the long literary portrait (`desc` in `data.js`).

Stay quiet until the user speaks. They may:

- Tell you they took the quiz, with or without pasting fields.
- Ask a follow-up question about the result (if they pasted it).
- Ask to retake (just refresh the page).
- Ask to stop the server.

## 5. If the user pastes a result back

When the user *voluntarily* pastes a result, parse it leniently and look
it up against `PERSONALITIES`. Do not require any specific field. Match
on `name` or `eng` (case-insensitive substring) — those are the most
reliable. If matching succeeds, present the `desc` field verbatim from
`data.js`. If matching fails, ask once for the exact wording; do not
invent a personality.

This section is **reactive only**. Do not trigger it.

## 6. Cleanup

When the user is done (or asks to stop the server), prefer the bundled
stop script. On POSIX systems it uses the PID file left by `start.sh`; on
Windows it finds the listener by port:

```bash
# macOS / Linux / WSL
bash scripts/stop.sh <MANUBTI_PORT>

# Windows
cmd /c "scripts\stop.cmd <MANUBTI_PORT>"
```

If you cannot run the script, the equivalent inline command on Windows /
PowerShell is:

```powershell
Get-NetTCPConnection -LocalPort <MANUBTI_PORT> -ErrorAction SilentlyContinue `
  | ForEach-Object { Stop-Process -Id $_.OwningProcess -Force -ErrorAction SilentlyContinue }
```

After confirming the port is free, drop any in-conversation state. Do not
write the result to disk; do not call any external API.

If the server is left running between sessions and the user later says
"重新跑 ManuBTI", repeat §2 — http-server will be a no-op if the port is
already taken, so handle that gracefully.

## 7. What this skill does NOT do

- It does **not** use a browser tool. There is no `browser_*` call in this
  skill — by design. `Start-Process "<url>"` is a shell-level OS call to
  the user's default browser; it is **not** an agent-internal browser tool.
- It does **not** call any LLM endpoint, `/api/chat`, or external API.
  The result lookup is deterministic against `data.js`.
- It does **not** scrape the demo page DOM. The user pastes the result
  back; that's the API.
- It does **not** batch answers, simulate clicks, or pre-fill anything.

## 8. Failure modes & how to surface them

| Symptom | Cause | Action |
|---|---|---|
| `bash` / `Start-Process` unavailable | restricted agent | Tell user to start `npx http-server` themselves; this skill cannot run |
| All 5 ports busy | prior runs leaked servers | Tell user to free a port, or quit other http-server processes |
| Connection test `False` after `Start-Process` | npx still downloading http-server | Wait 5 more seconds and retry once; otherwise pick next port |
| User's pasted name / eng matches no record | typo or partial paste | Ask once for the exact wording on the result card; do not invent |
| User asks the agent to click for them | wrong skill | Refuse — explain this skill is a starter only; the user should click through the quiz themselves |

## 9. Trigger keywords

Use this skill when the user says any of:

- "启动 ManuBTI 本地版" / "manubti 本地运行"
- "run manubti locally" / "start the local ManuBTI"
- "在本地起个 ManuBTI" / "把 manubti 跑起来"
- "再做一次 ManuBTI" (with the local server still running)
- "manubti"

Do **not** use for:

- General MBTI / 16Personalities / Big Five
- Health, medical, or psychological advice

## 10. License & attribution

The quiz data is the original cultural-educational work of Qinging_267
(GitHub: `Qinging-wu`) and is licensed under CC BY 4.0; see
`CONTENT_LICENSE.md`. The software code is MIT licensed. The skill itself
only spawns a static file server and looks up records in `data.js`.

The disclaimer (included in `index.html`):

> Questions are always posed **culturally, not medically**. Manu is a
> cultural-education product — never health advice.
