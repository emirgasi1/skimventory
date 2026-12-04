# Skimventory

Skimventory is a scan-first personal inventory app for books, tools, pantry items, and anything else you need to keep track of. You point your camera at a barcode, the app looks the item up from a public product database and saves it to your inventory, and you can add and manage your items anywhere, with data synced to your account.

## Features

- Main item type and mock data
- Reusable item card
- Bottom tab navigation (`Inventory` and `Stats` tabs with per-tab stack navigators)
- Inventory list screen with focus-aware refresh, filtering, and sorting
- Stats overview screen
- Item detail screen with dynamic route (`/item/[id]`) and dynamic header title
- Add Item (`/new-item`) and Edit Item (`/edit-item`) screens sharing a reusable `ItemForm`
- About screen and not-found screen (`+not-found`) with safe direct-link back navigation
- Supabase auth
- Barcode scanning
- Product lookup API
- Add / edit / delete items
- Categories and filtering
- Empty and loading states
- Local persistence (settings / simple copy)
- Cover images in Supabase Storage

## Item Form Plan

| Field | Input | Keyboard | Rule |
| --- | --- | --- | --- |
| `title` | Text | `default` (`words` capitalization) | Required; non-empty after trimming whitespace |
| `creator` | Text | `default` (`words` capitalization) | Optional; if provided, must not be only whitespace |
| `barcode` | Text | `numeric` | Required; at least 4 characters after trimming whitespace |
| `category` | Choice (chips) | None | Required; must select one of `book`, `tool`, `pantry`, or `other` |
| `year` | Number | `number-pad` | Optional; if provided, must be a valid whole number between `0` and the current year |
| `addNotes` / `notes` | Switch + Text | `default` (`sentences` capitalization) | Optional; shown only when the switch is enabled, non-empty if toggled on |

## Screenshots

### Themes

| Light Mode | Dark Mode |
| --- | --- |
| ![Home in Light mode](docs/light-mode.jpg) | ![Home in Dark mode](docs/dark-mode.jpg) |

### Tabs

| Inventory Tab | Stats Tab |
| --- | --- |
| ![Inventory Tab](docs/inventory-tab.jpg) | ![Stats Tab](docs/stats-tab.jpg) |