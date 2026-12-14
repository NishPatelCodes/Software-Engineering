(() => {
  const REPO = "NishPatelCodes/Software-Engineering";
  const API = `https://api.github.com/repos/${REPO}/contents/notes`;
  const API_HEADERS = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  const ACCENTS = ["var(--chart-blue)", "var(--chart-orange)", "var(--chart-purple)", "var(--chart-green)"];
  const THEME_KEY = "comp2663:theme";
  const SVG_NS = "http://www.w3.org/2000/svg";

  // Lucide-style icon paths (24x24, stroke based).
  const ICONS = {
    plan: ["M8 2v4", "M16 2v4", "M3 10h18", "M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z", "m9 16 2 2 4-4"],
    intro: ["M12 7v14", "M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"],
    process: ["M6 3v12", "M18 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6z", "M6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6z", "M18 9a9 9 0 0 1-9 9"],
    agile: ["M21 12a9 9 0 1 1-3-6.7L21 8", "M21 3v5h-5", "m9 12 2 2 4-4"],
    requirements: ["M9 11l3 3L22 4", "M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"],
    design: ["M3 3h7v7H3z", "M14 3h7v7h-7z", "M14 14h7v7h-7z", "M3 14h7v7H3z"],
    testing: ["M10 2v7.31", "M14 9.3V2", "M8.5 2h7", "M14 9.3a6.5 6.5 0 1 1-4 0", "M5.52 16h12.96"],
    quality: ["M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z", "m9 12 2 2 4-4"],
    code: ["m16 18 6-6-6-6", "m8 6-6 6 6 6"],
    note: ["M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z", "M14 2v4a2 2 0 0 0 2 2h4", "M10 9H8", "M16 13H8", "M16 17H8"],
  };

  const ICON_RULES = [
    [/study plan|exam|schedule/i, "plan"],
    [/introduction|overview|basics/i, "intro"],
    [/agile|scrum|sprint|kanban/i, "agile"],
    [/process|lifecycle|waterfall|sdlc/i, "process"],
    [/requirement|use case|user stor/i, "requirements"],
    [/uml|design|architecture|pattern/i, "design"],
    [/test|verification|validation/i, "testing"],
    [/quality|metric|review/i, "quality"],
    [/api|code|implement|refactor/i, "code"],
  ];

  const homeEl = document.getElementById("home");
  const homeLead = document.getElementById("home-lead");
  const groupsEl = document.getElementById("note-groups");
  const noteEl = document.getElementById("note");
  const noteLayout = document.getElementById("note-layout");
  const noteStage = document.getElementById("note-stage");
  const article = document.getElementById("article");
  const editor = document.getElementById("editor");
  const editorLabel = document.getElementById("editor-label");
  const tocEl = document.getElementById("toc");
  const backEl = document.getElementById("back");
  const brandEl = document.getElementById("brand");
  const noteHeading = document.getElementById("note-heading");
  const noteKicker = document.getElementById("note-kicker");
  const noteName = document.getElementById("note-name");
  const noteActions = document.getElementById("note-actions");
  const editedBadge = document.getElementById("edited-badge");
  const resetBtn = document.getElementById("reset-btn");
  const editBtn = document.getElementById("edit-btn");
  const searchInput = document.getElementById("search");
  const searchResults = document.getElementById("search-results");
  const statsEl = document.getElementById("stats");
  const themeToggle = document.getElementById("theme-toggle");

  const originals = new Map();
  const indexedIds = new Map();
  let chapters = [];
  let miniSearch = null;
  let indexPromise = null;
  let searchHits = [];
  let searchActive = -1;
  let tocObserver = null;
  let slugger = () => "section";
  let tocItems = [];
  let activeSlug = "";
  let renderToken = 0;
  let editing = false;
  let previewTimer = 0;

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function escapeAttr(value) {
    return escapeHtml(value).replace(/"/g, "&quot;");
  }

  function slugify(text) {
    const base = String(text)
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
    return base || "section";
  }

  function createSlugger() {
    const used = new Map();
    return (text) => {
      const base = slugify(text);
      const seen = used.get(base) || 0;
      used.set(base, seen + 1);
      return seen === 0 ? base : `${base}-${seen}`;
    };
  }

  function draftKey(slug) {
    return `comp2663:draft:${slug}`;
  }

  function readDraft(slug) {
    try {
      return localStorage.getItem(draftKey(slug));
    } catch {
      return null;
    }
  }

  function writeDraft(slug, text, original) {
    try {
      if (text === original) localStorage.removeItem(draftKey(slug));
      else localStorage.setItem(draftKey(slug), text);
    } catch {
      /* private mode */
    }
  }

  function clearDraft(slug) {
    try {
      localStorage.removeItem(draftKey(slug));
    } catch {
      /* private mode */
    }
  }

  function isEdited(slug, original) {
    const draft = readDraft(slug);
    return draft != null && draft !== original;
  }

  function effectiveMarkdown(slug, original) {
    const draft = readDraft(slug);
    return draft == null ? original : draft;
  }

  const CHAPTER_GROUP = "Chapters";

  function folderOf(file) {
    const slash = String(file).lastIndexOf("/");
    return slash === -1 ? "" : file.slice(0, slash);
  }

  function stemOf(file) {
    const base = String(file).slice(String(file).lastIndexOf("/") + 1);
    return base.replace(/\.md$/i, "");
  }

  function prettifyFolder(folder) {
    const words = folder.split(/[-_\s]+/).filter(Boolean);
    return words.map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(" ") || folder;
  }

  function groupFor(file, explicit) {
    if (typeof explicit === "string" && explicit.trim()) return explicit.trim();
    const folder = folderOf(file);
    return folder ? prettifyFolder(folder) : CHAPTER_GROUP;
  }

  function isChapter(chapter) {
    return (chapter.group || CHAPTER_GROUP) === CHAPTER_GROUP;
  }

  function notesUrl(file) {
    return "notes/" + String(file).split("/").map(encodeURIComponent).join("/");
  }

  // Chapters first, then each subfolder group in the order it first appears.
  function groupedNotes() {
    const groups = new Map();
    for (const chapter of chapters) {
      const name = chapter.group || CHAPTER_GROUP;
      if (!groups.has(name)) groups.set(name, []);
      groups.get(name).push(chapter);
    }
    const names = [...groups.keys()].sort((a, b) => {
      if (a === CHAPTER_GROUP) return -1;
      if (b === CHAPTER_GROUP) return 1;
      return 0;
    });
    return names.map((name) => ({ name, items: groups.get(name) }));
  }

  function sortNotes() {
    const rank = (chapter) => (isChapter(chapter) ? 0 : 1);
    chapters.sort((a, b) => {
      if (rank(a) !== rank(b)) return rank(a) - rank(b);
      const fa = folderOf(a.file);
      const fb = folderOf(b.file);
      if (fa !== fb) return fa.localeCompare(fb);
      return a.file.localeCompare(b.file, undefined, { numeric: true });
    });
  }

  function migrateDraft(chapter) {
    const folder = folderOf(chapter.file);
    if (!folder) return;
    const oldSlug = stemOf(chapter.file);
    if (oldSlug === chapter.slug) return;
    try {
      const oldValue = localStorage.getItem(draftKey(oldSlug));
      if (oldValue != null && localStorage.getItem(draftKey(chapter.slug)) == null) {
        localStorage.setItem(draftKey(chapter.slug), oldValue);
      }
    } catch {
      /* private mode */
    }
  }

  function parseHash() {
    let raw = location.hash.replace(/^#\/?/, "");
    try {
      raw = decodeURIComponent(raw);
    } catch {
      /* keep raw */
    }
    return raw.replace(/\/+$/, "");
  }

  // Splits "#/<note slug>/<heading>" where the note slug may contain a folder,
  // e.g. "exam-prep/05-midterm-lessons". Prefers the longest known note slug.
  function resolvePath(raw) {
    if (!raw) return { chapter: null, headingId: "", redirect: false };
    const known = chapters
      .filter((item) => raw === item.slug || raw.startsWith(`${item.slug}/`))
      .sort((a, b) => b.slug.length - a.slug.length);
    if (known.length) {
      const chapter = known[0];
      const headingId = raw === chapter.slug ? "" : raw.slice(chapter.slug.length + 1);
      return { chapter, headingId, redirect: false };
    }
    // Old flat links to notes that now live in a subfolder: #/05-midterm-lessons
    const slash = raw.indexOf("/");
    const first = slash === -1 ? raw : raw.slice(0, slash);
    const rest = slash === -1 ? "" : raw.slice(slash + 1);
    const moved = chapters.find((item) => folderOf(item.file) && stemOf(item.file) === first);
    if (moved) return { chapter: moved, headingId: rest, redirect: true };
    return { chapter: null, headingId: "", redirect: false, missing: raw };
  }

  function hashFor(slug, headingId) {
    return headingId ? `#/${slug}/${headingId}` : `#/${slug}`;
  }

  function prefersReducedMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function firstH1(markdown) {
    let fence = false;
    for (const line of markdown.split(/\r?\n/)) {
      if (/^ {0,3}```/.test(line)) {
        fence = !fence;
        continue;
      }
      if (fence) continue;
      const match = /^#\s+(.+?)\s*$/.exec(line);
      if (match) return match[1].trim();
    }
    return "";
  }

  function displayTitle(chapter) {
    const draft = readDraft(chapter.slug);
    if (draft) {
      const heading = firstH1(draft);
      if (heading) return heading;
    }
    return chapter.title;
  }

  // The label on a card / in the top bar. Chapters are numbered by their
  // position among chapters only (Chapter 1, Chapter 2, ...). Notes in a
  // subfolder (e.g. Exam Prep) show the folder's name instead of a number.
  function cardParts(title, chapter) {
    if (chapter && !isChapter(chapter)) {
      let label = title.replace(/^COMP\s+\d+\s+/i, "").replace(/\s+/g, " ").trim();
      return { kicker: chapter.group, name: label || title };
    }
    const list = chapters.filter(isChapter);
    const position = chapter ? list.indexOf(chapter) : -1;
    const lessonNumber = title.match(/^Lesson\s+(\d+)/i);
    const kicker = lessonNumber ? `Lesson ${lessonNumber[1]}` : position >= 0 ? `Lesson ${position + 1}` : "Lesson";
    let name = title.replace(/^Lesson\s+\d+:\s*/i, "");
    name = name.replace(/\s*\(Chapters?\s+[\d\s&,and]+\)\s*/gi, " ");
    name = name.replace(/^Chapter\s+\d+[:,]?\s*/i, "");
    name = name.replace(/\s+/g, " ").trim();
    return { kicker, name: name || title };
  }

  function plainText(markdown) {
    return markdown
      .replace(/`([^`]+)`/g, "$1")
      .replace(/!\[[^\]]*]\([^)]*\)/g, " ")
      .replace(/\[([^\]]+)]\([^)]*\)/g, "$1")
      .replace(/[*_~]+/g, "")
      .replace(/^\s*\|/gm, " ")
      .replace(/\|/g, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function sectionsFromMarkdown(chapter, markdown) {
    const nextId = createSlugger();
    const sections = [];
    let current = null;
    let fence = false;

    function start(title, depth) {
      if (current) sections.push(current);
      current = { title, headingId: nextId(title), depth, lines: [] };
    }

    for (const line of markdown.split(/\r?\n/)) {
      if (/^ {0,3}```/.test(line)) {
        fence = !fence;
        continue;
      }
      if (fence) continue;
      const match = /^(#{1,6})\s+(.+)$/.exec(line);
      if (match) {
        start(match[2].replace(/\s+#+\s*$/, "").trim(), match[1].length);
      } else if (!current) {
        start(chapter.title, 1);
        current.lines.push(line);
      } else {
        current.lines.push(line);
      }
    }
    if (current) sections.push(current);
    return sections;
  }

  function normalizeChapter(raw) {
    if (!raw || typeof raw.file !== "string" || !/\.md$/i.test(raw.file)) return null;
    const file = raw.file.replace(/^\/?notes\//, "");
    const slug = file.replace(/\.md$/i, "");
    const title = typeof raw.title === "string" && raw.title ? raw.title : stemOf(file);
    return { file, slug, title, group: groupFor(file, raw.group), titlePending: false };
  }

  async function listRemoteDir(path) {
    const url = `https://api.github.com/repos/${REPO}/contents/${path.split("/").map(encodeURIComponent).join("/")}`;
    const response = await fetch(url, { headers: API_HEADERS });
    if (!response.ok) return [];
    const data = await response.json();
    return Array.isArray(data) ? data : [];
  }

  async function listRemoteNotes() {
    const top = await listRemoteDir("notes");
    const files = top
      .filter((entry) => entry && entry.type === "file" && /\.md$/i.test(entry.name))
      .map((entry) => entry.name);
    for (const entry of top) {
      if (!entry || entry.type !== "dir") continue;
      const inner = await listRemoteDir(`notes/${entry.name}`);
      for (const child of inner) {
        if (child && child.type === "file" && /\.md$/i.test(child.name)) files.push(`${entry.name}/${child.name}`);
      }
    }
    return files;
  }

  async function loadManifest() {
    try {
      const response = await fetch("notes/index.json", { cache: "no-cache" });
      if (!response.ok) return [];
      const data = await response.json();
      if (!Array.isArray(data.chapters)) return [];
      return data.chapters.map(normalizeChapter).filter(Boolean);
    } catch {
      return [];
    }
  }

  async function mergeRemoteChapters() {
    const remote = await listRemoteNotes();
    const known = new Set(chapters.map((chapter) => chapter.file));
    let added = false;
    for (const file of remote) {
      if (known.has(file)) continue;
      chapters.push({
        file,
        slug: file.replace(/\.md$/i, ""),
        title: stemOf(file),
        group: groupFor(file),
        titlePending: true,
      });
      known.add(file);
      added = true;
    }
    if (!added) return false;
    sortNotes();
    renderGrid();
    return true;
  }

  async function fetchMarkdown(file) {
    try {
      const local = await fetch(notesUrl(file));
      if (local.ok) return await local.text();
    } catch {
      /* try GitHub */
    }
    const response = await fetch(`${API}/${String(file).split("/").map(encodeURIComponent).join("/")}`, {
      headers: {
        Accept: "application/vnd.github.raw",
        "X-GitHub-Api-Version": "2022-11-28",
      },
    });
    if (!response.ok) throw new Error(`Could not load notes/${file} (${response.status}).`);
    return await response.text();
  }

  async function ensureOriginal(chapter) {
    if (originals.has(chapter.slug)) return originals.get(chapter.slug);
    migrateDraft(chapter);
    const markdown = await fetchMarkdown(chapter.file);
    originals.set(chapter.slug, markdown);
    const heading = firstH1(markdown);
    if (heading && (chapter.titlePending || chapter.title === chapter.slug)) {
      chapter.title = heading;
      chapter.titlePending = false;
    }
    return markdown;
  }

  function svgIcon(paths, size) {
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("width", String(size));
    svg.setAttribute("height", String(size));
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.8");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    for (const d of paths) {
      const path = document.createElementNS(SVG_NS, "path");
      path.setAttribute("d", d);
      svg.append(path);
    }
    return svg;
  }

  function iconFor(title) {
    for (const [pattern, key] of ICON_RULES) {
      if (pattern.test(title)) return ICONS[key];
    }
    return ICONS.note;
  }

  const META_ICONS = {
    clock: ["M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z", "M12 6v6l4 2"],
    list: ["M8 6h13", "M8 12h13", "M8 18h13", "M3 6h.01", "M3 12h.01", "M3 18h.01"],
    arrow: ["M5 12h14", "m12 5 7 7-7 7"],
    files: ["M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z", "M14 2v4a2 2 0 0 0 2 2h4"],
  };

  function noteStats(markdown) {
    const words = plainText(markdown.replace(/```[\s\S]*?```/g, " ")).split(/\s+/).filter(Boolean).length;
    let sections = 0;
    let fence = false;
    for (const line of markdown.split(/\r?\n/)) {
      if (/^ {0,3}```/.test(line)) fence = !fence;
      else if (!fence && /^##\s+/.test(line)) sections += 1;
    }
    return { minutes: Math.max(1, Math.round(words / 200)), sections };
  }

  function excerpt(markdown) {
    let fence = false;
    for (const raw of markdown.split(/\r?\n/)) {
      const line = raw.trim();
      if (/^```/.test(line)) {
        fence = !fence;
        continue;
      }
      if (fence || !line || /^(#|\||>|<|---)/.test(line)) continue;
      const text = plainText(line.replace(/^([-*+]|\d+\.)\s+/, ""));
      if (text.length > 24) return text;
    }
    return "";
  }

  function metaItem(icon, text) {
    const item = document.createElement("span");
    item.className = "card-meta";
    item.append(svgIcon(icon, 13), document.createTextNode(text));
    return item;
  }

  function renderStats() {
    statsEl.replaceChildren();
    if (!chapters.length) return;
    let minutes = 0;
    let sections = 0;
    for (const chapter of chapters) {
      const original = originals.get(chapter.slug);
      if (original == null) continue;
      const info = noteStats(effectiveMarkdown(chapter.slug, original));
      minutes += info.minutes;
      sections += info.sections;
    }
    const items = [
      [META_ICONS.files, String(chapters.filter(isChapter).length), chapters.filter(isChapter).length === 1 ? "lesson" : "lessons"],
      [META_ICONS.list, String(sections), "sections"],
      [META_ICONS.clock, `~${minutes}`, "min read"],
    ];
    for (const [icon, value, label] of items) {
      const stat = document.createElement("span");
      stat.className = "stat";
      const strong = document.createElement("strong");
      strong.textContent = value;
      stat.append(svgIcon(icon, 14), strong, document.createTextNode(label));
      statsEl.append(stat);
    }
  }

  function buildCard(chapter, groupIndex, groupStart, isChapterGroup) {
    const title = displayTitle(chapter);
    const parts = cardParts(title, chapter);
    const original = originals.get(chapter.slug);
    const markdown = original == null ? "" : effectiveMarkdown(chapter.slug, original);

    const card = document.createElement("a");
    card.className = isChapterGroup ? "card" : "card card-grouped";
    card.href = hashFor(chapter.slug);
    card.style.setProperty("--card", ACCENTS[(groupStart + groupIndex) % ACCENTS.length]);
    card.style.setProperty("--i", String(groupStart + groupIndex));
    card.dataset.slug = chapter.slug;

    const top = document.createElement("div");
    top.className = "card-top";
    const icon = document.createElement("span");
    icon.className = "card-icon";
    icon.append(svgIcon(iconFor(`${title} ${parts.name}`), 19));
    top.append(icon);
    if (original != null && isEdited(chapter.slug, original)) {
      const badge = document.createElement("span");
      badge.className = "badge";
      badge.textContent = "Edited";
      top.append(badge);
    } else if (isChapterGroup) {
      const num = document.createElement("span");
      num.className = "card-num";
      num.textContent = String(groupIndex + 1).padStart(2, "0");
      top.append(num);
    }

    const kicker = document.createElement("span");
    kicker.className = "card-kicker";
    kicker.textContent = parts.kicker;

    const name = document.createElement("h3");
    name.className = "card-title";
    name.textContent = parts.name;

    card.append(top, kicker, name);

    const summary = markdown ? excerpt(markdown) : "";
    if (summary) {
      const desc = document.createElement("p");
      desc.className = "card-desc";
      desc.textContent = summary;
      card.append(desc);
    }

    const foot = document.createElement("div");
    foot.className = "card-foot";
    if (markdown) {
      const info = noteStats(markdown);
      foot.append(metaItem(META_ICONS.clock, `${info.minutes} min`));
      if (info.sections) foot.append(metaItem(META_ICONS.list, `${info.sections} sections`));
    }
    const arrow = document.createElement("span");
    arrow.className = "card-arrow";
    arrow.append(svgIcon(META_ICONS.arrow, 14));
    foot.append(arrow);
    card.append(foot);
    return card;
  }

  const GROUP_ICONS = {
    folder: ["M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"],
    book: ["M12 7v14", "M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"],
  };

  function groupId(name) {
    return `group-${slugify(name) || "notes"}`;
  }

  function renderGrid() {
    // homeLead is reused across re-renders, so detach it before clearing.
    if (homeLead.parentElement) homeLead.remove();
    groupsEl.replaceChildren();
    if (!chapters.length) {
      const head = document.createElement("div");
      head.className = "section-head";
      const title = document.createElement("h2");
      title.className = "section-title";
      title.textContent = "Lessons";
      head.append(title, homeLead);
      homeLead.textContent = "No notes yet. Drop a Markdown file into notes/ and refresh.";
      groupsEl.append(head);
      statsEl.replaceChildren();
      return;
    }
    const editedCount = chapters.filter((chapter) => {
      const original = originals.get(chapter.slug);
      return original != null && isEdited(chapter.slug, original);
    }).length;
    homeLead.textContent = editedCount
      ? `${editedCount} edited on this device`
      : "Ordered by lecture";
    renderStats();

    let offset = 0;
    for (const group of groupedNotes()) {
      const isChapterGroup = group.name === CHAPTER_GROUP;
      const section = document.createElement("section");
      section.className = isChapterGroup ? "note-group" : "note-group note-group-folder";
      section.setAttribute("aria-labelledby", groupId(group.name));

      const head = document.createElement("div");
      head.className = "section-head";
      const title = document.createElement("h2");
      title.className = "section-title";
      title.id = groupId(group.name);
      const icon = document.createElement("span");
      icon.className = "section-icon";
      icon.append(svgIcon(isChapterGroup ? GROUP_ICONS.book : GROUP_ICONS.folder, 16));
      const label = document.createElement("span");
      label.textContent = isChapterGroup ? "Lessons" : group.name;
      const count = document.createElement("span");
      count.className = "section-count";
      count.textContent = String(group.items.length);
      title.append(icon, label, count);
      head.append(title);
      if (isChapterGroup) head.append(homeLead);
      else {
        const sub = document.createElement("p");
        sub.className = "home-lead";
        const folders = [...new Set(group.items.map((item) => folderOf(item.file)).filter(Boolean))];
        sub.textContent = folders.length === 1 ? `notes/${folders[0]}/` : "";
        head.append(sub);
      }

      const grid = document.createElement("div");
      grid.className = "grid";
      group.items.forEach((chapter, index) => {
        grid.append(buildCard(chapter, index, offset, isChapterGroup));
      });
      offset += group.items.length;

      section.append(head, grid);
      groupsEl.append(section);
    }
  }

  function renderToc() {
    const heads = tocItems.filter((item) => item.depth === 2 || item.depth === 3);
    tocEl.replaceChildren();
    const summary = document.createElement("summary");
    summary.textContent = "On this page";
    tocEl.append(summary);
    if (!heads.length) {
      const empty = document.createElement("p");
      empty.className = "toc-empty";
      empty.textContent = "No subsections";
      tocEl.append(empty);
    } else {
      const list = document.createElement("ol");
      for (const item of heads) {
        const li = document.createElement("li");
        li.className = `toc-d${item.depth}`;
        const link = document.createElement("a");
        link.href = hashFor(activeSlug, item.headingId);
        link.dataset.heading = item.headingId;
        link.textContent = item.title;
        li.append(link);
        list.append(li);
      }
      tocEl.append(list);
    }
    tocEl.open = window.matchMedia("(min-width: 901px)").matches;
  }

  const wideToc = window.matchMedia("(min-width: 901px)");
  wideToc.addEventListener("change", () => {
    if (wideToc.matches) tocEl.open = true;
  });

  function watchToc() {
    if (tocObserver) tocObserver.disconnect();
    const links = [...tocEl.querySelectorAll("a[data-heading]")];
    if (!links.length) return;
    const byId = new Map(links.map((link) => [link.dataset.heading, link]));
    tocObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (!visible.length) return;
        const id = visible[0].target.id;
        for (const link of links) link.classList.toggle("is-active", link.dataset.heading === id);
      },
      { rootMargin: "-80px 0px -60% 0px", threshold: [0, 1] }
    );
    for (const id of byId.keys()) {
      const node = document.getElementById(id);
      if (node) tocObserver.observe(node);
    }
  }

  function wrapTables() {
    for (const table of article.querySelectorAll("table")) {
      if (table.parentElement?.classList.contains("table-wrap")) continue;
      const wrap = document.createElement("div");
      wrap.className = "table-wrap";
      table.replaceWith(wrap);
      wrap.append(table);
    }
  }

  async function renderDiagrams(token) {
    if (document.fonts?.ready) await document.fonts.ready;
    if (token !== renderToken) return;
    const blocks = [...article.querySelectorAll("pre.mermaid")];
    for (let index = 0; index < blocks.length; index += 1) {
      if (token !== renderToken) return;
      const block = blocks[index];
      const host = block.parentElement;
      const source = block.textContent || "";
      host.dataset.source = source;
      const id = `mmd-${activeSlug}-${index}-${Math.random().toString(36).slice(2, 8)}`;
      try {
        const rendered = await mermaid.render(id, source);
        if (token !== renderToken) return;
        host.innerHTML = rendered.svg;
        const stray = document.getElementById(id);
        if (stray && !host.contains(stray)) stray.remove();
      } catch (error) {
        if (token !== renderToken) return;
        host.classList.add("diagram-failed");
        const message = document.createElement("p");
        message.className = "diagram-error";
        message.textContent = error?.message || String(error);
        host.append(message);
      }
    }
  }

  function scrollToHeading(headingId) {
    const behavior = prefersReducedMotion() ? "auto" : "smooth";
    for (const node of article.querySelectorAll(".is-landed")) node.classList.remove("is-landed");
    if (!headingId) {
      window.scrollTo({ top: 0, behavior });
      return;
    }
    const target = document.getElementById(headingId);
    if (!target) {
      window.scrollTo({ top: 0, behavior });
      return;
    }
    target.classList.add("is-landed");
    target.scrollIntoView({ behavior, block: "start" });
  }

  function configureMarked() {
    marked.use({
      gfm: true,
      breaks: false,
      renderer: {
        heading(token) {
          const inner = this.parser.parseInline(token.tokens);
          const headingId = slugger(token.text);
          tocItems.push({ depth: token.depth, headingId, title: token.text });
          return `<h${token.depth} id="${escapeAttr(headingId)}">${inner}<a class="hashlink" href="${hashFor(activeSlug, headingId)}" aria-label="Link to this section">#</a></h${token.depth}>\n`;
        },
        code(token) {
          const lang = (token.lang || "").trim().split(/\s+/)[0];
          if (lang === "mermaid") {
            return `<div class="diagram"><pre class="mermaid">${escapeHtml(token.text)}</pre></div>\n`;
          }
          let highlighted = escapeHtml(token.text);
          if (lang && window.hljs?.getLanguage(lang)) {
            highlighted = hljs.highlight(token.text, { language: lang }).value;
          }
          const className = lang ? ` class="hljs language-${escapeAttr(lang)}"` : ` class="hljs"`;
          return `<pre><code${className}>${highlighted}</code></pre>\n`;
        },
      },
    });
  }

  async function paintArticle(markdown, headingId, shouldScroll) {
    const token = ++renderToken;
    slugger = createSlugger();
    tocItems = [];
    article.innerHTML = marked.parse(markdown);
    wrapTables();
    renderToc();
    await renderDiagrams(token);
    if (token !== renderToken) return false;
    watchToc();
    if (shouldScroll) scrollToHeading(headingId);
    return true;
  }

  function setEditing(next) {
    editing = next;
    editBtn.classList.toggle("is-on", editing);
    editBtn.setAttribute("aria-pressed", editing ? "true" : "false");
    editBtn.textContent = editing ? "Done" : "Edit";
    editor.hidden = !editing;
    editorLabel.hidden = !editing;
    noteStage.classList.toggle("is-editing", editing);
    noteLayout.classList.toggle("is-editing", editing);
  }

  function updateEditedChrome(chapter, original) {
    const edited = isEdited(chapter.slug, original);
    editedBadge.hidden = !edited;
    resetBtn.hidden = !edited;
  }

  function showHome() {
    const fromNote = !noteEl.hidden;
    setEditing(false);
    activeSlug = "";
    article.dataset.slug = "";
    homeEl.hidden = false;
    noteEl.hidden = true;
    backEl.hidden = true;
    brandEl.hidden = false;
    noteHeading.hidden = true;
    noteActions.hidden = true;
    document.title = "COMP 2663 · Notes";
    renderGrid();
    if (fromNote) window.scrollTo({ top: 0, behavior: "instant" });
  }

  async function showNote(chapter, headingId) {
    homeEl.hidden = true;
    noteEl.hidden = false;
    backEl.hidden = false;
    brandEl.hidden = true;
    noteHeading.hidden = false;
    noteActions.hidden = false;

    const sameChapter = article.dataset.slug === chapter.slug;
    if (!sameChapter) setEditing(false);

    let original;
    try {
      original = await ensureOriginal(chapter);
    } catch (error) {
      article.innerHTML = `<h1>Couldn’t open this note</h1><p class="empty">${escapeHtml(error.message || error)}</p>`;
      return;
    }

    const parts = cardParts(displayTitle(chapter), chapter);
    noteKicker.textContent = parts.kicker;
    noteName.textContent = parts.name;
    document.title = `${parts.kicker} · ${parts.name}`;
    updateEditedChrome(chapter, original);

    const markdown = effectiveMarkdown(chapter.slug, original);
    if (editing) editor.value = markdown;
    activeSlug = chapter.slug;

    if (!sameChapter || article.dataset.markdown !== markdown) {
      article.innerHTML = `<p class="loading">Loading…</p>`;
      const painted = await paintArticle(markdown, headingId, true);
      if (painted) {
        article.dataset.slug = chapter.slug;
        article.dataset.markdown = markdown;
      }
    } else {
      scrollToHeading(headingId);
    }
  }

  function indexChapter(chapter, markdown) {
    const previous = indexedIds.get(chapter.slug) || [];
    if (previous.length && miniSearch) {
      for (const id of previous) {
        if (miniSearch.has(id)) miniSearch.discard(id);
      }
    }
    const batch = [];
    for (const section of sectionsFromMarkdown(chapter, markdown)) {
      batch.push({
        id: `${chapter.slug}:${section.headingId}`,
        title: section.title,
        text: plainText(section.lines.join("\n")),
        chapter: displayTitle(chapter),
        slug: chapter.slug,
        headingId: section.headingId,
      });
    }
    indexedIds.set(chapter.slug, batch.map((doc) => doc.id));
    if (batch.length) miniSearch.addAll(batch);
  }

  async function indexAll() {
    for (const chapter of [...chapters]) {
      try {
        const original = await ensureOriginal(chapter);
        indexChapter(chapter, effectiveMarkdown(chapter.slug, original));
      } catch (error) {
        console.warn(error);
      }
    }
  }

  function ensureIndex() {
    if (!indexPromise) indexPromise = indexAll();
    return indexPromise;
  }

  function snippet(text, query) {
    const source = text || "";
    const needle = query.trim().toLowerCase().split(/\s+/).find(Boolean) || "";
    const at = needle ? source.toLowerCase().indexOf(needle) : -1;
    if (at < 0) return source.slice(0, 150);
    const start = Math.max(0, at - 48);
    const slice = source.slice(start, start + 160);
    return `${start > 0 ? "…" : ""}${slice}${start + 160 < source.length ? "…" : ""}`;
  }

  function hideSearch() {
    searchResults.hidden = true;
    searchResults.replaceChildren();
    searchInput.setAttribute("aria-expanded", "false");
    searchHits = [];
    searchActive = -1;
  }

  function paintSearch() {
    searchResults.replaceChildren();
    if (!searchHits.length) {
      const empty = document.createElement("p");
      empty.className = "search-empty";
      empty.textContent = "No matches.";
      searchResults.append(empty);
    } else {
      searchHits.forEach((hit, index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "search-hit";
        button.setAttribute("role", "option");
        button.setAttribute("aria-selected", index === searchActive ? "true" : "false");
        if (index === searchActive) button.classList.add("is-active");
        const chapter = document.createElement("span");
        chapter.className = "search-hit-chapter";
        chapter.textContent = hit.chapter;
        const title = document.createElement("span");
        title.className = "search-hit-title";
        title.textContent = hit.title;
        const preview = document.createElement("span");
        preview.className = "search-hit-snippet";
        preview.textContent = snippet(hit.text, searchInput.value);
        button.append(chapter, title, preview);
        button.addEventListener("click", () => openHit(hit));
        searchResults.append(button);
      });
    }
    searchResults.hidden = false;
    searchInput.setAttribute("aria-expanded", "true");
  }

  async function runSearch() {
    const query = searchInput.value.trim();
    if (!query) {
      hideSearch();
      return;
    }
    await ensureIndex();
    searchHits = miniSearch.search(query, {
      prefix: true,
      fuzzy: query.length > 3 ? 0.2 : false,
      combineWith: "AND",
    }).slice(0, 12);
    searchActive = searchHits.length ? 0 : -1;
    paintSearch();
  }

  function openHit(hit) {
    hideSearch();
    searchInput.value = "";
    searchInput.blur();
    const next = hashFor(hit.slug, hit.headingId);
    if (location.hash === next) {
      scrollToHeading(hit.headingId);
      return;
    }
    location.hash = next;
  }

  function moveSearch(delta) {
    if (!searchHits.length || searchResults.hidden) return;
    const count = searchHits.length;
    searchActive = (searchActive + delta + count) % count;
    paintSearch();
    searchResults.querySelector(".is-active")?.scrollIntoView({ block: "nearest" });
  }

  async function saveEditor() {
    const chapter = chapters.find((item) => item.slug === activeSlug);
    if (!chapter) return;
    const original = await ensureOriginal(chapter);
    const text = editor.value;
    writeDraft(chapter.slug, text, original);
    await ensureIndex();
    updateEditedChrome(chapter, original);
    const parts = cardParts(displayTitle(chapter), chapter);
    noteKicker.textContent = parts.kicker;
    noteName.textContent = parts.name;
    await paintArticle(text, "", false);
    article.dataset.markdown = text;
    article.dataset.slug = chapter.slug;
    indexChapter(chapter, text);
    renderGrid();
  }

  async function tryLoadMissing(slug) {
    if (!/^[A-Za-z0-9._-]+(\/[A-Za-z0-9._-]+)?$/.test(slug)) return null;
    const file = `${slug}.md`;
    try {
      const markdown = await fetchMarkdown(file);
      const chapter = {
        file,
        slug,
        title: firstH1(markdown) || stemOf(file),
        group: groupFor(file),
        titlePending: false,
      };
      originals.set(slug, markdown);
      chapters.push(chapter);
      sortNotes();
      renderGrid();
      await ensureIndex();
      indexChapter(chapter, effectiveMarkdown(slug, markdown));
      return chapter;
    } catch {
      return null;
    }
  }

  async function route() {
    const raw = parseHash();
    if (!raw) {
      showHome();
      return;
    }
    let resolved = resolvePath(raw);
    if (!resolved.chapter) {
      resolved = { chapter: await tryLoadMissing(raw), headingId: "", redirect: false };
    }
    const chapter = resolved.chapter;
    if (!chapter) {
      showHome();
      homeLead.textContent = `No note named “${raw}”.`;
      return;
    }
    if (resolved.redirect) {
      history.replaceState(null, "", hashFor(chapter.slug, resolved.headingId));
    }
    await showNote(chapter, resolved.headingId);
  }

  function bind() {
    window.addEventListener("hashchange", () => {
      route().catch((error) => {
        article.innerHTML = `<p class="empty">${escapeHtml(error.message || error)}</p>`;
      });
    });

    editBtn.addEventListener("click", async () => {
      const chapter = chapters.find((item) => item.slug === activeSlug);
      if (!chapter) return;
      if (!editing) {
        const original = await ensureOriginal(chapter);
        editor.value = effectiveMarkdown(chapter.slug, original);
        setEditing(true);
        editor.focus();
        return;
      }
      await saveEditor();
      setEditing(false);
    });

    editor.addEventListener("input", () => {
      window.clearTimeout(previewTimer);
      previewTimer = window.setTimeout(() => {
        saveEditor().catch((error) => console.warn(error));
      }, 280);
    });

    resetBtn.addEventListener("click", async () => {
      const chapter = chapters.find((item) => item.slug === activeSlug);
      if (!chapter) return;
      const original = await ensureOriginal(chapter);
      clearDraft(chapter.slug);
      editor.value = original;
      updateEditedChrome(chapter, original);
      const parts = cardParts(chapter.title, chapter);
      noteKicker.textContent = parts.kicker;
      noteName.textContent = parts.name;
      await paintArticle(original, "", false);
      article.dataset.markdown = original;
      indexChapter(chapter, original);
      renderGrid();
    });

    let searchTimer = 0;
    searchInput.addEventListener("input", () => {
      window.clearTimeout(searchTimer);
      searchTimer = window.setTimeout(() => {
        runSearch().catch((error) => console.warn(error));
      }, 60);
    });
    searchInput.addEventListener("keydown", (event) => {
      if (event.key === "ArrowDown") {
        event.preventDefault();
        moveSearch(1);
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        moveSearch(-1);
      } else if (event.key === "Enter") {
        event.preventDefault();
        const hit = searchHits[searchActive] || searchHits[0];
        if (hit) openHit(hit);
      } else if (event.key === "Escape") {
        event.preventDefault();
        hideSearch();
        searchInput.blur();
      }
    });
    searchInput.addEventListener("focus", () => {
      if (searchInput.value.trim()) runSearch().catch((error) => console.warn(error));
    });

    document.addEventListener("click", (event) => {
      if (!event.target.closest(".search")) hideSearch();
    });

    document.addEventListener("keydown", (event) => {
      const typing = event.target.closest("input, textarea, [contenteditable='true']");
      const commandK = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k";
      const slash = event.key === "/" && !typing && !event.metaKey && !event.ctrlKey && !event.altKey;
      if (commandK || slash) {
        event.preventDefault();
        searchInput.focus();
        searchInput.select();
      } else if (event.key === "Escape" && !searchResults.hidden) {
        hideSearch();
      }
    });
  }

  function currentTheme() {
    return document.documentElement.dataset.theme === "light" ? "light" : "dark";
  }

  function mermaidVariables(theme) {
    const font = "Inter, -apple-system, Segoe UI, sans-serif";
    if (theme === "light") {
      return {
        darkMode: false,
        background: "#ffffff",
        fontFamily: font,
        primaryColor: "#fafafa",
        primaryTextColor: "#09090b",
        primaryBorderColor: "#d4d4d8",
        lineColor: "#71717a",
        secondaryColor: "#f4f4f5",
        secondaryTextColor: "#09090b",
        secondaryBorderColor: "#d4d4d8",
        tertiaryColor: "#f4f4f5",
        tertiaryTextColor: "#09090b",
        tertiaryBorderColor: "#d4d4d8",
        textColor: "#09090b",
        nodeTextColor: "#09090b",
        mainBkg: "#fafafa",
        nodeBorder: "#d4d4d8",
        clusterBkg: "#f4f4f5",
        clusterBorder: "#d4d4d8",
        titleColor: "#0b6fde",
        edgeLabelBackground: "#ffffff",
        pie1: "#0b6fde",
        pie2: "#e35d00",
        pie3: "#7c3aed",
        pie4: "#059669",
        pieStrokeColor: "#ffffff",
        pieTitleTextColor: "#09090b",
        pieSectionTextColor: "#ffffff",
        pieLegendTextColor: "#27272a",
        pieOuterStrokeColor: "#e4e4e7",
        xyChart: {
          backgroundColor: "#ffffff",
          titleColor: "#27272a",
          xAxisLabelColor: "#27272a",
          xAxisTitleColor: "#27272a",
          xAxisTickColor: "#71717a",
          xAxisLineColor: "#71717a",
          yAxisLabelColor: "#27272a",
          yAxisTitleColor: "#27272a",
          yAxisTickColor: "#71717a",
          yAxisLineColor: "#71717a",
          plotColorPalette: "#0b6fde",
        },
      };
    }
    return {
      darkMode: true,
      background: "#262626",
      fontFamily: font,
      primaryColor: "#121212",
      primaryTextColor: "#f5f5f5",
      primaryBorderColor: "#414141",
      lineColor: "#8a8a8a",
      secondaryColor: "#121212",
      secondaryTextColor: "#f5f5f5",
      secondaryBorderColor: "#414141",
      tertiaryColor: "#121212",
      tertiaryTextColor: "#f5f5f5",
      tertiaryBorderColor: "#414141",
      textColor: "#f5f5f5",
      nodeTextColor: "#f5f5f5",
      mainBkg: "#121212",
      nodeBorder: "#414141",
      clusterBkg: "#262626",
      clusterBorder: "#414141",
      titleColor: "#78bce7",
      edgeLabelBackground: "#262626",
      pie1: "#1084fe",
      pie2: "#ff6700",
      pie3: "#9159fe",
      pie4: "#00c972",
      pieStrokeColor: "#1f1f1f",
      pieTitleTextColor: "#ffffff",
      pieSectionTextColor: "#121212",
      pieLegendTextColor: "#f5f5f5",
      pieOuterStrokeColor: "#262626",
      xyChart: {
        backgroundColor: "#262626",
        titleColor: "#f5f5f5",
        xAxisLabelColor: "#f5f5f5",
        xAxisTitleColor: "#f5f5f5",
        xAxisTickColor: "#8a8a8a",
        xAxisLineColor: "#8a8a8a",
        yAxisLabelColor: "#f5f5f5",
        yAxisTitleColor: "#f5f5f5",
        yAxisTickColor: "#8a8a8a",
        yAxisLineColor: "#8a8a8a",
        plotColorPalette: "#1084fe",
      },
    };
  }

  function applyMermaidTheme() {
    if (!window.mermaid) return;
    const font = "Inter, -apple-system, Segoe UI, sans-serif";
    mermaid.initialize({
      startOnLoad: false,
      securityLevel: "antiscript",
      suppressErrorRendering: true,
      theme: "base",
      fontFamily: font,
      themeVariables: mermaidVariables(currentTheme()),
      flowchart: {
        htmlLabels: true,
        curve: "linear",
        padding: 12,
        nodeSpacing: 24,
        rankSpacing: 32,
        useMaxWidth: true,
      },
    });
  }

  async function rethemeDiagrams() {
    const hosts = [...article.querySelectorAll(".diagram[data-source]")];
    if (!hosts.length) return;
    for (const host of hosts) {
      host.style.minHeight = `${host.offsetHeight}px`;
      host.classList.remove("diagram-failed");
      const pre = document.createElement("pre");
      pre.className = "mermaid";
      pre.textContent = host.dataset.source;
      host.replaceChildren(pre);
    }
    await renderDiagrams(renderToken);
    for (const host of hosts) host.style.minHeight = "";
  }

  function setTheme(theme, persist) {
    const root = document.documentElement;
    root.dataset.theme = theme;
    const light = theme === "light";
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", light ? "#fafafa" : "#121212");
    const darkSheet = document.getElementById("hljs-dark");
    const lightSheet = document.getElementById("hljs-light");
    if (darkSheet) darkSheet.disabled = light;
    if (lightSheet) lightSheet.disabled = !light;
    themeToggle.setAttribute("aria-label", light ? "Switch to dark mode" : "Switch to light mode");
    if (persist) {
      try {
        localStorage.setItem(THEME_KEY, theme);
      } catch {
        /* private mode */
      }
    }
    applyMermaidTheme();
    rethemeDiagrams().catch((error) => console.warn(error));
  }

  function toggleTheme(event) {
    const next = currentTheme() === "light" ? "dark" : "light";
    if (!document.startViewTransition || prefersReducedMotion()) {
      setTheme(next, true);
      return;
    }
    const rect = themeToggle.getBoundingClientRect();
    const x = event?.clientX || rect.left + rect.width / 2;
    const y = event?.clientY || rect.top + rect.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const transition = document.startViewTransition(() => setTheme(next, true));
    transition.ready
      .then(() => {
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 520, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)", pseudoElement: "::view-transition-new(root)" }
        );
      })
      .catch(() => {});
  }

  function bindTheme() {
    themeToggle.setAttribute("aria-label", currentTheme() === "light" ? "Switch to dark mode" : "Switch to light mode");
    themeToggle.addEventListener("click", toggleTheme);
    const system = window.matchMedia("(prefers-color-scheme: light)");
    system.addEventListener("change", (event) => {
      let saved = null;
      try {
        saved = localStorage.getItem(THEME_KEY);
      } catch {
        /* private mode */
      }
      if (!saved) setTheme(event.matches ? "light" : "dark", false);
    });
  }

  function bindCardGlow() {
    groupsEl.addEventListener("pointermove", (event) => {
      const card = event.target.closest(".card");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      card.style.setProperty("--my", `${event.clientY - rect.top}px`);
    });
  }

  function librariesReady() {
    return window.marked && window.MiniSearch && window.hljs && window.mermaid;
  }

  async function boot() {
    bindTheme();
    if (!librariesReady()) {
      homeLead.textContent = "Couldn’t load marked, Mermaid, highlight.js, or MiniSearch. Check the network and refresh.";
      return;
    }

    applyMermaidTheme();

    miniSearch = new MiniSearch({
      fields: ["title", "text", "chapter"],
      storeFields: ["title", "text", "chapter", "slug", "headingId"],
      searchOptions: {
        boost: { title: 3, chapter: 1.2, text: 1 },
        prefix: true,
      },
    });

    configureMarked();
    bind();
    bindCardGlow();
    chapters = await loadManifest();
    sortNotes();
    if (!chapters.length) {
      try {
        await mergeRemoteChapters();
      } catch {
        /* contents API unavailable */
      }
    }
    await Promise.all(chapters.map((chapter) => ensureOriginal(chapter).catch((error) => console.warn(error))));
    renderGrid();
    await route();
    ensureIndex().catch((error) => console.warn(error));

    const host = location.hostname;
    const onLocalPreview = host === "localhost" || host === "127.0.0.1" || host === "";
    if (chapters.length && !onLocalPreview) {
      mergeRemoteChapters()
        .then(async (added) => {
          if (!added) return;
          await ensureIndex();
          for (const chapter of chapters) {
            const original = await ensureOriginal(chapter);
            indexChapter(chapter, effectiveMarkdown(chapter.slug, original));
          }
          renderGrid();
        })
        .catch(() => {
          /* a missing manifest entry is optional when GitHub is unreachable */
        });
    }
  }

  boot().catch((error) => {
    homeLead.textContent = error.message || String(error);
  });
})();
