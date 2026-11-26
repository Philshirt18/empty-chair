# Devpost submission text

Category: **Apps for Software Teams**
Bonus prizes to tick: Best Agents (Rovo/Assignable agents), Best app with Atlassian MCP, Best apps with Teamwork Graph integration, Best Marketplace published app (review ticket below). Write-ups are in the section "Bonus prizes".
Demo video: https://youtu.be/cENcq7tqyuc
Marketplace review ticket: https://ecosystem.atlassian.net/browse/ECOHELP-185945 (submitted 2026-11-16; replace with the listing URL once approved)
Installation link (Try it out) — NOTE: since the Marketplace submission this link redirects to the Marketplace listing, which is not live yet. If the listing is not approved by about Dec 15, register an unlicensed copy of the app and use its sharing link instead: https://developer.atlassian.com/console/install/ed7cb6b5-539a-4070-b4b3-dbc7dfc3fc76?signature=AYABeLzWfTRztGoS7LKpFzSOV6MAAAADAAdhd3Mta21zAEthcm46YXdzOmttczp1cy13ZXN0LTI6NzA5NTg3ODM1MjQzOmtleS83MDVlZDY3MC1mNTdjLTQxYjUtOWY5Yi1lM2YyZGNjMTQ2ZTcAuAECAQB4CxqLTo9l4lqXuFjNim1xJM%2Bp%2F3TVP9xHS2BrU5DRRucB1qG8PthkkluBL%2BP%2BY5BtRgAAAH4wfAYJKoZIhvcNAQcGoG8wbQIBADBoBgkqhkiG9w0BBwEwHgYJYIZIAWUDBAEuMBEEDGRQNB5Y2TLM4ppx3QIBEIA7V7OIy3TMrdIo7Llq9QHwWrbqAOYsq4uMV2taPwmCWb91EBrgr1foGOwmxspJr3fmFNLIAA0uTO9EbyIAB2F3cy1rbXMAS2Fybjphd3M6a21zOmV1LXdlc3QtMTo3MDk1ODc4MzUyNDM6a2V5LzQ2MzBjZTZiLTAwYzMtNGRlMi04NzdiLTYyN2UyMDYwZTVjYwC4AQICAHi9bVMAkme4qVQX1fQHo6ePw3H40A7cGfz7yrmSfBWMXgFvjIWmX6q0D0%2F1gMo9PnevAAAAfjB8BgkqhkiG9w0BBwagbzBtAgEAMGgGCSqGSIb3DQEHATAeBglghkgBZQMEAS4wEQQM4S9msy8FnvCiR4jEAgEQgDuof82LPaxKvGSt7B9yfhtm4mRcRnIsWVq4fqqdVDdO1ErxzyAR20CgOWFkA07dUXb0x4Ic5axIrX27MQAHYXdzLWttcwBLYXJuOmF3czprbXM6dXMtZWFzdC0xOjcwOTU4NzgzNTI0MzprZXkvNmMxMjBiYTAtNGNkNS00OTg1LWI4MmUtNDBhMDQ5NTJjYzU3ALgBAgIAeDYASx0XCjkny4iLV6vz%2BKtEGSGT6kdt0QRpkn6D%2FlVEASMoC2u3dTUosBBZA%2B17ZJcAAAB%2BMHwGCSqGSIb3DQEHBqBvMG0CAQAwaAYJKoZIhvcNAQcBMB4GCWCGSAFlAwQBLjARBAyxfghWrTyo0KFHW%2BUCARCAO%2BR7rENuo2jYPtmaBFIqYW5NxWuyy0o4O9eEUp5LOLqrj74sh2LwILHiVa2x2STFLpXBuG2etGJhRWQVAgAAAAAMAAAQAAAAAAAAAAAAAAAAABYdszkFwNYX22vdGF5T7Br%2F%2F%2F%2F%2FAAAAAQAAAAAAAAAAAAAAAQAAADLwuKR3jK4hpIKEydCPUujIe4wQv6%2Bx1i0uHaxo%2BJ0hWKX%2F9Oat3wE7TNnHRPcPkyRp9HT8SFkTRFtSLrWlxsIxxAw%3D&product=confluence&product=jira

Top image: screenshot of the round table on the RFC page (5 teams, Team Atlas listening).

## Tagline

See who is affected by a decision, but not at the table.

## Inspiration

Most bad decisions aren't bad because of the people in the room. They're bad because of the people who weren't. A platform team retires an API, and the finance team that exports invoices through it finds out the day before. The information was always there: open Jira issues, support requests, a runbook in another space. Nobody connected it to the decision page.

## What it does

Empty Chair adds a byline item to every Confluence page. On a proposal, RFC, or decision record, it shows a round table:

- **Seated:** teams that commented on or edited the page.
- **Listening:** teams where someone read the page, according to the Teamwork Graph, but nobody has said anything.
- **Empty chairs:** teams whose work depends on what the decision changes, but who haven't joined.

Each team comes with evidence (the Jira issues, service requests, and Confluence pages that depend on the change) and the people to ask. One click drafts a specific invitation for each missing team and a short nudge for each listening team. After you review them, Empty Chair posts one page comment that mentions the right people.

The same check is available as a Rovo agent ("Who is missing from this decision?", "Which open decisions have empty chairs?") and as an Atlassian MCP server, so tools like Claude can call it too.

## How we built it

Empty Chair is a Forge app that runs entirely on Atlassian.

