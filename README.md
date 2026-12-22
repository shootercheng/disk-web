# disk-web

**Language:** [English](README_EN.md) | 中文

**配套仓库：** [disk](https://github.com/shootercheng/disk) - 用于扫描目录并生成本工具读取的 `scan.txt` 与可选 `advice.json`。

基于 `shootercheng/disk/v3` 扫描产物（`scan.txt` 与可选 `advice.json`）的独立 Go Web 桌面清理工具（Go `1.25.5`，零第三方依赖）。

## 功能特点

- 列表展示 `scan.txt` 中的文件与文件夹，支持关联 `advice.json` 显示 AI 建议（`delete` / `review` / `keep`）、风险等级（`low` / `medium` / `high`）与简短说明。
- 支持按类型、状态、AI 建议、风险等级、关键词筛选与排序，支持勾选当前筛选中的低风险推荐项。
- **文件夹内容查看**：点击文件夹行的「查看内容」可查看内部子项；删除前预览遇到非空文件夹时会自动展开展示其内部文件，并延续 CLI 语义跳过非空文件夹删除。
- **单条 LLM 说明**：点击「AI 说明」调用 OpenAI 兼容 `/chat/completions` 接口解释单个文件/文件夹用途（仅发送元数据，不读取文件内容；结果仅缓存在内存，不修改 `advice.json`）。
- **安全删除流程**：选择 → 预览与预检（按先文件后文件夹排序）→ 二次确认（高风险/建议保留项需额外勾选确认）→ `os.Remove` 永久删除并原子回写 `{deleted}` 到 `scan.txt`。
- **保护路径规则**：根级系统路径（`/etc/`、`/usr/`、`/bin/`、`/sbin/`、`/system/`、`/library/keychains/`、Windows `System32`/`SysWOW64`）与任意层级敏感路径（`/.ssh/`、`/.gnupg/`、`/.git/`）强制保留，不再误判用户目录下的 `.../lib/bin/`。

## 操作示例

### 文件列表与清理概览

仪表盘展示扫描统计、AI 建议和已选项目；列表支持筛选、排序、勾选推荐项以及查看文件夹内容。

![文件列表与清理概览](img/summary.png)

文件行提供 AI 说明和查看内容等操作：

![文件列表操作](img/item.png)

### AI 文件用途说明

点击「AI 说明」可查看单个文件或文件夹的用途解释。

![AI 文件用途说明](img/llm-detail.png)

### 删除预览与确认

执行删除前先检查待删除项目、风险及预计释放空间：

![删除前预览与预检](img/preview_del.png)

高风险或建议保留的项目需要再次勾选确认后才能永久删除：

![永久删除二次确认](img/confirm_del.png)

## 快速开始

```bash
go test ./...
make build
```

启动服务（仅加载 `scan.txt` 与可选 `advice.json`）：

```bash
./bin/disk-web -s=scan.txt -a=advice.json -addr=127.0.0.1:8787 -l=zh -open
```

启用单个文件/文件夹 LLM 说明：

```bash
export LLM_BASE_URL="https://api.openai.com/v1"
export LLM_API_KEY="your-api-key"
export LLM_MODEL="gpt-4o-mini"
export LLM_TIMEOUT="60s"
./bin/disk-web -s=scan.txt -a=advice.json -l=zh
```

> 本地免鉴权 OpenAI 兼容服务（如 Ollama / vLLM）可留空 `LLM_API_KEY`，仅设置 `LLM_BASE_URL` 和 `LLM_MODEL`。
