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
| CV / resume | `cv/cv-ch.tex` (Swiss CV) and `cv/resume-us.tex` (US resume). A GitHub Action turns them into the PDFs in `assets/docs/` after each commit to `main`. |
| Colours, fonts, spacing | `assets/css/site.css` |

### Dev panel

Add `?dev` to any page's address (e.g. `lewisbuschvogel.com/?dev`) to turn on a small panel in the bottom right corner. It stays on in that browser until you open `?dev=0`. It lets you:

- preview the site as Swiss or US employers see it (visitors always get the `audience:` setting),
- turn placeholder highlighting on and off,
- jump straight to GitHub's editor for the current page, the banner and About Me text, the project list and the photos. Commit there and the site updates in about a minute.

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
