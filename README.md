# Skimventory

Skimventory is a scan-first personal inventory app for books, tools, pantry items, and anything else you need to keep track of. You point your camera at a barcode, the app looks the item up from a public product database and saves it to your inventory, and you can add and manage your items anywhere, with data synced to your account.

## Features

- Main item type and mock data
- Reusable item card
- Bottom tab navigation (`Inventory` and `Stats` tabs with per-tab stack navigators)
- Inventory list screen with filtering and sorting
- Global Zustand store (`useItemsStore`) persisted with `AsyncStorage` (`skimventory-items`, `version: 1`), `hydrated` rehydration gating, immutable add/update/delete actions, `resetToDefaults` with `Alert.alert` confirmation in Stats, and a `useItem` selector- Stats overview screen updating live from global store data with an empty state
- Item detail screen with dynamic route (`/item/[id]`) and dynamic header title
- Add Item (`/new-item`) and Edit Item (`/edit-item`) screens sharing a reusable `ItemForm`
- About screen and not-found screen (`+not-found`) with safe direct-link back navigation
- Supabase auth
- Barcode scanning
- Product lookup API
- Add / edit / delete items
- Categories and filtering
- Empty and loading states
- Local persistence (`AsyncStorage` via Zustand `persist` middleware, `partialize` for `items` only)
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

## Saved on the device

| State | Saved? | Reason |
| --- | --- | --- |
| `items` (inventory items array) | **Yes** | Data the user created or modified; must survive restarts |
| `hydrated` (rehydration flag) | **No** | Runtime launch flag; only describes this app start |
| Totals, category counts, filtered/sorted lists | **No** | Derived from `items` |
| `attempt` (retry counter) | **No** | Screen-level UI state |
| `refreshing` (pull-to-refresh state) | **No** | Screen-level UI state |
| `filter` (selected category filter) | **No** | Screen-level UI state |
| `sort` (selected sort order) | **No** | Screen-level UI state |
| `values` (form field values) | **No** | Ephemeral form state |
| `submitted` (form submit attempted flag) | **No** | Ephemeral form state |
| `saving` (form save in-progress flag) | **No** | Ephemeral form state |
| Auth tokens / secrets (future) | **No** | Secret; belongs in `SecureStore`, not `AsyncStorage` |

## State Map

| State | Screens / Components | Local or Global |
| --- | --- | --- |
| `items` (inventory items array) | Inventory list, Item details, Edit item, Stats tab | **Global** |
| `hydrated` (`boolean`) | Inventory list, Stats tab | **Global** *(runtime only, not persisted)* |
| `attempt` (retry counter) | Inventory list | **Local** |
| `refreshing` (pull-to-refresh state) | Inventory list | **Local** |
| `filter` (selected category filter) | Inventory list | **Local** |
| `sort` (selected sort order) | Inventory list | **Local** |
| `values` (form field values) | New item, Edit item (`ItemForm`) | **Local** |
| `submitted` (form submit attempted flag) | New item, Edit item (`ItemForm`) | **Local** |
| `saving` (form save in-progress flag) | New item, Edit item (`ItemForm`) | **Local** |
| `item` (selected item lookup state) | Item details | **Global** *(replaced by store selector)* |

### Selector Note

Returning a new object literal from a Zustand selector creates a new reference on every render, causing repeated re-render checks that can hit "Maximum update depth exceeded" unless memoized with `useShallow` or split into individual primitive/state selectors.

## Screenshots

### Themes

| Light Mode | Dark Mode |
| --- | --- |
| ![Home in Light mode](docs/light-mode.jpg) | ![Home in Dark mode](docs/dark-mode.jpg) |

### Tabs

| Inventory Tab | Stats Tab |
| --- | --- |
| ![Inventory Tab](docs/inventory-tab.jpg) | ![Stats Tab](docs/stats-tab.jpg) |