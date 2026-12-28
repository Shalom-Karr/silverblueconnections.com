# Silverblue Connections

Website for Silverblue Connections, the therapy practice of Ahuva Blatter, LPCC, in Cleveland Heights, Ohio. The practice works with children, teens, adults and families, in person and online.

**Website:** https://silverblueconnections.com/

The contact form opens your own email with the message filled in, addressed to the practice.

## What is in this repository

Plain HTML, CSS and JavaScript. There is no framework, build step or admin area.

| Path | Contents |
|---|---|
| `index.html` | Home page |
| `who-we-help/` | Children, teens, adults and families |
| `what-we-help-with/` | One page for each concern |
| `modalities/` | One page for each therapy approach |
| `states/` | One page for each state served |
| `css/`, `js/`, `fonts/`, `img/` | Styles, scripts, fonts and images |

## Run it locally

```
git clone https://github.com/Shalom-Karr/silverblueconnections.com.git
cd silverblueconnections.com
python -m http.server 8000
```

Then open http://localhost:8000/. This simple server needs `.html` at the end of inner page addresses. GitHub Pages does not.

## Making changes

The files here are the website. Edit them directly. Anything merged into `main` is live about two minutes later.

AI assistants (ChatGPT, Codex, Claude) must read [AGENTS.md](AGENTS.md) first. A website check runs on every proposed change; run it yourself with `python3 .github/check_site.py`.

## Rights

The text, logo and images belong to Silverblue Connections or their respective owners. Please do not reuse them without permission.

Built by [Shalom Karr](https://shalomkarr.com/).
