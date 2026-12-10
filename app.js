(() => {
  const REPO = "NishPatelCodes/Software-Engineering";
  const STORAGE_KEY = "comp2663:last-chapter";
  const API = `https://api.github.com/repos/${REPO}/contents/notes`;
  const API_HEADERS = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
  };

  const article = document.getElementById("article");
  const chaptersEl = document.getElementById("chapters");
  const tocEl = document.getElementById("toc");
  const sidebar = document.getElementById("sidebar");
  const scrim = document.getElementById("scrim");
  const menuBtn = document.getElementById("menu-btn");
  const searchInput = document.getElementById("search");
  const searchResults = document.getElementById("search-results");

  const markdownCache = new Map();
  const indexed = new Set();
  let chapters = [];
  let currentSlug = "";
  let miniSearch = null;
  let indexPromise = null;
  let searchHits = [];
  let searchActive = -1;
  let tocObserver = null;
  let slugger = () => "section";
  let tocItems = [];
  let activeSlug = "";
  let renderToken = 0;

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

  function readSaved() {
    try {
      return localStorage.getItem(STORAGE_KEY) || "";
    } catch {
      return "";
    }
  }

  function writeSaved(slug) {
    try {
      localStorage.setItem(STORAGE_KEY, slug);
    } catch {
      /* private mode */
    }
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
      current = {
        title,
        headingId: nextId(title),
        depth,
        lines: [],
      };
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
    renderNav();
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
    if (!response.ok) {
      throw new Error(`Could not load notes/${file} (${response.status}).`);
    }
    return await response.text();
  }

  function setChapterTitle(chapter, title) {
    chapter.title = title;
    chapter.titlePending = false;
    const label = chaptersEl.querySelector(`[data-slug="${CSS.escape(chapter.slug)}"] .nav-title`);
    if (label) label.textContent = title;
    if (currentSlug === chapter.slug) {
      document.title = `${title} · COMP 2663`;
    }
  }

  async function ensureMarkdown(chapter) {
    if (markdownCache.has(chapter.slug)) return markdownCache.get(chapter.slug);
    const markdown = await fetchMarkdown(chapter.file);
    markdownCache.set(chapter.slug, markdown);
    const heading = firstH1(markdown);
    if (heading && (chapter.titlePending || chapter.title === chapter.slug)) {
      setChapterTitle(chapter, heading);
    }
    return markdown;
  }

  function chapterNumber(chapter, index) {
    const match = /^(\d+)/.exec(chapter.file);
    return match ? match[1] : String(index + 1).padStart(2, "0");
  }

  function renderNav() {
    chaptersEl.replaceChildren();
    chapters.forEach((chapter, index) => {
      const link = document.createElement("a");
      link.className = "nav-link";
      link.href = `#/${chapter.slug}`;
      link.dataset.slug = chapter.slug;
      if (chapter.slug === currentSlug) {
        link.classList.add("is-active");
        link.setAttribute("aria-current", "page");
      }
      const number = document.createElement("span");
      number.className = "nav-index";
      number.textContent = chapterNumber(chapter, index);
      const title = document.createElement("span");
      title.className = "nav-title";
      title.textContent = chapter.title;
      link.append(number, title);
      chaptersEl.append(link);
    });
  }

  function setActiveNav(slug) {
    currentSlug = slug;
    for (const link of chaptersEl.querySelectorAll(".nav-link")) {
      const active = link.dataset.slug === slug;
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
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
    tocEl.open = window.matchMedia("(min-width: 1101px)").matches;
  }

  const wideToc = window.matchMedia("(min-width: 1101px)");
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

  async function renderChapter(chapter, headingId) {
    const token = ++renderToken;
    activeSlug = chapter.slug;
    article.innerHTML = `<p class="loading">Loading ${escapeHtml(chapter.title)}…</p>`;
    tocEl.replaceChildren();
    let markdown;
    try {
      markdown = await ensureMarkdown(chapter);
    } catch (error) {
      if (token !== renderToken) return false;
      article.innerHTML = `<h1>Couldn’t open this chapter</h1><p class="empty">${escapeHtml(error.message || error)}</p>`;
      return false;
    }
    if (token !== renderToken) return false;
    slugger = createSlugger();
    tocItems = [];
    article.innerHTML = marked.parse(markdown);
    wrapTables();
    renderToc();
    await renderDiagrams(token);
    if (token !== renderToken) return false;
    watchToc();
    scrollToHeading(headingId);
    return true;
  }

  function indexChapter(chapter, markdown) {
    const batch = [];
    for (const section of sectionsFromMarkdown(chapter, markdown)) {
      const id = `${chapter.slug}:${section.headingId}`;
      if (indexed.has(id)) continue;
      indexed.add(id);
      batch.push({
        id,
        title: section.title,
        text: plainText(section.lines.join("\n")),
        chapter: chapter.title,
        slug: chapter.slug,
        headingId: section.headingId,
      });
    }
    if (batch.length) miniSearch.addAll(batch);
  }

  async function indexAll() {
    for (const chapter of [...chapters]) {
      try {
        const markdown = await ensureMarkdown(chapter);
        indexChapter(chapter, markdown);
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

  function setSidebar(open) {
    sidebar.classList.toggle("is-open", open);
    scrim.classList.toggle("is-open", open);
    scrim.hidden = !open;
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    menuBtn.setAttribute("aria-label", open ? "Close chapters" : "Open chapters");
  }

  function closeSidebar() {
    if (sidebar.classList.contains("is-open")) setSidebar(false);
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
      markdownCache.set(slug, markdown);
      chapters.push(chapter);
      chapters.sort((a, b) => a.file.localeCompare(b.file, undefined, { numeric: true }));
      renderNav();
      await ensureIndex();
      indexChapter(chapter, markdown);
      return chapter;
    } catch {
      return null;
    }
  }

  async function route() {
    const requested = parseHash();
    let chapter = chapters.find((item) => item.slug === requested.slug);
    if (!chapter && requested.slug) chapter = await tryLoadMissing(requested.slug);
    if (!chapter) {
      const saved = readSaved();
      chapter = chapters.find((item) => item.slug === saved) || chapters[0];
    }
    if (!chapter) {
      article.innerHTML = `<h1>No notes yet</h1><p class="empty">Add a Markdown file to <code>notes/</code> and refresh.</p>`;
      return;
    }

    const headingId = chapter.slug === requested.slug ? requested.headingId : "";
    const nextHash = hashFor(chapter.slug, headingId);
    if (location.hash !== nextHash) history.replaceState(null, "", nextHash);

    writeSaved(chapter.slug);
    setActiveNav(chapter.slug);
    document.title = `${chapter.title} · COMP 2663`;
    closeSidebar();

    if (article.dataset.slug !== chapter.slug) {
      const rendered = await renderChapter(chapter, headingId);
      if (rendered) article.dataset.slug = chapter.slug;
    } else {
      scrollToHeading(headingId);
    }
  }

  function bind() {
    window.addEventListener("hashchange", () => {
      route().catch((error) => {
        article.innerHTML = `<p class="empty">${escapeHtml(error.message || error)}</p>`;
      });
    });

    menuBtn.addEventListener("click", () => {
      setSidebar(!sidebar.classList.contains("is-open"));
    });
    scrim.addEventListener("click", () => setSidebar(false));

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
      if (searchInput.value.trim()) {
        runSearch().catch((error) => console.warn(error));
      }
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
        return;
      }
      if (event.key === "Escape") {
        if (!searchResults.hidden) hideSearch();
        else closeSidebar();
      }
    });
  }

  function librariesReady() {
    return window.marked && window.MiniSearch && window.hljs && window.mermaid;
  }

  async function boot() {
    if (!librariesReady()) {
      article.innerHTML = `<h1>Couldn’t load the page libraries</h1><p class="empty">marked, Mermaid, highlight.js, or MiniSearch did not load from the CDN. Check the network connection and refresh.</p>`;
      return;
    }

    mermaid.initialize({
      startOnLoad: false,
      securityLevel: "antiscript",
      suppressErrorRendering: true,
      theme: "dark",
      fontFamily: "Inter, sans-serif",
      themeVariables: {
        darkMode: true,
        background: "#14161b",
        fontFamily: "Inter, sans-serif",
        primaryColor: "#2c261e",
        primaryTextColor: "#f6f1e8",
        primaryBorderColor: "#e0b07a",
        secondaryColor: "#1c2836",
        secondaryTextColor: "#f6f1e8",
        secondaryBorderColor: "#8aa0b5",
        tertiaryColor: "#22261c",
        tertiaryTextColor: "#f6f1e8",
        tertiaryBorderColor: "#9aa484",
        lineColor: "#c4b09a",
        textColor: "#f6f1e8",
        mainBkg: "#2c261e",
        nodeBorder: "#e0b07a",
        clusterBkg: "#191b21",
        clusterBorder: "#e0b07a",
        titleColor: "#f6f1e8",
        edgeLabelBackground: "#14161b",
        nodeTextColor: "#f6f1e8",
        pie1: "#e0b07a",
        pie2: "#8aa0b5",
        pie3: "#9aa484",
        pie4: "#c4847a",
        pieTitleTextColor: "#f6f1e8",
        pieSectionTextColor: "#16130f",
        pieLegendTextColor: "#f6f1e8",
        pieStrokeColor: "#0c0d10",
      },
      flowchart: {
        htmlLabels: false,
        useMaxWidth: false,
        curve: "basis",
        padding: 18,
        nodeSpacing: 40,
        rankSpacing: 48,
        wrappingWidth: 280,
      },
      pie: { useMaxWidth: true },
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
    renderNav();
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
            const markdown = await ensureMarkdown(chapter);
            indexChapter(chapter, markdown);
          }
        })
        .catch(() => {
          /* a missing manifest entry is optional when GitHub is unreachable */
        });
    }
  }

  boot().catch((error) => {
    article.innerHTML = `<h1>Something went wrong</h1><p class="empty">${escapeHtml(error.message || error)}</p>`;
  });
})();
