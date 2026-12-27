# maclab-website

Lab website, built with [Jekyll](https://jekyllrb.com/) and hosted on GitHub Pages.
Live site: https://www.uncgmaclab.com/

## Editing the site

You can edit any file directly on github.com (open the file, click the pencil
icon, then "Commit changes"). The live site updates about a minute later.

| To change… | Edit |
|---|---|
| Lab name, tagline, department, email, menu | `_config.yml` |
| Lab members | `_data/people.yml` (photos go in `assets/img/people/`) |
| Graduate student alumni (name, degree, year, linked thesis or dissertation title) | `_data/alumni.yml` |
| Publications | `_data/publications.yml` (PDFs go in `assets/pdf/`; `in_press: true` lists a paper under In Press until it is in an issue) |
| News (home page shows the newest 5) | `_data/news.yml`, newest at the top (photos go in `assets/img/news/`) |
| Home page text (headline, intro, research blurbs) | the top of `index.html` |
| Banner, lab mark, research icons | `assets/img/` (`banner-waves.svg`, `lab-mark.svg`, `icons/`) |
| Research page (text, figures, selected publications) | `research.html` (figures in `assets/img/research/`; selected papers are tagged `featured:` in `_data/publications.yml`) |
| Whether graduate applicants are being considered, and for which term (home page and Join Us page) | `_data/graduate_admissions.yml` |
| Join Us page | `join.md` |
| Join Us email buttons (subject lines and the outline filled into the email) | `_includes/apply-email.html` |
| Colors and layout | `assets/css/style.css` |

Content was imported from the previous Wix site (uncgmaclab.com) on
December 2, 2026, and publication details were checked against Crossref.
`PUBLICATIONS-CHECKLIST.md` (not part of the website) lists the publications
that still need a final PDF.

## Hosting and the domain

GitHub Pages builds the site from the **main** branch (repository
**Settings → Pages**, Source: **Deploy from a branch**, folder **/ (root)**).

The domain uncgmaclab.com is registered at Wix (Domains in the Wix account,
renewed there each year), but the site itself is served by GitHub. Its DNS
records, under **Manage DNS Records** in Wix, point to GitHub:

- A records (host blank): 185.199.108.153, 185.199.109.153,
  185.199.110.153, 185.199.111.153
- CNAME record: www → uncg-mac-lab.github.io
- TXT record: `_github-pages-challenge-uncg-mac-lab`, which keeps the domain
  verified for the uncg-mac-lab organization. Leave it in place.

The custom domain (www.uncgmaclab.com) is entered in **Settings → Pages**,
which stores it in the `CNAME` file. Do not delete that file.

## How students apply (Join Us page)

The Join Us page lists what to include and asks students to email the address
in `_config.yml` (`email:`) with their resume or CV attached. Its two buttons
open a new email with the subject line ("MAC Lab inquiry: research
assistantship" or "MAC Lab inquiry: graduate study") and a short outline
already filled in. There is no form service, so messages arrive like any other
email. (The site used a FormSubmit upload form until December 2026; it was
removed because submissions did not go through reliably.)

## Previewing locally (optional)

Requires Ruby. From this folder:

```
bundle install
bundle exec jekyll serve
```

Then open http://localhost:4000/
