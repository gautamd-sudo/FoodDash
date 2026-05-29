# FoodDash Ecosystem - Implementation Plan & Technical Specification

This document provides a comprehensive technical blueprint and implementation roadmap for the **FoodDash** ecosystem. Based on the **Appetite Logic** design system and the analyzed Stitch design screens (Design ID: `15125359145444286852`), this specification details design tokens, platform architectures, shared components, screen mappings, and API requirements.

---

## 1. System Architecture & Tech Stack

The FoodDash ecosystem consists of four target portals serving different user personas. To optimize development velocity, UI consistency, and code reusability, we propose a monorepo structure.

```mermaid
graph TD
    subgraph Shared Packages
        Tokens["@fooddash/tokens (JSON/JS Design Tokens)"]
        Utils["@fooddash/utils (Validation, Date/Price Helpers)"]
    end

    subgraph Mobile Platforms (React Native)
        CustomerApp["Customer App (iOS/Android)"]
        DriverApp["Driver App (iOS/Android)"]
        SharedNative["@fooddash/ui-native (React Native Component Library)"]
    end

    subgraph Web Platforms (React + Tailwind CSS)
        RestaurantDash["Restaurant Dashboard (SaaS Web)"]
        AdminDash["Admin Dashboard (SaaS Web)"]
        SharedWeb["@fooddash/ui-web (React + Tailwind Component Library)"]
    end

    Tokens --> SharedNative
    Tokens --> SharedWeb
    Utils --> CustomerApp
    Utils --> DriverApp
    Utils --> RestaurantDash
    Utils --> AdminDash
    SharedNative --> CustomerApp
    SharedNative --> DriverApp
    SharedWeb --> RestaurantDash
    SharedWeb --> AdminDash
```

### Technical Stack Details

- **Web Dashboards (Restaurant & Admin)**: React 18, Tailwind CSS, TypeScript, Vite, TanStack Query (React Query) for state synchronization, and Chart.js / Recharts for analytics.
- **Mobile Apps (Customer & Driver)**: React Native, TypeScript, Tailwind CSS (via NativeWind), React Navigation, Expo (optional), and TanStack Query / WebSockets for live telemetry.
- **State Management**: Redux Toolkit for global UI state (auth, cart, driver shifts) and TanStack Query for server-cache, network synchronization, and optimistic UI updates.

---

## 2. Design Tokens & Visual Hierarchy

Based on the **Appetite Logic** design parameters, the ecosystem follows a **Corporate / Modern** aesthetic prioritizing food-centric media, clean spacing, and clear, semantic status representation.

### A. Color Palette

The colors are optimized for high contrast, accessibility (meeting WCAG 2.1 AA ratios), and psychological appetite appeal.

| CSS Variable / Tailwind Config                 | Hex Value | Application & Role                                                                                               |
| :--------------------------------------------- | :-------- | :--------------------------------------------------------------------------------------------------------------- |
| `--color-primary`                              | `#006d34` | Brand primary color. Used for active navigation states, primary buttons, and successful confirmation states.     |
| `--color-primary-container`                    | `#00cc66` | Emerald green highlight. Used for mobile CTA containers, key alerts, and "Go" states (e.g. Accept, Place Order). |
| `--color-secondary`                            | `#a33800` | Accent orange. Used for ratings (stars), highlighting special deals, and high-priority action badges.            |
| `--color-secondary-container`                  | `#cd4800` | Cinnabar variant. Used for urgent system badges and pending incoming alerts.                                     |
| `--color-tertiary`                             | `#99452a` | Accent coral/peach. Used for secondary graphs, secondary status pill outlines, and warning states.               |
| `--color-tertiary-container`                   | `#ff9574` | Muted warning container backgrounds.                                                                             |
| `--color-background` / `--color-surface`       | `#f9f9fc` | Main window backgrounds across mobile apps and SaaS web dashboards.                                              |
| `--color-surface-container`                    | `#eeeef0` | Gray backdrop surfaces, tabular headers, and input borders.                                                      |
| `--color-surface-container-lowest`             | `#ffffff` | Pure white cards, form fields, and dropdown containers.                                                          |
| `--color-on-surface` / `--color-on-background` | `#1a1c1e` | Deep charcoal for high-readability primary text, titles, and body content.                                       |
| `--color-on-surface-variant`                   | `#3c4a3d` | Muted charcoal-olive. Used for subtitles, metadata, helper text, and icons.                                      |
| `--color-outline`                              | `#6c7b6c` | Standard borders, card dividers, and active field borders.                                                       |
| `--color-outline-variant`                      | `#bbcbba` | Light dividers, grid lines, and disabled borders.                                                                |
| `--color-error`                                | `#ba1a1a` | Crimson red. Used for cancellations, critical status, errors, and destructive actions.                           |
| `--color-error-container`                      | `#ffdad6` | Light background overlay for critical errors and payment decline states.                                         |

