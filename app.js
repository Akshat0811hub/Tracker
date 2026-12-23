const STORAGE_KEY = "genai_agentic_tracker_v1";
const THEME_KEY = "genai_agentic_tracker_theme";

const SECTIONS = [
  {
    id: "roadmap",
    title: "Step-by-Step Study Roadmap",
    shortTitle: "Study Roadmap",
    description:
      "Actionable step-by-step execution plan — kya padhna hai, kaunsi videos/courses follow karni hain, aur har step par kya banana hai.",
    compact: false,
    roadmap: true,
    items: [
      {
        id: "road-1",
        stepLabel: "STEP 1",
        title: "STEP 1: PYTHON",
        study: "variables, loops, functions, lists/dicts, files, errors, OOP, APIs, Git",
        resources: [
          {
            label: "Video (Hindi) — CodeWithHarry Python Playlist",
            url: "https://www.youtube.com/playlist?list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg"
          },
          {
            label: "Git — YouTube: \"CodeWithHarry Git tutorial\"",
            url: "https://www.youtube.com/results?search_query=CodeWithHarry+Git+tutorial"
          }
        ],
        build: "to-do app, API se data laane wali script"
      },
      {
        id: "road-2",
        stepLabel: "STEP 2",
        title: "STEP 2: GENAI, LLM, PROMPTING, LANGCHAIN",
        study: "LLM kaise kaam karta hai, tokens, prompts, structured output, chains",
        resources: [
          {
            label: "Course — Microsoft Generative AI for Beginners",
            url: "https://github.com/microsoft/generative-ai-for-beginners"
          },
          {
            label: "Video (Hindi) — CampusX \"Generative AI using LangChain\" playlist",
            url: "https://www.youtube.com/results?search_query=CampusX+Generative+AI+using+LangChain+playlist"
          }
        ],
        build: "chatbot"
      },
      {
        id: "road-3",
        stepLabel: "STEP 3",
        title: "STEP 3: RAG AUR MULTIMODAL",
        study: "chunking, embeddings, vector database, retrieval, evaluation, image/PDF input",
        resources: [
          {
            label: "Video — freeCodeCamp Production RAG with LangChain & Vector DBs",
            url: "https://www.freecodecamp.org/news/production-rag-with-langchain-vector-databases/"
          }
        ],
        build: "HR Assistant, financial report RAG"
      },
      {
        id: "road-4",
        stepLabel: "STEP 4",
        title: "STEP 4: AGENTS AUR MULTI-AGENT",
        study: "tool calling, memory, LangGraph, human approval, multi-agent patterns",
        resources: [
          {
            label: "Video (Hindi) — Agents & LangGraph Playlist",
            url: "https://www.youtube.com/playlist?list=PLKnIA16_RmvYsvB8qkUQuJmJNuiCUJFPL"
          },
          {
            label: "Course — Microsoft AI Agents for Beginners",
            url: "https://microsoft.github.io/ai-agents-for-beginners"
          }
        ],
        build: "router-retriever, banking multi-agent, stock market assistant"
      },
      {
        id: "road-5",
        stepLabel: "STEP 5",
        title: "STEP 5: MCP",
        study: "host, client, server, tools, resources",
        resources: [
          {
            label: "Course — Hugging Face MCP Course",
            url: "https://huggingface.co/learn/mcp-course/en/unit0/introduction"
          },
          {
            label: "Video — freeCodeCamp RAG & MCP Fundamentals",
            url: "https://www.freecodecamp.org/news/learn-rag-and-mcp-fundamentals/"
          }
        ],
        build: "apna MCP server, AI workflow planner"
      },
      {
        id: "road-6",
        stepLabel: "STEP 6",
        title: "STEP 6: DEPLOY, MONITOR, RESPONSIBLE AI",
        study: "FastAPI, Docker, logging, evals, cost, guardrails, privacy, bias",
        resources: [
          {
            label: "FastAPI Tutorial",
            url: "https://fastapi.tiangolo.com/tutorial/"
          },
          {
            label: "Docker + FastAPI Practice (HF Spaces)",
            url: "https://huggingface.co/docs/hub/spaces-sdks-docker-first-demo"
          },
          {
            label: "Docker Basics — docs.docker.com \"Get started\"",
            url: "https://docs.docker.com/get-started/"
          },
          {
            label: "Monitoring — LangSmith Docs",
            url: "https://docs.smith.langchain.com/"
          }
        ],
        build: "ek project online deploy karo"
      },
      {
        id: "road-7",
        stepLabel: "STEP 7",
        title: "STEP 7: AZURE",
        study: "AI-901 pehle, phir AI-103",
        resources: [
          {
            label: "Microsoft Learn — Azure AI Fundamentals",
            url: "https://learn.microsoft.com/en-us/credentials/certifications/azure-ai-fundamentals/"
          }
        ],
        build: "Azure par ek chhota agent"
      },
      {
        id: "road-8",
        stepLabel: "END",
        title: "END: PORTFOLIO",
        study: "Har project ka GitHub README aur demo video banao",
        resources: [],
        build: "Baaki projects: LinkedIn content automation, Smart insurance assistant + GitHub README & demo video"
      }
    ]
  },
  {
    id: "modules",
    title: "Core Curriculum Modules",
    shortTitle: "Core Modules",
    description:
      "End-to-end learning path from Python foundations and RAG to MCP, autonomous multi-agent workflows, Azure AI, and responsible production deployment.",
    compact: false,
    items: [
      { id: "mod-1", title: "Python programming for Generative & agentic workflow" },
      { id: "mod-2", title: "Foundation of Generative & Agentic AI" },
      { id: "mod-3", title: "Build Intelligent AI Application with RAG & Multimodel AI" },
      { id: "mod-4", title: "Connect AI systems with MCP & AI Frameworks" },
      { id: "mod-5", title: "Engineer Autonomous AI agents & Multi agent workflows" },
      { id: "mod-6", title: "Build, Deploy & Monitor Production Ready LLM Applications" },
      { id: "mod-7", title: "Azure AI Fundamentals:- Generative AI" },
      { id: "mod-8", title: "Developing AI agents on Azure" },
      { id: "mod-9", title: "Shipping production ready AI products Responsibly" },
      { id: "mod-10", title: "Portfolio project in GenAI and Agentic AI" }
    ]
  },
  {
    id: "skills",
    title: "16+ Skills Covered",
    shortTitle: "16+ Skills",
    description:
      "Core technical, architectural, and governance competencies covered across the GenAI & Agentic AI program.",
    compact: true,
    items: [
      { id: "skill-1", title: "Generative AI" },
      { id: "skill-2", title: "Large Language Models (LLMs)" },
      { id: "skill-3", title: "LLM Application Development" },
      { id: "skill-4", title: "Retrieval-Augmented Generation (RAG)" },
      { id: "skill-5", title: "Prompt Engineering" },
      { id: "skill-6", title: "Multimodal AI" },
      { id: "skill-7", title: "Agentic AI" },
      { id: "skill-8", title: "Autonomous AI Systems" },
      { id: "skill-9", title: "Multi-Agent System Design" },
      { id: "skill-10", title: "LLM Operations (LLMOps)" },
      { id: "skill-11", title: "LLM Deployment" },
      { id: "skill-12", title: "AI Workflow Automation" },
      { id: "skill-13", title: "AI Orchestration" },
      { id: "skill-14", title: "Model Context Protocol (MCP)" },
      { id: "skill-15", title: "Enterprise AI Integrations" },
      { id: "skill-16", title: "Production-Ready AI Deployment" },
      { id: "skill-17", title: "AI Product Development" },
      { id: "skill-18", title: "AI Governance" }
    ]
  },
  {
    id: "projects",
    title: "Build a Job-Ready AI Portfolio",
    shortTitle: "Portfolio Projects",
    description:
      "Industry-aligned portfolio projects. Attach your GitHub repository or live demo link to each project as you build it.",
    compact: false,
    items: [
      { id: "proj-1", title: "AI-Powered HR Assistant" },
      { id: "proj-2", title: "Agentic RAG Pipeline for Financial Report Analysis" },
      { id: "proj-3", title: "Multi-Agent Banking Operations System" },
      { id: "proj-4", title: "AI-Powered LinkedIn Content Automation" },
      { id: "proj-5", title: "Smart Insurance Assistant" },
      { id: "proj-6", title: "AI Workflow Planner" },
      { id: "proj-7", title: "Stock Market AI Assistant" },
      { id: "proj-8", title: "Router-Retriever System with PDF & Web Search Tools" },
      { id: "proj-9", title: "Python-based AI Projects and more" }
    ]
  },
  {
    id: "studio",
    title: "AI Impact Studio",
    shortTitle: "AI Impact Studio",
    description:
      "Exclusive Simplilearn live workshop series going beyond the core curriculum with expert-led sessions on the latest advancements in AI.",
    compact: true,
    items: [
      { id: "studio-1", title: "Generative AI" },
      { id: "studio-2", title: "Agentic AI" },
      { id: "studio-3", title: "Automation" },
      { id: "studio-4", title: "Claude" },
      { id: "studio-5", title: "OpenClaw" },
      { id: "studio-6", title: "AI Development" },
      { id: "studio-7", title: "AI Deployment" },
      { id: "studio-8", title: "Business AI Innovation" },
      { id: "studio-9", title: "Emerging AI Trends" }
    ]
  }
];

