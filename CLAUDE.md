# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This repo contains two projects for CMSS (Centre for Maritime Safety and Security in Tanzania):

1. **Email Signature** (`signature.html`) - Single-file HTML email signature
2. **Website** (`website/`) - Next.js 15 web application

## Website (`website/`)

### Tech Stack
- **Framework**: Next.js 15 (App Router, TypeScript)
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion
- **Icons**: Lucide React + React Icons
- **Validation**: Zod

### Commands
```bash
cd website
npm run dev     # Start dev server (http://localhost:3000)
npm run build   # Production build
npm run start   # Start production server
npm run lint    # Run ESLint
```

### Architecture
- `src/app/` - Pages using App Router (each route = folder with `page.tsx`)
- `src/components/` - Organized by feature: `layout/`, `home/`, `about/`, `team/`, `content/`, `forms/`, `ui/`
- `src/lib/constants.ts` - Organization data, navigation, partners, team members
- `src/lib/content.ts` - Sample content data (projects, events, newsletters)
- `src/lib/utils.ts` - Utility functions (cn, formatDate)

### Design System
- **Brand primary**: `#5f99b8` (ocean-400)
- **Dark navy**: `#0c2340` (ocean-900)
- **Ocean-themed** color palette from ocean-50 to ocean-950
- **Typography**: Inter via next/font
- **Design direction**: Apple-inspired minimalism meets deep ocean aesthetics

### Key Routes
| Route | Description |
|---|---|
| `/` | Home (hero slider, mission/vision, partners) |
| `/about` | About us, core values |
| `/team/founders` | Founders grid |
| `/team/board` | Board members grid |
| `/team/*/[slug]` | Individual bio pages |
| `/projects` | Projects listing |
| `/projects/training` | Training listing |
| `/publications/events` | Events listing |
| `/publications/newsletters` | Newsletters listing |
| `/partner-with-us` | Contact form |
| `/api/contact` | Contact form API endpoint |

## Email Signature (`signature.html`)

Self-contained HTML file with inline CSS and no JavaScript:
- **Layout**: Two-column flexbox (60% left / 40% right), fixed 600×220px
- **Brand color**: `#5f99b8`