### B. Typography (Inter Sans)

Line-heights are intentionally set to generous ratios (minimum 1.5x for body text) to assist drivers on the move and kitchen staff in high-intensity environments.

- `headline-xl` (H1 Desktop): `40px` / line-height `48px`, Weight: `700` (Bold), letter-spacing: `-0.02em`
- `headline-lg` (H2 Desktop): `32px` / line-height `40px`, Weight: `700` (Bold), letter-spacing: `-0.02em`
- `headline-lg-mobile` (H1 Mobile): `28px` / line-height `34px`, Weight: `700` (Bold)
- `headline-md` (H3 Desktop / H2 Mobile): `24px` / line-height `32px`, Weight: `600` (Semi-Bold)
- `headline-sm` (H3 Mobile / Section Headers): `20px` / line-height `28px`, Weight: `600` (Semi-Bold)
- `body-lg` (Lead Body): `18px` / line-height `28px`, Weight: `400` (Regular)
- `body-md` (Primary Body): `16px` / line-height `24px`, Weight: `400` (Regular)
- `body-sm` (Secondary Body / Captions): `14px` / line-height `20px`, Weight: `400` (Regular)
- `label-md` (Action Titles / Nav Labels): `14px` / line-height `16px`, Weight: `600` (Semi-Bold)
- `label-sm` (Badges / Metadata): `12px` / line-height `16px`, Weight: `500` (Medium)
- `button-lg` (CTA buttons): `16px` / line-height `24px`, Weight: `600` (Semi-Bold)

### C. Spacing System

Built around an 8px grid (4px for micro-adjustments) to ensure absolute alignment across both mobile viewports and wide-screen SaaS layouts.

- `xs`: `4px` (Padding inside badges, micro margins)
- `sm` / `base`: `8px` (Item spacing, card interior paddings)
- `md` / `gutter`: `16px` (Default mobile lateral margins, list gap spacing)
- `lg`: `24px` (Desktop sidebar padding, section gaps)
- `xl`: `32px` (Major desktop dashboard spacings)
- `margin-mobile`: `16px` (Mobile outer grid boundaries)
- `margin-desktop`: `48px` (Web outer container margins)

### D. Shape & Elevation

- **Border Radius**:
  - `sm`: `4px` (Small chips, status indicators)
  - `DEFAULT`: `8px` (SaaS cards, buttons, input fields, tables)
  - `md` / `xl`: `12px` (Product cards, promo banners)
  - `lg`: `16px` (Mobile bottom sheets, modal overlays)
  - `full`: `9999px` (Pills, active category filters, action chips)
- **Shadow System (Tonal Layers)**:
  - _Level 0 (Base Canvas)_: `#f9f9fc` (Flat)
  - _Level 1 (Default Cards/Inputs)_: Pure white surfaces with a thin `1px` border (`#bbcbba`) or soft shadows (`0px 2px 4px rgba(0, 0, 0, 0.05)`)
  - _Level 2 (Active/Floating Panels/Bottom Sheets)_: Pronounced shadow (`0px 12px 24px rgba(0, 0, 0, 0.12)`) to indicate interactive overlays

---

## 3. Screen Inventory & Platform Allocation

The design project contains **35 distinct screens**. Below, they are classified by target portal/platform:

### A. Shared / Authentication Screens (6 Screens)

Identified by their responsive mobile-first layouts, security inputs, and user registration paths.

