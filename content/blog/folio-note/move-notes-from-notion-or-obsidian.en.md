---
title: Move notes from Notion or Obsidian to offline
description: How to move notes from Notion or Obsidian into an offline app, what carries over, what gets lost and how to check the result.
date: 2026-12-26
updated: 2026-12-26
---
From Notion, export your pages as Markdown & CSV. From Obsidian, your vault is already a folder of Markdown files. Import that zip or folder into an offline app, and keep the original until you have checked the result.

## Before you move
- Count your important pages and note a few with links, images and tables. You will check these after.
- List features you rely on, such as databases, plugins, sync or shared editing. Plain files may not carry them.
- Keep an untouched copy of the export or vault.
- Try a small section first.

## Export from Notion
1. Open a page, then its menu, and choose Export. To export everything, look for the workspace export in Notion's settings.
2. Choose **Markdown & CSV**.
3. Include subpages and files.
4. Download the zip.

Notion changes its menus, so names may differ slightly. If the download contains more zip files inside, unzip the outer one and then the inner ones, and import the resulting folder.

## Get your Obsidian vault
There is nothing to export. Find the vault folder on your computer. Its notes are `.md` files and attachments are ordinary files. Plugin and theme settings sit in the hidden `.obsidian` folder, and other apps usually do not use them.

## Import into Folio Note
[Folio Note](/folio-note) is a free beta offline notes app for macOS on Apple Silicon and Windows x64, available from [folio.ababilx.com](https://folio.ababilx.com). Notes live in one database on your computer and there is no account.

1. Open Settings, then Data, and find **Import**.
2. Choose **Folder** for a vault, **Zip** for a Notion export, or **File** for one `.md` file.
3. Put it in a new space, which is easy to check and remove.
4. Press Import and read the summary. It counts pages, files, links connected, links left as text and items skipped.

## What carries over
- Folders, and Markdown files as pages.
- Links such as `[[Page]]`, `[[Page|other name]]` and relative links between files.
- Pictures and files that pages use.
- Page titles, with Notion's long ID removed from file names.

## What changes or gets lost
- Notion CSV files arrive as files, not as working databases. Database rows may appear as separate pages with properties as plain text.
- Front matter becomes a YAML code block. Its tags do not become Folio tags.
- A link to a heading, such as `[[Page#Heading]]`, goes to the top of the page.
- An embedded note, `![[Page]]`, becomes a normal link.
- Obsidian plugins and what they generate, such as Dataview queries, do not run.
- Obsidian callout markers such as `[!note]` stay as text in a quote.
- Hidden folders are skipped, including `.obsidian` and `.trash`. Files over 200 MB are skipped.
- One import can hold up to 5 GB and 50,000 items.

Two pages with the same name can make a `[[link]]` point to the wrong one, so check those.

## Check the result
Open the pages you noted earlier. Click links, view images, read tables and search for a phrase you remember. Compare page counts. If something is wrong, remove the new space, fix the source and import again.

## Decide if offline fits you
Offline storage means no sync and no shared editing. Folio Note has no phone app. Back up regularly: it can export everything as Markdown in a zip and can also make backups.

If you want an AI agent to tidy the imported pages, read [how to connect your own agent](/folio-note/blog/offline-notes-app-with-ai-agent). Anything the agent reads goes to the AI provider you chose.
