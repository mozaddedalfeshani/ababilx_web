---
title: Offline notes app with your own AI agent
description: How to keep notes on your own computer and let Claude Code, Gemini, OpenRouter or any MCP client read and edit them.
date: 2026-12-26
updated: 2026-12-26
---
You need a notes app that stores notes locally and offers an MCP server, which is a standard way for an AI agent to use tools. Folio Note does both: your notes stay in one database on your computer, and an agent you choose can read and edit them. The notes work offline, but most AI agents need internet, and what they read goes to their provider.

## What offline and AI mean together
"Offline notes" and "cloud AI" are two separate things. Writing, searching and organizing can happen fully on your computer. When you ask an online model about a note, the text it reads leaves your computer.

This applies to every notes app and every online agent. Before you connect one:

- Know which company receives the text, and read its data rules.
- Do not keep passwords, API keys or ID numbers in notes an agent can read.
- Back up your notes before letting an agent change many pages.
- Start with a mode that asks before editing.
- Check the changes. Agents can misread a list, drop a line or invent a detail.

MCP helps because it is not tied to one agent. If you change agents, your notes stay where they are.

## Set up Folio Note
[Folio Note](/folio-note) is a free beta from AbabilX for macOS on Apple Silicon and Windows x64. It needs no account. Get it from [folio.ababilx.com](https://folio.ababilx.com).

You can use the agent panel inside the app, or connect an agent you run elsewhere.

### In the app's agent panel
- **Claude Code** uses your own Claude Code login.
- **Gemini** runs through Antigravity, signed in with your own Google login.
- **OpenRouter** needs only your own API key. Open Settings, then Agents, paste the key, press **Test key**, save it, choose a model and press **Use OpenRouter**. Paid models need credit on your OpenRouter account.

### From an agent outside the app
Open Settings, then Agents, and pick your agent. The app shows the command or settings text with the correct path on your computer. Copy that. For Claude Code the command has this shape:

```
claude mcp add folio -- "/path/to/folio-mcp"
```

Codex CLI uses `codex mcp add`. For Gemini CLI, Cursor and other MCP clients, the app gives you a short JSON block to add to their settings.

## Try a first task
Make a test page with rough meeting notes. Ask the agent:

```
Read my page "Weekly meeting" and turn the action items into a table with owner and due date. Do not guess missing values.
```

Then compare the result with your original.

## Keep control
In the agent panel you can choose a permission mode. **Manual** asks before edits. **Plan** lets the agent read and propose but not write. **Bypass** lets it run anything without asking, so avoid it unless you understand the risk. After a reply edits pages, you can keep or revert the changes.

Those controls belong to the app's panel. An outside agent follows its own permission settings.

You can also lock a page so agents cannot change it. Pages an agent sends to Trash can be restored for 30 days.

## What leaves your computer
Folio Note's own network call is an update check, which you can turn off. With an agent, your messages, attached pages and anything it reads go to the provider you chose. An OpenRouter key is stored in a plain file on your computer that only your user can read on a Mac, and is sent to OpenRouter.

## Honest limits
Folio Note is in beta. It has no sync server and no phone app, so it is not the right choice if you need the same notes on your phone or live editing with a team. Keep your own backups.

If your notes are in another app, see [how to move from Notion or Obsidian](/folio-note/blog/move-notes-from-notion-or-obsidian).
