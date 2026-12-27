# shalagh.com — content

This repo holds **only the text content** of shalagh.com. No code lives here.
Every `.md` file under `pages/` maps to one page on the live site. Edit a file,
save, and the change appears on shalagh.com on its own within ~2 minutes.

```
edit .md in Obsidian  →  Obsidian Git commits + pushes here
                      →  GitHub tells shalagh.com to rebuild
                      →  shalagh.com shows the new text (~1-2 min)
```

## One-time setup on a new computer

You do **not** need a GitHub account or the code. The computer gets a single key
that reaches only this content.

1. **Install Obsidian** (obsidian.md) and, if it isn't already there, Git.
2. **Get the key set up.** Dror adds this computer's key to the repo, then you
   clone it once:
   ```bash
   git clone git@github.com:drorna/shalagh-content.git
   ```
3. **Open the folder in Obsidian:** *Open folder as vault* → pick the
   `shalagh-content` folder you just cloned.
4. **Install the Obsidian Git plugin:** Settings → Community plugins → Browse →
   "Obsidian Git" → Install → Enable. Then in its settings turn ON:
   - *Auto push after commit*
   - *Auto pull on startup*

That's it. From now on you only ever open Obsidian, edit, and save.

## What's editable

| File | Page | What it controls |
|---|---|---|
| `pages/home.md` | / | The paragraph under "trust the process": write it below the `---` lines (blank line between paragraphs). Empty = nothing shows |
| `pages/about.md` | /about/ | Title (Shalagh), "pronounced shay-la", the "about" heading, "a journey of the heart", every story paragraph |
| `pages/mural-exchange.md` | /mural-exchange/ | Title, "transform your space", and each section: a `## heading` line, then its paragraphs. A paragraph written all in *italics* shows as the grey line under a heading; **bold** works inside a paragraph. The first heading, `explore gallery  >`, shows as the button to /gallery/ |
| `pages/gallery.md` | /gallery/ | Title (and an optional subtitle or short text). The photos come from the site, not from here |
| `pages/contact.md` | /contact/ | Email and the Instagram list (label + handle) |
| `pages/paintings.md` | /paintings/ | Title (and an optional subtitle or short text) |
| `pages/murals.md` | /murals/ | The "the journey" subtitle + intro paragraphs + closing line |
| `pages/portraits.md` | /portraits/ | Subtitle under the title |
| `pages/prints.md` | /prints/ | Subtitle under the title |
| `pages/writing.md` | /writing/ | The whole page — title, subtitle, body paragraphs |
| `Inside Time.md` | — | Not shown at the moment (its home-page box was removed Dec 27, 2026) |
| `Upload.md` | /upload/ | The upload-page note |

## Markdown shape

Every `pages/*.md` file has YAML **frontmatter** at the top (structured fields)
and a **body** below (free-form prose split into paragraphs by blank lines):

```yaml
---
title: about
subtitle: a trust in process
stanza: |
  when I was 23
  I had a vision
quote: |
  enjoy the process of learning about
  yourself in everything you do
tail: follow the jounrey...
ctaLabel: mural
ctaHref: /murals/
---

paragraph one. write naturally — line wraps inside the same paragraph
are fine, the site will reflow them.

paragraph two starts after a blank line.
```

The pipe `|` after `stanza:` and `quote:` means "keep this block of text exactly,
line breaks and all." Use it whenever you want a multi-line value.

The root notes (`Inside Time.md`, `Upload.md`) have **no** frontmatter — just
plain text; the site reads the body only.

## Two computers?

If more than one machine edits this content, let Obsidian pull before you start
(that's what *Auto pull on startup* is for). Editing the same file on two
machines at once can cause a merge conflict — edit from one place at a time.