const STATUS_META = {
  todo: { label: "Not Started", next: "in-progress", icon: "" },
  "in-progress": { label: "In Progress", next: "done", icon: "••" },
  done: { label: "Completed", next: "todo", icon: "✓" }
};

let progressState = loadState();
let activeSection = "all";
let searchQuery = "";
let statusFilter = "all";
let editingItemId = null;

// DOM references
const contentRoot = document.getElementById("contentRoot");
const categoryStatsEl = document.getElementById("categoryStats");
const overallPercentEl = document.getElementById("overallPercent");
const overallCountEl = document.getElementById("overallCount");
const overallBarEl = document.getElementById("overallBar");
const doneCountEl = document.getElementById("doneCount");
const inProgressCountEl = document.getElementById("inProgressCount");
const todoCountEl = document.getElementById("todoCount");
const searchInput = document.getElementById("searchInput");
const statusFilterEl = document.getElementById("statusFilter");
const sectionTabs = document.getElementById("sectionTabs");
const themeBtn = document.getElementById("themeBtn");
const exportBtn = document.getElementById("exportBtn");
const importInput = document.getElementById("importInput");
const resetBtn = document.getElementById("resetBtn");
const itemModal = document.getElementById("itemModal");
const itemForm = document.getElementById("itemForm");
const modalCategory = document.getElementById("modalCategory");
const modalTitle = document.getElementById("modalTitle");
const modalStatus = document.getElementById("modalStatus");
const modalLink = document.getElementById("modalLink");
const modalNotes = document.getElementById("modalNotes");
const closeModalBtn = document.getElementById("closeModalBtn");
const cancelModalBtn = document.getElementById("cancelModalBtn");
const toastEl = document.getElementById("toast");

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progressState));
}