- **Confluence byline item** with a Custom UI panel (React, TypeScript, Vite) and a live title such as "3 empty chairs".
- **Forge LLMs (Claude)** read the page and extract what the decision changes, keeping only the things that change and leaving out replacements and background. They also write one-line reasons, invitations, and nudges, using only the evidence found.
- **Jira, Jira Service Management, and Confluence REST APIs** find the work that depends on those subjects and group it by team.
- **Teamwork Graph** (persisted Cypher queries) answers who viewed the page in the last 30 days and which Atlassian teams people belong to.
- **Rovo agent and actions**, plus a **`rovo:mcp`** module exposing the same three tools.
- **Forge KVS** caches each analysis per page version and enforces a daily limit of fresh checks per site, so LLM usage stays predictable.

Every call runs as the current user, so Empty Chair only shows what that person can already see.

## How it meets the technology requirement

Empty Chair is built on Forge and uses only Atlassian-hosted capabilities: Forge functions, Custom UI, Forge LLMs, Forge KVS, the Teamwork Graph API, Rovo agent and action modules, and the Forge MCP module. It has no external services and no egress, so it qualifies for Runs on Atlassian.

## Bonus prizes

**Best Agents (Rovo):** The app ships a `rovo:agent` ("Empty Chair") with three `action` modules that any agent can invoke as tools: `find-missing-stakeholders`, `draft-stakeholder-invite`, and `list-open-decisions`. In Rovo Chat you ask "Who is missing from this decision?" with a page link, and the agent answers with the affected teams, their evidence, and offers to draft invitations.

**Best app with Atlassian MCP:** A `rovo:mcp` module exposes the same three tools through the Atlassian MCP server. The video shows Claude calling `find-missing-stakeholders` on the demo RFC and getting the same answer as the panel. Admins enable it under admin.atlassian.com → Apps → Sites → Connected apps → Empty Chair → "Expose tools to MCP-compatible apps".

**Best apps with Teamwork Graph integration:** Empty Chair consumes the Teamwork Graph API with persisted Cypher queries for two things the REST APIs cannot answer: who viewed the decision page in the last 30 days (this is what separates "listening" from "empty") and which Atlassian teams people belong to (so teams get their real names instead of project names). If the graph cannot answer, the panel says so instead of guessing.

**Best Marketplace published app:** Submitted to the Atlassian Marketplace as a free app; review ticket: https://ecosystem.atlassian.net/browse/ECOHELP-185945 (vendor "Philipp Schaefer Apps", partner verification completed).

## Testing instructions

**Install**
1. Open the installation link and install into **both Confluence and Jira** on the same site (Jira Service Management optional). Installing apps with Teamwork Graph scopes needs **organization admin** permissions.
2. The first time you open the panel, click **Allow access** once. If you are signed in to several Atlassian accounts, make sure the consent page shows the account you use on the site.

**Fastest way: the demo company**
1. Open any Confluence page and click **Empty Chair** in the byline under the title.
2. Click **Try it with a demo company**, then **Create demo company**. It creates Confluence spaces for Team Atlas, Customer Support, Finance Ops, and Security (keys starting with `EC`) and the page "RFC: Retire Payments API v1 on March 31". Nothing existing is changed.
3. Wait a minute or two for search indexing, click **Open the demo decision**, then **Empty Chair** on that page. You see four teams as empty chairs.

The demo is Confluence-only, because an app cannot create Jira projects. Seated and listening teams need other people on the site; to see all three states, click **See a sample analysis** (labelled, fictional, posts nothing). The video shows them on real data.

**Rovo and MCP**
- Rovo Chat: pick the **Empty Chair** agent and ask "Who is missing from this decision?" with the page link, or "Which open decisions have empty chairs?".
- MCP: an org admin enables "Expose tools to MCP-compatible apps" (see above), then connect an MCP client to the Atlassian MCP server.

**Your own content:** create a Confluence page that proposes changing something named in open Jira issues (for example "Payments API v1"), open it, and click **Empty Chair**. Search indexing can take a few minutes after creating issues or pages.

**Limits:** 40 fresh checks per site per day; stored results stay available after that.

## Challenges we ran into

- **Not overclaiming.** "Haven't seen it" became "haven't joined", because a missing comment doesn't prove someone didn't read the page. When the Teamwork Graph can't answer, the panel says so instead of treating it as "nobody read it".
- **The author problem.** On small teams the decision's author also files tickets for other teams. Those tickets must not make the other team look involved, so the author counts as a team member only when assigned to that team's work.
- **Tone.** Nudges for teams that read but stayed quiet are two sentences long and avoid any wording that sounds like tracking.
- **Platform details.** Scopes that don't match an endpoint show up as a consent loop rather than an error. Per-call logging was the only reliable way to find out which call was failing.

## Accomplishments that we're proud of

- A result you understand in two seconds: the round table.
- Evidence for every claim, and nothing posted without confirmation.
- One analysis engine behind the panel, the Rovo agent, and the MCP server.

## What we learned

The Teamwork Graph changes what an app can know about collaboration. "Who read this?" used to be guesswork. Now it's a query, which also means an app has to be careful about how it uses the answer.

## What's next

- A space-level view that lists open decisions with empty chairs.
- Reminders when a decision moves to "decided" while chairs are still empty.
- Jira-side entry point: from an epic, see which decisions affect it.

## Built with

forge, react, typescript, vite, rovo, teamwork-graph, forge-llm, mcp, jira, confluence, jira-service-management
