# Kaptain documentation

The English documentation site for [Kaptain](https://github.com/kaptain-sh/kaptain),
an open source Kubernetes node autoscaler. Built with [Rspress](https://rspress.rs/).

[Overview](docs/overview.md) · [Getting started](docs/getting-started.md) · [NodePool status](docs/nodepool-status.md)

## Local development

Use Node.js 22.12 or later and npm. Run these commands from the repository root.

```sh
npm ci
npm run dev
```

Open the local URL printed by Rspress. Edit Markdown in [docs](docs/) and
update the [sidebar](docs/_meta.json) when adding a page.

## Static output

```sh
npm run build
npm run preview
```

Rspress writes the site to `doc_build/`, including static HTML, Markdown for
each page, `llms.txt`, `llms-full.txt`, and `sitemap.xml`.

Set `SITE_ORIGIN` to the public origin at build time for absolute URLs in
the sitemap and AI index. For hosting under a subpath, set `BASE_PATH`
with leading and trailing slashes. The default path is `/`.
