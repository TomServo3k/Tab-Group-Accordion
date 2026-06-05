# Tab Group Accordion

A Chrome / Microsoft Edge extension that keeps your tab bar clean by automatically collapsing all other tab groups when you expand one — just like an accordion.

## Features

- **Accordion behavior** — expanding a tab group collapses all others in the same window automatically
- **Skip next collapse** — click the badge button in the popup to expand a group without collapsing the others (the toolbar icon shows an `OFF` badge so you know it's armed)
- **Group ungrouped tabs** — one click moves all loose tabs to the right of your existing groups into a gray "Other" group at the end of the tab bar. Tabs intentionally left ungrouped on the left (including pinned tabs) are not touched.
- **Enable / disable toggle** — turn accordion behavior off without uninstalling the extension

## Installation

### From the Chrome Web Store *(coming soon)*

### From the Microsoft Edge Add-ons Store *(coming soon)*

### Manual / Developer Install

1. Download or clone this repository
2. Open `edge://extensions` or `chrome://extensions`
3. Enable **Developer mode**
4. Click **Load unpacked** and select the repository folder

## Usage

| Action | How |
|---|---|
| Accordion on/off | Click the toolbar icon → toggle the **Enabled** switch |
| Expand a group without collapsing others | Click the toolbar icon → **Skip next collapse** (icon badge shows `OFF`) |
| Cancel a pending skip | Click the toolbar icon → **Cancel skip** |
| Group loose tabs into "Other" | Click the toolbar icon → **Group ungrouped tabs as "Other"** |

## Permissions

| Permission | Why it's needed |
|---|---|
| `tabGroups` | Read and update tab group state (collapse / expand / color / title) |
| `tabs` | Read tab positions and group membership |
| `storage` | Persist the enabled toggle and skip-once state across sessions |
| `windows` | Identify the current window when grouping tabs |

No data is collected, transmitted, or stored outside your local browser.

## Contributing

Suggestions and pull requests are welcome. Please open an issue first to discuss significant changes.

This extension is provided free of charge. Copyright is retained by the author — see [LICENSE](LICENSE) for the terms under which it may be used and redistributed.

## License

MIT License — © 2026 Tom Faust / Pearl Lane, LLC. See [LICENSE](LICENSE) for full text.
