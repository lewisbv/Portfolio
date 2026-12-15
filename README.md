# lewisbuschvogel.com

My portfolio site. It's a plain Jekyll site that GitHub Pages builds automatically on every push to `main`.

## Where things live

| To change… | Edit |
|---|---|
| Swiss vs. US version of the whole site | `audience:` in `_config.yml` (`ch` or `us`) |
| Placeholder highlighting (yellow `[brackets]`, empty photo slots, draft tiles) | `show_todos:` in `_config.yml` (`false` before sharing) |
| Home page banner, About Me text, CV page subtitle | `_data/content.yml` |
| Project tiles, Featured order, type, skills, drafts | `_data/projects.yml` |
| Any photo | `_data/images.yml` (names → files in `assets/img/`) |
| A project page's text | the `.md` file with that page's name, e.g. `capstone.md` |
| Layout of Home / About Me / Resume | `index.html`, `about-me.html`, `resume.html` |
| CV / resume | `cv/cv-ch.tex` (Swiss CV) and `cv/resume-us.tex` (US resume); see *CV and resume PDFs* below |
| Colours, fonts, spacing | `assets/css/site.css` |

### Dev panel: preview and edit from the live site

**Turn it on.** Open any page with `?dev` on the end of the address, for example `https://www.lewisbuschvogel.com/?dev` or `https://www.lewisbuschvogel.com/capstone?dev`. A **Dev** button appears in the bottom right corner and stays there in that browser, on every page, until you open any page with `?dev=0` (or click "Turn off dev mode" in the panel). Visitors never see it. Click **Dev** to fold the panel away or open it again.

**What it does:**

| Panel control | What happens |
|---|---|
| **Preview as: Swiss / US** | Switches the page you're looking at between the two versions: CV vs. Resume in the menu, the Swiss CV vs. US resume PDF, km vs. miles, and the About Me facts. Only your browser changes. Visitors always see the version set by `audience:` in `_config.yml` (the panel says which, and **Change** opens that file). |
| **Highlight placeholders** | Turns the yellow highlighting of `[bracketed]` placeholders, empty photo slots and draft project tiles on or off, so you can see the page roughly as a visitor would. Visitors only see these when `show_todos: true` in `_config.yml`; set it to `false` before you share the site. |
| **Edit on GitHub: This page** | Opens GitHub's editor on the file for the page you're on. |
| **Home banner, About Me, CV subtitle** | Opens `_data/content.yml`, which holds the home page headline and pills, the About Me text (with separate Swiss and US paragraphs) and the CV page subtitle. |
| **Project list and featured order** | Opens `_data/projects.yml`. The order of the list is the Featured order on the home page; move an entry up or down to change it. `draft: true` hides a project. |
| **Photos** | Opens `_data/images.yml`, which maps photo names to files. |
| **Swiss CV / US resume** | Opens the LaTeX source of each (see below). |

**Making an edit.** In GitHub's editor, change the text and click **Commit changes…**, then **Commit changes** again (committing straight to `main` is fine for small edits). GitHub Pages rebuilds the site in about a minute; refresh the page to see it. Use the **Preview** tab in the editor to check Markdown before committing.

### CV and resume PDFs

The PDFs on the site are built from LaTeX, so nobody has to export or upload them by hand.

| Source | Becomes | Shown when |
|---|---|---|
| `cv/cv-ch.tex` | `assets/docs/Lewis-Busch-Vogel-CV-CH.pdf` | `audience: ch` (menu says "CV") |
| `cv/resume-us.tex` | `assets/docs/Lewis-Busch-Vogel-Resume.pdf` | `audience: us` (menu says "Resume") |

**How it works.** When a commit to `main` changes anything in `cv/`, the **Build CV PDFs** GitHub Action (`.github/workflows/cv.yml`) compiles both files and commits the new PDFs to `assets/docs/`. That commit triggers the normal site rebuild, so about 2–3 minutes after your edit the CV page and download buttons have the new version. On a pull request the Action only checks that both files still compile.

**To edit:**

1. Open the `.tex` file on GitHub (or from the dev panel), edit, and commit to `main`.
2. Watch the **Actions** tab: a green tick means the PDFs were rebuilt. A red cross means LaTeX didn't compile; click it to see the error line, fix it, and commit again. The site keeps the last good PDF in the meantime.
3. You can also rebuild by hand: **Actions → Build CV PDFs → Run workflow**.

**Live preview while you tweak.** GitHub's editor has no PDF preview. For a live view, either clone the repo and open `cv/` in VS Code with the *LaTeX Workshop* extension (it rebuilds on save, side by side; needs a local TeX install such as MacTeX), or paste the file into an Overleaf project to try changes, then copy the final text back into the repo. If you have Overleaf's paid plan, its GitHub sync can link a project to this repo directly. Commits made by Claude to `cv/` go through the same Action.

**Notes:** red `\ask{...}` text in the `.tex` marks a detail to confirm and prints in red on the PDF, so remove it once filled in. Only standard pdfLaTeX packages are used, so no extra setup is needed.

### Swiss / US switch

`audience: ch` (now) shows: work permit and languages on About Me, metric units first, "CV" in the menu and the Swiss CV PDF. `audience: us` shows the US wording, miles, "Resume" and the US resume PDF. Both versions are always in the page and CSS shows one, so the dev panel can preview either. Bits that differ are written as `{% include u.html ch="…" us="…" %}`, as `_ch` / `_us` keys in `_data/content.yml`, or as `subtitle_ch` / `subtitle_us` on a project page.

### Adding a project

1. Copy an existing page, e.g. `battle-bot.md`, and change its `title`, `permalink` and text.
2. Put photos in `assets/img/<project>/` and give each a name in `_data/images.yml`.
3. Add an entry to `_data/projects.yml` (its position sets the Featured order; add `draft: true` to hide it until it's finished).

On a page, `{% include figure.html k="photo-name" alt="…" caption="…" %}` adds a photo and `{% include video.html youtube="VIDEO_ID" caption="…" %}` adds a video.

## Preview locally (optional)

```sh
bundle install
bundle exec jekyll serve
# open http://localhost:4000
```
