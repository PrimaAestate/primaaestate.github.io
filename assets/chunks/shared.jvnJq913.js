const e=[{date:"2026-12-22",version:"v0.1.8",apps:["hello-hero","web-copilot","cashier-desk"],notes:`Performance

- Streamlined pre-request token checks for normal text and image requests with sufficient balance, reducing response latency while preserving exact usage-based credit settlement.
- Existing chat and voice models, credit balances, and in-app purchase credit pack amounts are unchanged.`,extras:{"cashier-desk":`Features

- Added AI dish photo generation and retouching powered by Gemini Nano Banana 3 (6× reference multiplier; uncached input, cache reads, and image output priced separately).
- Optimized generated image delivery for faster menu photo downloads.
- Enabled standard 1M, 5M, and 10M consumable token packs alongside a starter free balance.`}},{date:"2026-12-22",version:"v0.2.0",apps:["hello-hero"],notes:`Features

- Added real-time 1-on-1 voice call support powered by Gemini Live 1 (4× reference multiplier; text input 0.5×, text output and thinking 3×, audio input 2×, audio output 8× on the same $1.50 per 1M credits baseline as Gemini 4 text chat).
- Existing text chat models, TTS voices, credit balances, and in-app purchase credit pack amounts are unchanged.`},{date:"2026-12-19",version:"v0.1.7",apps:["hello-hero","web-copilot"],notes:`Features

- Gemini Helium replaces Gemini 4 Hydrogen as the default chat model. Its 2× reference multiplier and pricing are unchanged, and it now offers thinking levels from minimal to extra-high.
- The default thinking level is now medium (previously high) for Gemini Helium and Gemini 4 Neon; Gemini 4 Carbon stays at medium.
- Older app versions that still request Gemini 4 Hydrogen are automatically served by Gemini Helium (2×) without requiring an app update.
- Existing credit balances and in-app purchase credit pack amounts are unchanged.`},{date:"2026-12-15",version:"v0.1.6",apps:["hello-hero","web-copilot"],notes:`Features

- All chat models now use Gemini 4: Gemini 4 Hydrogen is now the default model (2× reference multiplier), alongside Gemini 4 Neon (3×) and Gemini 4 Carbon (5×).
- Chat token deductions are lower across all Gemini 4 tiers: server reference multipliers change from 5× to 2× for Hydrogen, 11× to 3× for Neon, and 13× to 5× for Carbon. Actual deductions continue to price uncached input, cache reads, and output (including thinking) separately.
- Gemini 3.5 Flash-Lite and Gemini 3.8 Flash are no longer listed in the chat catalog. Older app versions that still request them are automatically served by Gemini 4 Hydrogen (2×) without requiring an app update, with minimal thinking mapped to Hydrogen's low level.
- Existing credit balances and in-app purchase credit pack amounts are unchanged.`,extras:{"hello-hero":"- Voice-reply (TTS) routing and rates are unchanged (Gemini 3.8 Flash-Lite TTS at 4× and Gemini 3.8 Flash TTS at 6×; standard rates from January 1, 2027 at 08:00 China Standard Time (UTC+8) remain 8× and 11×)."}},{date:"2026-11-19",version:"v0.1.5",apps:["hello-hero","web-copilot"],notes:`Features

- Gemini 4 Neon is now available as an optional chat model with a server reference multiplier of 11× (thinking levels low to extra-high, defaulting to high). Gemini 3.5 Flash-Lite remains the default model.
- Text-token deductions are lower across all chat models: server reference multipliers change from 3× to 2× for Gemini 3.5 Flash-Lite, 5× to 3× for Gemini 3.8 Flash (standard from January 1, 2027 at 08:00 China Standard Time (UTC+8): 10× to 5×), 7× to 5× for Gemini 4 Hydrogen, and 11× to 7× for Gemini 4 Carbon during its introductory period until December 1, 2026 at 08:00 China Standard Time (UTC+8) (standard: 23× to 13×). The reductions differ by model rather than a uniform 50% discount.
- Actual deductions continue to price input, output (including thinking), and cached tokens separately rather than applying one flat multiplier.
- In-app purchase prices are unchanged.`,extras:{"hello-hero":"- Voice-reply (TTS) reference multipliers are also lower: Gemini 3.8 Flash-Lite TTS changes from 6× to 4× (standard from January 1, 2027 at 08:00 China Standard Time (UTC+8): 11× to 8×) and Gemini 3.8 Flash TTS from 8× to 6× (standard: 15× to 11×)."}},{date:"2026-11-13",version:"v0.1.4",apps:["hello-hero","web-copilot"],notes:`Features

- Gemini 4 Hydrogen is now available as an optional chat model, with a server reference multiplier of 7×. Gemini 3.5 Flash-Lite remains the default model.
- Gemini 4 Argon is no longer listed. If an older version still requests Argon, the service uses Flash-Lite instead.
- Default thinking levels now follow each model's official defaults. Hydrogen defaults to high and also allows an extra-high option.
- Carbon's introductory and standard pricing is unchanged. In-app purchase prices are unchanged.`},{date:"2026-11-11",version:"v0.1.3",apps:["hello-hero","web-copilot"],notes:`Features

- Gemini 4 Carbon is now available alongside Gemini 4 Argon. Gemini 3.5 Flash-Lite remains the default model.
- In app versions that support the server model list, Carbon appears after that list refreshes. Older versions may not show it.
- Carbon uses the same component-based token pricing as Argon: introductory reference 11× until December 1, 2026 at 08:00 China Standard Time (UTC+8), then standard 23×. Actual deductions distinguish input, output/thinking, and cached tokens rather than applying one flat multiplier.
- In-app purchase prices are unchanged.`},{date:"2026-11-10",apps:["hello-hero","web-copilot"],notes:`Features

- Text-token deductions are lower: server reference multipliers change from 5× to 3× for Gemini 3.5 Flash-Lite, 9× to 5× for Gemini 3.8 Flash, and 23× to 11× for Gemini 4 Argon during its introductory period (standard: 46× to 23×). The reductions differ by model, not a uniform 50% discount.
- Actual deductions still price input, output (including thinking), and cached tokens separately; the reference multiplier is not one flat rate for every token.
- In-app purchase prices are unchanged.`,extras:{"hello-hero":"- Voice-reply pricing has increased. Text input and generated audio are now charged separately, replacing the previous total-token rule."}}];export{e as s};
