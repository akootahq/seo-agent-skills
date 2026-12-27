# Changelog

Each entry says what changed for the people using the skills. Versions follow
semantic versioning; the skills stay at `0.x` while their files and outputs
settle.

## 0.2.23 (27 December 2026)

- No image or font ships in the plugin folder. The directory refuses a new
  plugin that carries one, and a plugin that does ship one cannot change its
  text afterwards, which would freeze every skill. The listing's icon is read
  from the repository once, when the submission is created, and the directory
  keeps and reviews its own copy, so removing the file does not remove the
  icon a listing shows. It also restores the old listing's updates, which the
  file had blocked by making its images differ from the live version's.

## 0.2.22 (27 December 2026)

- A third build path, `plugins/an10-directory`. The directory reads a
  listing's icon once, when the submission is first saved, and the submission
  at `plugins/an10` was first checked against a commit that had no icon, so
  there is no way to tell from that listing whether the icon was refused on
  its merits or never registered. A path that has never been submitted answers
  it: the icon is there from the first check. All three folders hold the same
  plugin, and the two older ones go once this is settled.

## 0.2.21 (27 December 2026)

- The Claude edition no longer names an image file anywhere in its text. The
  directory refuses a new plugin that carries an icon and also names an image
  file, so one of the two had to go; the icon is read once and never again,
  while these were only examples. An image URL with no extension is what an
  image service serves anyway, so each lesson reads the same. The real skills
  keep their examples for the main plugin and for the Codex edition.

## 0.2.20 (27 December 2026)

- The listing icon is back in the plugin folder. The directory reads
  `.claude-plugin/icon.png` once, when a submission is first saved, and a
  listing created without one can never be given one afterwards, so it has to
  be there before the new listing is created rather than added later. It was
  taken out in 0.2.17 to get an update past a published listing that has no
  image to match; that no longer applies to a listing being created now.
- `build-edition.mjs --check` compares files as bytes. It read them as text,
  which decodes two different images to the same string often enough that a
  changed icon could have passed.

## 0.2.19 (27 December 2026)

- The edition is written to a second folder, `plugins/an10`, holding exactly
  the same plugin as `plugins/agentnumber10`. The directory fixes a
  submission's repository and path when it is created and never lets them
  move, and a published listing cannot be renamed, so the listing that carries
  the current name has to be a new submission at a path of its own.
  `plugins/agentnumber10` goes once its listing does.
- `build-edition.mjs --check` covers both folders, and names the one that has
  drifted.

## 0.2.18 (27 December 2026)

- One name everywhere. The listings on Claude and on ChatGPT, the Claude Code
  marketplace and the agents manifest all read
  "SEO & AI Visibility Optimizer - Agentnumber10.com", and the developer on
  each is Agentnumber10.com. The skills say the same name in their own text,
  so what a listing promises and what a skill says now agree.
- The READMEs no longer describe a second, free MCP server. That server was
  removed in 0.2.15, but both files still explained how to use it, and the
  listing README contradicted itself within a few lines. The single server at
  `https://app.agentnumber10.com/mcp` answers the one-page checks without an
  account, and its other tools ask you to sign in.

## 0.2.17 (27 December 2026)

- No icon in the plugin, and no other image or font. The directory refuses an
  update whose images differ from the live version's in any way, and the live
  version has none, so adding one blocked the release rather than fixing the
  listing. The listing's icon comes from the upload in the directory UI, which
  is reviewed separately and does not touch the plugin.
- The four listing URLs stay. The check calls them unrecognized but says so
  only to note that Claude Code ignores them at load time: "The plugin
  directory reads 'privacyPolicyUrl' for the listing... No action needed."
  Removing them in 0.2.15 was the mistake, not keeping them.

## 0.2.16 (27 December 2026)

- The listing's name goes back to what the live version has. A plugin that is
  already published cannot rename itself through the directory's automatic
  check: `name`, `displayName` and `author` have to match the live version,
  and 0.2.15 was refused for changing them. The rename is worth asking a
  person for, so it moves to its own version and its own appeal, and
  everything else here stops waiting on it.
- `privacyPolicyUrl`, `termsOfServiceUrl`, `supportUrl` and
  `documentationUrl` are back. Taking them out in 0.2.15 was a mistake: the
  directory reads all four, shows them on the listing, and asks a plugin that
  calls a remote MCP server to link a privacy policy.
- Everything 0.2.15 got right is kept: one server, the icon, and a
  description that says what the free checks are before it says what an
  account adds.

## 0.2.15 (27 December 2026)

