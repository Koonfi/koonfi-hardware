# Koonfi PC Upgrade

**Find out whether a PC upgrade will fit before you pay for it.**

Paste one or more quotes and describe your desktop PC. The assistant checks each part against what you already own and tells you what will not fit, what nobody has confirmed yet, what each quote really costs and what to ask the seller first.

The plugin contains one skill. It starts no server and runs no code on your computer.

## Try it

The offers in the first question are made up.

> Both fictional offers are dated 2026-12-29. I have 300 mm of GPU space after installing my radiator. A costs PLN 2,180 delivered and is 310 mm long. B costs PLN 2,270 plus PLN 20 shipping and is 285 mm long. Both are gross prices for self-installation. The seller confirms the width, cable space and power budget for both but gives no connector specification for B. Which quote can I accept? What should I ask first?

A good answer accepts neither quote yet: A is 10 mm too long, and the power connector of B is not confirmed.

> Will an MSI GeForce RTX 5070 Ti Gaming Trio OC fit in my Fractal Design North? I have a 750 W power supply.

> Can I run Qwen3 14B with a 32K context on an RTX 5060 Ti 16 GB with 32 GB of RAM?

The skill works with the facts you paste. If you also connect [Koonfi](https://claude.ai/directory/koonfi), the assistant can look up named parts and memory estimates. Without it, it asks for the missing facts.

## Limits and privacy

- Check the final measurements and connectors on the manufacturer's page.
- The skill does not look up shop prices, predict FPS or place orders. It skips laptops and complete prebuilt PCs.
- The skill itself sends nothing to Koonfi. If you connect Koonfi, it receives the details used in a lookup, such as part names. See the [privacy policy](https://koonfi.eu/privacy-policy).
- Remove names, addresses, account numbers, order numbers and serial numbers before you paste a quote.

## Help

If a part is not recognized, give its exact model name and check that Koonfi is connected. Report other problems in [Issues](https://github.com/Koonfi/koonfi-hardware/issues).

Examples and tests are in the [main repository](https://github.com/Koonfi/koonfi-hardware). License: [MIT](LICENSE).
