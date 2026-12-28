# MARBLELIFE® Franchise Operations Portal

**MARBLELIFE®** (est. 1988) is a nationwide franchise network of stone, tile & surface restoration specialists. Their services cover marble, travertine, granite, tile & grout, concrete, terrazzo, and wood — offering restoration, repair, and ongoing maintenance to both residential and commercial clients across the United States.

> Live brand site: [marblelifeproducts.com](https://marblelifeproducts.com)

---

## Project Overview

A full-featured internal operations SPA built for the MARBLELIFE® franchise network. The portal centralises the entire photo workflow for franchisee technicians and admins — from bulk uploads in the field to curating before/after restoration images that end up on the public marketing site. It also provides role-gated access to CRM data, payroll reporting, trip tickets, and surgical-strike analytics.

---

## My Role

**Frontend Engineer** — sole frontend developer responsible for architecture, all feature implementation, shared component library, CI/CD integration, and deployment pipeline.

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | Angular 18 (standalone APIs, no NgModule) |
| **Monorepo** | Nx 19 |
| **Language** | TypeScript 5 |
| **UI** | Bootstrap, Angular Material, Angular CDK |
| **State** | Angular Signals (no NgRx, no BehaviorSubject) |
| **Reactivity** | RxJS |
| **Testing** | Jest, Cypress (E2E) |
| **Component Dev** | Storybook |
| **Build & CI** | Nx affected tasks, Docker multi-stage build, nginx |
| **Linting** | ESLint with Angular plugin, Prettier |

---

## Architecture

- **Nx monorepo** — the main app, its E2E suite, shared domain models, and a publishable UI library live side by side with clear boundaries.
- **Fully standalone components** — zero `NgModule`s.
- **Lazy-loaded routes** — all feature modules load on demand.
- **Role-aware landing pages** — field staff and admins each start where their work is.

---

## Key Features

### Photo Workflow

The core of the application: a multi-panel hub for managing thousands of franchise job photos.

- **Bulk upload** — drag-and-drop uploads with job metadata, multi-select, batch editing, and rich filtering
- **Before / after pairing** — technicians tag images and pair them by drag-and-drop
- **Curation** — admins review pairs, pick the best ones, and choose what appears on the public marketing site
- **Photo library** — a fast, read-optimised gallery for field staff

### Business Operations

- **CRM** — customer data in the same workspace as the job photos
- **Payroll reporting** — role-gated reports
- **Trip tickets** and **surgical-strike analytics** for franchise operations

### Access

- Seven roles, each with its own navigation and permitted actions
- Session handling that signs users out automatically when their session ends

---

## Reusable Component Library

Built and documented **18 shared components** plus one publishable Nx library: a standalone drag-and-drop file input with single and multi-file modes, file type and size validation, visual drag states, and full Storybook coverage.

Other shared components include a multi-criteria filter panel, a configurable image card reused across several views, an upload dialog, a batch-edit panel, and a generic confirmation dialog.

---

## Technical Highlights

- **Angular Signals throughout** — all reactive state uses `signal<T>()`, with no `BehaviorSubject` or `ReplaySubject`.
- **`inject()` throughout** — no constructor injection anywhere in the app.
- **`DestroyRef` cleanup** — subscriptions use the modern Angular teardown API.
- **Server-side filtering and pagination** — UI filter state is kept separate from the request shape.
- **Debounced live search** — consistent across all list views.
- **State colocation** — signal state lives in services, enabling cross-component reactivity without a global store.
- **Multi-tenant aware** — supports multiple organisations, currencies, and time zones.
- **Docker multi-stage build** — a Node build stage, then nginx serving the SPA.
