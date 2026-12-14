# SkillSwap

A responsive, client-side peer-to-peer skill exchange web application built with vanilla HTML, CSS, and JavaScript. All data (members, offers, slots, bookings, balances, ledger, statuses, and ratings) is persisted in browser `localStorage` with no backend, database, or sign-in required.

## Features

- **Demo Member Switcher**: Switch between fictional demo members (`Aarav Mehta`, `Priya Nair`, `Rohan Kulkarni`, `Sneha Iyer`) to test both learner and mentor flows.
- **Marketplace**: 12 seeded skill offers with search by title or mentor, category and level filters, and sorting by cost or rating. Marks offers with no open slots as **Fully Booked** and blocks self-booking.
- **Booking**: Validates insufficient credits, past/taken slots, max 3 active bookings, overlapping sessions, and self-booking before mutating state.
- **Wallet & Ledger**: Starts each member with 10 credits and records every booking, refund, and mentor earning with timestamps and references.
- **My Sessions**: View bookings, cancel active bookings (100% refund if ≥ 2 hours before start, 50% rounded down otherwise), and rate completed sessions (1–5 stars).
- **Mentor Desk**: Create new skill offers with validation and future slots (within 7 days), view incoming bookings sorted by start time, and mark sessions completed after they start to credit the mentor.
- **Reset Demo**: One-click reset to restore the initial seeded state.

## Local Setup

No package installation or build step is required.

1. Open `/Users/alfiyaladafdastagir/Documents/SkillSwap/index.html` directly in your browser, **or**
2. Serve the folder locally with any static file server, for example:
   ```bash
   python3 -m http.server 8080
   ```
   Then visit `http://localhost:8080`.

## Deployment

Because SkillSwap is a static site (`index.html`, `styles.css`, `app.js`), you can deploy it to any static host:
- **Netlify / Vercel / Cloudflare Pages**: Drag and drop the project folder or connect your Git repository with no build command and `.` as the publish directory.
- **GitHub Pages**: Push the files to a repository and enable GitHub Pages from the repository settings.
