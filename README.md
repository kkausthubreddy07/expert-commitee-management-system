# Expert Committee Proposal Management System

A browser-based proposal management interface designed to demonstrate
the proposal submission, review, approval, and work-order workflow for
an industrial organization.

## Project Overview

The **Expert Committee Proposal Management System (ECMS)** is a
front-end web application prototype. It provides a common interface for
submitting proposals, viewing proposal status, reviewing proposals, and
displaying work-order information.

The workflow represented in the project is:

1.  **EIC** submits a proposal.
2.  **HOD** reviews the proposal and approves or rejects it.
3.  **Expert Committee** reviews the proposal and records its
    recommendation.
4.  **Admin / EIC** handles work-order generation after approval.

> **Note:** This project is currently a front-end prototype. The login
> screen is a demonstration interface, not secure authentication.
> Proposal data is handled in browser-side JavaScript and may be stored
> in the browser's `localStorage`; it is not a shared, server-side
> database.

## Technologies Used

-   **HTML5** --- page structure and forms.
-   **CSS3** --- layout, styling, responsive design, Flexbox, Grid, and
    media queries.
-   **JavaScript** --- page interactions and proposal-related functions.
-   **Browser localStorage** --- optional client-side persistence of
    proposal data.

## Project Structure

Keep these files in the same project folder:

``` text
expert-committee-app/
├── index.html
├── style.css
└── script.js
```

-   `index.html`: contains the login page, dashboard, proposal form,
    proposal list, approval sections, work-order section, reports,
    notifications, profile, and settings.
-   `style.css`: contains the visual design and responsive layout.
-   `script.js`: contains JavaScript functions for login/logout,
    proposal submission, dashboard updates, proposal actions, and
    browser storage.

## How to Run the Project

### Option 1: Open locally

1.  Download or clone the project.
2.  Confirm that `index.html`, `style.css`, and `script.js` are in the
    same folder.
3.  Open `index.html` in a modern web browser.
4.  Use the login screen to enter the dashboard demonstration.

### Option 2: Use Visual Studio Code

1.  Open the project folder in Visual Studio Code.
2.  Confirm that all three files are present.
3.  Open `index.html`.
4.  Run it using the Live Server extension, if installed.

No package installation or build step is required for this plain HTML,
CSS, and JavaScript version.

## Main Modules

### 1. User Login

Displays username, password, and role fields. In the current prototype,
the login interaction switches from the login screen to the dashboard.
It does not validate credentials against a server.

### 2. Dashboard

Displays summary cards for total proposals, approved proposals, pending
proposals, rejected proposals, work orders, and proposals under review.
The figures shown in the HTML are sample values.

### 3. Proposal Submission

Provides fields for proposal ID, project title, department, estimated
cost, duration, and project description. JavaScript validates selected
required fields and adds a proposal to the in-memory proposal array.

### 4. Proposal List

Shows proposal details and status. The intended functionality includes
displaying, searching, editing, approving, rejecting, and deleting
proposals. The HTML table and JavaScript selectors must use matching IDs
for dynamic rendering to work.

### 5. HOD Approval

Represents the HOD review stage. The intended actions are to approve or
reject a proposal.

### 6. Expert Committee Review

Displays committee member remarks and review status. The JavaScript
includes a demonstration function for submitting a committee
recommendation.

### 7. Work Orders

Provides fields for proposal ID, vendor name, work description, and
estimated cost. The current JavaScript work-order function displays a
confirmation message; it does not create a persistent work-order record.

### 8. Reports and Analytics

Displays report cards for monthly, department-wise, and approval
reports. Report generation is represented by demonstration buttons.

### 9. Notifications, Profile, and Settings

The page includes a notifications list, a sample user profile, and a
settings form. These are interface demonstrations; they are not
connected to a user-management service.

## Important Implementation Notes

Before demonstrating the project, verify the following integration
points:

-   Load `script.js` only once. Keep the script tag immediately before
    `</body>` or use `defer` in the document head.
-   Use a specific selector for the department field. A general
    `document.querySelector("select")` may select the login role
    dropdown instead.
-   Give the proposal table an ID such as `proposalTable` if JavaScript
    selects it using `#proposalTable tbody`.
-   Make sure the approve/reject buttons pass the proposal ID expected
    by `approveProposal(id)` and `rejectProposal(id)`.
-   Connect the search input to `searchProposal()` if live searching is
    required.
-   Call `loadData()` when the page starts if saved proposals should be
    restored from `localStorage`.
-   Avoid duplicate declarations of `logout()` and duplicate
    `window.onload` assignments.
-   Ensure that work-order, report, committee, settings, and navigation
    buttons are connected to their corresponding functions.

## Current Limitations

-   Login is not secured by server-side authentication.
-   There is no backend API or central database.
-   `localStorage` data is local to the browser and is not shared across
    users or devices.
-   The current work-order and report functions are demonstration
    actions rather than complete record-generation workflows.
-   Role permissions are not securely enforced.
-   A production deployment would need server-side validation, access
    control, data backup, and audit logging.

## Possible Future Enhancements

-   Add a backend using Node.js, Python, or another server-side
    technology.
-   Integrate a database such as MySQL or PostgreSQL.
-   Implement secure authentication and role-based authorization.
-   Add a complete proposal approval workflow with status history.
-   Generate and download work-order and committee reports as PDF files.
-   Add email notifications.
-   Maintain an audit trail of user actions.
-   Add dashboard analytics and filters.

## Testing Checklist

Before a demonstration, check:

-   [ ] The login screen appears when the page opens.
-   [ ] The Login button opens the dashboard.
-   [ ] The proposal form accepts valid details and checks required
    fields.
-   [ ] A submitted proposal appears in the proposal list.
-   [ ] Dashboard totals update when proposal statuses change.
-   [ ] Approve and reject actions update the correct proposal.
-   [ ] Search filters the proposal list.
-   [ ] Saved data is restored after refreshing, if `localStorage`
    support is enabled.
-   [ ] The layout works on desktop and mobile screen sizes.
-   [ ] Browser developer tools show no JavaScript errors.

## Project Information

-   **Project title:** Expert Committee Proposal Management System
-   **Organization context:** RINL Steel Plant, Visakhapatnam
-   **Project type:** Front-end web application prototype
-   **Main files:** HTML, CSS, JavaScript

------------------------------------------------------------------------

**Disclaimer:** This README describes the project based on the supplied
HTML and JavaScript. Features described as intended, demonstration, or
future enhancements should not be presented as fully implemented unless
they have been tested in the running application.
