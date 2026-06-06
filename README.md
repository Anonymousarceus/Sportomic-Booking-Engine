# Sportomic Booking Engine

A sports arena court booking system that automatically blocks overlapping courts when you make a booking.

## Project Structure

```
sportomic-booking-engine/
│
├── .next/                          # Next.js build cache and compiled output (auto-generated)
│
├── app/                            # Next.js App Router — main application code lives here
│   ├── src/
│   │   ├── components/
│   │   │   ├── ui/
│   │   │   │   ├── badge.tsx       # Badge component for labels and status indicators
│   │   │   │   ├── button.tsx      # Button component with multiple styles and sizes
│   │   │   │   └── card.tsx        # Card component family (header, title, content, footer)
│   │   │   ├── ArenaVisualization.tsx  # Visual diagram of the arena showing court overlap zones
│   │   │   └── CourtCard.tsx       # Single court card with Book / Cancel / Blocked actions
│   │   ├── constants/
│   │   │   └── courts.ts           # List of all court names: ["5v5-A", "5v5-B", "5v5-C", "7v7-A", "7v7-B"]
│   │   ├── data/
│   │   │   └── courts.ts           # Seed data with all 5 court objects and their initial status
│   │   ├── lib/
│   │   │   ├── conflictEngine.ts   # (Legacy) Returns IDs of courts that overlap with booked ones
│   │   │   ├── getBlockedCourts.ts # Computes blocked courts, excluding already-booked ones
│   │   │   ├── getCourtStatus.ts   # Returns "available", "booked", or "blocked" for a given court
│   │   │   ├── overlapMap.ts       # Defines which courts physically overlap with each other
│   │   │   └── utils.ts            # Utility function for merging Tailwind CSS classes
│   │   ├── store/
│   │   │   └── bookingStore.ts     # Zustand state store — manages bookings, cancellations, resets
│   │   └── types/
│   │       └── court.ts            # TypeScript types: CourtType, CourtStatus, and Court interface
│   ├── favicon.ico                 # Browser tab icon
│   ├── globals.css                 # Global styles with Tailwind CSS v4 and dark/light theme variables
│   ├── layout.tsx                  # Root layout — sets up fonts, HTML structure, and metadata
│   └── page.tsx                    # Main homepage — the full booking UI with dashboard and controls
│
├── public/                         # Static assets served at the root URL
│   ├── file.svg                    # Generic file icon
│   ├── globe.svg                   # Globe icon
│   ├── next.svg                    # Next.js logo
│   ├── vercel.svg                  # Vercel logo
│   └── window.svg                  # Window icon
│
├── node_modules/                   # Installed npm dependencies (auto-generated, do not edit)
│
├── .gitignore                      # Tells Git which files/folders to ignore (node_modules, .next, etc.)
├── AGENTS.md                       # Instructions for AI coding assistants about Next.js quirks
├── CLAUDE.md                       # Points AI agents to AGENTS.md for project-specific instructions
├── components.json                 # Shadcn/ui configuration (component styles, icon library, path aliases)
├── eslint.config.mjs               # ESLint configuration — enforces code quality and TypeScript rules
├── next-env.d.ts                   # Auto-generated TypeScript declarations for Next.js types
├── next.config.ts                  # Next.js configuration (currently empty — no custom settings)
├── package-lock.json               # Auto-generated lockfile that pins exact dependency versions
├── package.json                    # Project manifest — lists scripts, dependencies, and metadata
├── postcss.config.mjs              # PostCSS configuration for processing Tailwind CSS
├── tsconfig.json                   # TypeScript compiler settings (strict mode, path aliases, etc.)
└── README.md                       # This file — project documentation and folder structure guide
```

## How It Works

1. The arena has **5 courts**: three 5v5 and two 7v7.
2. Courts physically **overlap** — e.g., 5v5-A lies on top of 7v7-A, so they can't be used at the same time.
3. When you **book** a court, all overlapping courts are automatically **blocked**.
4. The **dashboard** shows a live count of available, booked, and blocked courts.
5. The **Arena Visualization** gives a bird's-eye view of the entire court layout.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

| Command           | Description                  |
| ----------------- | ---------------------------- |
| `npm run dev`     | Start the development server |
| `npm run build`   | Build for production         |
| `npm run start`   | Start the production server  |
| `npm run lint`    | Run ESLint to check code     |

## Tech Stack

- **Framework**: Next.js 16 + React 19
- **Styling**: Tailwind CSS v4 + shadcn/ui
- **State Management**: Zustand
- **Language**: TypeScript (strict mode)
- **Icons**: Lucide React
