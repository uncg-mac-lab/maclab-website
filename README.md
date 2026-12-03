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
| News on the home page | `_data/news.yml` |
| Home page intro | `index.md` |
| Research, Join, Contact pages | `research.md`, `join.md`, `contact.md` |
| Colors and layout | `assets/css/style.css` |

Text in `[square brackets]` is placeholder content to replace.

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
