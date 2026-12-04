<p align="center"><img src="assets/icon.png" width="88" alt=""></p>

<h1 align="center">Pons</h1>

<p align="center">
  <b>Every run. Every night. Every heartbeat. Now one question away.</b><br>
  Connect your Garmin to Claude or ChatGPT and use AI as your coach: detailed insights into your training, sleep and recovery.
</p>

<p align="center">
  <a href="https://github.com/Jose-Maria-Martins/pons/actions/workflows/ci.yml"><img src="https://github.com/Jose-Maria-Martins/pons/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/licence-MIT-blue" alt="MIT licence"></a>
</p>

<p align="center"><img src="docs/hero.gif" width="720" alt="Someone asks how they slept this week; Pons fetches their sleep history and the AI answers with a weekly chart and a short summary. Made-up data."></p>

## Use AI as your coach

> *"Make me a 16-week plan for the London Marathon, based on my current fitness."*

More you can ask:

- *"How did I sleep this week compared with last month?"*
- *"Am I recovered enough for a hard run today?"*
- *"How did my marathon go, lap by lap?"*
- *"When did my Body Battery drop today, and why?"*

Your AI reads what it needs from Garmin Connect and answers in plain language, compared with your own history.

<p align="center"><img src="docs/plan.gif" width="720" alt="Someone asks for a 16-week London Marathon plan; Pons reads their training status and recent runs, and the AI answers with a week-by-week distance chart that builds, peaks and tapers, plus the first week's sessions. Made-up data."></p>

## Get started

Works with any Garmin that syncs to Garmin Connect.

Pons is a Garmin MCP server: it connects Garmin Connect to AI apps through [MCP](https://modelcontextprotocol.io), the open standard for plugging your data into an AI. You add it once with this address:

```
https://pons.jose-maria-martins.workers.dev/mcp
```

<details open>
<summary><picture><img src="docs/logos/claude.svg" height="16" alt=""></picture> <b>Claude</b>: one link, about a minute</summary>

Every plan works; the Free plan allows one custom connector. Add it once on the web or desktop app and it also works in the phone app.

1. Open [this link](https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=Pons&connectorUrl=https%3A%2F%2Fpons.jose-maria-martins.workers.dev%2Fmcp) in your browser. It opens Claude's "Add custom connector" window with Pons filled in. (Or go to **Customize**, **Connectors**, choose **Add custom connector** and paste the address.)
2. Leave the advanced settings as they are and click **Add**, then **Connect**.
3. Sign in with your Garmin email and password on the Pons page. If Garmin sends you a code, enter it there.
4. Back in Claude, ask a question.

</details>

<details>
<summary><picture><source media="(prefers-color-scheme: dark)" srcset="docs/logos/openai-white.svg"><img src="docs/logos/openai-black.svg" height="16" alt=""></picture> <b>ChatGPT</b>: a short form, once</summary>

Works on the free plan too. ChatGPT has no ready-made link, so it takes a few fields, once, on chatgpt.com in a browser.

1. Open [ChatGPT's Plugins page](https://chatgpt.com/plugins), click **Add** and choose **Add custom MCP server**.

   <img src="docs/chatgpt-add.png" width="560" alt="ChatGPT's Plugins page with the Add menu open, showing Add custom MCP server.">

2. Fill in the form:
   - **Name:** Pons
   - **Description:** Reads my Garmin data
   - **Server URL:** the address above
   - **Authentication:** OAuth

   <img src="docs/chatgpt-form.png" width="560" alt="The Add custom MCP server form filled in for Pons, with OAuth chosen.">

3. Tick **I understand and want to continue**, choose **Create as a plugin**, then install it from your plugins and sign in to Garmin on the page that opens.
4. Ask a question. If ChatGPT doesn't use Pons, type **@** and pick it.

</details>

<details>
<summary><picture><img src="docs/logos/gemini.png" height="16" alt=""></picture> <b>Gemini</b>: not tested yet</summary>

Google allows custom apps for personal Google accounts, 18 or older, in the US, in English, with Keep Activity on.

1. On a computer, open gemini.google.com, then **Settings**, **Connected Apps**, **Add a custom app**.
2. Paste the address. Pons registers itself, so leave the advanced fields empty.
3. Click **Next** and sign in to Garmin. Pons then also works in the Gemini phone app.

</details>

<details>
<summary><b>Other apps</b></summary>

Any app that supports remote MCP servers with OAuth can use the same address. For example, in Claude Code:

```bash
claude mcp add --transport http pons https://pons.jose-maria-martins.workers.dev/mcp
```

</details>

**Disconnecting:** ask your AI to "disconnect Pons". That deletes the stored Garmin login. Then remove the connector in your AI's settings.

## Safe by design

- **Read-only.** Pons can look at your Garmin data. It can't change anything in your account.
- **Your password goes only to Garmin.** Pons never stores it. See [what Pons collects](PRIVACY.md).
- **Nothing to install.** It works in the AI app you already use, on your computer and your phone.

## It improves itself

If your AI runs into a problem with Pons, or wants something Pons can't do yet, it sends me a short note and tells you it did. Every week an AI agent reads those notes and proposes fixes, and I check each one before it ships. The more people use Pons, the better it gets. See [what the note contains](PRIVACY.md#what-pons-collects).

## Why I built it

I bought my Garmin before running the Lisbon Marathon. It's on my wrist 24 hours a day, so it knows more about me than almost anything I own: every run, every night of sleep, every heartbeat.

The first week, the Garmin Connect app amazed me. By the second, I was curious: what more could I learn about myself if an AI could read all of it?

Pons is my answer. Connect your Garmin to your AI and turn all that data into something you can use: smarter training, better recovery, better sleep.

Made by [José Maria Martins](https://portfolio.jose-maria-martins.workers.dev/). Say hi on [X](https://x.com/JoseMartiiins) or [LinkedIn](https://www.linkedin.com/in/josemsfmartins/).

## Questions?

Curious how Pons works, or want to run your own copy? Read [how Pons works](docs/development.md#how-it-works): the sign-in flow, where tokens are stored and why it runs on Cloudflare Workers. Or point your AI at this repository and ask it.
