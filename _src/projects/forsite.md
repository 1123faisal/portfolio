# ForSite — Medical Field Services Platform

> **Type:** Single-Page Application &nbsp;|&nbsp; **Industry:** Healthcare / Medical Equipment Services  
> **Live Portal:** [forsite.fortecmedical.com](https://forsite.fortecmedical.com/PortalApp/#/login) &nbsp;|&nbsp; **Client:** [ForTec Medical](https://fortecmedical.com/) — Hudson, OH

---

## About ForTec Medical

ForTec Medical is an industry-leading surgical technology services company founded over **35 years ago**, headquartered in Hudson, Ohio. Their mission: *"Advanced Surgical Technologies. Clinical Procedural Support. Access for All."*

ForTec mobilizes advanced surgical equipment **on demand** for hospitals, surgery centers, and physician offices across the United States — eliminating costly capital expenditure, maintenance overhead, and technology obsolescence risk for their clients. Every deployment is supported by a **highly-trained Clinical Technology Specialist** who arrives with the device, supports the procedure, and ensures safe operation.

### Scale of Operations
| Metric | Value |
|--------|-------|
| Medical device types in inventory | **30+ major types** |
| Devices deployed nationwide | **1,350+** |
| Preventative maintenance events/year | **2,200+** |
| Years in operation | **35+** |

### Surgical Specialties Served
ForTec serves procedures across **12 surgical specialties**:

| Specialty | Representative Technologies |
|-----------|---------------------------|
| **Aesthetic** | CO₂RE Fractional CO₂ Resurfacing, Vbeam Perfecta |
| **Colorectal** | neoV Laser |
| **ENT** | Aura XP Laser, Aurora MD CO₂, Holmium Laser, KTP/YAG |
| **General Surgery** | Argon Beam Coagulator, CO₂ Laser Platform, Holmium Laser |
| **GYN** | Evolve 180 Laser, OmniGuide, Thulium Cyber TM Laser |
| **Interventional Pulmonology** | KTP/YAG, neoV Laser, OmniGuide |
| **Interventional Radiology** | Fiber Dust Thulium Fiber Laser (TFL), Single Use Morcellator |
| **Neurosurgery** | CO₂ Laser Platform, Imperium CO₂ Laser Fiber, OmniGuide |
| **Ophthalmology** | CATALYS® Laser, FEMTO LDV Crystal Line, Oculight TX, UltraPulse CO₂ |
| **Podiatry** | Vbeam Perfecta |
| **Urology** | Blue Light Cystoscopy, CryoCare Touch™ Cryoablation, Fujifilm Arietta Precision Ultrasound, Holmium Laser |
| **Vascular** | Aura XP Laser, Evolve 180 Laser, KTP/YAG |

### One Source Partnership Program
ForTec's flagship programme consolidates all surgical technology needs under one vendor, offering:
- **Smart Equipment Management** — no capex, no maintenance, no obsolescence risk
- **Efficient Staffing** — dedicated, credentialed Clinical Technology Specialists; no multi-vendor coordination
- **Stable Partnership** — preferential pricing, predictable response times, and select permanent device placement
- **Laser Education Portal** — complimentary 24/7 training access (partnership with Rockwell Laser Industries) for beginners through programme managers

---

## Overview

ForSite is the enterprise operational backbone and customer-facing partner portal for ForTec Medical. It is a large-scale SPA that serves **two distinct user audiences** in a single, role-aware application:

1. **Customer / Partner Portal** — Hospitals, surgery centers, and physician offices log in to self-serve their surgical case scheduling, view confirmations, manage upcoming and past cases, and access account services.
2. **Internal Operations** — ForTec staff manage end-to-end field-service operations: scheduling, billing, inventory, work orders, HR, sales, and compliance — replacing fragmented legacy workflows in one unified workspace.

The production portal is live at [forsite.fortecmedical.com](https://forsite.fortecmedical.com/PortalApp/#/login).

### Customer Portal Capabilities (User-Facing)
- **24/7 Case Scheduling** with immediate confirmation — no phone calls required
- **Case History** — view previous and upcoming scheduled procedures
- **Case Management** — edit, confirm (next-business-day), or cancel cases in real time
- **Account Dashboard** — centralised view of all service activity per facility
- **Self-Service Signup** — quick onboarding via email or phone with the ForTec sales team

## Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | Angular 21 (Standalone Components, Signals) |
| **State Management** | NgRx 20 (Store, Effects, Selectors) |
| **UI Library** | Angular Material + Bootstrap |
| **Backend** | .NET REST API |
| **Real-time** | Microsoft SignalR (push notifications) |
| **Styling** | SCSS with a custom design token system |
| **Testing & Component Dev** | Playwright, Storybook |
| **Language** | TypeScript 5 (strict mode) |

## Key Features

- **Operations Management** — case tracking, event scheduling, and work order workflows
- **Customer & Account Management** — customer profiles, notes, and service agreements
- **Billing & Accounting** — invoicing, payment processing, and reconciliation
- **HR & Employee Management** — employee records and reporting
- **Inventory & Equipment** — item catalogue, asset availability, and fleet tracking
- **Sales** — pipeline and commission management
- **Role-aware Access** — each user sees the areas relevant to their role
- **Real-time Notifications** — live updates across the session
- **i18n Ready** — structured locale files for translation
- **Dark Mode** — theme switching with a saved preference

## Architecture Highlights

### Domain-Driven Structure
Each business domain owns its API service, models, and NgRx feature store in isolation — preventing cross-domain coupling and enabling independent development.

### Modern Angular Patterns
- **Standalone components** throughout — zero NgModule usage
- **Signal-first inputs** via `input()` / `model()` APIs
- **Reactive/signal bridge** using `toSignal()` for Observable → Signal conversion
- **Automatic teardown** via `takeUntilDestroyed()` — no manual lifecycle management
- **Strict templates** — template errors caught at compile time

### Scalable State Management
- 40+ NgRx feature slices, each with `actions → reducer → effects → selectors`
- Loading state tracked per domain for granular progress indicators
- One shared service handles loading, validation, and error messages uniformly for every request

### Type-Safe API Layer
- Endpoints defined in one place, with typed URL building
- A standard, typed response shape across the application

## My Role

- Led frontend architecture for ForSite — ForTec Medical's enterprise SPA and customer-facing partner portal, serving hospitals, surgery centers, and physician offices across the USA.
- Designed and implemented the NgRx state architecture with 40+ feature slices, domain-driven API services, and uniform HTTP handling.
- Built the customer-facing portal dashboard enabling 24/7 case scheduling, real-time case management (edit, confirm, cancel), and case history — directly replacing phone-based workflows.
- Architected the billing and accounting module front-to-back.
- Established component conventions (standalone components, Signals, SCSS design tokens) and coding standards adopted team-wide; enforced via ESLint strict rules.
- Delivered Dark Mode, i18n infrastructure, and real-time notifications across the application.
- Supported 12 surgical specialties and 30+ medical device type workflows through configurable, role-aware UI modules.
- Used Claude Code to automate coding, code review, pull request creation, commits, and Jira ticket management for the ForSite project.
