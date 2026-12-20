# Kamrad Finder — Travel Companion Matching

> **Type:** Full-Stack Web Application &nbsp;|&nbsp; **Industry:** Travel & Social Networking  
> **Live Site:** [kamradfinder.com](https://www.kamradfinder.com/) &nbsp;|&nbsp; **Copyright:** 2022–2024

---

## About Kamrad Finder

Kamrad Finder is a **travel companion matching platform** built around a core problem: friends and family backing out of trips at the last moment. Instead of cancelling a planned trip, users subscribe through Kamrad Finder to be matched with like-minded, committed travelers heading to the same destination.

> *"We don't want people to suppress their love for travel. We assist them in their planning by listing popular areas of travel and finding individuals of the same commitment level."* — Kamrad Finder Mission

The product uniquely combines a **destination discovery engine** with a **people-matching algorithm**, turning solo travel disappointments into group adventures.

---

## Core Problem Solved

- Friends/family opt-out at the last minute after a trip is fully planned
- Difficult to find travelers with the same destination interest and commitment level
- Users lose deposits and travel money due to unreliable travel companions

---

## How It Works — 3-Step Flow

| Step | Description |
|------|-------------|
| **1. Select a Plan** | Choose Standard or Premium membership based on number of trips |
| **2. Search Destinations** | Browse the curated destination list or search for a specific place |
| **3. Get Matched** | Receive an account notification when a Kamrad match is found; accept the match or wait for another |

---

## Key Features

### 🌍 Destination Discovery
- **Search & browse** a curated catalogue of popular global destinations
- Detailed destination pages with travel information, highlights, and tips
- Filter/search functionality to find places of interest

**Destinations catalogue includes:**
Alaska · Argentina · Australia · Boston · Brazil · Calgary (Canada) · China · Costa Rica · Denver (Colorado) · Germany · and many more worldwide

### 🤝 Traveler Matching Engine
- Algorithmic matching of users with the same destination, travel dates, and interests
- **Account notifications** when a compatible Kamrad is found
- User controls — choose to connect with a match or wait for a better one
- Privacy protection — personal information is not shared with other Kamrads without consent

### 💳 Subscription Membership Plans

| Plan | Price | Includes |
|------|-------|----------|
| **Standard** | $30 | 1 destination choice · Unlimited matches through travel date · Customer service · New connections |
| **Premium** | $125 | 5 destination choices · Unlimited matches through travel date · Reduced price for 5 trips · Best for avid travelers · New connections |

### ✅ Why Choose Kamrad Finder
- **Easy Process** — simple sign-up and matching flow
- **Cost-Effective** — avoid losing deposits on abandoned trips
- **New Friendships** — build lasting connections with fellow travelers
- **Supportive Customer Service** — dedicated support throughout the journey
- **Fun-Filled Trips** — community-vetted destinations and experiences
- **You Control Whom You Talk With** — full user agency over connections

### 👤 User Accounts
- User registration, login, and profile management
- Account dashboard with match notifications and trip history
- Contact form and support channels (info@kamradfinder.com)

---

## Platform Presence

| Channel | Link |
|---------|------|
| **Website** | [kamradfinder.com](https://www.kamradfinder.com/) |
| **Facebook** | [facebook.com/kamradfinder](https://www.facebook.com/kamradfinder) |
| **Instagram** | [@kamradfinder](https://www.instagram.com/kamradfinder/) |
| **Twitter** | [@travelmatching](https://twitter.com/travelmatching) |
| **LinkedIn** | [Kamrad Finder](https://www.linkedin.com/company/kamrad-finder/) |

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| **Frontend** | Angular (MEAN stack) |
| **Backend** | Node.js + Express.js |
| **Database** | MongoDB |
| **Authentication** | JWT-based user auth |
| **Language** | TypeScript |

---

## API & Deployment (Backend)

> Note: exact endpoint names are being documented. The summary below reflects the stack and deploy setup I owned.

### Stack

| Layer | Technology |
|-------|------------|
| **API framework** | Express.js (Node.js) |
| **Database** | MongoDB |
| **Auth** | JWT access tokens with role-based guards |
| **Validation** | DTOs with class-validator on every route |
| **Storage** | AWS S3 for media and static assets |

### API Areas

- Destination discovery: global destination catalogue and search
- Traveler matching: matching engine, match notifications
- Subscriptions: Standard ($30) and Premium ($125) plans and upgrades
- User accounts: registration, login, profile management
- Notifications: account and match alerts

### Deployment

- **Compute:** AWS EC2 (and DigitalOcean droplets for some services)
- **Storage/CDN:** AWS S3 for media and static assets
- **Domain/DNS:** GoDaddy
- **Process manager:** PM2 on the server
- **Environment:** production config via environment variables (DB URI, JWT secrets, S3 keys)
- **Updates:** manual deploy over SSH; code pulled, built, and restarted

---

## Outcomes / Metrics

> Numbers to be confirmed. Replace placeholders with real values.

- Users / downloads: to be confirmed
- Requests per day (or month): to be confirmed
- API latency (p95): to be confirmed
- Uptime: to be confirmed
- Revenue / funds raised: to be confirmed
- Other (campaigns, sellers, merchants): to be confirmed

---

## My Role & Contributions

- Built the **destination discovery module** — searchable and filterable catalogue of global destinations with detailed destination pages covering highlights, travel tips, and imagery.
- Developed the **traveler matching engine** — algorithm pairing users by destination, travel dates, and interests, with real-time account notification delivery on match.
- Implemented the **user control layer** — accept/reject match flow ensuring full user agency over connections without exposing personal information.
- Built the **subscription and membership system** — Standard ($30) and Premium ($125) plan selection, payment integration, and plan management within user accounts.
- Engineered **user authentication** — registration, login, profile management, and account dashboard with match history and notifications.
- Developed the **How It Works** onboarding flow and FAQ module to reduce user drop-off and support self-service understanding of the platform.
- Integrated **social sharing and community** features to drive organic growth across Facebook, Instagram, and Twitter.

