# AGENTS.md — ManuBTI

## What this is

ManuBTI is a **12-question cultural-lens quiz** that maps a person onto one
of **27 combined worldviews**, blending perspectives from six Chinese ethnic
minority medical traditions: **Tibetan, Mongolian, Uyghur, Dai, Miao, and
Zhuang**.

It is a **cultural-education product**, not a personality test, not medical
advice.

## What you (the agent) should do

When asked to start / run / launch ManuBTI locally:

1. Start a static HTTP server on the project directory.
2. Open the URL in the user's default browser.
3. Hand the URL to the user — stop there.

**Do not:**
- Use a browser tool or Playwright
- Scrape the page DOM
- Click through the quiz for the user
- Prompt the user to paste their result back
- Call any external API

The user clicks through the 12 questions themselves. The result is displayed
on the page in full, including the long literary portrait.

**If the user voluntarily pastes their result back**, look up the matching
personality in `data.js` → `PERSONALITIES` and read out the `desc` field.

## Quick start (for the agent)

The project ships cross-platform starter scripts:

```bash
# macOS / Linux / WSL
bash scripts/start.sh 8765

# Windows
cmd /c "scripts\start.cmd 8765"
```

They walk ports 8765–8769, start `npx http-server`, verify the demo serves,
open the browser, and print the URL on the last line of stdout.

### Fallback (no script access)

```bash
cd manubti
npx --yes http-server -p 8765 -c-1 .
# open http://localhost:8765/
```

Or just tell the user to double-click `index.html`.

## Files you may read

| File | Role |
|---|---|
| `SKILL.md` | Portable Agent Skill entry for Claude Code, OpenCode, Cursor, and Codex |
| `data.js` | DIMENSIONS, QUESTIONS, PERSONALITIES — the lookup table |
| `quiz.js` | In-browser quiz engine (for reference only) |
| `index.html` | The demo page the user sees |
| `README.md` | Project overview & embedding guide |
| `SOURCE.md` | Creator attribution & license split |
| `CONTENT_LICENSE.md` | CC BY 4.0 terms for quiz content |