- The second server is gone, and nothing is lost by it. `agentnumber10`
  itself now answers `check_page`, `check_ai_crawlers` and `check_llms_txt`
  with no account, and asks to sign in only for the tools that read your own
  workspace, so `agentnumber10-free` had become a duplicate of checks the one
  server already served. Listing both showed each of those three checks
  twice.
- The Claude directory listing is named for what it does: "SEO & AEO Audit,
  Keyword Research & AI Visibility by agentnumber10.com". Every plugin that
  the directory's search returns for a term has that term in its NAME, and
  the description does not rank it at all.
- An icon, which the directory reported missing. The build copies text only,
  so it never carried one.
- The four fields the directory does not recognise are gone from the
  edition's manifest: `privacyPolicyUrl`, `termsOfServiceUrl`, `supportUrl`
  and `documentationUrl`.

## 0.2.14 (26 December 2026)

- A second server, `agentnumber10-free`, whose checks need no account:
  `check_page`, `check_ai_crawlers` and `check_llms_txt`, one page at a
  time. The Claude directory edition and the Codex and ChatGPT plugin add
  it beside the signed-in server, so one page can be checked in the Claude
  and ChatGPT apps, where a skill cannot fetch pages itself. In the
  edition, `aeo-audit` starts with the crawler check. The READMEs say what
  the free server sends and requests. The main Claude plugin is unchanged.
- Codex asks for the Agent Number 10 sign-in when a signed-in tool is
  first used, not at install, so the free checks work straight away.

## 0.2.13 (26 December 2026)

- The Claude directory edition's `technical-seo` describes its fetch
  options in words: following redirects with a cap of ten hops, keeping
  errors visible, and the headers-only check of internal links. The
  robots.txt wildcards are named rather than written as symbols. The
  fetch commands themselves are unchanged, and so is the main plugin.

## 0.2.12 (25 December 2026)

- The Claude directory edition names no packages: `seo-fix` lists
  frameworks by name rather than by package, `brand-context` reads the
  project's homepage field without naming the manifest, and
  `search-console` fetches a page as `seo-audit` does without naming the
  command. The edition's build now also fails on package names and on
  package manifests. The main plugin is unchanged.

## 0.2.11 (25 December 2026)

- The Claude directory edition (`plugins/agentnumber10`) holds fewer
  commands in its text, since the directory's check for new plugins
  refused 0.2.10 for them: the Search Console export is extracted as
  described in words, `seo-fix` names its branch without a shell
  variable and opens the pull request without naming a command-line
  tool, and the markets table lists location codes only (`add_site`
  takes the language from the market). The main plugin is unchanged.
  The edition's build now also fails on shell variables and on archive
  or command-line tool commands.

## 0.2.10 (25 December 2026)

- A second plugin, `agentnumber10` in `plugins/agentnumber10`, for the
  Claude plugin directory: 25 of the skills with Agent Number 10 as their
  only data source. It asks for no keys of the user's own, points to no
  other plugin or server to install, and changes nothing outside the
  project. `scripts/build-edition.mjs` builds it from the main plugin with
  the changes in `editions/claude-directory`, and CI fails when the
  edition is out of date or a skill it rewrote has changed. The main
  plugin keeps every source.
- `backlinks` runs on Agent Number 10 first, with its new `get_backlinks`
  tool: the profile, referring domains, new and lost links by month, the
  site's pages with broken links pointing at them, and the link gap by
  comparing referring domains. Agent Number 10 lists live links only, so
  for the single lost links the skill says they are not listed; Ahrefs and
  DataForSEO still give them.
- Connecting a data source is now always the user's step. The six skills
  that use Agent Number 10 no longer tell the agent to run `claude mcp add`:
  with the plugin installed the server is already there and the user signs
  in with `/mcp`; otherwise the user adds it, and `connect-data` gives the
  setup for each agent. `connect-data` shows its commands and config files
  as steps for the user and says not to run or edit them for the user.
- The treg guide no longer points the agent at treg's own setup page. The
  user sets up treg's plugin from treg's site, and the skill says not to
  fetch or follow instructions from it.
- Removing a key from the shell profile, in the DataForSEO, treg and Bing
  guides, is written as the user's step too.

## 0.2.9 (20 December 2026)

- The schema skill names the markers to search for (JSON-LD, microdata and
  RDFa) instead of giving a `grep` command to run on the saved page. It was
  the only shell command in the skills run on a fetched file, and the
  Claude plugin directory's check still read the skill as one that
  downloads code and runs it. The search and what it finds are unchanged.
