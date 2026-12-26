name spa-architecture
description How to structure a single-page application's src/. Code is split into vertical feature slices, each with domain / application / infrastructure / ui layers, plus app/ for composition and shared/ for cross-slice code. Use when creating an SPA, or when adding or moving code in one (a page, an endpoint, a store, a domain type).
SPA architecture
Organise code by feature slices first (vertical), then by layers within each slice (horizontal).

src/
├── main.tsx entry: boot global services, mount the app
├── app/ composition only
│ ├── routes.ts every path, built in one place
│ ├── AppRoutes.tsx the route tree, pages lazy-loaded
│ ├── gates/ route guards (session, permissions…)
│ └── shell/ layout, navigation
├── <slice>/ one per feature
│ ├── domain/ what the data is, and its rules
│ ├── application/ state and use cases
│ ├── infrastructure/ adapters to the outside world
│ └── ui/ pages and components
└── shared/ the same four layers, for code several slices use
└── + lib/, config/

Rules
A slice has only the layers it needs. A slice that only displays things is just ui/. Don't create empty folders.
Code starts in the slice that uses it. Move it to shared/ once a second slice needs it, not before.
Slices never import from each other. Anything two slices share goes to shared/.
Dependencies point one way: ui → application → infrastructure, and all three may use domain. domain depends on nothing.
app/ imports the slices. Slices import only app/routes.ts from it.
File naming: PascalCase .tsx for components. kebab-case with a role suffix for the rest: .store.ts, .client.ts, .error.ts.
Layers
domain: plain TypeScript, with no framework and no I/O.

Types that mirror the backend: the entity, <Verb><Name>Request, <Name>Response. They live here, not in the client.
Use plain interfaces by default. Use a class (static fromResponse() / toJSON()) only when the data carries behaviour or derived values.
Value objects and domain errors go here.
Display-only helpers used by one component don't belong here. Keep them private in that component.
infrastructure: the only layer that touches the network, storage or browser APIs.

One http module owns the base URL, credentials, unwrapping the response body, mapping errors to ApiError, and detecting 401s. What a 401 means is decided by whoever registers a handler with it.
One client per backend resource: class <Resource>Client plus an exported instance. Each method maps to one endpoint and returns domain types.
application: state and use cases. This is what the UI calls.

One store per resource or action. The store itself stays private, and a single hook is its only export.
Read hook: use<Name>(args) returns { status: 'loading' | 'ready' | 'error', data, load }. The union guarantees data is non-null only when ready. load is bound to args and stable, so it is safe as an effect dependency. Discard any response that a newer request has replaced.
Command hook: use<Noun><Verb>() returns { status: 'idle' | '…ing' | '…ed' | 'failed', result, error, <action>, reset }. Ignore a second submit while one is in flight.
Caching, if there is any, lives here, with an explicit freshness policy per resource.
ui: React components. No fetching and no business rules.

A page is <Name>Page.tsx, default-exported so the router can lazy-load it.
A small page is a single file. A large page gets a <name>-page/ folder with sections/ (parts of the page) and screens/ (alternative whole-page states). Parts used by several pages of the slice go in ui/components/.
A page calls load in an effect and renders according to status.
Build links from app/routes.ts. Take text from the i18n layer, if there is one.
Generic components (primitives, layout) go in shared/ui/.
Adding something
Endpoint: domain type → client method → store hook → ui.
Page: ui/<Name>Page.tsx → path in routes.ts → route in AppRoutes.tsx.
