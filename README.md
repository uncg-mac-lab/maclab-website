# maclab-website

Lab website, built with [Jekyll](https://jekyllrb.com/) and hosted on GitHub Pages.
Live site (once Pages is turned on): https://uncg-mac-lab.github.io/maclab-website/

## Editing the site

You can edit any file directly on github.com (open the file, click the pencil
icon, then "Commit changes"). The live site updates about a minute later.

| To change… | Edit |
|---|---|
| Lab name, tagline, department, email, menu | `_config.yml` |
| Lab members | `_data/people.yml` (photos go in `assets/img/people/`) |
| Publications | `_data/publications.yml` (PDFs go in `assets/pdf/`) |
| News (home page shows the newest 5) | `_data/news.yml`, newest at the top |
| Home page text (intro, research blurbs, picture caption) | the top of `index.html` |
| Home page drawings | `assets/img/scenes/` (two SVG files) |
| Research, Join Us pages | `research.md`, `join.md` |
| Colors and layout | `assets/css/style.css` |

Content was imported from the previous Wix site (uncgmaclab.com) on
December 2, 2026, and publication details were checked against Crossref.
`PUBLICATIONS-CHECKLIST.md` (not part of the website) lists the publications
that still need a final PDF.

## Turning on GitHub Pages (one time)

1. On GitHub, open the repository's **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**,
   then choose branch **main** and folder **/ (root)**, and click **Save**.

## Previewing locally (optional)

Requires Ruby. From this folder:

```
bundle install
bundle exec jekyll serve
```

Then open http://localhost:4000/maclab-website/
