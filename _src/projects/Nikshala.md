# Nikshala — Study Abroad Guidance Platform

> **Type:** Full-Stack Web Application + Mobile App &nbsp;|&nbsp; **Industry:** EdTech / Study Abroad Consultancy  
> **Play Store:** [Nikshala Germany](https://play.google.com/store/apps/details?id=branded.m50f2798b62f74124bf6ebe4f53bd3cb6.nikshala20) &nbsp;|&nbsp; **Website:** [nikshala.com](https://nikshala.com/) &nbsp;|&nbsp; **Category:** Education  
> **Developer:** Nikhilesh Dhure &nbsp;|&nbsp; **Last Updated:** March 26, 2025

---

## About Nikshala

Nikshala is a **one-stop study-abroad guidance platform** built specifically for Indian students aspiring to pursue higher education in Germany, Australia, and other countries. The platform simplifies the notoriously complex journey of studying abroad — from shortlisting universities and preparing documents to visa applications and language preparation — through a structured, step-by-step digital experience.

> *"Nikshala is your one-stop solution for all your study-abroad needs. Whether you're planning to pursue a Bachelor's, Master's, or need help with applications, this app simplifies your journey."* — Play Store description

The platform has evolved to include **Guruji by Nikshala** — an AI-powered chatbot assistant embedded on the website that provides instant, personalised guidance at any time.

---

## Core Problem Solved

Studying abroad as an Indian student involves navigating a complex maze of:
- University shortlisting across foreign education systems
- SOP (Statement of Purpose) writing and personalisation
- Admission application processes with differing deadlines and requirements
- Visa application procedures and documentation
- Language proficiency tests (German, TestAS, IELTS, etc.)
- Scholarship identification and financial planning

Nikshala consolidates all of this into one guided, trackable digital platform — replacing scattered consultants, forums, and agencies.

---

## Key Features

### 🗺️ Step-by-Step Admission & Visa Roadmap
- Structured, milestone-based roadmap covering the full study-abroad journey — from initial research through to visa approval
- Task checklists tailored to target country (Germany, Australia, etc.) and degree level (Bachelor's / Master's)
- Progress tracking so students never miss a critical step or deadline

### 🎓 Personalised University Shortlisting
- Guided shortlisting based on academic profile, budget, career goals, and preferred destination
- Curated university and course information for popular study destinations
- Interview preparation support for university admissions

### 📝 SOP & Document Guidance
- Personalised guides and templates for writing Statements of Purpose (SOPs)
- Documentation checklists for university applications, visa applications, and enrolment

### 📚 Expert-Curated Courses
| Course | Purpose |
|--------|---------|
| **German Language Preparation** | Foundation-to-advanced German for students heading to Germany |
| **TestAS Preparation** | Aptitude test coaching for German university admission eligibility |
| **Study Destination Guides** | Country-specific modules covering admission norms, scholarships, living costs, and culture |

### 🤖 Guruji — AI Chatbot Assistant
- AI-powered chatbot embedded on [nikshala.com](https://nikshala.com/) providing instant responses to study-abroad queries
- Built on Zapier's chatbot infrastructure with custom Nikshala branding
- Available 24/7 to guide students through their journey without waiting for a human consultant

### 🆓 Free Resources & Tools
- Free access to guides, articles, and tools for study-abroad preparation
- Visa requirement breakdowns by country
- Scholarship discovery resources
- Application procedure walkthroughs

### 📊 Progress Tracking
- Individual student progress dashboard tracking completion of roadmap milestones
- Reminder system to keep students on track with deadlines

### 🔒 Data Privacy & Security
- Data encrypted in transit
- Supports user data deletion requests
- Complies with app store data safety standards

---

## Platform Presence

| Channel | Details |
|---------|---------|
| **Website** | [nikshala.com](https://nikshala.com/) — AI chatbot (Guruji) powered |
| **Android App** | [Nikshala Germany on Play Store](https://play.google.com/store/apps/details?id=branded.m50f2798b62f74124bf6ebe4f53bd3cb6.nikshala20) |
| **Target Audience** | Indian students pursuing Bachelor's / Master's abroad |
| **Primary Market** | Germany (flagship), Australia, and other study destinations |

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| **Frontend** | Angular (MEAN stack) |
| **Backend** | Node.js + NestJS |
| **Database** | MongoDB |
| **Mobile** | Android (Play Store) |
| **AI Chatbot** | Guruji by Nikshala (Zapier-powered chatbot integration) |
| **Language** | TypeScript |

---

## API & Deployment (Backend)

> Note: exact endpoint names are being documented. The summary below reflects the stack and deploy setup I owned.

### Stack

| Layer | Technology |
|-------|------------|
| **API framework** | NestJS (Node.js) |
| **Database** | MongoDB |
| **Auth** | JWT access tokens with role-based guards |
| **Validation** | DTOs with class-validator on every route |
| **Storage** | AWS S3 for media and static assets |

### API Areas

- Admission roadmap: step-by-step admission and visa flow
- University shortlisting: personalised recommendations
- SOP and document guidance: templates and review flows
- Courses: German language, TestAS, and other expert courses
- Progress tracking: user progress and milestones
- Guruji chatbot: AI-powered Q&A assistant
- Free resources and tools

### Deployment

- **Compute:** AWS EC2 (and DigitalOcean droplets for some services)
- **Storage/CDN:** AWS S3 for media and static assets
- **Domain/DNS:** GoDaddy
- **Mobile:** Android app published to Google Play Store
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

- Built the **step-by-step admission and visa roadmap module** — milestone-based guided flow covering the entire study-abroad journey from research to post-arrival, tailored per destination country and degree level.
- Developed the **university shortlisting engine** — profile-based filtering and curated recommendation of universities and courses matching the student's academic background, budget, and career goals.
- Implemented the **SOP and document guidance module** — template-driven SOP builder, document checklist generator, and preparation guides personalised to the target university's requirements.
- Built the **expert-curated courses section** — German language preparation, TestAS coaching, and destination-specific study guides authored by education consultants and surfaced within the app.
- Developed the **student progress tracking dashboard** — milestone completion tracking, deadline reminders, and a visual roadmap showing progress through the study-abroad process.
- Engineered the **free resources hub** — searchable collection of visa guides, scholarship information, living cost breakdowns, and application procedure articles.
- Implemented **user authentication and profile management** — student accounts with academic profile data, target destination preferences, and consultation history.
- Contributed to integrating the **Guruji AI chatbot** on the platform to provide instant, 24/7 study-abroad guidance to students without consultant availability constraints.

