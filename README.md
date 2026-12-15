# lewisbuschvogel.com

My portfolio site. It's a plain Jekyll site that GitHub Pages builds automatically on every push to `main`.

## Where things live

| To change… | Edit |
|---|---|
| Swiss vs. US version of the whole site | `audience:` in `_config.yml` (`ch` or `us`) |
| Placeholder highlighting (yellow `[brackets]`, empty photo slots) | `show_todos:` in `_config.yml` |
| Project tiles, their order, type and skills | `_data/projects.yml` |
| Any photo | `_data/images.yml` (names → files in `assets/img/`) |
| A project page's text | the `.md` file with that page's name, e.g. `capstone.md` |
| Home page / About Me / Resume | `index.html`, `about-me.html`, `resume.html` |
| CV / resume PDFs | `assets/docs/` |
| Colours, fonts, spacing | `assets/css/site.css` |

### Swiss / US switch

`audience: ch` (now) shows: the Zurich relocation line and availability on the home page, work permit and languages on About Me, metric units first, "CV" in the menu and the Swiss CV PDF. `audience: us` shows the US wording, miles, "Resume" and the US resume PDF. Bits that differ are written as `{% include u.html ch="…" us="…" %}` or `{% if site.audience == "ch" %}…{% endif %}`.

### Adding a project

1. Copy an existing page, e.g. `battle-bot.md`, and change its `title`, `permalink` and text.
2. Put photos in `assets/img/<project>/` and give each a name in `_data/images.yml`.
3. Add an entry to `_data/projects.yml` (its position sets the Featured order).

On a page, `{% include figure.html k="photo-name" alt="…" caption="…" %}` adds a photo and `{% include video.html youtube="VIDEO_ID" caption="…" %}` adds a video.

## Preview locally (optional)

```sh
bundle install
bundle exec jekyll serve
# open http://localhost:4000
```
