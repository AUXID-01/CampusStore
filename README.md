# CampusStore

CampusStore is a mobile campus-essentials browsing app built with Expo, Expo Router, and TypeScript for students at North Block Campus. Students can search by keyword, browse campus categories in a 2-column grid, navigate to category shelves, and inspect products formatted in a responsive 2-column `FlatList` catalog.

## Navigation Flow

- **Root Stack (`src/app/_layout.tsx`):** Hosts the `(tabs)` group with `headerShown: false` and the dynamic `category/[id]` screen with a native Stack header and Back button.
- **Home Tab (`src/app/(tabs)/index.tsx`):** Displays the `CampusStore` header, controlled search input with `Clear` button and live search preview, and a 2-column `CategoryCard` grid. Tapping any category pushes `/category/[id]` onto the root `Stack` (hiding the bottom tab bar).
- **Category Screen (`src/app/category/[id].tsx`):** Reads `id` with `useLocalSearchParams`, sets the header title dynamically, handles unknown IDs with an early-return `"Category not found"` view, and renders matching products in a 2-column `FlatList` with `ListHeaderComponent` and `ListEmptyComponent`. Tapping Back returns to the Home tab.
- **Explore Tab (`src/app/(tabs)/explore.tsx`):** Displays the `Explore CampusStore` overview screen inside the tab navigator.

## Folder Tree (`src/`)

```text
src/
├── app/
│   ├── (tabs)/
│   │   ├── _layout.tsx
│   │   ├── explore.tsx
│   │   └── index.tsx
│   ├── category/
│   │   └── [id].tsx
│   └── _layout.tsx
├── components/
│   ├── CategoryCard.tsx
│   └── ProductCard.tsx
└── data/
    ├── categories.ts
    └── products.ts
```

## TypeScript Models

```ts
export type Category = {
  id: string;
  name: string;
  image: string;
};

export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};
```

## Test Scenarios

| Scenario | Steps | Expected Result |
| --- | --- | --- |
| Valid categories | Tap `Stationery`, `Snacks`, `Study Gear`, `Bottles`, or `Room Essentials` on Home | Navigates to `/category/[id]`, sets header title to the category name, shows product count (`4 products` or `2 products`), and renders matching `ProductCard` items in a 2-column `FlatList` |
| Empty category | Tap `Lab Essentials` (`id: '6'`) on Home | Navigates to `/category/6`, sets header title to `Lab Essentials`, shows `0 products`, and renders `ListEmptyComponent` (`Nothing on this shelf right now`) |
| Invalid category ID | Open `/category/999` | Early-return `"Category not found"` view renders with `Unknown Route` badge and helpful message without crashing |
| ADD alert | Tap `ADD` on any `ProductCard` | Opens `Alert.alert(product.name, 'Cart is coming soon')` with no cart counter or state changes |
| Search preview & Clear | Type `"  snacks  "` into the Home search input, then tap `Clear` | `Clear` button appears only while non-empty; `"Searching for: snacks"` appears for trimmed non-empty input; tapping `Clear` resets input to `""` and hides both |
| Back navigation | Press the Stack header Back button from any `/category/[id]` screen | Returns to the Home tab with the bottom tab bar (`Home` and `Explore`) visible again |

## Screenshots

![Assignment 1 Home screen](docs/screenshots/screenshot-1.png)

![Assignment 1 Explore screen](docs/screenshots/screenshot-2.png)

![Assignment 2 Category grid](docs/screenshots/screenshot-3.png)

![Assignment 2 Search and alert](docs/screenshots/screenshot-4.png)

![Assignment 3 Category detail screen](docs/screenshots/screenshot-5.png)

![Assignment 3 Category navigation and fallback](docs/screenshots/screenshot-6.png)

![Assignment 4 Category products list](docs/screenshots/screenshot-7.png)

![Assignment 4 Product ADD alert](docs/screenshots/screenshot-8.png)

![Assignment 5 FlatList 2-column catalog](docs/screenshots/screenshot-9.png)

![Assignment 5 Empty category and polish](docs/screenshots/screenshot-10.png)

## Demo

- [Watch the Assignment 1 demo video](docs/demo/demo.mp4)
- [Watch the Assignment 2 demo video](docs/demo/assignment-2.mp4)
- [Watch the Assignment 3 demo video](docs/demo/assignment-3.mp4)
- [Watch the Assignment 4 demo video](docs/demo/assignment-4.mp4)
- [Watch the Assignment 5 demo video](docs/demo/assignment-5.mp4)