function getItemRecord(id) {
  return progressState[id] || { status: "todo", notes: "", link: "" };
}

function setItemRecord(id, patch) {
  progressState[id] = { ...getItemRecord(id), ...patch };
  saveState();
}

function getAllItems() {
  return SECTIONS.flatMap((section) =>
    section.items.map((item) => ({ ...item, sectionId: section.id, sectionTitle: section.shortTitle }))
  );
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toastEl.classList.remove("show"), 2400);
}

function initTheme() {
  const saved = localStorage.getItem(THEME_KEY) || "dark";
  document.documentElement.setAttribute("data-theme", saved);
  themeBtn.textContent = saved === "dark" ? "Light" : "Dark";
}

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem(THEME_KEY, next);
  themeBtn.textContent = next === "dark" ? "Light" : "Dark";
}

function renderSummary() {
  const all = getAllItems();
  let done = 0;
  let inProgress = 0;

  for (const item of all) {
    const status = getItemRecord(item.id).status;
    if (status === "done") done++;
    else if (status === "in-progress") inProgress++;
  }

  const total = all.length;
  const todo = total - done - inProgress;
  const pct = total ? Math.round((done / total) * 100) : 0;

  overallPercentEl.textContent = `${pct}%`;
  overallCountEl.textContent = `${done} / ${total} completed`;
  overallBarEl.style.width = `${pct}%`;
  doneCountEl.textContent = String(done);
  inProgressCountEl.textContent = String(inProgress);
  todoCountEl.textContent = String(todo);

  categoryStatsEl.innerHTML = SECTIONS.map((section) => {
    const secDone = section.items.filter((i) => getItemRecord(i.id).status === "done").length;
    const secTotal = section.items.length;
    const secPct = secTotal ? Math.round((secDone / secTotal) * 100) : 0;

    return `
      <div class="stat-tile ${section.roadmap ? "span-2" : ""}" data-jump="${section.id}" role="button" tabindex="0">
        <div class="stat-tile-head">
          <span class="stat-tile-title">${escapeHtml(section.shortTitle)}</span>
          <span class="stat-tile-pct">${secPct}%</span>
        </div>
        <div class="stat-tile-sub">${secDone} of ${secTotal} completed</div>
        <div class="progress-track">
          <div class="progress-fill" style="width: ${secPct}%"></div>
        </div>
      </div>
    `;
  }).join("");
}