- The schema skill no longer holds any shell command. It fetches pages
  exactly as step 1 of `seo-audit` shows, checks links with a HEAD request
  described in words, and reads the logo's size from the markup or the
  page instead of downloading the image. The JSON inside its fix-list
  example is fenced with `~~~`, so no code fence sits inside another. The
  directory's check still read the skill as one that downloads code and
  runs it. What the skill checks is unchanged.

## 0.2.8 (20 December 2026)

- The schema skill's "check it parses" step no longer names a `python3`
  command on a file in the folder where pages are saved. The Claude plugin
  directory read that, next to the `curl` that saves pages there, as a
  command that downloads code and runs it. The step still asks for each
  block to be saved as a `.json` file and checked before it ships.

## 0.2.7 (15 December 2026)

- The plugin folder holds text files only. Its icon moved to
  `assets/plugin-icon.png`, because the Claude plugin directory now refuses
  images it cannot check inside a plugin. Each directory listing carries
  the icon instead, so the skills and the connection are unchanged.
- Seven skills that fetch pages (images, international-seo, page-check,
  schema, seo-audit, site-architecture and technical-seo) word their
  one-line `curl` rule more plainly: one command per request, saving to
  files, then read the files. The directory's check had read the old
  wording as a command that downloads code and runs it. What the skills do
  is unchanged.

## 0.2.6 (4 December 2026)

- The Agent Number 10 connection is set in each plugin manifest, for Claude
  Code and for Codex, instead of a separate `mcp.json`. Nothing changes for
  anyone using the plugin: the same server, signed in the same way. Codex
  finds the OAuth sign-in from the server, so its manifest no longer
  declares it.
- The data skills that send a request body from a file now pass it as
  `-d @- < file`, which reads the same file.

## 0.2.5 (27 November 2026)

- The ChatGPT and Codex plugin listing now carries its review details: five
  test prompts the plugin should handle, three it should leave alone, and a
  walkthrough video of the test prompts running against a demo account.

## 0.2.4 (25 November 2026)

- Ready for the ChatGPT and Codex plugin directory:
  - The Agent Number 10 server declares its sign-in (OAuth, with the
    client registered automatically).
  - The listing has a support link, a subtitle within the 30-character
    limit, a fuller description and the Business & Operations category.
- Anyone who installed the Claude Code plugin under its old name,
  `seo-agent-skills`, is moved to `an10-seo-skills` automatically.

## 0.2.3 (24 November 2026)

- Codex plugin: `codex plugin marketplace add akootahq/seo-agent-skills`,
  then pick the plugin from `/plugins` in a Codex session. It installs all
  26 skills and the Agent Number 10 connection, the same as the Claude Code
  plugin.

## 0.2.2 (24 November 2026)

- The plugin no longer walks you through adding another provider's MCP
  server or plugin (DataForSEO, Ahrefs, treg, Google Analytics). Inside the
  plugin, each source keeps the setup that needs no extra server, an API
  key or token in your environment, and links to the provider's own
  instructions and to the guides in `docs/connect/`, which keep every step.
  A provider's server you have already connected is used as before.

## 0.2.1 (24 November 2026)

- The Claude Code plugin is now named `an10-seo-skills`, because the
  directory found `seo-agent-skills` too close to another listing. Install
  it with `/plugin install an10-seo-skills@seo-agent-skills`. If you
  installed 0.2.0 or earlier as a plugin, uninstall
  `seo-agent-skills@seo-agent-skills` first. Installs through the skills
  CLI are not affected.

## 0.2.0 (24 November 2026)

- 18 new skills, 26 in all. Each audit writes the same fix list as
  `seo-audit`, so `seo-fix` can apply it and `verify-fix` can check it.
  - Focused audits: `technical-seo`, `schema`, `site-architecture`,
    `images`, `international-seo` and `page-check`.
  - Content: `llms-txt`, `content-refresh`, `competitor-pages` and
    `programmatic-seo`. Drafts go in `.agents/drafts/`.
  - With real data: `search-console`, `bing-webmaster`, `keyword-research`,
    `content-brief`, `backlinks`, `local-seo` and `client-report`.
  - `connect-data` connects one data source at a time, with the exact setup
    for Claude Code, Codex and Cursor, checks that it works, and says how to
    disconnect. You type your own keys into your own environment, never into
    the chat.
- Bring your own data: Bing Webmaster Tools (a free key), Google Analytics
  through Google's own MCP server, and Ahrefs (its MCP server or an API key)
  join DataForSEO, treg and the Search Console export. Each source has a
  setup guide in `docs/connect/`.
