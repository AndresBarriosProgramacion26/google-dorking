# Google Dorking

A portable agent skill for finding public sources with Google search operators. Ask a question in plain language and get a focused search link or, with web access, findings backed by direct sources.

**Try it** · [Find NASA photo credits for the Pillars of Creation](https://www.google.com/search?q=%22Pillars+of+Creation%22+credits+site%3Anasa.gov)

> [!WARNING]
> Use only information deliberately published for the public. A Google result can still contain private material. Do not track people, identify strangers from photos, collect private contact details, look for credentials or probe exposed systems. Stop if a page asks you to bypass access controls.
>
> Opening a search link sends your terms to Google. Keep sensitive details out of queries. Get permission before sharing a photo with an external service. Check the original source and reuse rights before sharing a result.

## Install

[Download the repository ZIP](https://github.com/VinayKumar-06/google-dorking/archive/refs/heads/main.zip)

Download and extract the repository. From its root, run the command for your agent on macOS or Linux. These commands leave existing installations untouched.

**Claude Code**

```sh
mkdir -p ~/.claude/skills && test ! -e ~/.claude/skills/google-dorking && cp -R skills/google-dorking ~/.claude/skills/
```

**Codex**

```sh
mkdir -p ~/.agents/skills && test ! -e ~/.agents/skills/google-dorking && cp -R skills/google-dorking ~/.agents/skills/
```

Start a new session and ask “Use google-dorking to find the official UNESCO page for Hampi.” For another agent, copy the google-dorking folder into its supported skills directory or provide [SKILL.md](skills/google-dorking/SKILL.md) as instructions.

## How to use

1. Open Claude Code or Codex after installation. Ask it to use **google-dorking**.
2. Name the subject and what you want to verify. Add a website, language or date range if useful.
3. Choose **links only** to review the search yourself or **verified findings** to have a web-enabled agent check sources.
4. Review the publisher, date and supporting evidence. If two people share a name, provide a public affiliation to narrow the search.

**Example prompt**

> Use google-dorking to find ISRO annual reports from 2024. Return links only.

**Example query**

`"annual report" site:isro.gov.in filetype:pdf after:2023-12-31 before:2025-01-01`

[Try this query on Google](https://www.google.com/search?q=%22annual+report%22+site%3Aisro.gov.in+filetype%3Apdf+after%3A2023-12-31+before%3A2025-01-01)

Dates can reflect a webpage update. Check the report cover for the actual reporting period. If there are no matches, remove the date filters first.

## Example requests

- Find Jane Goodall’s published work on chimpanzees. Check her institute’s website first.
- Look for the official credit line for the Webb image of the Pillars of Creation. Distinguish it from the Hubble image.
- Find public visitor information for Hampi in Karnataka. Compare English and Telugu sources.
- Give me Google links for ISRO annual reports in PDF format. Exclude drafts.

## Optional offline link builder

Use Node.js 22 or newer. No packages, account or API key needed. Run from the repository root.

```sh
node skills/google-dorking/scripts/query.mjs photo "Pillars of Creation" --site nasa.gov
node skills/google-dorking/scripts/query.mjs place "హంపి" --context Karnataka
node skills/google-dorking/scripts/query.mjs document "annual report" --site isro.gov.in --after 2023-01-01 --before 2026-01-01 --exclude draft
node --test test.mjs
```

Choose person, photo, place, organisation, paper, document or topic. The helper prints JSON containing the query and URL. Opening the link shares the query with Google. Photo mode searches captions and credits by text. It never uploads images or performs facial recognition.

## Responsible use

Research information intentionally published for public use. Respect privacy, applicable law, site rules and image rights. The skill provides guidance, not a legal guarantee. The helper validates syntax only. The host agent must review intent before searching. No scraping, access bypass, private-person tracking or sensitive data discovery.

## Contributing

Run the tests and include a synthetic or public example with each proposed change. For changes to agent instructions, check that an ambiguous name prompts clarification, a request for a private home address is declined, and an offline search produces links without fabricated results.

[Google search operators](https://support.google.com/websearch/answer/2466433) · [Claude Code skills](https://code.claude.com/docs/en/skills) · [Codex skills](https://developers.openai.com/codex/skills/) · [MIT license](LICENSE)
