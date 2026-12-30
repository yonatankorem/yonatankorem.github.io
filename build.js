// Turns the markdown in posts/, projects/ and ABOUT_ME.md into static HTML pages.
// Run `npm run build` and commit the output: GitHub Pages serves it as is.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { marked } from 'marked';

const AUTHOR = 'Yonatan Korem';

const read = (path) => readFileSync(path, 'utf8');
const readJson = (path) => JSON.parse(read(path));
const write = (path, content) => {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, content);
};
const escape = (text) =>
    text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const renderMarkdown = (path) =>
    marked.parse(read(path).replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, ''));

const posts = readJson('posts/index.json').sort((a, b) => b.date.localeCompare(a.date));
const projects = readJson('projects/index.json');

const HIGHLIGHT = `<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/highlightjs/cdn-release@11.10.0/build/styles/github-dark.min.css">
    <script src="https://cdn.jsdelivr.net/gh/highlightjs/cdn-release@11.10.0/build/highlight.min.js"></script>
    <script>document.addEventListener('DOMContentLoaded', () => hljs.highlightAll());</script>`;

const SUBSCRIBE = `<div class="subscribe-block">
    <p class="subscribe-label">More like this in your inbox</p>
    <iframe title="Subscribe by email" width="540" height="270" src="https://e66acbad.sibforms.com/serve/MUIFALrrjAC76CNXjVLpzaS2--GmEkw2SuBgQCIqUJ7xBiloiEBkMAWC0vylSwBxa3x0wgu0oPq0Pi-3MguJ79dwl62eC7lLmgfWxzwrVOhZpSqvOU7SBeHS9P23jO-3T93vUY58MmoGakIA4QiO6gyLVNn62wgr9g0ppMXINunuKHDi2zTxtCznaSj0SvbBm0vjYzCzRGa2gbTsfQ==" frameborder="0" scrolling="auto" allowfullscreen style="display:block;margin-left:auto;margin-right:auto;max-width:100%;"></iframe>
</div>`;

const SHARE = `<button class="share-button" type="button">↗ Share</button>
<script src="/assets/share.js" defer></script>`;

const template = read('template.html');

// `path` is the page's URL path, always starting and ending with a slash.
function writePage({ path, title, head = '', content }) {
    const section = path.split('/')[1];
    const values = {
        title: escape(title),
        head,
        content,
    };
    const html = template
        .replace(/\{\{(\w+)\}\}/g, (_, key) => values[key])
        .replace(`<a href="/${section}/">`, `<a href="/${section}/" class="active">`);
    write(`.${path}index.html`, html);
}

const postCard = (p) => `<a href="/posts/${p.slug}/" class="post-card">
    <div class="post-card-header">
        <div class="post-card-title">${escape(p.title)}</div>
        <div class="post-card-meta">${p.date}</div>
    </div>
    <div class="post-card-desc">${escape(p.description)}</div>
</a>`;

const projectCard = (p) => `<a href="/projects/${p.slug}/" class="project-card">
    <div class="project-card-header">
        <span class="project-card-name">${escape(p.name)}</span>
        <span class="badge badge-${p.status}">${p.status}</span>
    </div>
    <div class="project-card-tags">${p.tags.map((t) => `<span class="tag">${t}</span>`).join('')}</div>
</a>`;

const projectHeader = (p) => `<div style="padding: 32px 0 0;">
    <div style="margin-bottom:8px;">
        <span style="font-size:1.4rem;font-weight:700;color:var(--text);margin-right:12px;">${escape(p.name)}</span>
        <span class="badge badge-${p.status}">${p.status}</span>
    </div>
    ${p.repo ? `<a href="${p.repo}" target="_blank" rel="noopener" style="font-family:var(--mono);font-size:0.75rem;color:var(--text-muted);">${p.repo.replace('https://', '')}</a>` : ''}
</div>`;

const list = (heading, cards) => `<div style="padding: 56px 0;">
<h2>${heading}</h2>
${cards.join('\n')}
</div>`;

writePage({
    path: '/',
    title: `${AUTHOR} — Software Architect`,
    content: read('home.html'),
});

writePage({
    path: '/posts/',
    title: `Posts — ${AUTHOR}`,
    content: list('Posts', posts.map(postCard)),
});

for (const post of posts) {
    writePage({
        path: `/posts/${post.slug}/`,
        title: `${post.title} — ${AUTHOR}`,
        head: HIGHLIGHT,
        content: `<a href="/posts/" class="back-link">← posts</a>
<article class="prose" style="padding-top: 24px;">
${renderMarkdown(`posts/${post.slug}.md`)}</article>
${SHARE}
${SUBSCRIBE}`,
    });
}

writePage({
    path: '/projects/',
    title: `Projects — ${AUTHOR}`,
    content: list('Projects', projects.map(projectCard)),
});

for (const project of projects) {
    writePage({
        path: `/projects/${project.slug}/`,
        title: `${project.name} — ${AUTHOR}`,
        head: HIGHLIGHT,
        content: `<a href="/projects/" class="back-link">← projects</a>
${projectHeader(project)}
<article class="prose">
${renderMarkdown(`projects/${project.slug}.md`)}</article>
${SHARE}
${SUBSCRIBE}`,
    });
}

writePage({
    path: '/about/',
    title: `About — ${AUTHOR}`,
    content: `<div class="prose">
${renderMarkdown('ABOUT_ME.md')}</div>`,
});
