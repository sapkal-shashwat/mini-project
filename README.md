# Zeal Fest 2026 — Official Event Portal

A 14-page React + Vite + Tailwind CSS web application for **Zeal College of Engineering and Research, Narhe, Pune**.

## Features (All 14 Pages)
1. **Home Page** (`/`) — Hero banner, live countdown timer, and Upcoming Fests strip
2. **About Us** (`/about`) — College & Zeal Fest overview with Vision, Mission & Objective
3. **Our Fests** (`/fests`) — Showcase of **Nirmaan**, **Udaan**, **Talentron**, and **Ranangan**
4. **Events** (`/events`) — Filterable 3×3 grid of 9 competitions
5. **Event Details** (`/events/:slug`) — Event info, date, time, venue, prize pool, rules & direct registration link
6. **Event Schedule** (`/schedule`) — Interactive vertical timeline
7. **Registration** (`/register`) — Validated 10-field online form with conditional team members input & `localStorage` persistence
8. **Confirmation** (`/confirmation/:regId`) — Instant confirmation summary with generated `Reg. ID`
9. **Digital Entry Pass** (`/pass/:regId`) — Real QR code generation (`qrcode`), printable layout & PNG download (`html2canvas`)
10. **QR Scanner** (`/scanner`) — Live webcam scanner (`html5-qrcode`) + manual Reg. ID lookup with duplicate check-in detection
11. **Gallery** (`/gallery`) — Filterable photo grid with lightbox viewer
12. **Our Team** (`/team`) — Faculty/Student coordinators and interactive committee member modals
13. **Sponsors** (`/sponsors`) — Tiered sponsor showcase *(editable in `src/data/festData.js`)*
14. **Contact Us** (`/contact`) — College details, embedded map & validated inquiry form

## Quick Start

1. Install **Node.js LTS** (v20 or v22) from [nodejs.org](https://nodejs.org/) or via PowerShell:
   ```powershell
   winget install OpenJS.NodeJS.LTS
   ```
2. Restart your terminal, navigate to this folder, and run:
   ```powershell
   npm install
   npm run dev
   ```
   *(If PowerShell blocks `npm.ps1`, use `npm.cmd install` and `npm.cmd run dev` instead.)*
3. Open the local URL shown in the terminal (usually `http://localhost:5173`).

## Demo Tip
A sample registration is pre-seeded so you can test the **Digital Entry Pass** and **QR Scanner** immediately:
- **Reg. ID:** `ZF2026-1056` (*Sharvari Hippargi — Robotics Competition*)

## Customizing Content
- Edit college info, countdown target date, events, schedule, team, and sponsors in `src/data/festData.js`.
- Replace banner/gallery photos in `public/images/`.
