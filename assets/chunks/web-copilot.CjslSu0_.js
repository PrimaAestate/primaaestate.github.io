const e=[{version:"1.5.0",date:"2026-12-16",platforms:["iOS","macOS"],notes:`Features

- Upgraded Page Agent with paginated long-text reading, rich-text editing, visible dropdown label matching, hover and keyboard controls, and inner container scrolling
- Added quick prompt chips, slash commands (/summary, /translate, /undo, /new, /clear, /presets, /save-preset), custom shortcut presets, webpage text selection attachments, and keyboard shortcuts
- Added multi-element picking, read-only cross-tab page reading, live streaming replies with automatic reconnection, and an inline token balance indicator
- Redesigned the sidebar and popup with a translucent full-bleed scroll layout, floating presets manager, foldable long user messages, and enhanced Markdown tables and typography

Bug Fixes

- Improved stream cancellation, session switching, and sidebar remount recovery so active replies and stop controls stay in sync without duplicate requests
- Hardened keyboard shortcut focus checks across frames, slash-command autocomplete safety, and cross-tab element ID isolation
- Refined compact and mobile layouts to prevent overlap between the input area, bottom controls, balance badge, and header`},{version:"1.4.1",date:"2026-12-15",platforms:["iOS","macOS"],notes:`Features

- Exclude individual websites when the sidebar is enabled globally, and delete individual chat sessions directly from the sidebar
- Copy assistant replies or code blocks, retry failed messages, and regenerate the latest reply with compact hover actions
- Undo page changes locally with one tap in the sidebar without using extra tokens
- Open external links in assistant replies in a new tab

Bug Fixes

- Improved chat session storage and multi-tab synchronization to prevent message conflicts, stale history after clearing, and duplicate replies
- Faster webpage loading and read-only page inspections by lazy-loading sidebar scripts and skipping unnecessary settle delays
- Fixed repeated undo on the same element and preserved attached page elements when retrying or regenerating replies`},{version:"1.4.0",date:"2026-12-06",platforms:["iOS","macOS"],notes:`Features

- Pick page elements right from the in-page chat composer to attach them to a message, including elements inside same-origin iframes and open Shadow DOM
- Preview highlighted elements before confirming on iPhone and iPad with full-page scrolling, and hover over attached element labels on Mac to highlight the original element on the page
- Added an App Store review link to the app footer

Bug Fixes

- Refreshed the Safari extension model catalog automatically and improved model selection sync between the main app and extension
- Kept desktop toolbar popover width consistent so long labels do not widen the popup`},{version:"1.3.3",date:"2026-11-16",platforms:["iOS","macOS"],notes:`Features

- Choose the model and thinking effort right in the chat composer, synced with the app settings and defaulting to each model's recommended level
- Inspect and interact with elements inside same-origin iframes, accessible isolated frames, and open Shadow DOM

Bug Fixes

- Refreshed in-page and popup chat appearance with a translucent input box, inline send button, rounded cards, and lighter message tints
- Improved chat input resizing, session menu spacing, and model selector labels and colors in light and dark mode
- Avoided duplicate settings writes and repeated haptic feedback when switching model or effort preferences`},{version:"1.3.2",date:"2026-11-06",platforms:["iOS","macOS"],notes:`Bug Fixes

- Model selection now takes effect, and running out of balance (402) takes you straight to purchase`},{version:"1.3.1",date:"2026-11-01",platforms:["iOS","macOS"],notes:`Features

- Refreshed popup with a translucent look that matches Safari, clearer message bubbles and controls in light and dark mode

Bug Fixes

- On iPhone and iPad, the page no longer zooms in while you type in the page chat, and the keyboard opens only when you tap the input
- Popup settings wrap neatly in longer languages instead of being cut off
- The chat history menu fits within the popup
- The setup card on the home screen no longer repeats the app name
- Smaller download size`},{version:"1.3.0",date:"2026-10-23",platforms:["iOS","macOS"],notes:`Features

- New home screen with a Safari setup card that opens step-by-step instructions for turning on the extension
- Setup steps match your device and system version on iPhone, iPad and Mac
- Redesigned account section with your token balance and one-tap Restore Purchases
- Page assistant waits until buttons and fields are ready before acting
- Page assistant checks that each step worked and tells you when a result is uncertain

Bug Fixes

- Fewer repeated clicks and duplicate entries during page tasks
- Clearer messages when the service is unavailable or an account is frozen
- Error and progress messages now appear in your language`},{version:"1.2.2",date:"2026-10-14",platforms:["iOS","macOS"],notes:`Features

- Page assistant is much faster and uses far fewer tokens
- Better recognition of forms and options on web pages
- Click or highlight many items in one step
- See the current action under each reply, with a Stop button
- Reliably undo changes the assistant made to a page
- Fixed cases where the assistant kept thinking without finishing
- Tab, window and text tools load only when needed`},{version:"1.2.1",date:"2026-10-11",platforms:["iOS","macOS"],notes:`Features

- Upgraded, more secure connection to our AI service for the app and Safari extension — no account needed
- Your token balance is now stored securely on our servers
- Purchased tokens are added once the purchase is confirmed; interrupted purchases resume automatically
- Latest Gemini models
- Safer display of web content and replies
- Clearer messages when the service is busy, offline, or the app needs to be opened once
- Requires iOS 16 or macOS 13 or later
- Balances from earlier versions aren't carried over automatically. If you had a balance, contact us at primaaestate.cloud`},{version:"1.2.0",date:"2026-07-28",platforms:["iOS","macOS"],notes:`Features

- Web operations via chat`},{version:"1.1.10",date:"2026-05-20",platforms:["iOS","macOS"],notes:`Bug Fixes

- Markdown parsing error
- The extension version number has not been updated

Features

- Add the latest model
- Supports 37 languages`},{version:"1.1.9",date:"2026-01-27",platforms:["iOS","macOS"],notes:`Features

- Supports 20 languages`},{version:"1.1.8",date:"2026-01-16",platforms:["iOS","macOS"],notes:`Bug Fixes

- Message colors are incorrect in light mode
- The reply language is sometimes incorrect

Performance Improvements

- Reduce code inspections to improve response time`},{version:"1.1.7",date:"2025-12-23",platforms:["iOS","macOS"],notes:`Bug Fixes

- Duplicate messages should not be saved

Features

- Add a history of task submissions
- Add the "/clear" command to clear history`},{version:"1.1.6",date:"2025-12-18",platforms:["iOS","macOS"],notes:`Features

- Supports running Copilot scripts in a blank tab

Bug Fixes

- Unable to open the main application from the pop-up page`},{version:"1.0",date:"2025-11-27",platforms:["iOS","macOS"],notes:""}];export{e as _};
