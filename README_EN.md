# disk-web

**Language:** English | [中文](README.md)

**Companion repository:** [disk](https://github.com/shootercheng/disk) — scans directories and generates `scan.txt` and optional `advice.json` files for this tool.

A standalone Go web desktop cleanup tool for `shootercheng/disk/v3` scan results (`scan.txt` and optional `advice.json`) (Go `1.25.5`, no third-party dependencies).

## Features

- Displays files and folders from `scan.txt`, with optional `advice.json` data including AI advice (`delete` / `review` / `keep`), risk level (`low` / `medium` / `high`), and a short explanation.
- Filters and sorts entries by type, status, AI advice, risk level, and keyword. Supports selecting low-risk recommended items among the current filtered results.
- **Folder contents:** Click "View Contents" on a folder row to inspect its children. Before deleting a non-empty folder, the preview automatically expands to show its contents, following the CLI behavior that skips deletion of non-empty folders.
- **Per-item LLM explanations:** Click "AI Explanation" to use an OpenAI-compatible `/chat/completions` endpoint for an explanation of a file or folder (only metadata is sent; file contents are never read, results are cached in memory only, and `advice.json` is never modified).
- **Safe deletion workflow:** Selection → preview and safety checks (files before folders) → confirmation (extra checkbox required for high-risk items or items recommended to keep) → permanent deletion with `os.Remove` and atomic rewrite of `{deleted}` into `scan.txt`.
- **Protected-path rules:** Root-level system paths (`/etc/`, `/usr/`, `/bin/`, `/sbin/`, `/system/`, `/library/keychains/`, and Windows `System32`/`SysWOW64`) and sensitive paths at any depth (`/.ssh/`, `/.gnupg/`, `/.git/`) are always protected, preventing false positives such as `.../lib/bin/` inside a user directory.

## Examples

### File List and Cleanup Overview

The dashboard shows scan statistics, AI recommendations, and selected items. The list supports filtering, sorting, selecting recommended items, and viewing folder contents.

![File list and cleanup overview](img/summary.png)

File rows provide actions such as AI explanation and viewing contents:

![File list actions](img/item.png)

### AI File Explanation

Click "AI Explanation" to view an explanation of a file or folder.

![AI file explanation](img/llm-detail.png)

### Deletion Preview and Confirmation

Before deletion, review the selected items, risk levels, and estimated space to be released:

![Deletion preview and safety checks](img/preview_del.png)

High-risk items or items recommended to keep require an additional checkbox confirmation before permanent deletion:

![Permanent deletion confirmation](img/confirm_del.png)

## Quick Start

```bash
go test ./...
make build
```

Start the server (loads `scan.txt` and optional `advice.json`):

```bash
./bin/disk-web -s=scan.txt -a=advice.json -addr=127.0.0.1:8787 -l=en -open
```

Enable per-file and per-folder LLM explanations:

```bash
export LLM_BASE_URL="https://api.openai.com/v1"
export LLM_API_KEY="your-api-key"
export LLM_MODEL="gpt-4o-mini"
export LLM_TIMEOUT="60s"
./bin/disk-web -s=scan.txt -a=advice.json -l=en
```

> For unauthenticated local OpenAI-compatible servers such as Ollama or vLLM, `LLM_API_KEY` can be left unset. Set only `LLM_BASE_URL` and `LLM_MODEL`.
