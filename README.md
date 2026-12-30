# Yonatan Korem GitHub Page

This repo currently contains a static page that is hosted on GitHub pages.

The goal is to transform it into a repo that holds a production ready system (currently unknown business or requirements) built and maintained using agentic workflows. The GitHub page is supposed to be a host information about Yonatan as a home page, display projects, information, articles, etc.

## Site Content
- Three destinct focus areas: Posts, Projects, and About Me
- Footer has contact information

## Publishing a post
1. Add `posts/<slug>.md`.
2. Add its slug, title, date and description to `posts/index.json`. The description shows in link previews, so write it to stand alone.
3. Run `npm run build` (the first time, run `npm install` before it).
4. Commit everything, including the generated pages, and push to `main`.
