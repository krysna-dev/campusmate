# CampusMate

**Real college insights from real students.**

CampusMate is a student-to-student guidance and information platform designed to help prospective college students make informed, confident decisions about colleges, courses, academics, and campus life by connecting them with verified current students.

> **Repository Status:** This repository contains the **static frontend prototype** built as a college assignment using **HTML5, CSS3, and Vanilla JavaScript**. No backend server or database is connected in this version—all data, authentication screens, and interactions are frontend-only.

---

## Table of Contents
1. [The Problem & Solution](#the-problem--solution)
2. [What Is Built in This Frontend](#what-is-built-in-this-frontend)
3. [Project Folder Structure](#project-folder-structure)
4. [Target Users](#target-users)
5. [Full Product Concept (8 Core Services)](#full-product-concept-8-core-services)
6. [Trust, Privacy & Safety Principles](#trust-privacy--safety-principles)
7. [Tech Stack & Planned Architecture](#tech-stack--planned-architecture)
8. [Phased MVP Roadmap](#phased-mvp-roadmap)
9. [How to Run Locally](#how-to-run-locally)

---

## The Problem & Solution

### The Problem
Students choosing a college or course often struggle with:
- **Lack of authentic information:** Official brochures and websites rarely capture the complete day-to-day student experience.
- **Decision-making uncertainty:** Difficulty comparing colleges, courses, and academic paths.
- **Limited access to current students:** Many prospective students don't know anyone studying at the institutions they are considering.
- **Fragmented information:** Study notes, event announcements, and guidance are scattered across social media, group chats, and websites.
- **Missed opportunities:** Workshops, seminars, hackathons, and admission deadlines are easy to miss.

### The CampusMate Solution
CampusMate brings these fragmented pieces into one student-powered digital ecosystem where students can:
- Discover colleges from real student perspectives.
- Connect with student mentors.
- Explore campus events and opportunities.
- Access organized academic study materials.
- Participate in peer discussions and Q&A.

---

## What Is Built in This Frontend

This frontend assignment implements the multi-page user interface and interactive navigation for CampusMate:

- **Home Page (`index.html`):** Product introduction, hero section, navigation, and overview of CampusMate.
- **Explore Institutions (`Pages/institutions.html` & `institutions/`):** Directory and 12 dedicated college pages with custom templates, institution logos, and categorized photo galleries (classes, labs, libraries, events, and student life) for:
  - Herald College
  - IIMS College
  - Islington College
  - King's College
  - LBEF Campus
  - MIT
  - NCCS
  - PCPS College
  - Softwarica College
  - Sunway College
  - St. Xavier's College (SXC)
  - Techspire College
- **Mentor Connect (`Pages/connect.html`):** Mentor discovery interface featuring student mentor profiles.
- **Events Discovery (`Pages/events.html`):** Centralized showcase for college workshops, seminars, hackathons, fests, and campus activities.
- **Academic Resources (`Pages/resources.html`):** Structured library UI for notes, syllabi, sample papers, and study guides.
- **About Us (`Pages/about.html`):** Mission, overview, and team section.
- **Authentication & User Profile UI:**
  - Login (`auth/login.html`)
  - Registration (`auth/register.html`)
  - Profile Settings (`Pages/profile-setting.html`)
- **Interactive Scripts (`js/`):** Navigation bars (`navbar.js`, `enhanced_navbar.js`), institution filtering/logic (`institutions.js`), and frontend form/profile handling (`login.js`, `register.js`, `profile-setting.js`).

---

## Project Folder Structure

```text
CampusMate_PR/
├── README.md
└── CampusMate/
    └── assets/
        ├── index.html                  # Main landing page
        ├── CampusMate Logo/            # Brand logo (main_logo.png)
        ├── auth/                       # Login & Registration pages
        ├── css/                        # Page-specific & global stylesheets
        ├── images/
        │   ├── Institution Logo/       # Logos for all 12 colleges
        │   ├── Institutions/           # Institution card/banner images
        │   ├── Team/                   # Team member images
        │   ├── Vector Image/           # UI illustrations
        │   ├── gallery/                # Campus galleries (class, event, lab, library, students)
        │   └── mentors/                # Mentor profile pictures
        ├── institutions/               # 12 individual college profile HTML pages
        ├── js/                         # Vanilla JavaScript files
        └── Pages/                      # Core pages (about, connect, events, institutions, profile-setting, resources)
```

---

## Target Users

1. **Prospective Students (Primary):** Students exploring colleges, courses, admission options, campus life, and career paths.
2. **Current Students / Mentors (Secondary):** Verified current students who share authentic experiences, answer questions, and contribute academic guidance.
3. **Colleges & Institutions (Partners):** Educational institutions sharing verified institutional updates, events, and collaboration opportunities.

---

## Full Product Concept (8 Core Services)

Beyond the static frontend assignment, the complete CampusMate product blueprint is structured around eight connected services:

1. **Student–Mentor Connection (Core Pillar):** Filter mentors by college, course, and academic year; view verified profiles, ratings, and availability; ask academic and campus-life questions.
2. **College Events Discovery & Registration:** Centralized hub for workshops, seminars, orientations, hackathons, fests, and competitions with reminders and registration tracking.
3. **Academic Resources Management:** Categorized repository (by college, course, semester, and subject) for lecture notes, syllabi, past papers, and study guides.
4. **Community Discussion & Peer Support:** Searchable college- and course-specific Q&A with upvotes, topic tags, and mentor badges.
5. **Mentor Quality & Trust System:** Credential verification workflow, verified mentor badges, ratings/reviews, and moderation tools.
6. **Personalized Planning & Notifications:** Saved colleges/events/resources, calendar view, deadline alerts, and mentor reply notifications.
7. **Premium Guidance Services (Optional Layer):** Scheduled 1-on-1 mentoring, priority mentor access, and personalized admission/career guidance—without compromising free access or review honesty.
8. **Institutional & Partner Services:** Verified institution pages, clearly labeled sponsored events, and engagement analytics.

---

## Trust, Privacy & Safety Principles

The broader CampusMate design establishes strict integrity safeguards:
- **Independent student voices:** Institutions and premium tiers cannot manipulate student reviews or mentor answers.
- **Clear disclosures:** Sponsored placements and institutional promotions must always be labeled clearly.
- **Meaningful verification:** Mentor badges represent verified institutional/academic credentials.
- **Minor-safe communication:** Prospective students may be minors, requiring moderated communication safeguards and data minimization.
- **Academic integrity:** Resources and mentoring support conceptual learning rather than academic misconduct.

---

## Tech Stack & Planned Architecture

### Current Implementation (This Repo)
- **Markup:** HTML5
- **Styling:** CSS3
- **Scripting:** Vanilla JavaScript

### Full-Stack Architecture (Future Version)
| Layer | Planned Technology |
| :--- | :--- |
| **Frontend** | React / Next.js + Tailwind CSS |
| **Backend** | Node.js / Next.js Server Functions |
| **Database & Auth** | PostgreSQL + Supabase Auth |
| **File Storage** | Supabase Storage (notes, verification docs, media) |
| **Hosting** | Vercel |

---

## How to Run Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/YOUR-USERNAME/CampusMate.git
   ```
2. Navigate to the frontend root:
   ```text
   CampusMate_PR/CampusMate/assets/
   ```
3. Open **`index.html`** directly in your web browser, or open the `assets/` folder in **VS Code** and launch it using the **Live Server** extension.

---

## Author / Contributors
- **Krishna Bala Shrestha** — *Frontend Development & UI Design* *