1.  `659e1de418a3446390dd24003ff54ce6` — **Splash Screen** (Mobile)
2.  `3733540d4bb4432f8691c1408c2c4afd` — **Onboarding Carousel** (Mobile)
3.  `a668650359dc455a8248fd2bca3bf387` — **Login Screen** (Mobile - Customer & Driver)
4.  `3523ce93bf2f4c1c865450e6737bd017` — **Signup Screen** (Mobile - Customer Registration)
5.  `834488361ece464e9acd20de30ae2102` — **OTP Verification** (Mobile - Auth Verification Code)
6.  `d25d93a4ba0649fa8b56b874c27a5cf8` — **Admin - Login** (Desktop - Web Login for Admins)

### B. Customer Mobile App (8 Screens)

The customer-facing transaction loop, from search to checkout and tracking.

7.  `d92716860fff46ea9d2da09b76f3e6af` — **Customer App - Home** (Primary landing page with promo carousel)
8.  `72bdbb32370245dba2c4fa97bb527d89` — **Search & Discovery** (Filter chips, popular tags, search listings)
9.  `f91990e1bf334ff1982e5368b02cc0dd` — **Restaurant Details & Menu** (Item categorization, dish customization sheet)
10. `fbfc5b3b1d804a3fb474635bcedd4fc4` — **Shopping Cart** (Items list, delivery time adjuster, price breakdown)
11. `e13fbfd80e7d4b7c92d9855f6c5cfb3c` — **Checkout** (Address/Payment selection, tipping options)
12. `6202de4994fc4223b498d9aeaaf03b4c` — **Live Order Tracking** (Real-time driver location map & step tracker)
13. `f31087fa26ff441d97bc6afd13401454` — **Order History** (List of past meals with quick reorder button)
14. `35fb84d81a0041119b4e5ed77bf16c75` — **Profile & Settings** (Saved locations, payment cards, notification settings)

### C. Driver Mobile App (6 Screens)

The delivery driver logistics client, including active telemetry and earnings breakdown.

15. `1138975898a84159b42910f11dc891ff` — **Driver App - Dashboard** (Online toggle, hotspot map, stats block)
16. `0ee78c024bb5406da99dd114d6f86c6b` — **Incoming Delivery Request** (Accept/Decline popup overlay with countdown)
17. `6debe7e6f50141438095c7b5c6812699` — **Active Delivery Workflow** (Step-by-step navigation, checklist pickup, dropoff photo)
18. `8761b7e4b8c140fd9230aefb82522ab2` — **Driver App - Navigation** (Fullscreen map interface)
19. `2b4c4b6e4353499a8c0aa488d69f960e` — **Driver Earnings & Stats** (Weekly earnings graph, cashout menu, rating tracker)
20. `9583f24b920f441882015b164d0eefe4` — **Driver Profile & Vehicle Info** (Vehicle details, document upload status)

### D. Restaurant Dashboard (5 Screens)

A SaaS dashboard for restaurant operators to handle active operations and catalog items.

21. `8a878f1a019846a39ce043f04207cd20` — **Restaurant - Dashboard Overview** (Sales analytics, overview metrics, alerts)
22. `5cdc0391d1ae4f9a9e468e2708dc14ea` — **Restaurant - Active Orders** (Order list tabs: Preparing, Ready, Out, History)
23. `2d7b1e18cd7a45638ac7b6381383b544` — **Restaurant - Kitchen Board** (High-contrast ticket list for kitchen line preparation)
24. `c28c98085c05443e8dcf2f07e24fbb39` — **Restaurant - Menu Management** (Catalog categories, price editor, status toggles)
25. `7de17cc0a9234cb39bd1ec454f53567c` — **Restaurant - Orders** (Detailed table of historic transactions)

### E. Admin Dashboard (5 Screens)

An administrative dashboard for overall platform configuration, operations, and support monitoring.

26. `15933c5b92b14119a2f6b2de1005179f` — **Admin - Global Dashboard** (Platform-wide revenue, active users count, health alerts)
27. `dab669265a3649baaf31352053de364b` — **Admin - User Management** (Manage consumer users, view LTV, support cases)
28. `e83064b371034b25bd1bbb11673160ba` — **Admin - Restaurant Management** (Merchant onboarding approval, commission rules)
29. `3d4e9beabb37420084970ca627447838` — **Admin - Analytics** (Demand heatmaps, user retention curves)
30. `d0ae57fd3e58462f977ce9d2ad9c583b` — **Admin - Operations Monitoring** (Real-time active delivery monitoring system map)

