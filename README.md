# Koonfi PC Upgrade

**Find out whether a PC upgrade will fit before you pay for it.**

This is a free skill for Claude Code, Claude and Codex. Paste one or more quotes and describe your PC. The assistant checks each part against what you already own and tells you:

- what will not fit, for example a graphics card longer than your case allows
- what nobody has confirmed yet, for example the power connector
- what each quote really costs with shipping and other fees
- the one question to ask the seller first

It is made by [Koonfi](https://koonfi.eu/), a PC hardware comparison site and PC builder.

## Install

**Claude Code**

```
/plugin install koonfi-pc-upgrade@anthropic-plugin-directory
```

This installs the published version from the Claude directory. To install from this repository instead:

```
/plugin marketplace add Koonfi/koonfi-hardware
/plugin install koonfi-hardware@koonfi
```

Use one of the two, not both. They contain the same skill.

**Codex**

```sh
codex plugin marketplace add Koonfi/koonfi-hardware
codex plugin add koonfi-hardware@koonfi
```

**Claude on the web or desktop.** Open [Koonfi PC Upgrade in the Claude directory](https://claude.ai/customize/plugins/id/13595ed7-fa85-495e-b231-4634b59e62cd%40anthropic-plugin-directory?via=directory). You can also download this repository, zip the folder `plugins/koonfi-hardware/skills/koonfi-pc-upgrade` and [upload it as a skill](https://support.claude.com/en/articles/12512180-use-skills-in-claude).

The plugin contains [one text file with instructions](plugins/koonfi-hardware/skills/koonfi-pc-upgrade/SKILL.md). It starts no server and runs no code on your computer.

## Try it

Start a new conversation and paste this example. The offers are made up.

> Both fictional offers are dated 2026-12-29. I have 300 mm of GPU space after installing my radiator. A costs PLN 2,180 delivered and is 310 mm long. B costs PLN 2,270 plus PLN 20 shipping and is 285 mm long. Both are gross prices for self-installation. The seller confirms the width, cable space and power budget for both but gives no connector specification for B. Which quote can I accept? What should I ask first?

A good answer accepts neither quote yet:

| Quote | Length | Total | Verdict |
|---|---|---:|---|
| A | 10 mm too long | PLN 2,180 | Blocked |
| B | 15 mm to spare | PLN 2,290 | Needs evidence: power connector |

The first question to ask is which power connector card B uses, and whether your power supply has the cable for it.

Two more questions to try. With [Koonfi connected](#add-koonfi-data-optional), the assistant can look up the named parts and the memory estimate. Without it, it asks for the missing facts.

> Will an MSI GeForce RTX 5070 Ti Gaming Trio OC fit in my Fractal Design North? I have a 750 W power supply.

> Can I run Qwen3 14B with a 32K context on an RTX 5060 Ti 16 GB with 32 GB of RAM?

## Add Koonfi data (optional)

The skill works with the facts you paste. If you also connect Koonfi, the assistant can look up named parts, for example the clearance in your case or the recommended power supply.

[Koonfi in Claude](https://claude.ai/directory/koonfi) · [Koonfi in ChatGPT](https://chatgpt.com/plugins/plugin_asdk_app_6b1c1ec0ec28819191fb34d225e3128c)

## Example: will Qwen3 14B fit on an RTX 5060 Ti?

[![Memory estimate for Qwen3 14B on an RTX 5060 Ti 16 GB: 11.8 GB at 4K tokens fits, 17.0 GB at 32K tokens exceeds the budget](examples/local-ai/qwen3-14b/preview.png)](examples/local-ai/qwen3-14b/README.md)

At 32K tokens the Q5_K_M file needs more memory than the 16 GB card has. The smaller Q4_K_M file fits. [See the numbers and the data](examples/local-ai/qwen3-14b/README.md).

## Limits and privacy

- Results are only as good as the facts you give. Check the final measurements and connectors on the manufacturer's page.
- The skill does not look up shop prices, predict FPS or place orders. It skips laptops and complete prebuilt PCs.
- The skill itself sends nothing to Koonfi. If you connect Koonfi, it receives the details used in a lookup, such as part names. See the [privacy policy](https://koonfi.eu/privacy-policy).
- Remove names, addresses, account numbers, order numbers and serial numbers before you paste a quote. The skill never needs a full invoice.

## For developers

`quote_check.py` applies the same decision rule to [the example above](examples/quotes.json), so you can see exactly how each verdict is reached. It needs Python 3.10 or newer and no packages.

```sh
python -B quote_check.py
python -B -m unittest -v
```

The [expected output](examples/result.json) uses grosze (1/100 PLN) and millimetres. The script checks the arithmetic only. To judge an assistant's answers, use these [test prompts](examples/eval.md).

To try a local copy of the plugin, run `claude --plugin-dir plugins/koonfi-hardware` in the repository folder.

## License

[MIT](LICENSE). You may use, change and share these files if you keep the copyright notice. The license covers this repository only, not the Koonfi website, its data, name or logo.

Questions and corrections are welcome in [Issues](https://github.com/Koonfi/koonfi-hardware/issues).
