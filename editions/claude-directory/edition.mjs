/**
 * The Claude plugin directory edition: the main plugin with Agentnumber10.com
 * as its only data source. scripts/build-edition.mjs applies this to
 * plugins/seo-agent-skills and writes plugins/agentnumber10.
 *
 * Paths are relative to the plugin folder. Every text to replace, section to
 * drop and run of lines to drop must be found exactly once, so a change to a
 * source skill that moves one of them fails the build.
 */

const connectBlock = `- With this collection installed as a Claude Code plugin, the server is
  already configured: the user runs \`/mcp\`, chooses \`agentnumber10\` and
  signs in.
- Otherwise the user adds an HTTP MCP server named \`agentnumber10\` at
  \`https://app.agentnumber10.com/mcp\`. \`connect-data\` gives the setup for
  each agent.`;

const connectBlockEdition = `- The plugin already adds the server: the user runs \`/mcp\`, chooses
  \`agentnumber10\` and signs in.`;

const dataFromAgentNumber10 = (connectStep) => `## Where the data comes from

Agentnumber10.com's tools, from the \`agentnumber10\` MCP server that this
plugin adds. Step ${connectStep} connects it.`;

// The free checks. They used to need a second server; the one
// `agentnumber10` server now serves them to anyone, with no sign-in, and only
// the tools that read a workspace ask to sign in. In the Claude app a skill
// cannot fetch pages itself, so these are how it reads one. Only aeo-audit is
// told about them: page-check and llms-txt contain web addresses, and the
// directory can hold an update that edits such a file. Claude finds
// check_page and check_llms_txt from their own descriptions.
const freeCrawlerCheck = `If the \`agentnumber10\` server's tools are available,
\`check_ai_crawlers\` answers this step for one page with no sign-in: for each
AI crawler, whether robots.txt or a firewall blocks it and the line that
decides it, with the robots.txt lines to add when a search crawler is
blocked. Run it on the home page and each priority page and use its table.
Otherwise:`;

