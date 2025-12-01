# DJ Party Planner - Design Guidelines

## Design Approach
**Design System Foundation**: Modern SaaS productivity approach inspired by Linear, Notion, and Stripe Dashboard
- Professional yet approachable aesthetic balancing business functionality with client-facing polish
- Clear information hierarchy optimized for data-dense interfaces
- Mobile-first philosophy critical for on-site DJ usage

## Typography System

**Font Families**:
- Primary: Inter (via Google Fonts) - UI, body text, data
- Display: Outfit (via Google Fonts) - Headlines, dashboard titles

**Type Scale**:
- Dashboard Headers: text-3xl font-bold (Outfit)
- Section Headers: text-xl font-semibold (Inter)
- Card Titles: text-lg font-medium (Inter)
- Body/Forms: text-base font-normal (Inter)
- Metadata/Labels: text-sm font-medium (Inter)
- Helper Text: text-xs (Inter)

## Layout System

**Spacing Primitives**: Tailwind units of 2, 4, 6, 8, 12, 16
- Component padding: p-4 to p-6
- Section margins: mb-8, mt-12
- Card spacing: gap-4 to gap-6
- Form fields: space-y-4

**Grid Structures**:
- Dashboard: 12-column grid with sidebar (fixed 256px width on desktop, collapsible on mobile)
- Calendar/Timeline: Full-width with responsive breakpoints
- Forms: Single column max-w-2xl centered, two-column on desktop for compact fields
- Cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-3

## Component Library

### Navigation
**Admin Sidebar**: Fixed left navigation with icon + label format, active state with subtle accent border-left indicator, collapsible hamburger on mobile
**Client Portal Header**: Horizontal navigation bar with event context, logout, and key action buttons
**Guest Interface**: Minimal top bar with Group ID display and search-focused layout

### Dashboard Elements
**Stat Cards**: Elevated cards with large numbers (text-4xl), labels (text-sm), and subtle trend indicators (↑ 12% icons)
**Calendar View**: Month grid with event dots, expandable day details, color-coded by event type
**Pipeline Kanban**: Columns for Lead → Quote Sent → Contract Sent → Booked with draggable cards showing client name, date, package value

### Forms & Inputs
**Standard Fields**: Floating labels, border-b-2 with focus state, clear error messaging below field
**Search Bars**: Prominent with leading icon (search glass), rounded-lg borders, subtle shadow on focus
**Signature Pad**: Canvas element in bordered card with clear "Clear" and "Sign" actions, preview thumbnail after signing

### Data Tables
**Financial Overview**: Striped rows (subtle background alternation), sortable column headers, inline action buttons, sticky header on scroll
**Music Lists**: Three-tab interface (Must Play, Play If Possible, Do Not Play), drag-to-reorder, song metadata (artist, title, BPM) in compact rows

### Interactive Components
**Timeline Builder**: Horizontal drag-drop schedule with time blocks, color-coded by activity type, preset templates as dropdown
**Music Search**: Autocomplete dropdown with Spotify metadata (album art thumbnails, artist/title), "Add to list" dropdown selector
**Guest Request Form**: Large touch-friendly buttons, immediate feedback on submission (success toast or "Song on Do Not Play list" warning)

### Payment Integration
**Stripe Checkout**: Embedded payment form in modal, progress indicator (Retainer → Final Balance), invoice preview before payment

## Role-Specific Interfaces

### Master Admin Dashboard
- Top row: 4 stat cards (Total Revenue, Pending Leads, Upcoming Events, Outstanding Balance)
- Middle: Calendar month view + pipeline kanban side-by-side on desktop, stacked on mobile
- Bottom: Recent activity feed with avatar icons

### Client Portal
- Event context card always visible (date, package, days until event)
- Tab navigation: Timeline, Music Manager, Details, Contract, Payments
- CTA prominence: "Submit Planning Form" or "Complete Payment" buttons when applicable

### Guest Request System
- Full-screen mobile-optimized: Search bar dominates top 40% of viewport
- Category filters: Genre pills below search
- Submission success: Animated check with "Request submitted!" message

## Mobile Optimization

**Touch Targets**: Minimum 44px height for all interactive elements
**Collapsible Sections**: Accordions for long content (music lists, timeline details)
**Bottom Navigation**: Fixed bottom bar for primary guest actions (Search, My Requests)
**Swipe Gestures**: Swipe-to-delete on music lists, swipe between calendar weeks

## Data Visualization

**Charts**: Recharts library - Bar chart for monthly bookings, Line chart for revenue trends, simple rounded bars with gradient fills
**Empty States**: Illustrative placeholders with actionable CTAs ("No events yet - Create your first quote")

## Icons
Use **Heroicons** (outline style) via CDN for all interface icons - consistent 24px size, maintain optical balance

## Images
**No hero images** - This is a utility-focused application prioritizing dashboard efficiency over marketing aesthetics. Focus on data visibility and quick access to tools.