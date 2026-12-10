# COMP 2663 — Software Engineering 1

Static study notes for the final exam. The site is plain HTML, CSS, and JavaScript in the repository root, so GitHub Pages can serve it from `main` with no build.

Published URL, once Pages is enabled: <https://nishpatelcodes.github.io/Software-Engineering/>

## Add a chapter

1. Drop a Markdown file into `notes/`. Filename order is the order of the note cards, so prefix it (`04-requirements.md`). The card title comes from the first `# Heading`. If there is no H1, the filename is used.
2. Commit and push. Do not edit `notes/index.json` by hand.
3. The **Update notes manifest** workflow (`.github/workflows/notes-manifest.yml`) regenerates `notes/index.json` and commits it when the chapter list changes. It uses the workflow `GITHUB_TOKEN` with `contents: write`. A commit that only touches `notes/index.json` does not start the workflow again, and pushes made with `GITHUB_TOKEN` do not trigger a new run, so it cannot loop.
4. Until that commit is deployed, the site still checks the public GitHub contents API (`GET /repos/NishPatelCodes/Software-Engineering/contents/notes`) for any `.md` file the manifest does not list. A deep link to a chapter that is missing from the manifest is loaded the same way.

Mermaid diagrams go in ` ```mermaid ` fences. Tables are GitHub-flavored Markdown. Both render in the page.

## Preview locally

```bash
python3 -m http.server 8080
```

Open <http://localhost:8080/>. The notes are fetched over HTTP, so opening `index.html` as a file will not load them.

The home screen is a grid of notes. Open one to read it. **Edit** switches to the Markdown source and a live preview; those edits stay in this browser only (`localStorage`) and do not change the files in `notes/`. **Reset to original** restores the file. Search is in the top bar (`/` or Ctrl+K).

## GitHub Pages

Files are served from the repository root. `.nojekyll` is there so Jekyll does not rewrite the Markdown. In the repository settings, set Pages to **Deploy from a branch**, branch **main**, folder **/ (root)**.
