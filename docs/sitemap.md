# Sitemap

The page plan for any restaurant website. Every site starts with the core pages and adds only the optional ones its restaurant needs.

## The rule

Visitors come with four questions: what do you serve, where are you, when are you open, and how do I book or order? Every page answers one of them.

Something gets its own page only if all three are true. Otherwise it is a section of another page.

1. People would search for it, or be sent a link to it, on its own.
2. The restaurant has real content for it.
3. Someone will keep it up to date, or it never changes.

## The pages

```
/                      redirects to the primary language
└── /[lang]            Home
    ├── menu           Menu
    ├── contact        Hours, address and contact
    ├── legal-notice   Legal notice
    ├── privacy        Privacy policy
    │
    │   optional
    ├── daily-menu     Today's set menu
    ├── takeaway       Takeaway and delivery
    ├── reservations   Online booking
    ├── groups         Groups and private events
    ├── about          The story and the people
    └── locations/[venue]   One per venue, if there are several
```

| Page | Include it when |
| --- | --- |
| Home, Menu, Contact, Legal notice, Privacy | Always |
| Daily menu | It serves a set menu that changes daily, and someone updates it |
| Takeaway | It takes orders to go, by any channel |
| Reservations | It takes bookings online. If only by phone, a call button is enough |
| Groups | It has group menus or a private room |
| About | It has a real story and its own photos. Until then, a section of Home |
| Locations | It has more than one venue |

With several venues, each one's page has its own address, hours and phone, and Contact becomes the list of venues.

A site with one language drops `/[lang]`: Home is `/`, Menu is `/menu`, and so on.

## What each page holds

In order of appearance.

### Home

1. Name, type of food and town, over one good photo, with the main action
2. Open or closed right now, today's hours, address and phone, all visible on a phone without scrolling
3. Three to six signature dishes, linking to Menu
4. Who they are, in a few lines
5. The week's hours, a map and directions
6. A link to each optional page the restaurant has
7. A link to its reviews

### Menu

- Every menu on one page, as text, with prices, allergens and sold-out dishes
- Filters by allergen and diet if the menu is long
- Links at the top jump to each section. Build those anchors from a fixed id, not the section's name, which can change
- What people search for by name, such as gluten-free or vegan options, goes in the page's description too
- The main action stays reachable while scrolling

If the restaurant also has a QR menu, the site still shows the menu itself instead of linking to it. Both read the same data, so they never disagree.

### Contact

1. Open or closed right now, the week's hours and upcoming closures
2. Address, map and directions
3. Phone, messaging and email
4. Practical answers: parking, public transport, wheelchair access, terrace, high chairs, dogs, payment methods
5. Social media, and who to write to for a job

Use a static map image that opens the maps app. An embedded map can set third-party cookies, which may need a consent banner.

### Optional pages

| Page | Holds |
| --- | --- |
| Daily menu | Today's dishes, the price, what it includes, and the days and hours it is served |
| Takeaway | How to order, pickup times, delivery area and cost, links to delivery apps, link to Menu |
| Reservations | The booking form or widget, largest party size, how to cancel, phone for anything else |
| Groups | Group menus with prices, capacity, photos of the space, an enquiry form |
| About | The story, the people, the kitchen, the photos |
| Locations | The same as Contact, for one venue, and its menu if it differs |

### Legal pages

- **Legal notice**: who runs the site: legal name, address, tax number and email, plus whatever else the country requires.
- **Privacy**: what the site collects, why, and for how long. Set no cookies beyond the strictly necessary, so the site needs no banner.

The rules depend on the country. Have someone qualified there review both texts before launch.

### Not found

Says the page doesn't exist, in the visitor's language, and links to Menu, Contact and Home.

## Pages we don't make