### F. Strategy & Specification Files (5 Screens)

Technical document and metadata overlays compiled into Stitch as project spec references.

31. `3bdb3ac696fe4eaaa0fee7c7a454d75e` — **Frontend Implementation Specification**
32. `8688f16fb7344289b5cd04343a533a11` — **Customer App - Strategy & IA**
33. `4ac29d79999c4ae4b1fa933e6c368b91` — **Restaurant Dashboard - Strategy & IA**
34. `74d75c1daae34889adc611dfc191147a` — **Admin Dashboard - Strategy & IA**
35. `0cdb32aa3eb547e6805f3ca9fa27e40f` — **Driver App - Strategy & IA**

---

## 4. Shared Component Inventory

To prevent duplication, we divide components into two categories: **Web Elements** (SaaS portals) and **Native Elements** (Mobile clients). Within each, we define modular components using design token variables.

### A. Core UI Atoms (Cross-Platform Pattern)

- `PrimaryButton`: Solid container button. Accent green (`#00cc66` / `#006d34`), text white. Height: `48px` (mobile touch target), `36px` (desktop headers).
- `SecondaryButton`: Outlined with `outline` (`#6c7b6c`) or transparent ghost button.
- `StatusBadge`: High-contrast semantic pill. Background uses `10%` color opacity, text uses `100%` solid variant.
  - _Preparing/Pending_: Orange (`#a33800` / `#ff9574`)
  - _Ready / Out for Delivery_: Green (`#006d34` / `#00cc66`)
  - _Cancelled / Declined_: Red (`#ba1a1a` / `#ffdad6`)
- `TextField`: Input element with floating labels. Outlined, with embedded Material Symbols icons. Focus transitions to `--color-primary`.

### B. Shared Web Components (`@fooddash/ui-web` for SaaS)

1.  **`SideNavBar`**: Fixed vertical sidebar (`240px` wide). Hosts brand title, navigation tabs (Dashboard, Users, Orders, Reports), and logged-in personnel card.
2.  **`TopNavBar`**: Horizontal toolbar containing search input, notifications toggle, and "Export Data" CSV action buttons.
3.  **`MetricsCard`**: Summary blocks featuring KPI values, percentage comparisons, and a vector sparkline line chart visualizing the recent 24-hour trends.
4.  **`DataTable`**: Paginated tables containing row sorting headers, search filtration inputs, and clean 1px horizontal borders (no vertical lines).
5.  **`SaaSModal`**: Central overlay card used for drill-downs (Order Details, Menu Item editor forms).

### C. Shared Native Components (`@fooddash/ui-native` for iOS/Android)

1.  **`BottomNavBar`**: Fixed mobile navigation tab bar (Home, Search, Orders, Earnings, Profile) featuring slide micro-interactions.
2.  **`BottomSheet`**: Sliding modal panel featuring a top grab handle and dimming backdrop overlay. Used for item customization and checkout review.
3.  **`RestaurantCard`**: 16:9 product container highlighting food photography, ratings badge, restaurant tags, and ETA metadata.
4.  **`MenuItemCard`**: Horizontal row component detailing food item name, price, description, and an "Add" button.
5.  **`SlideToConfirm`**: A slider element built to prevent accidental driver check-ins. Requires a full horizontal swipe to trigger status actions.

---

## 5. Screen-to-Component Mapping

Below is the layout assembly map for every key screen in the codebase:

### A. Shared Authentication Screens

- **Splash (`659e1de418`)**: Brand Logo icon, Loader indicator.
- **Onboarding (`373354`)**: Image slider, Carousel Page Indicator dots, `PrimaryButton` ("Get Started").
- **Login (`a66865`) / Signup (`3523ce`)**: `TextField` (Email, Password, Phone), `PrimaryButton` ("Login"), `SecondaryButton` ("Switch mode").
- **OTP Verification (`834488`)**: 6-digit numeric input squares, Resend code countdown timer, `PrimaryButton` ("Verify").

