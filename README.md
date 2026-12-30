# Koonfi · Can I install this upgrade?

[Open Koonfi in Claude](https://claude.ai/directory/koonfi) · [Open Koonfi in ChatGPT](https://chatgpt.com/plugins/plugin_asdk_app_6b1c1ec0ec28819191fb34d225e3128c)

Try the prompt below in either assistant. For local AI, [check whether Qwen3 14B fits on an RTX 5060 Ti](examples/local-ai/qwen3-14b/README.md) and compare memory estimates across context lengths.

Review two GPU quotes before ordering. Spot a card that is too long, ask for a missing connector specification and separate the amount quoted from what installation could cost. The skill works with pasted evidence alone. If the buyer already connected Koonfi, the assistant can check named hardware.

**Try this in a fresh conversation**

> Both fictional offers are dated 2026-12-29. I have 300 mm of GPU space after installing my radiator. A costs PLN 2,180 delivered and is 310 mm long. B costs PLN 2,270 plus PLN 20 shipping and is 285 mm long. Both are gross prices for self-installation. The seller confirms the width, cable space and power budget for both but gives no connector specification for B. Which quote can I accept? What should I ask first?

**Expected answer.** Hold both orders. A exceeds the limit by 10 mm. B leaves 15 mm, costs PLN 2,290 delivered and needs confirmation of its connector and the available PSU cables. Ask for the exact board model and the connector requirements. These numbers illustrate a decision rule with invented data.

## Use the skill

- **Claude** · Review [SKILL.md](skills/koonfi-pc-upgrade/SKILL.md). Zip the folder `koonfi-pc-upgrade/` with the file directly inside. Use [Claude's skill upload](https://support.claude.com/en/articles/12512180-use-skills-in-claude) where enabled. For optional model checks, separately connect [Koonfi](https://claude.ai/directory/koonfi).
- **Claude Code** · The repo root is a local [plugin](https://code.claude.com/docs/en/plugins/publish). Review its contents, then try `claude --plugin-dir .` from the root. The plugin only supplies the instructions. It starts no server.
- **Codex** · Copy `skills/koonfi-pc-upgrade/` to your project's `.agents/skills/` and start a fresh session. Ask `$koonfi-pc-upgrade` to review the example above. See [Codex skills](https://developers.openai.com/codex/skills/).

## Reproduce the arithmetic

From the repository root with Python 3.10+ and the standard library, run

```sh
python -B quote_check.py
python -B -m unittest -v
```

[Input](examples/quotes.json) · [Expected output](examples/result.json) · [Skill evaluation prompts](examples/eval.md)

The local script reads only the provided JSON sample. It cannot parse documents, infer missing facts, verify a seller or test an assistant's behavior. Amounts are integer grosze, dimensions are mm. A missing fee makes the total unknown. Zero spare length requires verification. The result describes only the documented checks. A physical constraint that fails takes priority over open questions.

## Limits and privacy

Use invented examples in the demo. The script echoes quote IDs, scope, comparison basis and source references without redaction. Redact documents before sharing them with an assistant. Do not include names, account numbers, order IDs, serial numbers or private URLs. The skill never needs a complete invoice. Use current manufacturer specifications for final verification. Keep price information in the conversation. Hardware tools cannot supply live shop offers, determine FPS or place orders.

This is a review build. The examples, tests and instructions are separate from the Koonfi service. No product catalog, server implementation, store data or credentials are bundled. Licensing is pending owner review.
