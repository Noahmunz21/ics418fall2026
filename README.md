# UHMC Business Department Digital Signage — ICS 418 Agile Project

> Team project for **ICS 418 – System Analysis and Design** at the University of Hawaiʻi Maui College (UHMC).

## Project Links

- **Final Working Prototype:** [GitHub Pages](https://noahmunz21.github.io/ics418fall2026/Final_Prototype/src/)
- **Final Prototype Documentation:** [Final_Prototype/README.md](Final_Prototype/README.md) (kiosk guide, features, administrator guide, Supabase, troubleshooting, and development history)
- **Final Lean Kanban Board:** [Kanban board](https://docs.google.com/presentation/d/1mLQuEMECQQ-ZkCeYQ3AGp4PKy2UE2g1u/edit)
- **Initial MVP Planning Document:** [Early MVP Document](https://docs.google.com/document/d/1ybFVW7jvCyGPxrJvOkVX24BKefMn6ipylPByfNNHj_8/edit?tab=t.0)
- **Initial Wireframes:** [Wireframes](https://docs.google.com/presentation/d/12vrWoqE-BPiUMqw-GjsLuUhqjqrojOtqnCyq5RE5QmA/edit?usp=sharing)

## Overview

The UHMC Business Department is receiving two 43" interactive touchscreen digital signage displays to be installed on the **1st and 2nd floors of Ka Lama**. This project's goal is to **propose and develop a working system** for these displays that serves students, faculty, staff, and visitors in the building.

The project follows an **Agile** approach: requirements are gathered from the customer, organized into a prioritized backlog, and delivered incrementally through short sprints with regular customer feedback.

## Customer

| Role | Name | Contact |
| --- | --- | --- |
| Customer Point of Contact | Vincent Domingo | vdoming@hawaii.edu |

## Hardware

- 2 × 43" touchscreen digital signage kiosks ([product listing](https://www.amazon.com/dp/B0DS6TCW1J) · [demo video](https://www.youtube.com/shorts/2XqtzLRd84I))
- Locations: Ka Lama Building, 1st floor and 2nd floor

## Requested Features

The Business Department would like the signage to support the following. These form the starting point of the product backlog and will be refined with the customer.

| # | Feature | Description |
| --- | --- | --- |
| 1 | **Program Promotion** | Showcase UHMC business programs: Business, Hospitality, Accounting, and ABIT |
| 2 | **Building Information** | Interactive directory with room numbers and locations |
| 3 | **UHMC Website Access** | Allow users to reach the UHMC website from the kiosk |
| 4 | **Job Opportunities** | Display business-related job openings |
| 5 | **Student Surveys** | Collect student feedback (e.g., *"What would you like to see/happen more on campus?"*) |
| 6 | **Events & Marketing** | Advertise events, special occasions, and department announcements |
| 7 | **Others (TBD)** | Additional features to be identified with the customer |

## Agile Methodology: Lean

Our team is using **Lean**, an Agile methodology focused on maximizing customer value while eliminating waste.

- **MVP first:** Program promotion, building directory, and UHMC website access, then the remaining features in small batches.
- **Value Stream Map:** Shows how each feature flows from customer need to the signage, and where waste can be cut.
- **Kanban Board:** Tracks work with work-in-progress (WIP) limits so the team stays focused.
- **Customer Validation:** Each increment is demoed to the customer at progress meetings.
- **Continuous Improvement:** Weekly retrospectives to identify and remove waste.

See [docs/Lean-Methodology.md](docs/Lean-Methodology.md) for the full methodology, value stream map, workflow, metrics, and timeline.

## Team

**Team C**

- Coralia Montalvo
- Lily Gannone
- Noah Munz

## Tech Stack

- **Front end:** Plain HTML, CSS, and JavaScript, with no frameworks, build tools, or third-party runtime libraries.
- **Hosting:** GitHub Pages, as a static website.
- **Survey storage:** Supabase (hosted database) for Student Surveys and Kiosk Feedback responses.
- **Content files:** Program summaries, carousel slides, and survey wording live in separate files so non-technical staff can update them.
- **Assets:** Bundled UHMC Gotham fonts, campus photos, and QR codes, so the kiosk still works when external sites are blocked.

## Repository Structure

```
/
├── index.html         # Redirects the site link to the final prototype
├── Final_Prototype/   # Final submitted prototype and full documentation
│   ├── README.md
│   └── src/           # Kiosk source code (index.html, scripts, styles, assets)
├── Week_9 … Week_15/  # Weekly increments, kept as the development history
├── docs/
│   └── Lean-Methodology.md
└── README.md
```

## Getting Started

Open the [live prototype](https://noahmunz21.github.io/ics418fall2026/Final_Prototype/src/), or run it locally:

1. Download or clone the repository, keeping its folder structure intact.
2. Open `Final_Prototype/src/index.html` in a browser with JavaScript enabled, or run `python -m http.server 8000 --directory Final_Prototype/src` and visit `http://localhost:8000`.
3. Tap **Touch to Begin** to enter the homepage.

No install or build is required. External websites, calendars, and survey submission require internet access.

## Project Status

✅ **Final prototype (Week 15)** — Working prototype published on GitHub Pages and tested on the physical Ka Lama kiosk. Microphone and speaker, embedded pages, QR scanning, and live survey submission still need final verification on the kiosk. See [Final_Prototype/README.md](Final_Prototype/README.md) for details.

---

*University of Hawaiʻi Maui College · ICS 418 System Analysis and Design*
