(() => {
  const REPO = "NishPatelCodes/Software-Engineering";
  const API = `https://api.github.com/repos/${REPO}/contents/notes`;
  const API_HEADERS = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  const ACCENTS = ["#1084fe", "#ff6700", "#9159fe", "#00c972"];

  const homeEl = document.getElementById("home");
  const homeLead = document.getElementById("home-lead");
  const gridEl = document.getElementById("grid");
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

  function parseHash() {
    const raw = decodeURIComponent(location.hash.replace(/^#\/?/, ""));
    if (!raw) return { slug: "", headingId: "" };
    const slash = raw.indexOf("/");
    if (slash === -1) return { slug: raw, headingId: "" };
    return { slug: raw.slice(0, slash), headingId: raw.slice(slash + 1) };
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

  function cardParts(title, index) {
    if (/study plan/i.test(title)) {
      return { kicker: "Study plan", name: "Final exam" };
    }
    const chapterMatch = title.match(/Chapter\s+(\d+)/i);
    const kicker = chapterMatch ? `Chapter ${chapterMatch[1]}` : `Note ${index + 1}`;
    let name = title.replace(/^Lesson\s+\d+:\s*/i, "");
    name = name.replace(/\s*\(Chapter\s+\d+\)\s*/gi, " ");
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
    const slug = typeof raw.slug === "string" && raw.slug ? raw.slug : raw.file.replace(/\.md$/i, "");
    const title = typeof raw.title === "string" && raw.title ? raw.title : slug;
    return { file: raw.file, slug, title, titlePending: false };
  }

  async function listRemoteNotes() {
    const response = await fetch(API, { headers: API_HEADERS });
    if (!response.ok) return [];
    const data = await response.json();
    if (!Array.isArray(data)) return [];
    return data.filter((entry) => entry && entry.type === "file" && /\.md$/i.test(entry.name));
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
    for (const entry of remote) {
      if (known.has(entry.name)) continue;
      chapters.push({
        file: entry.name,
        slug: entry.name.replace(/\.md$/i, ""),
        title: entry.name.replace(/\.md$/i, ""),
        titlePending: true,
      });
      known.add(entry.name);
      added = true;
    }
    if (!added) return false;
    chapters.sort((a, b) => a.file.localeCompare(b.file, undefined, { numeric: true }));
    renderGrid();
    return true;
  }

  async function fetchMarkdown(file) {
    try {
      const local = await fetch(`notes/${encodeURIComponent(file)}`);
      if (local.ok) return await local.text();
    } catch {
      /* try GitHub */
    }
    const response = await fetch(`${API}/${encodeURIComponent(file)}`, {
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
    const markdown = await fetchMarkdown(chapter.file);
    originals.set(chapter.slug, markdown);
    const heading = firstH1(markdown);
    if (heading && (chapter.titlePending || chapter.title === chapter.slug)) {
      chapter.title = heading;
      chapter.titlePending = false;
    }
    return markdown;
  }

  function noteIcon() {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("width", "18");
    svg.setAttribute("height", "18");
    svg.setAttribute("viewBox", "0 0 18 18");
    svg.setAttribute("aria-hidden", "true");
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", "M4 2.5h7.2L14.5 5.8V15.5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-12a1 1 0 0 1 1-1z");
    path.setAttribute("fill", "none");
    path.setAttribute("stroke", "currentColor");
    path.setAttribute("stroke-width", "1.4");
    const line = document.createElementNS("http://www.w3.org/2000/svg", "path");
    line.setAttribute("d", "M6.2 8.2h5.6M6.2 11h5.6M6.2 13.6h3.4");
    line.setAttribute("fill", "none");
    line.setAttribute("stroke", "currentColor");
    line.setAttribute("stroke-width", "1.4");
    line.setAttribute("stroke-linecap", "round");
    svg.append(path, line);
    return svg;
  }

  function renderGrid() {
    gridEl.replaceChildren();
    if (!chapters.length) {
      homeLead.textContent = "No notes yet. Drop a Markdown file into notes/ and refresh.";
      return;
    }
    const editedCount = chapters.filter((chapter) => {
      const original = originals.get(chapter.slug);
      return original != null && isEdited(chapter.slug, original);
    }).length;
    homeLead.textContent = editedCount
      ? `${chapters.length} notes · ${editedCount} edited on this device`
      : `${chapters.length} notes`;

    chapters.forEach((chapter, index) => {
      const parts = cardParts(displayTitle(chapter), index);
      const card = document.createElement("a");
      card.className = "card";
      card.href = `#/${chapter.slug}`;
      card.style.setProperty("--card", ACCENTS[index % ACCENTS.length]);
      card.dataset.slug = chapter.slug;

      const icon = document.createElement("span");
      icon.className = "card-icon";
      icon.append(noteIcon());

      const kicker = document.createElement("span");
      kicker.className = "card-kicker";
      kicker.textContent = parts.kicker;

      const name = document.createElement("span");
      name.className = "card-title";
      name.textContent = parts.name;

      card.append(icon, kicker, name);

      const original = originals.get(chapter.slug);
      if (original != null && isEdited(chapter.slug, original)) {
        const badge = document.createElement("span");
        badge.className = "badge card-badge";
        badge.textContent = "Edited";
        card.append(badge);
      }
      gridEl.append(card);
    });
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

    const parts = cardParts(displayTitle(chapter), chapters.indexOf(chapter));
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
    const parts = cardParts(displayTitle(chapter), chapters.indexOf(chapter));
    noteKicker.textContent = parts.kicker;
    noteName.textContent = parts.name;
    await paintArticle(text, "", false);
    article.dataset.markdown = text;
    article.dataset.slug = chapter.slug;
    indexChapter(chapter, text);
    renderGrid();
  }

  async function tryLoadMissing(slug) {
    if (!/^[A-Za-z0-9._-]+$/.test(slug)) return null;
    const file = `${slug}.md`;
    try {
      const markdown = await fetchMarkdown(file);
      const chapter = {
        file,
        slug,
        title: firstH1(markdown) || slug,
        titlePending: false,
      };
      originals.set(slug, markdown);
      chapters.push(chapter);
      chapters.sort((a, b) => a.file.localeCompare(b.file, undefined, { numeric: true }));
      renderGrid();
      await ensureIndex();
      indexChapter(chapter, effectiveMarkdown(slug, markdown));
      return chapter;
    } catch {
      return null;
    }
  }

  async function route() {
    const requested = parseHash();
    if (!requested.slug) {
      showHome();
      return;
    }
    let chapter = chapters.find((item) => item.slug === requested.slug);
    if (!chapter) chapter = await tryLoadMissing(requested.slug);
    if (!chapter) {
      showHome();
      homeLead.textContent = `No note named “${requested.slug}”.`;
      return;
    }
    await showNote(chapter, requested.headingId);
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
      const parts = cardParts(chapter.title, chapters.indexOf(chapter));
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

  function librariesReady() {
    return window.marked && window.MiniSearch && window.hljs && window.mermaid;
  }

  async function boot() {
    if (!librariesReady()) {
      homeLead.textContent = "Couldn’t load marked, Mermaid, highlight.js, or MiniSearch. Check the network and refresh.";
      return;
    }

    const diagramFont = "-apple-system, Inter, Segoe UI, sans-serif";
    mermaid.initialize({
      startOnLoad: false,
      securityLevel: "antiscript",
      suppressErrorRendering: true,
      theme: "base",
      fontFamily: diagramFont,
      themeVariables: {
        darkMode: true,
        background: "#262626",
        fontFamily: diagramFont,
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
      },
      flowchart: {
        htmlLabels: true,
        curve: "linear",
        padding: 12,
        nodeSpacing: 24,
        rankSpacing: 32,
        useMaxWidth: true,
      },
    });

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
    chapters = await loadManifest();
    chapters.sort((a, b) => a.file.localeCompare(b.file, undefined, { numeric: true }));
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
