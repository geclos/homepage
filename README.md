# Homepage

Astro-based personal site with an MDX blog.

## Getting started

1. Install dependencies: `npm install`
2. Start dev server: `npm run dev`
3. Build for production: `npm run build`

## Git hooks

This repo uses a `pre-push` hook (via `simple-git-hooks`) to run `npm run check` + `npm run build` before pushing.

To bypass in a pinch:
- `git push --no-verify`

## Add a rule or a book

- Rules: add a line to `src/data/rules.ts`.
- Books: copy an entry in `src/data/books.ts`.

The pages follow the order in each file. Rules are numbered; books are not.

## Add a blog post

Add a new `.mdx` file to `src/content/blog` with frontmatter:

```mdx
---
title: "Post title"
date: 2026-02-05
description: "Optional summary"
tags: ["optional", "tags"]
heroImage: "/img/hero.jpg"
slug: "optional-custom-slug"
---

Your content here.
```

## Quotes in posts

A Markdown blockquote is set in the text with hand-drawn quote marks. A last
paragraph starting with a dash becomes its source:

```md
> Adding manpower to a late software project makes it later.
>
> — Fred Brooks, *The Mythical Man-Month*
```

For an aside that shouldn’t interrupt reading, start the quote with `[!aside]` and
put it just before the paragraph it should sit beside. On wide screens it moves to
the margin; on narrower ones it stays in the text.

```md
> [!aside]
> Adding manpower to a late software project makes it later.
>
> — Fred Brooks, *The Mythical Man-Month*
```

## Footnotes and lists in posts

Write footnotes in standard Markdown:

```md
Routine coding becomes more commoditized.[^1]

[^1]: Commoditization doesn’t mean “no value.”
```

On wide screens each note sits in the margin beside the paragraph that cites it; on
narrower ones the notes are listed at the end of the post. Footnote markers and
ordered lists are numbered with the pencil digits in `src/assets/pencil-digits`.
