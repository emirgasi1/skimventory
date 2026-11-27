# Skimventory

Skimventory is a scan-first personal inventory app for books, tools, pantry items, and anything else you need to keep track of. You point your camera at a barcode, the app looks the item up from a public product database and saves it to your inventory, and you can add and manage your items anywhere, with data synced to your account.

## Features

* Main item type and mock data
* Reusable item card
* Inventory list screen
* Item detail screen with dynamic route (`/item/[id]`) and dynamic header title
* About screen and stack header navigation
* Not-found screen (`+not-found`) and safe direct-link back navigation
* Supabase auth
* Barcode scanning
* Product lookup API
* Add / edit / delete items
* Categories and filtering
* Empty and loading states
* Local persistence (settings / simple copy)
* Cover images in Supabase Storage

## Screenshots

| Light Mode | Dark Mode |
| --- | --- |
| ![Home in Light mode](docs/light-mode.jpg) | ![Home in Dark mode](docs/dark-mode.jpg) |