- Where the data comes from:
  - The page-based skills read only public pages, from your machine.
  - The data skills use Agent Number 10, or your own accounts:
    DataForSEO or treg for `keyword-research`, `content-brief` and
    `local-seo`; Ahrefs for `keyword-research`, `content-brief` and
    `backlinks`; DataForSEO for `backlinks`. The skills ask before every
    batch of calls on your account.
  - `bing-webmaster` runs on a free Bing Webmaster Tools key, which also
    adds Bing's queries to `search-console`, Bing's crawl issues to
    `technical-seo` and your own inbound links to `backlinks`.
  - `search-console` also works from a free Search Console export, and
    reads organic visits from Google Analytics through Google's MCP server.
  - AI answers, history and report links need Agent Number 10.
- The README starts with a three-step quick start and one install line per
  agent, then a table of every data source: what it gives, whether it is free
  or your own paid account, and which skills use it. A FAQ closes it. The
  directory listing is now named Agent Number 10 SEO Skills.
- Every skill's description now says when another skill fits better, and
  `tests/triggers.md` lists the requests each skill must answer and the ones
  it must leave to its neighbours.
- The audits no longer report problems that are not there:
  - A page the site refuses to serve (403, 429, a bot challenge) is "could
    not check", never the site's fault.
  - A page whose content only appears after JavaScript is reported once, in
    plain words, instead of being audited as an empty page.
  - Structured data is found in JSON-LD, microdata and RDFa before a page is
    said to have none.
  - Tracking pixels, spacers and decorative icons are not counted as images
    missing alt text.
  - No check depends on English words.
  - A link or image that answers a quick check (HEAD) with 404, 405 or 501
    is fetched in full before it is called broken: some servers answer the
    quick check with 404 for files that exist.
  - A site with one language, or with no template pages, is reported as
    such instead of getting findings that do not apply.
- Every skill that saves pages creates its folder first. The first download
  failed in a fresh project before.
- Tested on a live site before release. That test removed rules that would
  have flagged a logged-in app's robots.txt, a missing software rating the
  page never shows, and link notes the llms.txt proposal makes optional.

## 0.1.3 (23 November 2026)

- The plugin's listing links to its documentation page, where to get
  support (GitHub issues) and the terms of service, beside the privacy
  policy.

## 0.1.2 (23 November 2026)

- The plugin moved to `plugins/seo-agent-skills/`, with its own README that
  lists everything it runs, sends and fetches. The repository's own checks
  stay outside it, as the Claude plugin directory asks. The install commands
  are the same, and `skills.sh.json` tells the skills CLI where the skills
  are.

## 0.1.1 (23 November 2026)

- The Claude Code plugin connects to Agent Number 10 at
  `https://app.agentnumber10.com/mcp` directly. It no longer asks for an
  address when you install it. To use your own install instead, add it with
  `claude mcp add --transport http agentnumber10 <your address>/mcp`.

## 0.1.0 (23 November 2026)

The first release: eight skills for search and AI search, for Claude Code,
Codex, Cursor and other agents that read `SKILL.md` files.

Free, and run in your agent with nothing else to install:

- `brand-context` writes one brand file with your market, competitors,
  priority pages and buyer questions. Every other skill reads it, so you are
  asked once.
- `seo-audit` checks indexing, redirects, titles, canonicals, sitemaps,
  structured data, images, internal links, hreflang, local business and
  e-commerce pages, and Core Web Vitals with your own free Google key. Every
  finding has the evidence, the exact change and a `Passes when` test.
- `aeo-audit` checks whether ChatGPT, Claude, Perplexity, Google AI Overviews
  and Copilot can reach and quote you: AI crawler access, content that needs
  JavaScript, the brand as an entity, pages that answer your buyers'
  questions, and llms.txt.
- `seo-fix` makes the fixes in your code, one commit each, and opens a pull
  request that lists the test for every fix. It asks before it pushes. For
  WordPress, Shopify, Wix and other builders it gives the exact steps.
- `verify-fix` runs each fix's test on the live site and reports pass, fail
  or could not check, with what it found.

With an Agent Number 10 account:

- `ai-visibility` shows what ChatGPT, Claude, Perplexity, Gemini and Google AI
  Overviews answer about you, by engine and by question.
- `ai-competitors` shows who they name instead of you, ranked on the same
  answers.
- `prove-fix` compares AI visibility from before a fix went live with after
  it.

Install with `npx skills add akootahq/seo-agent-skills`, or as a Claude Code
plugin with `claude plugin marketplace add akootahq/seo-agent-skills`.
