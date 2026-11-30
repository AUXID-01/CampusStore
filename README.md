# CampusStore

CampusStore is a mobile campus-essentials browsing app built with Expo, Expo Router, and TypeScript for students at North Block Campus. It provides a clean, mobile-first layout for browsing everyday study supplies, lab gear, bottles, and quick snacks between classes.

## Assignment 1 changes

- Wrapped screens in `SafeAreaView` for safe mobile viewport spacing.
- Built a horizontal header using `flexDirection: 'row'` displaying `CampusStore`, tagline, and `North Block Campus`.
- Added an uncontrolled `TextInput` search area below the header.
- Added a scrollable `ScrollView` containing the `Shop by Category` section title and introductory paragraph.
- Centralized screen styling using `StyleSheet.create` with a high-contrast campus color palette.
- Set up the Expo Router `(tabs)` navigation with `Home` and `Explore` tabs.

## Assignment 2 changes

- Added `searchQuery` state (`useState`) to `src/app/(tabs)/index.tsx` to make the search `TextInput` controlled, with a conditional `Clear` `Pressable` and a `"Searching for: <query>"` status line when trimmed text is non-empty.
- Created `src/data/categories.ts` exporting the `Category` type and 6 campus categories (`Stationery`, `Snacks`, `Study Gear`, `Bottles`, `Room Essentials`, `Lab Supplies`) with verified HTTPS Pexels image URLs.
- Created the reusable `src/components/CategoryCard.tsx` component with typed props, `accessibilityRole="button"`, `accessibilityLabel`, remote `Image` with a centered first-letter fallback background, and category title.
- Rendered `categories.map(...)` inside a 2-column wrapping Flexbox grid directly below the `Shop by Category` intro on the Home screen and wired `onPress` to show `Alert.alert(category.name, ...)`.

## Screenshots

![Assignment 1 Home screen](docs/screenshots/screenshot-1.png)

![Assignment 1 Explore screen](docs/screenshots/screenshot-2.png)

![Assignment 2 Category grid](docs/screenshots/screenshot-3.png)

![Assignment 2 Search and alert](docs/screenshots/screenshot-4.png)

## Demo

- [Watch the Assignment 1 demo video](docs/demo/demo.mp4)
- [Watch the Assignment 2 demo video](docs/demo/assignment-2.mp4)