| Page | Why not | Where it goes |
| --- | --- | --- |
| One per dish | Most dishes are a name and a price: dozens of near-empty pages | Menu |
| PDF menu | Hard to read on a phone, can't be filtered, goes out of date | Menu |
| Allergens | People need them while choosing a dish | Menu |
| Gallery | Photos sell next to what they show | Home, Menu, About |
| Reviews | Visitors trust them more on an independent site | Link on Home |
| FAQ | Each answer belongs where the question comes up | Contact, Reservations, Takeaway |
| News or blog | Rarely updated, and an old post makes the place look closed | Social media |
| One per nearby town | Google treats these as doorway pages, which is spam | Address on Home and Contact |

## Navigation

Each site has **one main action**, the same on every page:

| The restaurant | Main action |
| --- | --- |
| Takes bookings online | Book |
| Lives mostly on takeaway | Order |
| Takes bookings or orders by phone only | Call |
| Takes neither | See the menu |

- **Header**: logo (Home), Menu, the optional pages, Contact, language picker, main action. Five links at most; the rest go in the footer.
- **Bottom bar, phones only**: Menu, Directions and the main action. If the main action is See the menu, use Call instead.
- **Footer**: address, hours, phone, social media, any leftover links, legal pages.

The language picker opens the same page in the other language, never Home.

## Languages

- The language is always in the URL, never only in a cookie or the browser's settings.
- `/` redirects to the primary language, the one most of the restaurant's customers read. Keep the redirect temporary.
- Never redirect a language URL by browser or country: a shared link must open what was shared.
- A page is published in a language only once it is fully translated. Dishes are the exception: a missing one shows in the primary language.
- Slugs are translated. Keep them in one route map per site, used by links, metadata and `sitemap.xml`.

Use the same slugs on every site. For a new language, add a column:

| Page | `en` | `es` | `ca` |
| --- | --- | --- | --- |
| Menu | `menu` | `carta` | `carta` |
| Contact | `contact` | `contacto` | `contacte` |
| Legal notice | `legal-notice` | `aviso-legal` | `avis-legal` |
| Privacy | `privacy` | `privacidad` | `privacitat` |
| Daily menu | `daily-menu` | `menu-del-dia` | `menu-del-dia` |
| Takeaway | `takeaway` | `para-llevar` | `per-emportar` |
| Reservations | `reservations` | `reservas` | `reserves` |
| Groups | `groups` | `grupos` | `grups` |
| About | `about` | `nosotros` | `nosaltres` |
| Locations | `locations` | `locales` | `locals` |

## Search engines

- **Indexing**: every page except the legal ones and Not found.
- **Titles**: page, restaurant, town. For example, `Menu · {restaurant} · {town}`.
- **`hreflang`**: each version lists [every version, itself included](https://developers.google.com/search/docs/specialty/international/localized-versions). `x-default` is English if offered, otherwise the primary language, since it is for visitors who speak none of the others.
- **`sitemap.xml`**: every indexed URL with its language versions. Leave out `priority` and `changefreq`, which [Google ignores](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap). Include `lastmod` only with the content's real date. `new Date()` would be false, and with `cacheComponents` it also [regenerates the file on every request](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap).
- **Structured data**: [`Restaurant`](https://developers.google.com/search/docs/appearance/structured-data/local-business), or a more specific type if one fits, on Home and Contact (or on each venue's page), with name, address, phone, hours, cuisine, price range and menu URL. `Menu` on Menu and Daily menu.
- **Same details everywhere**: name, address, phone and hours match the restaurant's Google Business Profile exactly.

## Content to have before launch

| Content | Used in | Changes |
| --- | --- | --- |
| Name, type of food, address, phone, email | Every page | Rarely |
| Opening hours and closures | Home, Contact, footer | Often: the restaurant must be able to edit them |
| Dishes, prices, allergens, sold-out dishes | Menu, Home, Daily menu | Often: the restaurant must be able to edit them |
| Main action, and its booking or ordering link | Every page | Rarely |
| Languages, and which is the primary one | Every page | Rarely |
| Photos of the food and the place | Home, Menu, About | Sometimes |
| Price range, social media, reviews link | Home, Contact, structured data | Rarely |
| Legal name and tax number | Legal notice, Privacy | Rarely |

Without the hours, address, phone and menu, the site isn't ready to launch.
