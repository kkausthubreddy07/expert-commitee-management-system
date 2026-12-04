# Expert Committee Proposal Management System (ECMS)

A browser-based proposal management application built with HTML5, CSS3, and vanilla JavaScript to demonstrate and run the end-to-end proposal submission, HOD approval, Expert Committee review, work-order generation, and reporting workflow.

## Overview

The **Expert Committee Proposal Management System (ECMS)** provides an interactive single-page dashboard for managing project proposals across departments:

1. **User Login & Session State** — Role selection (`Admin`, `HOD`, `Expert Committee`, `EIC`), credential check (demo default `admin` / `admin123`, or custom password saved in Settings), and session persistence across reloads.
2. **Dashboard Overview** — Live statistics cards for Total Proposals, Approved, Pending, Rejected, Work Orders Generated, and Under Review.
3. **Proposal Submission** — Submit proposals with optional custom or auto-generated IDs, title, department, cost, duration, and description.
4. **Proposal List** — Live search and status filter (`All`, `Pending`, `Under Review`, `Approved`, `Rejected`) with Approve, Reject, modal-based Edit, and modal-confirmed Delete actions.
5. **HOD Approval** — Live pending/review summary and quick Approve, Forward to Committee, and Reject actions.
6. **Expert Committee Review** — Record committee member remarks and recommendations (`Recommended`, `Under Review`, `Need More Information`, `Not Recommended`) with automatic proposal status syncing.
7. **Work Orders** — Generate vendor work orders linked to proposals (with auto-filled budget and unique sequential `WO-*` IDs) and manage generated work orders.
8. **Reports & Analytics** — Generate Monthly, Department-Wise, and Approval Summary reports with CSV export and print support.
9. **Notifications, User Profile & Settings** — Timestamped activity feed, dynamic profile details, and settings for display name, employee ID, email, default department, password updates, and demo data reset.

## Project Structure

```text
Expertcomiteeapp/
├── index.html
├── style.css
├── script.js
└── README.md
```

## How to Run

### Option 1: Open Locally
1. Clone the repository.
2. Open `index.html` in a modern browser (or serve the folder via a local HTTP server / VS Code Live Server).
3. Sign in with the prefilled demo credentials (`admin` / `admin123`).

### Persistence Note
All proposals, committee reviews, work orders, notifications, and settings are persisted client-side in the browser's `localStorage` (with `sessionStorage` tracking login state). No backend server or build step is required.

## Project Information

- **Project Title:** Expert Committee Proposal Management System
- **Organization Context:** RINL Steel Plant, Visakhapatnam
- **Developer:** Karri Kausthub Reddy
- **Tech Stack:** HTML5, CSS3, Vanilla JavaScript
