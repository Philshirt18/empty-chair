## Inspiration

A platform team retires Payments API v1 on March 31. The RFC is reviewed, discussed, approved. On March 30, Finance Ops finds out that their monthly invoice export runs on that API.

Nobody hid anything. The evidence was all there: open Jira issues built on v1, customer requests in Jira Service Management, a runbook in the Finance space. It just never got connected to the decision page. **Most bad decisions aren't made by the wrong people in the room. They're made without the right people in it.**

Empty Chair makes the people who aren't in the room visible, while there is still time to ask them.

## What it does

Open any proposal, RFC, or decision record in Confluence and click **Empty Chair** in the byline. It shows a round table of every team the decision affects:

- **Seated:** someone from the team commented on or edited the page.
- **Listening:** someone from the team read the page, according to the **Teamwork Graph**, but hasn't said anything.
- **Empty chair:** the team's work depends on what the decision changes, but nobody from it has joined.

Every chair comes with **evidence**: the Jira issues, service requests, and Confluence pages that depend on the change, plus the person to ask. One click drafts a specific **invitation** for each missing team and a short **nudge** for each listening team, written from that evidence. You edit them, confirm, and Empty Chair posts **one page comment that @mentions the right people**. Nothing is sent without confirmation.

The same check is available everywhere people already work:

- **Rovo agent:** "Who is missing from this decision?" or "Which open decisions have empty chairs?"
- **Atlassian MCP server:** the same three tools for MCP clients such as Claude.
- **Byline title:** the page itself shows "3 empty chairs" before you even open the panel.

## How we built it

Empty Chair is a Forge app that **runs entirely on Atlassian**, with no external services and no egress.

| Capability | What Empty Chair uses it for |
|---|---|
| Confluence byline item, Custom UI (React, TypeScript) | The round-table panel and the live "3 empty chairs" title |
| Forge LLMs (Claude) | Extracting what the decision *changes* (not what replaces it), one-line reasons, invitations, nudges |
| Jira, Jira Service Management, Confluence REST APIs | Finding the work that depends on those subjects and grouping it by team |
| Teamwork Graph API (persisted Cypher queries) | Who viewed the page in the last 30 days; which Atlassian teams people belong to |
| `rovo:agent` + `action` modules | The Rovo agent and three reusable tools |
| `rovo:mcp` module | The same tools on the Atlassian MCP server |
| Forge KVS | Caching per page version, the list of checked decisions, a daily limit of fresh checks |

The pipeline: the LLM reads the page and extracts the subjects the decision changes, with search phrases → Jira, JSM, and Confluence are searched for work that depends on them → results are grouped into teams (Atlassian teams from the graph where people share one, otherwise projects and spaces) → each team's participation is checked against comments, edits, and Teamwork Graph page views → the LLM writes one evidence-based reason per team.

One analysis engine powers the panel, the Rovo agent, and the MCP server, so all three always give the same answer. Every call runs **as the current user**, so Empty Chair only shows what that person can already see.

## Challenges we ran into

- **Not overclaiming.** A missing comment doesn't prove someone didn't read the page, so "haven't seen it" became "haven't joined". When the Teamwork Graph can't answer, the panel says so instead of treating it as "nobody read it".
- **The author problem.** On small teams, the decision's author files tickets in other teams' projects. Those tickets must not make the other team look involved, so the author only counts toward a team when assigned to its work.
- **Relevance without dropping real dependencies.** A runbook titled "Monthly invoice export" doesn't mention Payments API v1 in its title, but depends on it. The model now sees the search phrases that matched each item and may only drop a team when its titles clearly use the phrase in a different sense.
- **Tone.** A nudge to a team that read the page but stayed quiet must not sound like surveillance. Nudges are two sentences and never mention views or tracking.
- **Cost and predictability.** Analyses are cached per page version, a larger model handles reasoning while a smaller one writes short texts, and each site has a daily limit of fresh checks.

## Accomplishments that we're proud of

- A result you understand in two seconds: the round table.
- Evidence behind every chair, and nothing posted without confirmation.
- One engine behind three surfaces: Confluence, Rovo, and MCP.
- Honest when data is missing, instead of guessing.
- Approved on the Atlassian Marketplace during the hackathon, Partner Supported and with the Runs on Atlassian badge.

## What we learned

The Teamwork Graph changes what an app can know about collaboration. "Who read this?" used to be guesswork; now it's a query. That also means an app has to be careful with the answer: use it to invite people in, never to call them out.

## What's next

- A space-level view of open decisions that still have empty chairs.
- A reminder when a decision moves to "decided" while chairs are still empty.
- A Jira entry point: from an epic, see which open decisions affect it.

## Try it in five minutes

1. Open the [Marketplace listing](https://marketplace.atlassian.com/apps/4136034260), click **Get it now**, and install into **Confluence and Jira** on the same site (organization admin needed for the Teamwork Graph scopes). Click **Allow access** the first time you open the panel.
2. On any Confluence page, click **Empty Chair** in the byline → **Try it with a demo company** → **Create demo company**.
3. Wait a minute for search indexing, click **Open the demo decision**, then **Empty Chair**. You see four teams as empty chairs, with evidence.
4. Click **Draft invitations**, edit one, and **Review and post**.
5. In Rovo Chat, pick the **Empty Chair** agent and ask "Who is missing from this decision?" with the page link.

The demo company is Confluence-only, because an app can't create Jira projects. **See a sample analysis** shows all three states with fictional data. The video shows them on a site with real Jira data and real people.

## Bonus prizes

- **Best Agents (Rovo):** a `rovo:agent` with three `action` modules that other agents can invoke as tools: `find-missing-stakeholders`, `draft-stakeholder-invite`, `list-open-decisions`.
- **Best app with Atlassian MCP:** a `rovo:mcp` module exposes the same three tools; the video shows Claude calling `find-missing-stakeholders` on the demo RFC. Enable it under admin.atlassian.com → Apps → Sites → Connected apps → Empty Chair → "Expose tools to MCP-compatible apps".
- **Best apps with Teamwork Graph integration:** the graph answers what REST APIs can't: who viewed the decision page (this is what separates "listening" from "empty") and which Atlassian teams people belong to (so chairs carry real team names).
- **Best Marketplace published app:** published on the Atlassian Marketplace as a free app, Partner Supported, with the Runs on Atlassian badge: https://marketplace.atlassian.com/apps/4136034260