function renderSections() {
  const query = searchQuery.trim().toLowerCase();
  const visibleSections = activeSection === "all"
    ? SECTIONS
    : SECTIONS.filter((s) => s.id === activeSection);

  let renderedCount = 0;

  const html = visibleSections
    .map((section) => {
      const filteredItems = section.items.filter((item) => {
        const rec = getItemRecord(item.id);
        const matchesStatus = statusFilter === "all" || rec.status === statusFilter;
        const searchableText = [
          item.title,
          item.study || "",
          item.build || "",
          ...(item.resources || []).map((r) => r.label),
          rec.notes || ""
        ]
          .join(" ")
          .toLowerCase();
        const matchesQuery = !query || searchableText.includes(query);
        return matchesStatus && matchesQuery;
      });

      if (filteredItems.length === 0) return "";
      renderedCount += filteredItems.length;

      const secDone = section.items.filter((i) => getItemRecord(i.id).status === "done").length;

      const cardsHtml = filteredItems
        .map((item) => {
          const rec = getItemRecord(item.id);
          const meta = STATUS_META[rec.status] || STATUS_META.todo;
          const idx = section.items.findIndex((x) => x.id === item.id) + 1;
          const safeUrl = sanitizeUrl(rec.link);

          const roadmapHtml = section.roadmap
            ? `
              <div class="roadmap-details">
                ${
                  item.study
                    ? `<div class="roadmap-row">
                        <span class="roadmap-label">Padho</span>
                        <span class="roadmap-text">${escapeHtml(item.study)}</span>
                      </div>`
                    : ""
                }
                ${
                  item.resources && item.resources.length
                    ? `<div class="roadmap-row">
                        <span class="roadmap-label">Resources</span>
                        <div class="roadmap-links">
                          ${item.resources
                            .map(
                              (res) =>
                                `<a class="resource-pill" href="${escapeHtml(res.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(res.label)} ↗</a>`
                            )
                            .join("")}
                        </div>
                      </div>`
                    : ""
                }
                ${
                  item.build
                    ? `<div class="roadmap-row">
                        <span class="roadmap-label build">Banao</span>
                        <span class="roadmap-text">${escapeHtml(item.build)}</span>
                      </div>`
                    : ""
                }
              </div>
            `
            : "";

          return `
            <article class="item-card status-${rec.status}" data-id="${item.id}">
              <div>
                <div class="item-top">
                  <button
                    type="button"
                    class="check-btn"
                    data-action="toggle-done"
                    data-id="${item.id}"
                    aria-label="Toggle completion for ${escapeHtml(item.title)}"
                    title="Quick toggle completed"
                  >${meta.icon}</button>
                  <div class="item-title-wrap">
                    <div class="item-title">
                      ${
                        section.roadmap
                          ? escapeHtml(item.title)
                          : `<span class="item-index">${String(idx).padStart(2, "0")}</span>${escapeHtml(item.title)}`
                      }
                    </div>
                    ${
                      rec.notes
                        ? `<div class="item-note-preview">${escapeHtml(rec.notes)}</div>`
                        : ""
                    }
                  </div>
                </div>
                ${roadmapHtml}
              </div>

              <div class="item-footer">
                <button
                  type="button"
                  class="status-chip chip-${rec.status}"
                  data-action="cycle-status"
                  data-id="${item.id}"
                  title="Click to cycle status"
                >${meta.label}</button>

                <div class="item-actions">
                  ${
                    safeUrl
                      ? `<a class="mini-link" href="${escapeHtml(safeUrl)}" target="_blank" rel="noopener noreferrer">Link ↗</a>`
                      : ""
                  }
                  <button
                    type="button"
                    class="mini-link"
                    data-action="edit"
                    data-id="${item.id}"
                  >${rec.notes || safeUrl ? "Edit" : "+ Note"}</button>
                </div>
              </div>
            </article>
          `;
        })
        .join("");

      return `
        <section class="section-block" aria-label="${escapeHtml(section.title)}">
          <div class="section-header">
            <div>
              <h2>${escapeHtml(section.title)}</h2>
              <p class="section-desc">${escapeHtml(section.description)}</p>
            </div>
            <span class="section-badge">${secDone} / ${section.items.length} done</span>
          </div>
          <div class="items-list ${section.compact ? "compact" : ""} ${section.roadmap ? "roadmap-list" : ""}">
            ${cardsHtml}
          </div>
        </section>
      `;
    })
    .join("");

  if (renderedCount === 0) {
    contentRoot.innerHTML = `
      <div class="card empty-state">
        <p>No items match your current filter. Try clearing the search or status filter.</p>
      </div>
    `;
  } else {
    contentRoot.innerHTML = html;
  }
}