### B. Customer Mobile App

- **Home (`d92716`)**: `TopAppBar` (address selector), `SearchField` (prominent search input), `OffersCarousel` (promotional card banners), `CategoryFilterTabs` (horizontal category scroll buttons), `RestaurantCard` list, `BottomNavBar`.
- **Search (`72bdbb`)**: `SearchField` (autofocus), `Chip` components (trending searches, filter tags), `RestaurantCard` list.
- **Restaurant Details (`f91990`)**: Dynamic cover image header, Rating/ETA badge, category navigation bar (sticky tabs), `MenuItemCard` list, `BottomSheet` (Dish customization choices: size, extras, notes).
- **Shopping Cart (`fbfc5b`)**: Custom list of itemized orders with counter badges, promotional code `TextField`, `SwipeToConfirm` button, price summary footer.
- **Checkout (`e13fbf`)**: Location address selector, payment cards list (Radio controls), driver tip selector, price breakdown list, `PrimaryButton` ("Place Order").
- **Live Tracking (`6202de`)**: Map component (telemetry overlay), `StatusStepper` (vertical timeline), driver bio summary card, `IconButton` (call/chat options).
- **Order History (`f31087`)**: Custom history rows, order state tags (`StatusBadge`), `SecondaryButton` ("Reorder").

### C. Driver Mobile App