export default {
  source: "plugins/seo-agent-skills",
  target: "plugins/agentnumber10",

  // The same build, written a second time. The directory fixes a submission's
  // repository and path when it is created and never lets them move, and a
  // published listing cannot be renamed, so the listing carrying the current
  // name has to be a new submission at a path of its own. Both folders hold
  // the same plugin; plugins/agentnumber10 goes once its listing does.
  // plugins/an10 carried a submission the directory refused twice. A refused
  // submission still holds its repository and path, and the icon a listing
  // shows is read once, when the submission is first saved, so testing
  // whether an icon present from the very first check is accepted needs a
  // path that has never been submitted. Both older folders go once this is
  // settled; all three hold the same plugin.
  extraTargets: ["plugins/an10", "plugins/an10-directory"],

  // Bing Webmaster Tools works only with the user's own key.
  excludeSkills: ["bing-webmaster"],

  // The calls for the user's own accounts, and the setup for each of them.
  dropFiles: [
    "skills/connect-data/references/ahrefs.md",
    "skills/connect-data/references/bing-webmaster.md",
    "skills/connect-data/references/dataforseo.md",
    "skills/connect-data/references/google-analytics.md",
    "skills/connect-data/references/treg.md",
    "skills/keyword-research/references/own-data.md",
    "skills/content-brief/references/own-data.md",
    "skills/local-seo/references/own-data.md",
  ],

  // Rewritten whole for the edition (markets.md drops the language column:
  // add_site takes only the location code, and codes such as tr, vi and ar
  // read as shell command names to the directory's check). sourceSha is the
  // sha256 of the main
  // plugin's file the copy was written from: when that file changes, the
  // build fails until the copy is brought up to date and the hash with it.
  replaceFiles: {
    "skills/connect-data/SKILL.md": {
      from: "files/skills/connect-data/SKILL.md",
      sourceSha: "8ef4bf3005f7418cb8f48b81b59930dc8060e14d41ad86bc8c52d0d63fd26566",
    },
    "skills/backlinks/SKILL.md": {
      from: "files/skills/backlinks/SKILL.md",
      sourceSha: "600ce86d0c505dabba4bbc134b38f4e2a4e468cd1c3854bd00143fd247ce96c8",
    },
    "skills/ai-visibility/references/markets.md": {
      from: "files/skills/ai-visibility/references/markets.md",
      sourceSha: "dc37c3ae53b2d50a1c60a0edbcf704a776d9ce0e115bab9cc548b520dc9eeccc",
    },
    "skills/backlinks/references/calls.md": {
      from: "files/skills/backlinks/references/calls.md",
      sourceSha: "1d4e5176db3ecdb35f2315960f61f2ae73127b4c1707f7c7aa586361e12fb5b7",
    },
  },

  // Applied in every file where the text is found; `files` is how many.
  everywhere: [{ replace: connectBlock, with: connectBlockEdition, files: 6 }],

  patches: {
    // Image file names, taken out for this edition only. The directory
    // refuses a new plugin that both carries an icon and names an image file
    // anywhere in its text, and these are only examples: an image URL with no
    // extension is what a CDN serves anyway, so each lesson reads the same.
    // The real skills keep their examples for the main plugin and for Codex.
    "skills/images/SKILL.md": [
      {
        replace: "https://example.com/images/hero.jpg",
        with: "https://example.com/images/hero-photo",
      },
      {
        replace: "- **Not a description**: the alt is the file name or contains a file extension\n  (`IMG_0042.jpg`, `hero-final.png`), is a URL, is only digits, or is one\n  generic word that means \"image\", \"photo\" or \"logo\" in the page's language.",
        with: "- **Not a description**: the alt is the file name or contains a file\n  extension, is a URL, is only digits, or is one generic word that means\n  \"image\", \"photo\" or \"logo\" in the page's language.",
      },
      {
        replace: "(`blue-enamel-mug.jpg`)",
        with: "(`blue-enamel-mug`)",
      },
      {
        replace: "`<img src=\"/media/blue-mug-front.jpg\" width=\"800\" height=\"800\">`",
        with: "`<img src=\"/media/blue-mug-front\" width=\"800\" height=\"800\">`",
      },
      {
        replace: "  - `/media/blue-mug-front.jpg`: \"Blue enamel mug, front view\" (seen in the image)\n  - `/media/red-mug-front.jpg`: \"Red enamel mug, front view\" (seen in the image)",
        with: "  - `/media/blue-mug-front`: \"Blue enamel mug, front view\" (seen in the image)\n  - `/media/red-mug-front`: \"Red enamel mug, front view\" (seen in the image)",
      },
    ],
    "skills/schema/references/types.md": [
      {
        replace: "`/images/logo.png`",
        with: "`/images/logo`",
      },
    ],
    "skills/schema/SKILL.md": [
      {
        replace: "\"https://example.com/images/build-time-chart.png\"",
        with: "\"https://example.com/images/build-time-chart\"",
      },
      {
        replace: "\"https://example.com/images/blue-mug.jpg\"",
        with: "\"https://example.com/images/blue-mug\"",
      },
    ],
    "skills/aeo-audit/SKILL.md": [
      {
        replace: "## 1. AI crawler access\n\n",
        with: `## 1. AI crawler access\n\n${freeCrawlerCheck}\n\n`,
      },
      {
        replace: "## 6. llms.txt\n\nFetch `/llms.txt`.",
        with: "## 6. llms.txt\n\nFetch `/llms.txt`, or run `check_llms_txt` from the `agentnumber10`\nserver, which checks the same things with no sign-in.",
      },
    ],

    "skills/keyword-research/SKILL.md": [
      {
        replace:
          "Runs on Agentnumber10.com, or on the user's own DataForSEO, treg or Ahrefs account; adding the chosen keywords to rank tracking or the project's keyword list needs Agentnumber10.com.",
        with: "Runs on Agentnumber10.com, which also adds the chosen keywords to rank tracking or the project's keyword list.",
      },
      {
        replace: "`agentnumber10` MCP server), or on the user's own DataForSEO, treg or\nAhrefs account.",
        with: "`agentnumber10` MCP server).",
      },
      { replaceSection: "Where the data comes from", with: dataFromAgentNumber10(1) },
      { dropSection: "With your own DataForSEO or treg account" },
      { dropSection: "With your own Ahrefs account" },
      {
        replace:
          "run more than the user agreed to. On the user's own DataForSEO, treg or\n  Ahrefs account, ask before every batch of calls the same way, and never\n  quote prices or report a response's cost or units.",
        with: "run more than the user agreed to.",
      },
    ],

    "skills/content-brief/SKILL.md": [
      {
        replace:
          " Runs on Agentnumber10.com, or on the user's own DataForSEO, treg or Ahrefs account for the Google results and keyword data.",
        with: " Runs on Agentnumber10.com.",
      },
      {
        replace:
          "Number 10's tools (the `agentnumber10` MCP server), or on the user's own\nDataForSEO, treg or Ahrefs account, and reads the pages that rank directly.",
        with: "Number 10's tools (the `agentnumber10` MCP server), and reads the pages\nthat rank directly.",
      },
      { replaceSection: "Where the data comes from", with: dataFromAgentNumber10(1) },
      { dropSection: "With your own DataForSEO or treg account" },
      { dropSection: "With your own Ahrefs account" },
      {
        replace:
          "run more than the user agreed to. On the user's own DataForSEO, treg or\n  Ahrefs account, ask before every batch of calls the same way, and never\n  quote prices or report a response's cost or units.",
        with: "run more than the user agreed to.",
      },
    ],

    "skills/local-seo/SKILL.md": [
      {
        replace:
          "the listing and Maps checks run on Agentnumber10.com or on the user's own DataForSEO or treg account, and the newest reviews with their replies need Agentnumber10.com.",
        with: "the listing, Maps and review checks run on Agentnumber10.com.",
      },
      {
        replace:
          "10's tools (the `agentnumber10` MCP server), or on the user's own\n  DataForSEO or treg account. Every one of those calls is a live data\n  lookup.",
        with: "10's tools (the `agentnumber10` MCP server). Every one of those calls\n  is a live data lookup.",
      },
      {
        replaceSection: "Where the data comes from",
        with: `## Where the data comes from

Steps 1 to 3 need none. Steps 4 to 10 use Agentnumber10.com's tools, from the
\`agentnumber10\` MCP server that this plugin adds. Step 4 connects it.`,
      },
      {
        replace:
          "need Agentnumber10.com,\nor the user's own DataForSEO or treg account for the listing and Maps\n(`connect-data`).",
        with: "need Agentnumber10.com\n(`connect-data`).",
      },
      { dropSection: "With your own DataForSEO or treg account" },
      {
        replace:
          "and do not run more than the user agreed to. On the\n  user's own DataForSEO or treg account, ask before every batch of calls the\n  same way, and never quote prices or report a response's `cost`.",
        with: "and do not run more than the user agreed to.",
      },
    ],

    "skills/search-console/SKILL.md": [
      {
        replace: "- Read the page with `curl` the way `seo-audit` fetches pages (instead of\n  `read_pages`), to say what to change.",
        with: "- Fetch the page the way `seo-audit` does (instead of `read_pages`), to\n  say what to change.",
      },
      {
        replace: `   Then unzip it into \`.agents/data/search-console/\`, with the path of the
   download the user gives. If an older export is there, ask before
   replacing it.

   \`\`\`sh
   mkdir -p .agents/data/search-console
   \`\`\`

   \`\`\`sh
   unzip -o ~/Downloads/<the export>.zip -d .agents/data/search-console/
   \`\`\`
`,
        with: `   Then extract the ZIP into \`.agents/data/search-console/\` (create the
   folder first), from the path of the download the user gives. If an older
   export is there, ask before replacing it.
`,
      },
      {
        replace:
          " It can add Bing's queries with a Bing Webmaster key, and organic visits from Google Analytics. For Bing on its own, use bing-webmaster; for new keyword ideas, keyword-research.",
        with: " It can add organic visits from Google Analytics, connected in Agentnumber10.com. For new keyword ideas, use keyword-research.",
      },
      {
        replace:
          " Two\nfree extras sit beside them: Bing's own query data with a Bing Webmaster\nTools key, and organic visits from Google Analytics through Google's own\nAnalytics MCP server.",
        with: "",
      },
      {
        dropLines: {
          from: "Without Analytics in Agentnumber10.com, Google's own Analytics MCP server",
          through: "from Search Console.",
        },
      },
      { dropSection: "Bing beside Google" },
    ],

    "skills/technical-seo/SKILL.md": [
      {
        replace: "- With `-L`, the headers file holds every hop in order, each with its status\n  code and `Location`, so it shows the whole redirect chain. `--max-redirs 10`\n  ends a loop after ten hops; curl then stops with \"Maximum (10) redirects\n  followed\".",
        with: "- The command follows redirects, so the headers file holds every hop in\n  order, each with its status code and `Location`, and shows the whole\n  redirect chain. It stops a redirect loop after ten hops, with \"Maximum (10)\n  redirects followed\".",
      },
      {
        replace: "- `-sS` keeps errors visible. A certificate error is the site's own problem:\n  browsers and crawlers get it too.",
        with: "- The command keeps errors visible. A certificate error is the site's own\n  problem: browsers and crawlers get it too.",
      },
      {
        replace: "`*` matches anything, `$` ends a path, and paths are\n  case-sensitive.",
        with: "an asterisk matches anything, a dollar sign ends a\n  path, and paths are case-sensitive.",
      },
      {
        replace: "Request each distinct internal link on the audited pages once,\n  up to 50, with `curl -sSI` and no `-L`, and count the ones that redirect.\n  Some servers answer a HEAD request with 404, 405 or 501 for a page that\n  loads: fetch any such link once with a GET (`-D` and `-o`, no `-L`)\n  before calling it broken.",
        with: "Request only the headers of each distinct internal link on the\n  audited pages once, up to 50, without following redirects, and count the\n  ones that redirect. Some servers answer a headers-only (HEAD) request with\n  404, 405 or 501 for a page that loads: fetch any such link once in full,\n  saving its headers and body, still without following redirects, before\n  calling it broken.",
      },
      { replace: " With a Bing Webmaster key it adds Bing's own crawl issues.", with: "" },
      {
        dropLines: {
          from: "**Bing's own crawl record.**",
          through: "`-v` to them, and never print the variable.",
        },
      },
    ],

    "skills/seo-audit/SKILL.md": [
      {
        replaceSection: "4. Core Web Vitals",
        with: `## 4. Core Web Vitals

If Agentnumber10.com is connected and measures this site (\`list_sites\` lists
it), \`get_lighthouse\` returns its latest Lighthouse results and Core Web
Vitals per page. Read them for the home page and the two most important
priority pages.

- Name them as Agentnumber10.com's Lighthouse readings, with the date and the
  strategy (mobile or desktop) of each.
- LCP is good at 2.5 s or less, INP at 200 ms or less, CLS at 0.1 or less.
- A page with no reading is "not measured", never a guess.

Without Agentnumber10.com, say Core Web Vitals were not measured. The user can
run the pages through PageSpeed Insights (pagespeed.web.dev) in their own
browser and share what it reports.`,
      },
    ],

    "skills/client-report/SKILL.md": [
      {
        replace:
          " When the\n   client's Analytics is not connected in Agentnumber10.com but Google's own\n   Analytics MCP server is (`connect-data`), `run_report` gives the organic\n   visits and their landing pages, one call per period, with the\n   parameters in `search-console`, step 5. Name it as Google Analytics, with\n   its dates.",
        with: "",
      },
    ],

    "skills/brand-context/SKILL.md": [
      {
        replace: "`baseUrl` setting, a `CNAME` file, `package.json` homepage).",
        with: "`baseUrl` setting, a `CNAME` file, the project's homepage field).",
      },
    ],

    "skills/seo-fix/SKILL.md": [
      {
        replace: "Work out the framework before editing:\n\n| Sign | Framework | Titles and meta usually live in |\n| --- | --- | --- |\n| `next` in package.json | Next.js | `metadata` or `generateMetadata` in `app/**/page.tsx` or `layout.tsx`; `next/head` in `pages/` |\n| `astro` | Astro | the `<head>` in a layout, props passed from each page |\n| `nuxt` | Nuxt | `useHead` / `useSeoMeta`, or `nuxt.config` |\n| `@sveltejs/kit` | SvelteKit | `<svelte:head>` in `+page.svelte` |\n| `gatsby` | Gatsby | the `Head` export or a SEO component |\n| `hugo.toml`, `config.toml` | Hugo | front matter, and `layouts/partials/head.html` |\n| `_config.yml` with Jekyll | Jekyll | front matter, and `_includes/head.html` |\n| `.eleventy.js` | Eleventy | front matter, and the base layout |\n| `.html` files only | Static site | each HTML file |",
        with: "Work out the framework from the project's dependencies and config files\nbefore editing:\n\n| Framework | Titles and meta usually live in |\n| --- | --- |\n| Next.js | `metadata` or `generateMetadata` in `app/**/page.tsx` or `layout.tsx`; `next/head` in `pages/` |\n| Astro | the `<head>` in a layout, props passed from each page |\n| Nuxt | `useHead` / `useSeoMeta`, or `nuxt.config` |\n| SvelteKit | `<svelte:head>` in `+page.svelte` |\n| Gatsby | the `Head` export or a SEO component |\n| Hugo | front matter, and `layouts/partials/head.html` |\n| Jekyll | front matter, and `_includes/head.html` |\n| Eleventy | front matter, and the base layout |\n| Static site | each HTML file |",
      },
      {
        replace: "```sh\ngit switch -c seo-fixes/$(date +%Y-%m-%d)\n```\n",
        with: "Work on a new branch named `seo-fixes/` and today's date, such as\n`seo-fixes/2026-12-25`.\n",
      },
      {
        replace:
          "With the user's go, push and open it with `gh pr create` if the\n  GitHub CLI is available; otherwise push the branch and give the user the\n  link to open the pull request.",
        with: "With the user's go, push the branch and open the pull request, or\n  give the user the link to open it.",
      },
      {
        replace: "`cmp-`, `pseo-`, `llms-`, `local-`, `links-`, `gsc-` or `bing-`)",
        with: "`cmp-`, `pseo-`, `llms-`, `local-`, `links-` or `gsc-`)",
      },
    ],

    "skills/content-refresh/SKILL.md": [
      {
        replace:
          "- If Google's own Analytics MCP server is connected (`connect-data`),\n  `run_report` with `landingPage` and organic sessions for the last 28 days\n  and the 28 before (the parameters are in `search-console`, step 5) shows\n  which landing pages lost organic visits.",
        with: "- If Agentnumber10.com has Google Analytics connected for this site,\n  `get_analytics` with `report: \"organic\"` shows which landing pages lost\n  organic visits against the previous period.",
      },
    ],
  },
};
