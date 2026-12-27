# Agentnumber10.com

25 skills for search and AI search (AEO, also called GEO) in Claude, with
your Agentnumber10.com account as the data source. They audit a site the way
a careful consultant would, make the fixes in your own code as a pull
request, and check each fix on the live site. Through Agentnumber10.com they
also show what ChatGPT, Claude, Perplexity, Gemini and Google AI Overviews
answer about you, before a fix and after it, with keyword, backlink, Google
Maps and Search Console data.

## Free checks, and signing in

The plugin adds one Agentnumber10.com server, and its checks of a single page
(`check_page`, `check_ai_crawlers`, `check_llms_txt`) need no account. They
also work in the Claude app, where a skill cannot fetch pages itself. Ask
Claude to check a page and it uses them; `aeo-audit` starts with the crawler
check.

Only the tools that read your own workspace ask you to sign in, and they ask
at the moment you first use one: in Claude Code, run `/mcp`, choose
`agentnumber10` and sign in. The audit and content skills need no account:
they read your site's public pages.

## The skills

| Skill | What it does | Needs |
| --- | --- | --- |
| `brand-context` | Writes one brand file the other skills read: domain, market, competitors, priority pages, buyer questions | Nothing |
| `connect-data` | Signs in to Agentnumber10.com, or reads a Search Console export, and checks it | Nothing |
| `seo-audit` | Technical and on-page audit: indexing, redirects, titles, canonicals, sitemaps, structured data, local, e-commerce, hreflang; Core Web Vitals from Agentnumber10.com | Nothing (Core Web Vitals need Agentnumber10.com) |
| `aeo-audit` | Can AI assistants read and quote you: AI crawler access, content without JavaScript, the brand as an entity, answer-ready pages, llms.txt | Nothing |
| `page-check` | One page in depth, with a short fix list | Nothing |
| `seo-fix` | Makes the fixes in your code, one commit each, and opens a pull request listing the check for every fix | Nothing |
| `verify-fix` | Runs each fix's check on the live site and reports pass or fail with the evidence | Nothing |
| `technical-seo` | How search engines crawl and index the site: status codes, redirects, canonicals, noindex, robots.txt, sitemaps, soft 404s, duplicates | Nothing |
| `schema` | Structured data in JSON-LD, microdata and RDFa, checked against the page; new JSON-LD written only from facts the page shows | Nothing |
| `site-architecture` | Click depth, orphan pages, hub pages, broken internal links, and the internal links to add | Nothing |
| `images` | Alt text on content images, sizes, formats, lazy loading and the LCP image | Nothing |
| `international-seo` | hreflang both ways, language and region codes, `lang` that matches the text, country targeting | Nothing |
| `llms-txt` | Checks your /llms.txt, or writes one from the site's real pages | Nothing |
| `content-refresh` | Pages that are out of date, and what needs a fresh source | Nothing |
| `competitor-pages` | Honest "X vs Y" and "alternatives to X" pages, every competitor claim sourced and dated | Nothing |
| `programmatic-seo` | Pages from a template and a dataset, without thin pages, duplicates or index bloat | Nothing |
| `ai-visibility` | Real answers from ChatGPT, Claude, Perplexity, Gemini and Google AI Overviews: how often they name or cite you | Agentnumber10.com |
| `ai-competitors` | Who the assistants name instead of you, ranked on the same answers | Agentnumber10.com |
| `prove-fix` | AI visibility before and after each fix went live | Agentnumber10.com |
| `search-console` | Your Google Search Console data: queries, pages losing clicks, quick wins, indexing | Agentnumber10.com, or a free Search Console export (indexing needs Agentnumber10.com) |
| `keyword-research` | Keyword ideas, volume and difficulty for your market, what you already rank for, grouped by page | Agentnumber10.com |
| `content-brief` | A brief for one query from what ranks, what AI answers say and cite, and your gaps | Agentnumber10.com |
| `backlinks` | Referring domains, new and lost links by month, the link gap against competitors, and broken backlinks to reclaim | Agentnumber10.com |
| `local-seo` | Your business listing, Maps results across an area, and name, address and phone across the site | Agentnumber10.com (the website checks need nothing) |
| `client-report` | A client-ready AEO and SEO report, shared as a link that opens without a login | Agentnumber10.com |

## What the plugin runs, sends and fetches

- The audit and fix skills run in your Claude session. They fetch your
  site's public pages with one recognisable user agent, at most one request
  a second, and save them under `.agents/audits/raw/`. They never log in
  and never submit forms.
- The plugin adds one MCP server, `https://app.agentnumber10.com/mcp`. Its
  checks of a single page need no account: each takes the address of the
  page to check, and the server then requests that page (and, for the
  crawler and llms.txt checks, the site's robots.txt and llms.txt) from the
  public internet, as a recognisable checker. It keeps a daily count of
  checks per site and per caller for its limits, not the pages.
- The same server's other tools, the ones marked "Agentnumber10.com" above,
  ask you to sign in first. They send your domain and what they
  look up: the questions you track, keyword seeds, competitors' domains,
  business names and map coordinates. Search Console and Google Analytics
  are read only once you connect them in the Agentnumber10.com app. Every
  lookup that uses your plan's allowance asks first.
- `search-console` can read a Search Console export you download instead.
  It reads the files you saved and sends nothing.
- `seo-fix` changes files in your repository on a branch, one commit per
  fix, and asks before it pushes. `client-report` asks before it shares a
  report link.
- Nothing else is sent anywhere. The plugin asks for no keys, installs
  nothing, and changes no settings outside your project.

Privacy policy: https://agentnumber10.com/privacy

## The full collection

This plugin is built from the collection in
[akootahq/seo-agent-skills](https://github.com/akootahq/seo-agent-skills),
which also works with other data sources and in other agents.

## License

MIT, as the repository's LICENSE file says.