function render() {
  renderSummary();
  renderSections();
}

function setActiveSection(sectionId) {
  activeSection = sectionId;
  sectionTabs.querySelectorAll(".tab").forEach((btn) => {
    const isActive = btn.dataset.section === sectionId;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-selected", String(isActive));
  });
  renderSections();
}

function openItemModal(itemId) {
  const item = getAllItems().find((i) => i.id === itemId);
  if (!item) return;

  editingItemId = itemId;
  const rec = getItemRecord(itemId);
  modalCategory.textContent = item.sectionTitle;
  modalTitle.textContent = item.title;
  modalStatus.value = rec.status;
  modalLink.value = rec.link || "";
  modalNotes.value = rec.notes || "";
  itemModal.showModal();
}

function sanitizeUrl(url) {
  if (!url) return "";
  const trimmed = url.trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return "";
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Event Listeners
sectionTabs.addEventListener("click", (e) => {
  const tab = e.target.closest(".tab");
  if (!tab) return;
  setActiveSection(tab.dataset.section);
});

categoryStatsEl.addEventListener("click", (e) => {
  const tile = e.target.closest(".stat-tile");
  if (!tile) return;
  setActiveSection(tile.dataset.jump);
});

categoryStatsEl.addEventListener("keydown", (e) => {
  if (e.key !== "Enter" && e.key !== " ") return;
  const tile = e.target.closest(".stat-tile");
  if (!tile) return;
  e.preventDefault();
  setActiveSection(tile.dataset.jump);
});

searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderSections();
});

statusFilterEl.addEventListener("change", (e) => {
  statusFilter = e.target.value;
  renderSections();
});

contentRoot.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-action]");
  if (!btn) return;

  const { action, id } = btn.dataset;
  const rec = getItemRecord(id);

  if (action === "toggle-done") {
    const nextStatus = rec.status === "done" ? "todo" : "done";
    setItemRecord(id, { status: nextStatus });
    render();
  } else if (action === "cycle-status") {
    const nextStatus = (STATUS_META[rec.status] || STATUS_META.todo).next;
    setItemRecord(id, { status: nextStatus });
    render();
  } else if (action === "edit") {
    openItemModal(id);
  }
});

itemForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!editingItemId) return;

  const linkVal = modalLink.value.trim();
  if (linkVal && !sanitizeUrl(linkVal)) {
    showToast("Please enter a valid http:// or https:// URL");
    return;
  }

  setItemRecord(editingItemId, {
    status: modalStatus.value,
    link: linkVal,
    notes: modalNotes.value.trim()
  });

  itemModal.close();
  editingItemId = null;
  render();
  showToast("Saved item details");
});

closeModalBtn.addEventListener("click", () => itemModal.close());
cancelModalBtn.addEventListener("click", () => itemModal.close());
itemModal.addEventListener("click", (e) => {
  if (e.target === itemModal) itemModal.close();
});

themeBtn.addEventListener("click", toggleTheme);

exportBtn.addEventListener("click", () => {
  const payload = {
    exportedAt: new Date().toISOString(),
    progress: progressState
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "genai-agentic-tracker-backup.json";
  a.click();
  URL.revokeObjectURL(url);
  showToast("Progress exported as JSON");
});

importInput.addEventListener("change", (e) => {
  const file = e.target.files?.[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result));
      const imported = parsed.progress && typeof parsed.progress === "object" ? parsed.progress : parsed;
      if (!imported || typeof imported !== "object") throw new Error("Invalid format");
      progressState = imported;
      saveState();
      render();
      showToast("Progress imported successfully");
    } catch {
      showToast("Invalid backup JSON file");
    } finally {
      importInput.value = "";
    }
  };
  reader.readAsText(file);
});

resetBtn.addEventListener("click", () => {
  if (!confirm("Reset all progress, notes, and saved links?")) return;
  progressState = {};
  saveState();
  render();
  showToast("All progress reset");
});

initTheme();
render();
