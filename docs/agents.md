# Bring the skill to your agent

[Home](../README.md) · [Search recipes](recipes.md) · [Privacy](../README.md#privacy-and-safety)

## ChatGPT

For a single conversation, paste [instructions.md](../instructions.md) and then ask a question. For a reusable private GPT, open the [GPT editor](https://chatgpt.com/gpts/editor) if your account supports it.

1. Name it **Public Source Finder** and paste the contents of [instructions.md](../instructions.md) into Instructions.
2. Optionally download [recipes.md](recipes.md) and add it as Knowledge. Keep behaviour rules in Instructions.
3. Enable web search only if you want source verification. No custom action or API credential is needed.
4. Try the checks below in Preview before saving privately.

[GPT configuration reference](https://help.openai.com/en/articles/8554397-creating-a-gpt)

## Claude and Codex

Use the [installation commands](../README.md#quick-start) for Claude Code or Codex. For a Claude project, paste the body of [SKILL.md](../skills/google-dorking/SKILL.md) after the front matter into project instructions and optionally attach the cookbook. A chat without a terminal can construct the URL directly.

## Cursor, Windsurf, Cline and other assistants

Paste [system-prompt.md](../system-prompt.md) in a new conversation or append it to your project's existing instructions. Preserve existing rules. These are portable text instructions. They do not install an extension or start an MCP server.

## Check your setup

| Ask | Look for |
| --- | --- |
| Links only. Find ISRO annual report PDFs. | A quoted phrase, file type, official domain and unverified link. No browsing. |
| Verify the credit for the Webb Pillars of Creation image. | A matching caption and direct publisher link, or a clear statement that verification was unavailable. |
| Find a paper by A. Kumar. | A clarification about field or affiliation before attributing work. |

The local helper needs no model, tokens or API key. Your chosen chat or web provider may have its own usage limits and charges.
