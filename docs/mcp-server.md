# Koonfi MCP server

**PC hardware answers inside your AI assistant.** Koonfi checks whether parts fit together, how large a power supply you need, whether an upgrade fits your current PC, and whether a local AI model fits in your graphics memory. It also compares graphics cards, processors, phones and handheld consoles by specifications.

Free, read-only, no account and no API key.

```
https://mcp.koonfi.com/mcp
```

The server is hosted by [Koonfi](https://koonfi.com/) and uses the Streamable HTTP transport.

## Connect

**Claude Code**

```sh
claude mcp add --transport http koonfi https://mcp.koonfi.com/mcp
```

**Codex**

```sh
codex mcp add koonfi --url https://mcp.koonfi.com/mcp
```

**Other clients.** Add a remote server with the address above. Leave authentication empty.

## Try it

> Will an MSI GeForce RTX 5070 Ti Gaming Trio OC fit in my Fractal Design North? I have a 750 W power supply.

> Can I run Qwen3 14B with a 32K context on an RTX 5060 Ti 16 GB with 32 GB of RAM?

> Compare the Steam Deck OLED and the ROG Ally X.

## Tools

| Tool | What it does |
|---|---|
| `check_pc_compatibility` | Checks whether the desktop parts you name fit together: socket, memory type, sizes in the case, cooler, power connectors and wattage |
| `check_pc_upgrade` | Checks whether new parts fit the desktop PC you already have, and what else you would have to replace |
| `estimate_power_supply` | Estimates power draw and the recommended power supply wattage |
| `compare_pc_parts` | Compares two graphics cards or two processors by specifications |
| `check_local_ai_memory` | Calculates how much graphics memory a language model needs, or which models fit a given amount |
| `match_ai_models_to_graphics_card` | Shows which language models fit the graphics card you name, or which cards have enough memory for a model |
| `estimate_pc_electricity_cost` | Estimates how much electricity a desktop PC uses per month and what it costs |
| `calculate_monitor_viewing` | Calculates monitor size, pixel density and viewing distance |
| `find_phones` | Ranks recent phones by what matters to you, for example camera, battery or low weight |
| `compare_phones` | Compares two or three phones by specifications |
| `compare_handhelds` | Compares two or three handheld gaming consoles by specifications |
| `find_tablets` | Lists tablets with features confirmed by the manufacturer, for example a pen, keyboard or 5G |
| `open_pc_build_wizard` | Opens the Koonfi PC build wizard with your budget and goal |
| `open_laptop_wizard` | Opens the Koonfi laptop finder with your use and budget |

## Limits

- Results are estimates based on specifications. Check the final measurements and connectors on the manufacturer's page.
- The server returns no product prices, does not predict FPS and does not name a winner in comparisons.
- When a name matches several products, it asks which one you mean. When it has no data for a product, it says so.
- Compatibility checks cover desktop PCs. They do not cover laptops or complete prebuilt PCs.

## Privacy

The server receives the details used in a lookup, such as part names. Do not send names, addresses or order numbers. See the [privacy policy](https://koonfi.eu/privacy-policy).

Questions and corrections are welcome in [Issues](https://github.com/Koonfi/koonfi-hardware/issues).