- **Dashboard (`113897`)**: Active Map backdrop, `StatusToggle` (Online/Offline switch), `MetricsCard` row (Today's Earnings, trips count), Floating Status Banner ("Finding deliveries..."), `SecondaryButton` ("Go Offline").
- **Incoming Request (`0ee78c`)**: Backdrop dimming filter, circular timer overlay, distance/pricing tags, pickup/dropoff address cards, `PrimaryButton` ("Accept"), `SecondaryButton` ("Decline").
- **Active Delivery (`6debe7`)**: Custom navigation steps stepper, `CheckboxList` (Pickup verification checklist), safety alert overlay button, `SlideToConfirm` (Swipe to Complete stages).
- **Driver Earnings (`2b4c4b`)**: Bar chart widget, payouts list table, instant withdraw input form.

### D. Restaurant Dashboard (SaaS Web)

- **Overview (`8a878f`)**: `SideNavBar`, `TopNavBar`, `MetricsCard` grid (Today's sales, average prep times), order ticker queue, instant branch switcher dropdown.
- **Active Orders (`5cdc03`)**: Tabbed status list (Incoming, Preparing, Ready), detailed order expansion drawer, ETA manual selector.
- **Kitchen Board (`2d7b1e`)**: High-contrast Kanban columns (Incoming -> Preparing -> Ready), large font recipe cards, visual cooking timers.
- **Menu Manager (`c28c98`)**: Category section tabs, grid items list, `Switch` inputs (Availability toggle), Edit item modal form.

### E. Admin Dashboard (SaaS Web)

- **Global Overview (`15933c`)**: `SideNavBar`, `TopNavBar`, global metric cards (system revenue, fleet density), sparkline widgets, real-time platform system health checks.
- **User Management (`dab669`)**: `DataTable` (User profile columns: ID, name, email, LTV, support ticket count), account state switchers.
- **Restaurant Manager (`e83064`)**: Approvals list, commission percent slider, merchant details drawer.
- **Analytics / Operations (`3d4e9b` / `d0ae57`)**: Map overlay (real-time vehicle GPS points), charts dashboard (revenue breakdown, customer retention funnel).

---

## 6. API Requirements Per Screen

The following table documents the network contracts needed to support the UI states, categorized by screen context:

### A. Authentication & Shared Portal

| Screen ID | Title / Context  | HTTP Method | Endpoint Path          | Payload / Query Params             |
| :-------- | :--------------- | :---------- | :--------------------- | :--------------------------------- |
| `a66865`  | Login            | `POST`      | `/api/auth/login`      | `{ email, password, role }`        |
| `3523ce`  | Signup           | `POST`      | `/api/auth/signup`     | `{ name, email, phone, password }` |
| `834488`  | OTP Verification | `POST`      | `/api/auth/otp/verify` | `{ phone, code }`                  |

### B. Customer Mobile App

| Screen ID | Title / Context    | HTTP Method    | Endpoint Path                       | Payload / Query Params                                                                         |
| :-------- | :----------------- | :------------- | :---------------------------------- | :--------------------------------------------------------------------------------------------- |
| `d92716`  | Home Screen        | `GET`          | `/api/customer/home`                | `?lat={lat}&lng={lng}` (returns banners, categories, nearby restaurants)                       |
| `72bdbb`  | Search & Discovery | `GET`          | `/api/customer/search`              | `?query={query}&category={cat}&sort={sort}`                                                    |
| `f91990`  | Restaurant Details | `GET`          | `/api/customer/restaurants/{id}`    | None (returns restaurant details and category-grouped menu items)                              |
| `fbfc5b`  | Cart               | `POST`         | `/api/customer/cart/validate`       | `{ items: [{ menu_item_id, quantity, modifiers }] }` (returns item availability/price changes) |
| `e13fbf`  | Checkout           | `POST`         | `/api/customer/orders`              | `{ address_id, payment_method_id, tip_amount, cart_id }`                                       |
| `6202de`  | Live Tracking      | `GET`          | `/api/customer/orders/{id}`         | None (returns order status, steps timeline, driver details)                                    |
|           |                    | `WebSocket`    | `/ws/orders/{id}/tracking`          | Real-time map coordinate stream (`{ lat, lng, bearing, status }`)                              |
| `f31087`  | Order History      | `GET`          | `/api/customer/orders`              | `?page={page}&limit={limit}`                                                                   |
|           |                    | `POST`         | `/api/customer/orders/{id}/reorder` | None (validates and adds items to current cart)                                                |
| `35fb84`  | Profile & Settings | `GET` \| `PUT` | `/api/customer/profile`             | Request Payload: `{ name, email, phone, addresses, cards }`                                    |

### C. Driver Mobile App

| Screen ID | Title / Context  | HTTP Method | Endpoint Path                     | Payload / Query Params                                                               |
| :-------- | :--------------- | :---------- | :-------------------------------- | :----------------------------------------------------------------------------------- |
| `113897`  | Driver Dashboard | `POST`      | `/api/driver/status`              | `{ is_online: boolean }` (registers driver as active/inactive)                       |
|           |                  | `GET`       | `/api/driver/summary`             | `?date={today}` (returns today's total earnings and completed deliveries)            |
|           |                  | `WebSocket` | `/ws/driver/telemetry`            | Emits continuous driver location coordinates (`{ lat, lng }`)                        |
| `0ee78c`  | Incoming Request | `POST`      | `/api/driver/orders/{id}/accept`  | `{ driver_id }` (accepts request, changes state to ASSIGNED)                         |
|           |                  | `POST`      | `/api/driver/orders/{id}/decline` | `{ driver_id }` (places request back in dispatch queue)                              |
| `6debe7`  | Active Workflow  | `PATCH`     | `/api/driver/orders/{id}/status`  | `{ status: "ARRIVED_MERCHANT" \| "PICKED_UP" \| "ARRIVED_CUSTOMER" \| "DELIVERED" }` |
|           |                  | `POST`      | `/api/driver/orders/{id}/verify`  | Form Data: `{ signature_img, delivery_photo }`                                       |
| `2b4c4b`  | Earnings & Stats | `GET`       | `/api/driver/earnings`            | `?range={week \| month}` (returns earnings charts data)                              |
|           |                  | `POST`      | `/api/driver/withdraw`            | `{ amount, bank_account_id }` (triggers instant cash-out)                            |

### D. Restaurant Dashboard

| Screen ID | Title / Context    | HTTP Method     | Endpoint Path                        | Payload / Query Params                                                 |
| :-------- | :----------------- | :-------------- | :----------------------------------- | :--------------------------------------------------------------------- |
| `8a878f`  | Dashboard Overview | `GET`           | `/api/restaurant/analytics`          | `?period={today \| week}&branch_id={id}`                               |
| `5cdc03`  | Active Orders      | `GET`           | `/api/restaurant/orders/active`      | None (returns lists categorized by state)                              |
|           |                    | `SSE` \| `WS`   | `/ws/restaurant/{id}/live-orders`    | Receives instant notification of new incoming customer orders          |
|           |                    | `PATCH`         | `/api/restaurant/orders/{id}/status` | `{ status: "PREPARING" \| "READY", eta_minutes: number }`              |
| `2d7b1e`  | Kitchen Board      | `GET`           | `/api/restaurant/kitchen-board`      | Returns cooking ticket columns with timers and item checklists         |
| `c28c98`  | Menu Management    | `GET` \| `POST` | `/api/restaurant/menu`               | Form Data: `{ name, price, category, is_available, modifiers }`        |
|           |                    | `PUT`           | `/api/restaurant/menu/items/{id}`    | `{ is_available: boolean, price: number }` (quick-toggle stock status) |

### E. Admin Dashboard

| Screen ID | Title / Context       | HTTP Method | Endpoint Path                        | Payload / Query Params                                                 |
| :-------- | :-------------------- | :---------- | :----------------------------------- | :--------------------------------------------------------------------- |
| `15933c`  | Global Dashboard      | `GET`       | `/api/admin/metrics`                 | Returns overall system stats (revenues, delivery counts, active users) |
|           |                       | `GET`       | `/api/admin/system/health`           | Returns health of services, database nodes, third-party map APIs       |
| `dab669`  | User Management       | `GET`       | `/api/admin/users`                   | `?page={page}&search={search}&role={customer \| driver}`               |
|           |                       | `PATCH`     | `/api/admin/users/{id}/status`       | `{ account_status: "ACTIVE" \| "SUSPENDED" }`                          |
| `e83064`  | Restaurant Onboarding | `POST`      | `/api/admin/restaurants/{id}/verify` | `{ is_approved: boolean, commission_rate: number }`                    |
| `3d4e9b`  | Operations Center     | `GET`       | `/api/admin/operations/map`          | Returns active driver coordinates and bottleneck zones                 |

---

## 7. Implementation Roadmap & Phases

We recommend a **5-phased approach** utilizing a monorepo structure to streamline dependency sharing:

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ PHASE 1: Theme & Design System Tokens Setup (Week 1)                        │
├─────────────────────────────────────────────────────────────────────────────┤
│ • Configure @fooddash/tokens JSON specs (color variables, typography).       │
│ • Setup CSS variable custom injection in Tailwind CSS configuration.         │
│ • Configure dark mode switching class patterns.                             │
└─────────────────────────────────────┬───────────────────────────────────────┘
                                      │
                                      ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│ PHASE 2: Shared Component Library Development (Weeks 2-3)                   │
├─────────────────────────────────────────────────────────────────────────────┤
│ • Build @fooddash/ui-web elements (SideNavBar, MetricsCard, tables).        │
│ • Build @fooddash/ui-native elements (BottomNavBar, BottomSheet, cards).    │
│ • Conduct UI visual test verification.                                      │
└─────────────────────────────────────┬───────────────────────────────────────┘
                                      │
                                      ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│ PHASE 3: Feature & Layout Construction (Weeks 4-6)                         │
├─────────────────────────────────────────────────────────────────────────────┤
│ • Assemble screens in Customer App, Driver App, Restaurant & Admin portals. │
│ • Setup mock navigation hierarchies.                                        │
└─────────────────────────────────────┬───────────────────────────────────────┘
                                      │
                                      ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│ PHASE 4: State Synchronization & API Integration (Weeks 7-9)                │
├─────────────────────────────────────────────────────────────────────────────┤
│ • Integrate TanStack query handlers, local caching (cart), and state slices.│
│ • Build WebSocket pipelines (for Live Tracking, Kitchen Board, maps).       │
└─────────────────────────────────────┬───────────────────────────────────────┘
                                      │
                                      ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│ PHASE 5: Testing & Production Hardening (Week 10)                           │
├─────────────────────────────────────────────────────────────────────────────┤
│ • Conduct accessibility checks (WCAG 2.1 contrast audits).                  │
│ • Run end-to-end integration tests (Cypress/Appium).                        │
└─────────────────────────────────────────────────────────────────────────────┘
```
