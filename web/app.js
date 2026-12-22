(() => {
  const translations = {
    zh: {
      title: "disk-web · 磁盘清理控制台",
      appTitle: "disk-web 磁盘清理控制台",
      loadingMeta: "正在加载扫描信息...",
      adviceChecking: "AI 建议：检查中",
      llmChecking: "LLM 说明：检查中",
      statTotal: "总条目",
      statPending: "待处理",
      statDeleted: "已删除",
      statDeleteAdvice: "AI 建议可删",
      statSelected: "已选 / 预计释放空间",
      searchPlaceholder: "搜索路径或 AI 理由...",
      filterType: "类型筛选",
      allTypes: "全部类型",
      typeFile: "文件",
      typeFolder: "文件夹",
      filterStatus: "状态筛选",
      pending: "待处理",
      allStatuses: "全部状态",
      deleted: "已删除",
      filterAction: "AI 建议筛选",
      allActions: "全部建议",
      actionDelete: "建议删除 (delete)",
      actionReview: "需人工复核 (review)",
      actionKeep: "建议保留 (keep)",
      notEvaluated: "未评估",
      filterRisk: "风险筛选",
      allRisks: "全部风险",
      riskLow: "低风险 (low)",
      riskMedium: "中风险 (medium)",
      riskHigh: "高风险 (high)",
      noRisk: "无风险标记",
      sortBy: "排序方式",
      sortSizeDesc: "体积 ↓",
      sortSizeAsc: "体积 ↑",
      sortRiskDesc: "风险 ↓",
      sortPathAsc: "路径 A→Z",
      selectRecommended: "勾选推荐项",
      clearSelection: "清空选择",
      previewDelete: "预览待删除 ({count})",
      loading: "加载中...",
      explainTitle: "AI 文件用途说明",
      close: "关闭",
      folderPreviewTitle: "文件夹内容预览",
      previewTitle: "删除前预览与预检",
      previewDescription: "已按「先文件、后文件夹」排序；非空文件夹会展开展示内部文件且自动跳过删除。",
      back: "返回修改",
      continueDelete: "继续删除…",
      confirmTitle: "二次确认：永久删除",
      warning: "警告：",
      cancel: "取消",
      confirmPermanentDelete: "确认永久删除",
      resultTitle: "删除执行结果",
      done: "完成"
    },
    en: {
      title: "disk-web · Disk Cleanup Console",
      appTitle: "disk-web Disk Cleanup Console",
      loadingMeta: "Loading scan information...",
      adviceChecking: "AI advice: Checking",
      llmChecking: "LLM explanation: Checking",
      statTotal: "Total items",
      statPending: "Pending",
      statDeleted: "Deleted",
      statDeleteAdvice: "AI recommends delete",
      statSelected: "Selected / Estimated reclaim",
      searchPlaceholder: "Search paths or AI reasons...",
      filterType: "Filter by type",
      allTypes: "All types",
      typeFile: "File",
      typeFolder: "Folder",
      filterStatus: "Filter by status",
      pending: "Pending",
      allStatuses: "All statuses",
      deleted: "Deleted",
      filterAction: "Filter by AI advice",
      allActions: "All advice",
      actionDelete: "Recommend delete (delete)",
      actionReview: "Needs review (review)",
      actionKeep: "Recommend keep (keep)",
      notEvaluated: "Not evaluated",
      filterRisk: "Filter by risk",
      allRisks: "All risk levels",
      riskLow: "Low risk (low)",
      riskMedium: "Medium risk (medium)",
      riskHigh: "High risk (high)",
      noRisk: "No risk label",
      sortBy: "Sort",
      sortSizeDesc: "Size ↓",
      sortSizeAsc: "Size ↑",
      sortRiskDesc: "Risk ↓",
      sortPathAsc: "Path A→Z",
      selectRecommended: "Select recommended",
      selectRecommendedTitle: "Select delete + low-risk items that are not protected in the current filtered results",
      clearSelection: "Clear selection",
      previewDelete: "Preview deletion ({count})",
      columnType: "Type",
      columnPath: "File / Folder Path",
      columnSize: "Size",
      columnAdvice: "AI Advice",
      columnRisk: "Risk",
      columnReason: "Reason",
      columnActions: "Actions",
      selectAllTitle: "Select all eligible items in the current list",
      loading: "Loading...",
      explainTitle: "AI File Explanation",
      close: "Close",
      explainHint: 'Click "AI Explanation" on any list item to view its analysis.',
      explainCacheHint: "Results are cached in memory only and do not modify advice.json",
      reanalyze: "Refresh analysis",
      folderPreviewTitle: "Folder Contents",
      previewTitle: "Deletion Preview and Safety Check",
      previewDescription: "Sorted files before folders; non-empty folders are expanded and automatically skipped.",
      back: "Back",
      continueDelete: "Continue deletion…",
      confirmTitle: "Final Confirmation: Permanent Deletion",
      warning: "Warning:",
      permanentWarning: "This calls ",
      permanent: "permanent deletion",
      permanentWarningEnd: " directly via os.Remove, bypassing the system recycle bin. Deleted files cannot be recovered.",
      highRiskConfirmation: "The selection contains high-risk (high) or keep (keep) items. I confirm that these items should be permanently deleted.",
      cancel: "Cancel",
      confirmPermanentDelete: "Confirm permanent deletion",
      resultTitle: "Deletion Results",
      done: "Done",
      metaScan: "Scan file",
      metaAdvice: "Advice file",
      adviceLoaded: "AI advice: Loaded",
      adviceNotLoaded: "AI advice: Not loaded",
      llmWithModel: "LLM explanation",
      llmNotConfigured: "LLM explanation: Not configured",
      itemCount: "{count} items",
      noRecords: "No records match the current filters",
      protected: "Protected/Keep",
      notEvaluatedBadge: "Not evaluated",
      actionDeleteBadge: "Recommend delete",
      actionReviewBadge: "Needs review",
      actionKeepBadge: "Recommend keep",
      folder: "Folder",
      file: "File",
      deletedBadge: "Deleted",
      viewContents: "View Contents",
      aiExplanation: "AI Explanation",
      analyzing: "Analyzing",
      fromCache: "From memory cache",
      freshAnalysis: "Fresh analysis",
      protectionRules: "Protection rule:",
      recommendation: "Recommendation",
      path: "Path",
      purpose: "Purpose",
      noDescription: "No description",
      deletionImpact: "Deletion impact",
      model: "Model",
      time: "Time",
      analysisFailed: "Analysis failed",
      folderEmpty: "This folder is empty.",
      folderEntries: "entries",
      showFirst: "Showing the first",
      readingFolder: "Reading folder contents...",
      readFailed: "Read failed",
      previewFailed: "Preview failed",
      selectedSummary: "Selected",
      files: "files",
      folders: "folders",
      readyDelete: "Ready to delete",
      noLongerExists: "No longer exists",
      nonEmptySkipped: "Non-empty, skipped",
      estimatedReclaim: "Estimated reclaim",
      statusReady: "Ready to delete",
      statusMissing: "No longer exists (will be marked deleted)",
      statusNonEmpty: "Non-empty folder (skipped)",
      statusProtected: "Protected path (blocked)",
      statusSymlink: "Symlink (blocked)",
      statusAlreadyDeleted: "Marked deleted",
      statusError: "Check failed",
      folderContains: "This folder contains {count} items (delete its contents before deleting the empty folder):",
      permanentSummary: "This will permanently delete <strong>{ready}</strong> items and mark <strong>{missing}</strong> missing items; estimated reclaim: <strong class=\"text-red\">{size}</strong>.",
      skipNote: "Note: the following items will be skipped during execution:",
      nonEmptyFolders: "{count} non-empty folders",
      protectedPaths: "{count} protected paths",
      deletedSuccess: "Deleted successfully",
      markedMissing: "Marked missing",
      skipped: "Skipped",
      failed: "Failed",
      writebackWarning: "Warning: failed to write back to scan.txt",
      deletionFailed: "Deletion failed",
      selectedRecommended: "Selected {count} low-risk recommended deletion items",
      noSelectableRecommended: "No low-risk recommended items can be selected in the current list",
      initFailed: "Initialization failed",
      highRiskLow: "Low",
      highRiskMedium: "Medium",
      highRiskHigh: "High"
    },
  };
  let lang = "zh";
  const t = (key, vars = {}) => {
    let text = translations[lang]?.[key] ?? key;
    for (const [name, value] of Object.entries(vars)) {
      text = text.replaceAll(`{${name}}`, String(value));
    }
    return text;
  };
  const setLang = (value) => {
    lang = value === "en" ? "en" : "zh";
  };
  function applyStaticTranslations() {
    if (lang !== "en") return;
    document.documentElement.lang = "en";
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      node.textContent = t(node.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
      node.placeholder = t(node.dataset.i18nPlaceholder);
    });
    document.querySelectorAll("[data-i18n-title]").forEach((node) => {
      node.title = t(node.dataset.i18nTitle);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((node) => {
      node.setAttribute("aria-label", t(node.dataset.i18nAria));
    });
  }

  const state = {
    meta: null,
    items: [],
    itemMap: new Map(),
    selected: new Set(),
    lastPreview: null,
    currentExplainPath: null,
  };

  const el = (id) => document.getElementById(id);

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatSize(bytes) {
    const b = Math.max(0, Number(bytes) || 0);
    const units = ["TB", "GB", "MB", "KB"];
    const caps = [1024 ** 4, 1024 ** 3, 1024 ** 2, 1024];
    for (let i = 0; i < units.length; i++) {
      if (b >= caps[i]) {
        const val = (b / caps[i]).toFixed(2).replace(/\.?0+$/, "");
        return `${val}${units[i]}`;
      }
    }
    return `${Math.round(b)}B`;
  }

  let toastTimer = null;
  function showToast(msg) {
    const t = el("toast");
    t.textContent = msg;
    t.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.add("hidden"), 2800);
  }

  async function apiGet(url) {
    const res = await fetch(url, { credentials: "same-origin" });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
    return data;
  }

  async function apiPost(url, body) {
    const headers = { "Content-Type": "application/json" };
    if (state.meta?.csrfToken) {
      headers["X-Disk-Web-Token"] = state.meta.csrfToken;
    }
    const res = await fetch(url, {
      method: "POST",
      credentials: "same-origin",
      headers,
      body: JSON.stringify(body),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
    return data;
  }

  function renderMeta() {
    const m = state.meta;
    if (!m) return;
    el("metaInfo").textContent = `${lang === "en" ? "Scan file" : "扫描文件"}：${m.scanPath}${m.adviceLoaded ? ` · ${lang === "en" ? "Advice file" : "建议文件"}：${m.advicePath}` : ""}`;
    const ab = el("adviceBadge");
    if (m.adviceLoaded) {
      ab.textContent = lang === "en" ? "AI advice: Loaded" : "AI 建议：已加载";
      ab.className = "pill ok";
    } else {
      ab.textContent = lang === "en" ? "AI advice: Not loaded" : "AI 建议：未加载";
      ab.className = "pill warn";
    }
    const lb = el("llmBadge");
    if (m.llmEnabled) {
      lb.textContent = `${lang === "en" ? "LLM explanation" : "LLM 说明"}：${m.llmModel}`;
      lb.className = "pill ok";
    } else {
      lb.textContent = lang === "en" ? "LLM explanation: Not configured" : "LLM 说明：未配置";
      lb.className = "pill warn";
    }
  }

  function renderStats(stats) {
    if (stats) {
      el("statTotal").textContent = stats.total;
      el("statPending").textContent = stats.pending;
      el("statDeleted").textContent = stats.deleted;
      el("statDeleteAdvice").textContent = stats.deleteAdvice;
    }
    updateSelectionStats();
  }

  function updateSelectionStats() {
    let count = 0;
    let fileBytes = 0;
    for (const p of state.selected) {
      const it = state.itemMap.get(p);
      if (!it || it.deleted || it.protected) continue;
      count++;
      if (it.type === "File") {
        fileBytes += it.sizeBytes || 0;
      }
    }
    el("statSelected").textContent = `${count}${lang === "en" ? " items" : " 项"} · ${formatSize(fileBytes)}`;
    const btn = el("btnPreviewDelete");
    btn.textContent = lang === "en" ? `Preview deletion (${count})` : `预览待删除 (${count})`;
    btn.disabled = count === 0;
  }

  function actionBadge(item) {
    if (item.protected) return `<span class="badge badge-protected">${lang === "en" ? "Protected/Keep" : "保护/保留"}</span>`;
    if (!item.action) return `<span class="badge badge-none">${lang === "en" ? "Not evaluated" : "未评估"}</span>`;
    const map = lang === "en"
      ? { delete: "Recommend delete", review: "Needs review", keep: "Recommend keep" }
      : { delete: "建议删除", review: "需复核", keep: "建议保留" };
    return `<span class="badge badge-${escapeHtml(item.action)}">${escapeHtml(map[item.action] || item.action)}</span>`;
  }

  function riskBadge(risk) {
    if (!risk) return `<span class="badge badge-none">-</span>`;
    const map = lang === "en"
      ? { low: "Low", medium: "Medium", high: "High" }
      : { low: "低", medium: "中", high: "高" };
    return `<span class="badge badge-${escapeHtml(risk)}">${escapeHtml(map[risk] || risk)}</span>`;
  }

  function renderItems() {
    const tbody = el("itemsBody");
    if (state.items.length === 0) {
      tbody.innerHTML = `<tr><td colspan="8" class="empty-cell">${lang === "en" ? "No records match the current filters" : "没有符合筛选条件的记录"}</td></tr>`;
      el("checkAllVisible").checked = false;
      return;
    }

    tbody.innerHTML = state.items.map((it) => {
      const disabled = it.deleted || it.protected;
      const checked = state.selected.has(it.path) && !disabled;
      const rowCls = [
        it.deleted ? "row-deleted" : "",
        it.protected ? "row-protected" : "",
      ].filter(Boolean).join(" ");
      const typeLabel = it.type === "Folder"
        ? `<span class="badge badge-folder">${lang === "en" ? "Folder" : "文件夹"}</span>`
        : `<span class="badge badge-file">${lang === "en" ? "File" : "文件"}</span>`;
      const statusTag = it.deleted ? ` <span class="badge badge-deleted">${lang === "en" ? "Deleted" : "已删除"}</span>` : "";
      const folderBtn = it.type === "Folder" && !it.deleted
        ? `<button class="btn btn-ghost btn-sm btn-view-folder" data-path="${escapeHtml(it.path)}">${lang === "en" ? "View Contents" : "查看内容"}</button>`
        : "";
      const explainBtn = `<button class="btn btn-ghost btn-sm btn-explain" data-path="${escapeHtml(it.path)}">${lang === "en" ? "AI Explanation" : "AI 说明"}</button>`;
      return `
        <tr class="${rowCls}">
          <td class="col-check">
            <input type="checkbox" class="row-check" data-path="${escapeHtml(it.path)}" ${checked ? "checked" : ""} ${disabled ? "disabled" : ""} />
          </td>
          <td class="col-type">${typeLabel}</td>
          <td>
            <div class="item-name">${escapeHtml(it.name)}${statusTag}</div>
            <div class="item-path mono">${escapeHtml(it.path)}</div>
          </td>
          <td class="col-size mono">${escapeHtml(it.sizeText)}</td>
          <td class="col-advice">${actionBadge(it)}</td>
          <td class="col-risk">${riskBadge(it.risk)}</td>
          <td class="col-reason small muted">${escapeHtml(it.reason || "-")}</td>
          <td class="col-ops"><div class="ops-group">${explainBtn}${folderBtn}</div></td>
        </tr>
      `;
    }).join("");

    syncCheckAllVisible();
  }

  function syncCheckAllVisible() {
    const selectable = state.items.filter((it) => !it.deleted && !it.protected);
    const allChecked = selectable.length > 0 && selectable.every((it) => state.selected.has(it.path));
    el("checkAllVisible").checked = allChecked;
  }

  async function loadItems() {
    const [sort, order] = el("sortSelect").value.split(":");
    const params = new URLSearchParams({
      type: el("typeFilter").value,
      status: el("statusFilter").value,
      action: el("actionFilter").value,
      risk: el("riskFilter").value,
      q: el("searchInput").value.trim(),
      sort,
      order,
    });
    const data = await apiGet(`/api/items?${params.toString()}`);
    state.items = data.items || [];
    for (const it of state.items) {
      state.itemMap.set(it.path, it);
      if (it.deleted || it.protected) {
        state.selected.delete(it.path);
      }
    }
    renderItems();
    renderStats(data.stats);
  }

  async function openExplain(path, force = false) {
    state.currentExplainPath = path;
    el("explainBackdrop").classList.remove("hidden");
    el("explainDrawer").classList.remove("hidden");
    el("explainBody").innerHTML = `<p class="muted">${lang === "en" ? "Analyzing" : "正在分析"} <span class="mono">${escapeHtml(path)}</span> ...</p>`;
    try {
      const exp = await apiPost("/api/explain", { path, force });
      const cacheTag = exp.cached
        ? `<span class="badge badge-none">${lang === "en" ? "From memory cache" : "来自内存缓存"}</span>`
        : `<span class="badge badge-delete">${lang === "en" ? "Fresh analysis" : "本次分析"}</span>`;
      const protBlock = exp.protected
        ? `<div class="warning-box"><strong>${lang === "en" ? "Protection rule:" : "保护规则："}</strong>${escapeHtml(exp.protectedReason)}</div>`
        : "";
      el("explainBody").innerHTML = `
        <div class="explain-card">
          ${protBlock}
          <div class="preview-item-meta">
            ${cacheTag}
            <span class="badge badge-${escapeHtml(exp.action)}">${lang === "en" ? "Recommendation:" : "建议：" }${escapeHtml(exp.action)}</span>
            ${riskBadge(exp.risk)}
            ${exp.category ? `<span class="badge badge-file">${escapeHtml(exp.category)}</span>` : ""}
          </div>
          <div class="explain-section">
            <div class="explain-section-title">${lang === "en" ? "Path" : "路径"}</div>
            <div class="mono small" style="word-break:break-all">${escapeHtml(exp.path)}</div>
          </div>
          <div class="explain-section">
            <div class="explain-section-title">${lang === "en" ? "Purpose" : "用途说明"}</div>
            <div>${escapeHtml(exp.summary || (lang === "en" ? "No description" : "暂无说明"))}</div>
          </div>
          <div class="explain-section">
            <div class="explain-section-title">${lang === "en" ? "Deletion impact" : "删除影响"}</div>
            <div>${escapeHtml(exp.impact || (lang === "en" ? "No description" : "暂无说明"))}</div>
          </div>
          <div class="small muted">${lang === "en" ? "Model" : "模型"}：${escapeHtml(exp.model || "-")} · ${lang === "en" ? "Time" : "时间"}：${escapeHtml(exp.createdAt || "-")}</div>
        </div>
      `;
    } catch (err) {
      el("explainBody").innerHTML = `<div class="result-error">${lang === "en" ? "Analysis failed" : "分析失败"}：${escapeHtml(err.message)}</div>`;
    }
  }

  function closeExplain() {
    el("explainBackdrop").classList.add("hidden");
    el("explainDrawer").classList.add("hidden");
  }

  function renderFolderEntriesTable(contents) {
    if (!contents || !contents.entries || contents.entries.length === 0) {
      return `<p class="small muted">${lang === "en" ? "This folder is empty." : "该文件夹为空。"}</p>`;
    }
    const rows = contents.entries.map((entry) => `
      <tr>
        <td>${escapeHtml(entry.type)}</td>
        <td class="mono" style="word-break:break-all">${escapeHtml(entry.name)}</td>
        <td class="col-size mono">${escapeHtml(entry.sizeText || "-")}</td>
      </tr>
    `).join("");
    const truncNote = contents.truncated
      ? `<p class="small muted" style="margin:6px 0 0">${lang === "en" ? `Total ${contents.totalCount} items; showing the first ${contents.entries.length}.` : `共 ${contents.totalCount} 项，仅显示前 ${contents.entries.length} 项。`}</p>`
      : `<p class="small muted" style="margin:6px 0 0">${lang === "en" ? `Total ${contents.totalCount} items.` : `共 ${contents.totalCount} 项。`}</p>`;
    return `
      <table class="child-table">
        <thead><tr><th style="width:76px">${lang === "en" ? "Type" : "类型"}</th><th>${lang === "en" ? "Name" : "名称"}</th><th class="col-size">${lang === "en" ? "Size" : "大小"}</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
      ${truncNote}
    `;
  }

  async function openFolderModal(path) {
    el("folderModal").classList.remove("hidden");
    el("folderModalPath").textContent = path;
    el("folderModalBody").innerHTML = `<p class="muted">${lang === "en" ? "Reading folder contents..." : "正在读取文件夹内容..."}</p>`;
    try {
      const contents = await apiGet(`/api/folder-contents?path=${encodeURIComponent(path)}`);
      el("folderModalBody").innerHTML = renderFolderEntriesTable(contents);
    } catch (err) {
      el("folderModalBody").innerHTML = `<div class="result-error">${lang === "en" ? "Read failed" : "读取失败"}：${escapeHtml(err.message)}</div>`;
    }
  }

  function closeFolderModal() {
    el("folderModal").classList.add("hidden");
  }

  async function openPreviewModal() {
    const paths = Array.from(state.selected);
    if (paths.length === 0) return;
    try {
      const data = await apiPost("/api/delete/preview", { paths });
      state.lastPreview = data;
      const s = data.summary;
      el("previewStats").innerHTML = `
        <div class="preview-chip">${lang === "en" ? "Selected" : "共选"} <strong>${s.total}</strong> ${lang === "en" ? `items (files ${s.fileCount} / folders ${s.folderCount})` : `项（文件 ${s.fileCount} / 文件夹 ${s.folderCount}）`}</div>
        <div class="preview-chip">${lang === "en" ? "Ready to delete" : "可删除"} <strong>${s.readyCount}</strong> ${lang === "en" ? "items" : "项"}</div>
        <div class="preview-chip">${lang === "en" ? "No longer exists" : "已不存在"} <strong>${s.missingCount}</strong> ${lang === "en" ? "items" : "项"}</div>
        <div class="preview-chip">${lang === "en" ? "Non-empty, skipped" : "非空跳过"} <strong>${s.nonEmptyCount}</strong> ${lang === "en" ? "items" : "项"}</div>
        <div class="preview-chip">${lang === "en" ? "Estimated reclaim" : "预计释放"} <strong class="text-red">${escapeHtml(s.reclaimSizeText)}</strong></div>
      `;

      const statusLabel = {
        ready: lang === "en" ? "Ready to delete" : "可删除",
        missing: lang === "en" ? "No longer exists (will be marked deleted)" : "已不存在（将标记 deleted）",
        non_empty: lang === "en" ? "Non-empty folder (skipped)" : "非空文件夹（跳过）",
        protected: lang === "en" ? "Protected path (blocked)" : "保护路径（拦截）",
        symlink: lang === "en" ? "Symlink (blocked)" : "符号链接（拦截）",
        already_deleted: lang === "en" ? "Marked deleted" : "已标记删除",
        error: lang === "en" ? "Check failed" : "检查失败",
      };

      el("previewList").innerHTML = data.orderedItems.map((it) => {
        const statusCls = it.status === "ready" ? "badge-ready"
          : (it.status === "missing" ? "badge-missing"
            : (it.status === "non_empty" ? "badge-non_empty" : "badge-blocked"));
        const folderBlock = it.status === "non_empty" && it.folderContents
          ? `
            <div class="folder-contents-box">
              <div class="folder-contents-title">${lang === "en" ? `This folder contains ${it.childrenCount} items (delete its contents before deleting the empty folder):` : `该文件夹包含 ${it.childrenCount} 个子项（请先删除内部文件后再删除空文件夹）：`}</div>
              ${renderFolderEntriesTable(it.folderContents)}
            </div>
          `
          : "";
        return `
          <div class="preview-item">
            <div class="preview-item-head">
              <div>
                <div class="item-name">${escapeHtml(it.name)}</div>
                <div class="item-path mono">${escapeHtml(it.path)}</div>
              </div>
              <div class="preview-item-meta">
                <span class="mono small">${escapeHtml(it.sizeText)}</span>
                <span class="badge ${it.type === "Folder" ? "badge-folder" : "badge-file"}">${it.type === "Folder" ? (lang === "en" ? "Folder" : "文件夹") : (lang === "en" ? "File" : "文件")}</span>
                ${it.risk ? riskBadge(it.risk) : ""}
                <span class="badge ${statusCls}">${escapeHtml(statusLabel[it.status] || it.status)}</span>
              </div>
            </div>
            <div class="small muted" style="margin-top:4px">${escapeHtml(it.statusMessage)}</div>
            ${folderBlock}
          </div>
        `;
      }).join("");

      const proceedBtn = el("btnProceedConfirm");
      proceedBtn.disabled = s.readyCount === 0 && s.missingCount === 0;
      el("previewModal").classList.remove("hidden");
    } catch (err) {
      showToast(`${lang === "en" ? "Preview failed" : "预览失败"}：${err.message}`);
    }
  }

  function openConfirmModal() {
    if (!state.lastPreview) return;
    const s = state.lastPreview.summary;
    const hasHighRisk = state.lastPreview.orderedItems.some(
      (it) => it.status === "ready" && it.highRisk
    );
    el("confirmSummaryText").innerHTML =
      lang === "en"
        ? `This will permanently delete <strong>${s.readyCount}</strong> items and mark <strong>${s.missingCount}</strong> missing items; estimated reclaim: <strong class="text-red">${escapeHtml(s.reclaimSizeText)}</strong>.`
        : `即将永久删除 <strong>${s.readyCount}</strong> 项，并标记 <strong>${s.missingCount}</strong> 项已不存在记录；预计释放 <strong class="text-red">${escapeHtml(s.reclaimSizeText)}</strong>。`;
    const skipParts = [];
    if (s.nonEmptyCount > 0) skipParts.push(lang === "en" ? `${s.nonEmptyCount} non-empty folders` : `${s.nonEmptyCount} 个非空文件夹`);
    if (s.protectedCount > 0) skipParts.push(lang === "en" ? `${s.protectedCount} protected paths` : `${s.protectedCount} 个保护路径`);
    el("confirmSkipNote").textContent = skipParts.length > 0
      ? `${lang === "en" ? "Note: the following items will be skipped during execution:" : "注：以下项目将在执行时自动跳过："}${skipParts.join(lang === "en" ? ", " : "、")}。`
      : "";

    const wrap = el("highRiskConfirmWrap");
    const cb = el("highRiskCheckbox");
    cb.checked = false;
    if (hasHighRisk) {
      wrap.classList.remove("hidden");
      el("btnExecuteDelete").disabled = true;
    } else {
      wrap.classList.add("hidden");
      el("btnExecuteDelete").disabled = false;
    }

    el("previewModal").classList.add("hidden");
    el("confirmModal").classList.remove("hidden");
  }

  async function executeDelete() {
    if (!state.lastPreview) return;
    const paths = state.lastPreview.orderedItems.map((it) => it.path);
    const confirmHighRisk = el("highRiskCheckbox").checked;
    el("btnExecuteDelete").disabled = true;
    try {
      const data = await apiPost("/api/delete", { paths, confirmHighRisk });
      el("confirmModal").classList.add("hidden");

      const s = data.summary;
      el("resultStats").innerHTML = `
        <div class="preview-chip">${lang === "en" ? "Deleted successfully" : "删除成功"} <strong class="text-green">${s.deleted}</strong> ${lang === "en" ? "items" : "项"}</div>
        <div class="preview-chip">${lang === "en" ? "Marked missing" : "已不存在标记"} <strong>${s.markedMissing}</strong> ${lang === "en" ? "items" : "项"}</div>
        <div class="preview-chip">${lang === "en" ? "Skipped" : "跳过"} <strong>${s.skipped}</strong> ${lang === "en" ? "items" : "项"}</div>
        <div class="preview-chip">${lang === "en" ? "Failed" : "失败"} <strong class="text-red">${s.failed}</strong> ${lang === "en" ? "items" : "项"}</div>
      `;

      const errBox = el("resultWritebackErr");
      if (data.writebackErr) {
        errBox.textContent = `${lang === "en" ? "Warning: failed to write back to scan.txt" : "警告：scan.txt 回写失败"}：${data.writebackErr}`;
        errBox.classList.remove("hidden");
      } else {
        errBox.classList.add("hidden");
      }

      const labelMap = {
        deleted: [lang === "en" ? "Deleted" : "已删除", "badge-ready"],
        marked_missing: [lang === "en" ? "Marked missing" : "已标记不存在", "badge-missing"],
        skipped: [lang === "en" ? "Skipped" : "已跳过", "badge-none"],
        failed: [lang === "en" ? "Failed" : "失败", "badge-blocked"],
      };
      el("resultList").innerHTML = data.results.map((r) => {
        const [lbl, cls] = labelMap[r.status] || [r.status, "badge-none"];
        return `
          <div class="result-item">
            <div class="preview-item-head">
              <div class="mono small" style="word-break:break-all">${escapeHtml(r.path)}</div>
              <span class="badge ${cls}">${lbl}</span>
            </div>
            <div class="small muted" style="margin-top:4px">${escapeHtml(r.message)}</div>
          </div>
        `;
      }).join("");

      state.selected.clear();
      state.lastPreview = null;
      await loadItems();
      el("resultModal").classList.remove("hidden");
    } catch (err) {
      el("btnExecuteDelete").disabled = false;
      showToast(`${lang === "en" ? "Deletion failed" : "删除失败"}：${err.message}`);
    }
  }

  function bindEvents() {
    let searchTimer = null;
    el("searchInput").addEventListener("input", () => {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => loadItems().catch((e) => showToast(e.message)), 200);
    });
    ["typeFilter", "statusFilter", "actionFilter", "riskFilter", "sortSelect"].forEach((id) => {
      el(id).addEventListener("change", () => loadItems().catch((e) => showToast(e.message)));
    });

    el("itemsBody").addEventListener("change", (ev) => {
      const target = ev.target;
      if (!target.classList.contains("row-check")) return;
      const p = target.dataset.path;
      if (target.checked) state.selected.add(p);
      else state.selected.delete(p);
      updateSelectionStats();
      syncCheckAllVisible();
    });

    el("itemsBody").addEventListener("click", (ev) => {
      const explainBtn = ev.target.closest(".btn-explain");
      if (explainBtn) {
        openExplain(explainBtn.dataset.path, false);
        return;
      }
      const folderBtn = ev.target.closest(".btn-view-folder");
      if (folderBtn) {
        openFolderModal(folderBtn.dataset.path);
      }
    });

    el("checkAllVisible").addEventListener("change", (ev) => {
      const checked = ev.target.checked;
      for (const it of state.items) {
        if (it.deleted || it.protected) continue;
        if (checked) state.selected.add(it.path);
        else state.selected.delete(it.path);
      }
      renderItems();
      updateSelectionStats();
    });

    el("btnSelectRecommended").addEventListener("click", () => {
      let added = 0;
      for (const it of state.items) {
        if (!it.deleted && !it.protected && it.action === "delete" && it.risk === "low") {
          state.selected.add(it.path);
          added++;
        }
      }
      renderItems();
      updateSelectionStats();
      showToast(added > 0
        ? (lang === "en" ? `Selected ${added} low-risk recommended deletion items` : `已勾选 ${added} 个低风险推荐删除项`)
        : (lang === "en" ? "No low-risk recommended items can be selected in the current list" : "当前列表没有可勾选的低风险推荐项"));
    });

    el("btnClearSelection").addEventListener("click", () => {
      state.selected.clear();
      renderItems();
      updateSelectionStats();
    });

    el("btnPreviewDelete").addEventListener("click", openPreviewModal);
    el("btnCloseExplain").addEventListener("click", closeExplain);
    el("explainBackdrop").addEventListener("click", closeExplain);
    el("btnRefreshExplain").addEventListener("click", () => {
      if (state.currentExplainPath) openExplain(state.currentExplainPath, true);
    });

    el("btnCloseFolderModal").addEventListener("click", closeFolderModal);
    el("btnFolderModalDone").addEventListener("click", closeFolderModal);

    el("btnClosePreview").addEventListener("click", () => el("previewModal").classList.add("hidden"));
    el("btnCancelPreview").addEventListener("click", () => el("previewModal").classList.add("hidden"));
    el("btnProceedConfirm").addEventListener("click", openConfirmModal);

    el("highRiskCheckbox").addEventListener("change", (ev) => {
      el("btnExecuteDelete").disabled = !ev.target.checked;
    });
    el("btnCloseConfirm").addEventListener("click", () => el("confirmModal").classList.add("hidden"));
    el("btnCancelConfirm").addEventListener("click", () => el("confirmModal").classList.add("hidden"));
    el("btnExecuteDelete").addEventListener("click", executeDelete);

    el("btnCloseResult").addEventListener("click", () => el("resultModal").classList.add("hidden"));
    el("btnDoneResult").addEventListener("click", () => el("resultModal").classList.add("hidden"));
  }

  async function init() {
    bindEvents();
    try {
      state.meta = await apiGet("/api/meta");
      setLang(state.meta.lang);
      applyStaticTranslations();
      renderMeta();
      await loadItems();
    } catch (err) {
      el("itemsBody").innerHTML = `<tr><td colspan="8" class="empty-cell">${lang === "en" ? "Initialization failed" : "初始化失败"}：${escapeHtml(err.message)}</td></tr>`;
    }
  }

  init();
})();
