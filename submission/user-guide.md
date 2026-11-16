# Empty Chair user guide

Empty Chair shows which teams a Confluence decision affects, and which of them are not part of it yet.

## Get started

1. Install Empty Chair on your Confluence Cloud site. It also reads Jira, so allow access to Jira when you are asked.
2. Open any proposal, RFC, or decision record in Confluence.
3. In the byline under the page title, click **Empty Chair**. The first time, Atlassian asks you to allow access. Click **Allow access**.

The first check of a page takes about 20 to 40 seconds. After that, the result is stored until the page changes.

## Read the round table

Each affected team gets a seat:

- **Seated:** someone from the team commented on or edited the page.
- **Listening:** someone from the team read the page, according to the Teamwork Graph, but nobody has said anything.
- **Empty chair:** the team's work depends on what the decision changes, but nobody from the team has joined.

Click a team to see why it is affected: the Jira issues, service requests, and Confluence pages that depend on the change, and the people to ask.

If the Teamwork Graph is not available on your site, the panel says so and does not guess who read the page.

## Invite missing teams

1. Keep **Invite** ticked for the teams you want to bring in.
2. Click **Draft invitations**. Empty Chair writes a specific invitation for each missing team and a short nudge for each listening team.
3. Edit the text if you like, then click **Review and post**. Empty Chair posts one page comment that mentions each contact.

Nothing is posted until you confirm.

## Use it in Rovo and MCP clients

In Rovo Chat, choose the **Empty Chair** agent in the agent picker and ask, for example:

- "Who is missing from this decision?" (paste the page link)
- "Which open decisions have empty chairs?"
- "Draft an invite for the missing teams."

The same three tools are available through the Atlassian MCP server, so MCP clients such as Claude can call them too.

## Try it without your own data

On a page without a decision, click **See a sample analysis** to see all three states with fictional teams. You can also create a small demo company (five Confluence spaces with linked pages) from the panel.

## Limits

- Each site can run 40 fresh checks per day. Stored results stay available after the limit is reached.
- Empty Chair only shows what the current user can already see in Confluence and Jira.

## Privacy and support

- Privacy policy: https://gist.github.com/Philshirt18/5b1b6155ba0489175eae9c460e207534
- Support: philipp.schaefer.dev@gmail.com
