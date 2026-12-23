![Google Dorking — Narrow the search. Verify the source.](docs/search.svg)

<p align="center">
  <a href="instructions.md"><img alt="ChatGPT instructions" src="https://img.shields.io/badge/ChatGPT-Instructions-117864?style=flat-square"/></a>
  <a href="CHANGELOG.md"><img alt="Version 0.2.0" src="https://img.shields.io/badge/version-0.2.0-475569?style=flat-square"/></a>
  <a href="https://code.claude.com/docs/en/skills"><img alt="Claude Code" src="https://img.shields.io/badge/Claude_Code-Skill-c96442?style=flat-square"/></a>
  <a href="https://developers.openai.com/codex/skills/"><img alt="Codex" src="https://img.shields.io/badge/Codex-Skill-087c71?style=flat-square"/></a>
  <a href="#offline-query-builder"><img alt="CLI with zero dependencies" src="https://img.shields.io/badge/CLI-zero_dependencies-3265ae?style=flat-square"/></a>
  <a href="LICENSE"><img alt="MIT or Apache 2.0" src="https://img.shields.io/badge/License-MIT_or_Apache_2.0-6847ad?style=flat-square"/></a>
</p>

<p align="center">
  <a href="#quick-start"><b>Quick start</b></a> ·
  <a href="#how-to-use">How to use</a> ·
  <a href="docs/recipes.md">Search recipes</a> ·
  <a href="#privacy-and-safety">Warnings</a> ·
  <a href="#license">License</a>
</p>

# Google Dorking

Turn a question into an editable Google query, then check the answer against the original publisher. The included command-line tool builds links offline without an account, API key or dependencies.

