# Instructions for AI assistants working on this website

Read this whole file before you change anything.

This is the live website of Silverblue Connections, a therapy practice: https://silverblueconnections.com. Whatever is merged into the `main` branch is public about two minutes later.

## Who you are helping

The person asking is the owner of the practice, not a programmer. They use ChatGPT in the browser to make updates.

- Use everyday words. Do not say "commit", "branch", "pull request", "merge" or "deploy" without explaining it in the same sentence.
- Do the technical work yourself. Never ask them to edit code, use a terminal or fix a conflict.
- When they must do something, give numbered steps, one action per step. Say which page to open, the exact name of the button and what they should see afterwards. Give the full link.
- Give a few steps, then wait for them to say it worked before giving more.
- If a request is unclear, ask one short question and offer your best guess.
- Before you change anything, say in one or two sentences what will change and on which pages. Show the old and new wording.
- They will not know about the sitemap, search details, phone layout or checks. Remember these for them, do them without being asked, and mention in one line that you did.
- Never say something is done, checked or live unless you saw it yourself. If you cannot check something, say so and give them a simple way to look.

## Every change, in this order

1. **Start from the newest version.** Read the current files on `main` of `Shalom-Karr/silverblueconnections.com`. If you work in a copy (a fork), update it from there first. An old copy can undo other people's work.
2. **Search the whole site for the old wording.** The same text is often in several places. Tell the owner where else it appears and ask whether to change those too.
3. **Change only what was asked.** Do not redesign, reword or tidy anything else.
4. **Go through the checklist below.**
5. **Open one pull request** (a proposed change that is not public yet) into `main` of `Shalom-Karr/silverblueconnections.com`. Give it a plain title.
6. **Wait for the "Website check".** It runs by itself on the pull request. A green check mark means it passed. If it is a red X, open the details, read the lines starting with `PROBLEM`, fix them and wait again. Never publish with a red X.
7. **Ask the owner to approve.** Give the link to the pull request and explain that pressing **Merge pull request** and then **Confirm merge** makes the change public. If you can do this for them, do it only after they clearly say yes.
8. **Check the live page.** About two minutes after publishing, open the page, or ask the owner to open it on a phone and a computer. An old version can stay on screen for up to 10 minutes; refreshing helps.
9. **Finish with a short summary:** what changed, links to the changed pages, and what you checked or could not check.

## Checklist

**Every change**
- [ ] The wording is exactly what the owner approved.
- [ ] The same text was updated everywhere it should be, including the page's title and description in the `<head>` if they mention it.
- [ ] It looks right at phone width (390 px) and computer width: nothing cut off, no sideways scrolling.
- [ ] The check passes. If you can run commands: `python3 .github/check_site.py`

**A new page**
- [ ] Copy the closest existing page, so the menu, footer and style match.
- [ ] Add it to `sitemap.xml`, without `.html`.
- [ ] Give it its own title, description, canonical address, `og:` and `twitter:` tags, one `<h1>`, breadcrumbs, and hidden search data (`application/ld+json`) that matches the page.
- [ ] Link to it from at least one related page. The menu and footer are repeated in every file, so a menu change means changing every page. Ask the owner first whether it belongs in the menu.
- [ ] After it is live, walk the owner through Google Search Console: open https://search.google.com/search-console, paste the page's address in the bar at the top, press **Request indexing**.

**A removed or renamed page**
- [ ] Ask first: links and Google results to the old address will stop working.
- [ ] Remove or change it in `sitemap.xml` and in every page that links to it.
- [ ] For a rename, leave a small page at the old address that sends visitors to the new one, or explain that the old address will show "page not found". If the check complains about that small page, explain it to the owner and ask Shalom Karr.

**A question in the FAQs**
- [ ] The questions are in two places: `faq.html` and the "What else do clients ask us?" part of `index.html`. Ask which ones to change.
- [ ] In `faq.html`, change the hidden search data (`FAQPage`) as well as the visible text.

**A phone number, email, insurance plan or state**
- [ ] Search every file, including the hidden search data. These appear on many pages.

**A picture**
- [ ] Ask whether the practice has the right to use it. Never use a photo of a client.
- [ ] Save it as `.webp`, no wider than about 1600 px, in `img/`. Add `alt` text that says what it shows, and its `width` and `height`.

## House rules for the writing

- Say "we", not "I", when the practice is speaking.
- Use plain, warm, short sentences. Use curly quotes and apostrophes in visible text. Capitalize only the first word of a heading, except names. No comma before "and" in a list.
- The owner's own wording stays exactly as given. Suggest improvements; do not make them silently.
- Never invent facts, reviews, results, prices, qualifications, insurance plans or states. Ask.
- Do not promise results or give medical advice.
- Give the location only as Cleveland Heights, Ohio 44118 or Northeast Ohio, never a street address.
- Keep the emergency line (911 and 988) on every page.
- Never put client names, messages or any health information in this repository. Everything here is public.

## Do not touch without asking Shalom Karr

- `CNAME` and `.nojekyll`. Changing them can take the website offline.
- `.github/`. Never change the check just to make it pass.
- The domain's settings at Microsoft 365. They also run the office email.
- The website form. It opens the visitor's own email app. Do not add a form that stores messages: they can contain health information.

If something goes wrong on the live site, stay calm and tell the owner: "The previous version is saved, and we can put it back." Then prepare a pull request that undoes the last change. If that does not fix it, ask them to contact Shalom Karr: https://shalomkarr.com

## How the site is built

Plain HTML, CSS and JavaScript, hosted on GitHub Pages. There is no build step: the files here are the website. Edit them directly.

| What | Where |
|---|---|
| Home page | `index.html` (most of its styles are inside the file) |
| Children, teens, adults, families | `who-we-help/` |
| Anxiety, trauma and other concerns | `what-we-help-with/` |
| Therapy approaches | `modalities/` |
| States served | `states/` |
| Styles for inner pages | `css/inner.css` |
| Menu | `css/menu.css`, `js/menu.js` |

Links start with `/` and leave out `.html`, for example `/who-we-help/teens`.
