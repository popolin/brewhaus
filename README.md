# Brewhaus 🍺

A brewery discovery app built with Vue 3 that lets you search and explore breweries using the Open Brewery DB API.

<p align="center">
  <img src="docs/images/app-list.png" width="30%" />
  <img src="docs/images/app-details.png" width="30%" />
  <img src="docs/images/app-404.png" width="30%" />
</p>

## Tech Stack

- **Vue 3** - Composition API with `<script setup>`
- **TypeScript** - Type safety
- **Vite** - Dev server and build tool
- **Vitest** - Testing
- **PrimeVue** - UI components (with dark mode)
- **Axios** - HTTP client
- **Vue Router** - Routing
- **ESLint + Prettier** - Code quality

## Key Decisions

### API Layer
Centralized all API calls in [src/api/breweries.ts](src/api/breweries.ts) using an Axios-based class. This gives us:
- Request/response interceptors for error handling
- Request cancellation via AbortController
- Single source of truth with links to API docs

Created a separate error tracking utility ([src/utils/errorTracking.ts](src/utils/errorTracking.ts)) so we can easily swap in Sentry or Datadog later without touching the API layer.

### Components
Each component has a single responsibility:
- **SearchInput** - Debounced search input (300ms) to avoid hammering the API
- **BreweryCard** - Display brewery info with link to details
- **useBreweriesInfinite** composable handles pagination and search state

### Routing
```
/                    → Home page (brewery list)
/breweries           → Redirects to home (prevents 404)
/breweries/:id       → Brewery details (UUID only)
/*                   → 404 Not Found page
```

The brewery details route uses a UUID regex pattern to only match valid brewery IDs. Invalid IDs (like `/breweries/test`) go straight to the 404 page instead of making an API request.

Added the `/breweries` redirect to prevent broken links when users hit the parent route.

### Pages

**Home** ([src/pages/Home.vue](src/pages/Home.vue))
- Search with debounce
- Load More button (simpler than infinite scroll)
- Skeleton loaders while fetching

**Details** ([src/pages/BreweryDetails.vue](src/pages/BreweryDetails.vue))
- Fetches brewery by ID
- Supports deep linking
- Custom `BreweryNotFoundError` for 404 handling with friendly message
- Error handling with retry

**Not Found** ([src/pages/NotFound.vue](src/pages/NotFound.vue))
- Fallback page for routes that don't exist
- Displays when navigating to invalid URLs

### Why PrimeVue?
Gets us a professional-looking UI with minimal effort. The dark mode works out of the box and components like Skeleton, Card, and Message saved a lot of time.

## Getting Started

**Prerequisites:** Node.js 20+

```bash
npm ci
npm run dev
```

App runs on `http://localhost:5173`

### Running Tests
```bash
npm run test
```

## Project Structure

```
src/
├── api/             # API service layer
├── components/      # Reusable Vue components
├── composables/     # Vue composables (shared logic)
├── pages/           # Page components (route views)
├── router/          # Vue Router configuration
├── utils/           # Utility functions and helpers
└── main.ts          # Application entry point
```

## TODOs

Things I considered but left out for now:
- Recent viewed section (localStorage-based)
- E2E tests with Playwright
- Virtual scrolling for huge lists
- Advanced filters (type, location, etc.)

## Notes

- Tests use Node environment instead of jsdom (faster, and we don't need DOM for API/composable tests)
- Using `unknown` instead of `any` in catch blocks per TypeScript best practices