> [!IMPORTANT]
> **Public research only.** Keep private information out of searches. Use intentionally published sources and respect access restrictions. [Read the safeguards](#privacy-and-safety).

| Ask your agent | Generated query | Try it |
| --- | --- | --- |
| Find ISRO annual reports as PDFs. | `"annual report" filetype:pdf site:isro.gov.in` | [Search](https://www.google.com/search?q=%22annual+report%22+filetype%3Apdf+site%3Aisro.gov.in) |
| Find NASA’s credits for the Webb image. | `"Pillars of Creation" "Webb" credits site:nasa.gov` | [Search](https://www.google.com/search?q=%22Pillars+of+Creation%22+%22Webb%22+credits+site%3Anasa.gov) |
| Find Hampi on UNESCO’s heritage site. | `"Hampi" site:whc.unesco.org` | [Search](https://www.google.com/search?q=%22Hampi%22+site%3Awhc.unesco.org) |

Opening a search sends its terms to Google. The links above are starting points. For example, check the cover of an ISRO report for its reporting period even if the search result shows a different year.

## Quick start

**Try it in chat** · Copy [ChatGPT instructions](instructions.md), [Claude instructions](skills/google-dorking/SKILL.md) or [IDE rules](system-prompt.md) into a conversation. Then ask “Find ISRO annual report PDFs. Links only.” [Detailed setup and checks](docs/agents.md)

**Try it in a terminal** · With Git and Node.js 22+ installed, run this in a fresh directory.

```sh
git clone --depth 1 https://github.com/VinayKumar-06/google-dorking.git && cd google-dorking && node skills/google-dorking/scripts/query.mjs document "annual report" --site isro.gov.in
```

Alternatively, [download the ZIP](https://github.com/VinayKumar-06/google-dorking/archive/refs/heads/main.zip), extract it and open a terminal in the project folder.

From the repository root, choose your agent. The Markdown skill needs no package installation. Node.js is optional.

**Claude Code**

```sh
mkdir -p ~/.claude/skills && test ! -e ~/.claude/skills/google-dorking && cp -R skills/google-dorking ~/.claude/skills/
```

**Codex**

```sh
mkdir -p ~/.agents/skills && test ! -e ~/.agents/skills/google-dorking && cp -R skills/google-dorking ~/.agents/skills/
```

<details>
<summary><b>Windows PowerShell</b></summary>

Choose one destination by setting the agent name to `codex` or `claude`.

```powershell
$agent = "codex"
$root = if ($agent -eq "claude") { "$HOME/.claude/skills" } else { "$HOME/.agents/skills" }
$target = Join-Path $root "google-dorking"
if (Test-Path $target) { throw "Skill already installed. Review the existing copy first." }
New-Item -ItemType Directory -Force -Path $root | Out-Null
Copy-Item -Recurse ./skills/google-dorking $target
```

</details>

**Other agents** · Import the [skill folder](skills/google-dorking) or load [SKILL.md](skills/google-dorking/SKILL.md) as instructions. Start a new session after installing.

## How to use

Ask for a subject, a constraint and the kind of answer you want.

> Use google-dorking to find the original NASA credit for the Webb image of the Pillars of Creation. Check which instrument captured it and link the source.

| Mode | What you receive | Needs web access? |
| --- | --- | --- |
| **Links only** | A query you can edit and a Google link | No |
| **Verified findings** | Direct sources, supporting details and remaining uncertainty | Yes |

A good answer distinguishes the Webb and Hubble images, checks the instrument, and takes the credit line from the matching image page. If the agent cannot open the page, it should label the link as unverified.

### How it works

```mermaid
flowchart TD
    A["Public research question"] --> B["Choose phrase and filters"]
    B --> C{"Verify sources?"}
    C -->|No| D["Return an editable link"]
    C -->|Yes| E{"Web access?"}
    E -->|No| D
    E -->|Yes| F["Read the original source"]
    F --> G["Cite evidence and flag gaps"]
```

### Seven ways to search

| Mode | Example request | What to check |
| --- | --- | --- |
| `person` | Find Jane Goodall’s official biography | Public role and affiliation |
| `photo` | Trace a Webb photograph to its publisher | Caption, instrument and credit |
| `place` | Find Hampi’s UNESCO listing | Site name and region |
| `organisation` | Find ISRO’s Chandrayaan-3 mission page | Publisher and mission name |
| `paper` | Find research on monsoon rainfall | Authors, year and version |
| `document` | Find ISRO annual reports in PDF | Cover year and page |
| `topic` | Find Telugu resources on హంపి | Local spellings and context |

[Open the search cookbook →](docs/recipes.md)

## Offline query builder

Use Node.js 22 or newer from the repository root. No API key or third-party packages are required.

```sh
node skills/google-dorking/scripts/query.mjs document "annual report" --site isro.gov.in
```

**Actual output**

```json
{
  "query": "\"annual report\" filetype:pdf site:isro.gov.in",
  "url": "https://www.google.com/search?q=%22annual+report%22+filetype%3Apdf+site%3Aisro.gov.in"
}
```

| Option | Example | Purpose |
| --- | --- | --- |
| `--site` | `--site nasa.gov` | Focus on one domain |
| `--context` | `--context "James Webb"` | Add a second exact phrase |
| `--exclude` | `--exclude draft` | Remove a distracting phrase |
| `--after` | `--after 2023-12-31` | Set the lower date boundary |
| `--before` | `--before 2025-01-01` | Set the upper date boundary |

The helper prints JSON and exits. It never opens the URL, uploads images, or fetches results.

## Privacy and safety

> [!WARNING]
> Public search results can include material shared by mistake. Stop if you encounter private records, credentials or restricted systems. Never use the skill to track people, identify strangers from faces, or collect private contact details.

- Keep sensitive details out of search queries. Opening a link shares the query with Google.
- Photo mode searches text such as captions and credits. Ask before sharing any image with an external service.
- Check the original publisher before quoting, sharing or reusing a result. The project license covers the skill itself.
- Respect access restrictions, local law and provider terms. The helper checks syntax only. The agent and user must review the purpose of each search.

## Troubleshooting

<details>
<summary>The agent cannot find the skill</summary>

Check that the installed path ends in `skills/google-dorking/SKILL.md`. An extra folder from ZIP extraction can prevent discovery. Start a fresh session and ask for the skill by name.

</details>

<details>
<summary>My search returns few results or the wrong year</summary>

Remove one filter at a time, starting with dates. Try another spelling or a shorter phrase. Page updates can affect search dates, so check the publication itself.

</details>

<details>
<summary>The command rejects my query</summary>

Use a bare domain without a URL scheme or path. Use YYYY-MM-DD for dates. Pass filters as flags and keep the subject free of embedded search operators.

</details>

## Contributing

Browse [good first issues](https://github.com/VinayKumar-06/google-dorking/labels/good%20first%20issue) or see [what changed](CHANGELOG.md). Read the [contribution guide](CONTRIBUTING.md) for local tests, example prompts and review criteria. See [SECURITY.md](SECURITY.md) to report a privacy or security issue.

## License

Choose either the [MIT License](LICENSE-MIT) or the [Apache License 2.0](LICENSE-APACHE). Both full texts ship with this repository. See the [license statement](LICENSE).

`SPDX-License-Identifier: MIT OR Apache-2.0`

---

[Google search help](https://support.google.com/websearch/answer/2466433) · [Claude Code skills](https://code.claude.com/docs/en/skills) · [Codex skills](https://developers.openai.com/codex/skills/) · [Back to top](#google-dorking)
