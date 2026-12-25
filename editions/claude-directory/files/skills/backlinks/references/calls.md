# Backlink lookups

One tool, `get_backlinks`, with `projectId` (from `list_sites`), `domain`
(the site's or a competitor's) and a `view`. Each call is one live data
lookup and needs `confirm: true` once the user agrees. The
`referring_domains`, `links` and `pages` views list live links only.

| Step | View | Inputs | What to read |
| --- | --- | --- | --- |
| 1. The profile | `summary` | `domain` | `backlinks`, `referringDomains`, `referringMainDomains`, `brokenBacklinks`, `rank`, `spamScore`; `null` means no links were found |
| 2. Referring domains | `referring_domains` | `domain`, `limit` (up to 200) | per domain: `domain`, `rank`, `backlinks`, `dofollow`, `spamScore`, `firstSeen` |
| 3. New and lost over time | `history` | `domain` | per month: `date`, `newBacklinks`, `lostBacklinks`, `backlinks`, `referringDomains` |
| 4. Broken backlinks | `pages` | `domain`, `limit` | the site's own URLs with `brokenBacklinks` above 0: `page`, `brokenBacklinks`, `referringDomains` |
| 5. Link gap | `referring_domains` once for the site and once per competitor | as step 2 | `domain`, `rank`, `backlinks` |

The `links` view gives single live links, strongest linking domain first:
`urlFrom`, `domainFrom`, `urlTo`, `anchor`, `isDofollow`, `domainFromRank`,
`firstSeen`. Use it when the user asks which page links to a given URL.

`rank` is the provider's 0 to 1000 rating of a domain; `spamScore` is 0 to
100, higher is worse. Neither is a Google measure: report them by these
names, not as "authority".

Save each response under `.agents/data/backlinks/` with the view and the
date in its name, so later runs compare like with like.
