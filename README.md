# Issue Dashboard

A feature-rich, front-end issue tracking dashboard built with React 19, TypeScript, and Vite. This project simulates a real-world project management tool where users can view, search, filter, sort, and update the status of project issues in real time. Designed and developed as a front-end development assignment demonstrating modern React patterns, component-driven architecture, TypeScript type safety, state management, and responsive UI design.

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [What Problem Does It Solve?](#what-problem-does-it-solve)
3. [Tech Stack](#tech-stack)
4. [Features](#features)
5. [Project Structure](#project-structure)
6. [Component Tree](#component-tree)
7. [Data Flow & Architecture](#data-flow--architecture)
8. [State Management](#state-management)
9. [Installation](#installation)
10. [Usage Guide](#usage-guide)
11. [User Interface Walkthrough](#user-interface-walkthrough)
12. [Running Tests](#running-tests)
13. [Build for Production](#build-for-production)
14. [Code Quality](#code-quality)
15. [Accessibility](#accessibility)
16. [Responsive Design](#responsive-design)
17. [Future Improvements](#future-improvements)
18. [Assignment Context](#assignment-context)

---

## Project Overview

The Issue Dashboard is a single-page application (SPA) that displays a list of project issues in a clean, card-based layout. Users can interact with the issues through:

- **Real-time search** by title
- **Dual filter system** (by status and by priority)
- **Date-based sorting** (newest or oldest first)
- **Detailed modal view** for each issue
- **Inline status updates** that persist across sessions

The application loads mock data from a local JSON file via a simulated async API, making it easy to run without any backend dependencies while still demonstrating proper async data fetching patterns with loading and error states.

---

## What Problem Does It Solve?

In software development teams, tracking issues and bugs is a daily necessity. This dashboard provides a lightweight, client-side interface for:

- Quickly browsing all active issues at a glance
- Finding specific issues via instant search
- Narrowing down issues by their current status or priority level
- Viewing complete details of any issue without leaving the page
- Updating issue statuses on the fly with automatic persistence
- Understanding the application's state at all times (loading, empty, error, populated)

---

## Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| **React** | ^19.2.7 | UI component library for building the user interface |
| **TypeScript** | ~6.0.2 | Static type checking for safer, more maintainable code |
| **Vite** | ^8.1.1 | Next-generation build tool and development server |
| **Tailwind CSS** | ^4.3.3 | Utility-first CSS framework for rapid UI development |
| **Vitest** | ^4.1.10 | Blazing-fast unit test runner with Vite integration |
| **Testing Library (React)** | ^16.3.2 | Lightweight testing utilities for React components |
| **Testing Library (jest-dom)** | ^7.0.0 | Custom jest matchers for testing DOM state |
| **JSOM** | ^29.1.1 | JavaScript implementation of DOM for test environment |
| **Oxlint** | ^1.71.0 | Rust-based linter for fast code quality checks |

---

## Features

### Core Features

| Feature | Description | Implementation |
|---|---|---|
| **Issue Browsing** | Displays all issues in a responsive card grid with title, description, status, priority, assignee, and date | `IssueList` + `IssueCard` components render data from state |
| **Real-time Search** | Instant filtering by issue title as the user types | Controlled input in `SearchBar` feeding into a `filter()` call in `App.tsx` |
| **Status Filter** | Filter by Open, In Progress, or Resolved | Dropdown select in `FilterBar` component |
| **Priority Filter** | Filter by High, Medium, or Low priority | Dropdown select in `FilterBar` component |
| **Date Sorting** | Sort issues by creation date (Newest First / Oldest First) | Dropdown in `SortBar` component triggering a `.sort()` call |
| **Issue Detail Modal** | Full-screen overlay showing complete issue details | `IssueModal` component with conditional rendering |
| **Status Update** | Change issue status directly from the modal | `select` element calling `updateIssueStatus()` callback |
| **localStorage Persistence** | Status changes survive page reloads | Issues saved to `localStorage` on every status change |
| **Clear Filters** | One-click reset of all search, filter, and sort settings | `clearFilters()` function in `App.tsx` |

### UX Features

| Feature | Description | Component |
|---|---|---|
| **Loading State** | "Loading..." message displayed while data is being fetched | `App.tsx` |
| **Error State** | Error message with a Retry button when data fetching fails | `App.tsx` |
| **Empty State** | "No issues found." message when filters match zero results | `IssueList.tsx` |
| **Visual Badges** | Color-coded badges for status (blue/yellow/green) and priority (gray/orange/red) | `StatusBadge.tsx`, `PriorityBadge.tsx` |
| **Hover Effects** | Cards elevate with shadow on hover for better interactivity | Tailwind `hover:shadow-xl` and `transition` classes |
| **Modal Overlay** | Semi-transparent backdrop with centered modal content | `IssueModal.tsx` with `fixed inset-0 bg-black/50` |

---

## Project Structure

```
issue-dashboard/
│
├── public/                          # Static assets served directly
│   └── issues.json                  # Mock issue data (12 sample issues with varied statuses/priorities)
│
├── src/                             # Application source code
│   ├── components/                  # Reusable UI components
│   │   ├── FilterBar.tsx            # Status & priority dropdown filters + clear button
│   │   ├── IssueCard.tsx            # Individual issue card (summary view)
│   │   ├── IssueList.tsx            # Grid container for issue cards (handles empty state)
│   │   ├── IssueModal.tsx           # Full-detail overlay modal with status editor
│   │   ├── PriorityBadge.tsx        # Colored label component for priority levels
│   │   ├── SearchBar.tsx            # Labeled search input with placeholder
│   │   ├── SortBar.tsx              # Date sort order dropdown
│   │   └── StatusBadge.tsx          # Colored label component for status values
│   │
│   ├── services/                    # Data access layer
│   │   └── issueService.ts          # Async fetch wrapper for loading issues
│   │
│   ├── tests/                       # Automated tests
│   │   ├── App.test.tsx             # Integration tests for the root App component
│   │   └── setup.ts                 # Vitest setup (imports jest-dom matchers)
│   │
│   ├── types/                       # TypeScript type definitions
│   │   └── Issue.ts                 # Issue interface definition
│   │
│   ├── App.tsx                      # Root component: state management, data fetching, filtering/sorting logic
│   ├── App.css                      # Legacy styles (retained but not actively used)
│   ├── index.css                    # Global stylesheet with Tailwind directives
│   └── main.tsx                     # Application entry point (ReactDOM.createRoot)
│
├── index.html                       # Vite HTML template with root div
├── package.json                     # Project metadata, dependencies, and scripts
├── vite.config.ts                   # Vite configuration (React plugin, Tailwind plugin, Vitest config)
│
├── tsconfig.json                    # Root TypeScript configuration
├── tsconfig.app.json                # App-specific TypeScript config (ES2022, JSX, bundler module resolution)
├── tsconfig.node.json               # Node-specific TypeScript config for Vite config file
│
├── oxlintrc.json                    # Oxlint linter rules configuration
└── .gitignore                       # Git ignore rules
```

---

## Component Tree

```
index.html
  └── <div id="root" />
      └── src/main.tsx
          └── <React.StrictMode>
              └── <App />
                    │
                    ├── <SearchBar />
                    │     Props: search, setSearch
                    │     Description: Controlled text input for title search
                    │
                    ├── <FilterBar />
                    │     Props: status, setStatus, priority, setPriority, clearFilters
                    │     Description: Two dropdowns (Status + Priority) + Clear button
                    │
                    ├── <SortBar />
                    │     Props: sortOrder, setSortOrder
                    │     Description: Dropdown for Newest/Oldest sorting
                    │
                    ├── <IssueList />
                    │     Props: issues (filtered), onSelect
                    │     │
                    │     └── <IssueCard />  (one per issue, rendered in a responsive CSS grid)
                    │           Props: issue, onSelect
                    │           │
                    │           ├── <StatusBadge />    Props: status
                    │           └── <PriorityBadge />   Props: priority
                    │
                    └── <IssueModal />   (rendered only when selectedIssue is not null)
                          Props: issue, onClose, onStatusChange
                          Contains: issue details display + status select dropdown + Close button
```

---

## Data Flow & Architecture

### Overview

The application follows a **unidirectional data flow** pattern (parent-to-child props, child-to-parent callbacks). The `App` component acts as the single source of truth, managing all state centrally and passing data down to presentational child components.

### Data Flow Diagram

```
                         ┌──────────────────────────────────────────────────┐
                         │                  public/issues.json              │
                         └──────────────────────┬───────────────────────────┘
                                                 │ fetch('/issues.json')
                                                 ▼
                         ┌──────────────────────────────────────────────────┐
                         │             issueService.fetchIssues()           │
                         │         (async fetch with error handling)        │
                         └──────────────────────┬───────────────────────────┘
                                                 │ returns Promise<Issue[]>
                                                 ▼
                         ┌──────────────────────────────────────────────────┐
                         │                  App.tsx                         │
                         │                                                  │
                         │  useState: issues, loading, error, search,       │
                         │            status, priority, sortOrder,          │
                         │            selectedIssue                         │
                         │                                                  │
                         │  Computed: filteredIssues                        │
                         │    = issues.filter(search).filter(status)        │
                         │        .filter(priority).sort(date)              │
                         └───┬──────┬──────┬──────┬──────┬──────────────────┘
                             │      │      │      │      │
                  ┌──────────┘      │      │      │      └──────────────┐
                  ▼                 ▼      ▼      ▼                     ▼
            ┌──────────┐    ┌──────────┐ ┌──────┐ ┌──────┐    ┌──────────────┐
            │SearchBar │    │FilterBar │ │Sort  │ │Issue │    │ IssueModal   │
            │(search)  │    │(status,  │ │Bar   │ │List  │    │ (selected    │
            │          │    │priority) │ │(sort)│ │      │    │  issue)      │
            └──────────┘    └──────────┘ └──────┘ └──────┘    └──────────────┘
                                                               │
                                                               │ onStatusChange
                                                               ▼
                                                       localStorage.setItem('issues')
```

### Lifecycle

1. **Mount** → `useEffect` calls `loadIssues()` → shows loading screen
2. **Fetch** → `fetchIssues()` makes a GET request to `/issues.json`
3. **Check localStorage** → If saved data exists, restore from localStorage instead
4. **Render** → Pass data down to child components
5. **Interact** → User actions (search, filter, sort, select, status change) update state
6. **Re-render** → React automatically re-renders affected components
7. **Persist** → Status changes are written to localStorage for cross-session persistence

---

## State Management

The application uses **React's built-in `useState` hook** for all state management. No external library is used because the application's state complexity does not warrant it.

### State Variables

All state is declared in `App.tsx`:

| Variable | Type | Default | Purpose |
|---|---|---|---|
| `issues` | `Issue[]` | `[]` | Complete list of all issues loaded from source |
| `loading` | `boolean` | `true` | Controls loading indicator visibility |
| `error` | `string` | `""` | Stores error message if data fetch fails |
| `search` | `string` | `""` | Current search query text |
| `status` | `string` | `"All"` | Selected status filter value |
| `priority` | `string` | `"All"` | Selected priority filter value |
| `sortOrder` | `string` | `"newest"` | Current sort direction |
| `selectedIssue` | `Issue \| null` | `null` | Issue currently displayed in modal (null = modal closed) |

### Why Not a Global State Library?

- The application is a single-page view with a small number of state variables
- All state is local to the root `App` component and passed down as props
- There is no deeply nested prop drilling (maximum 2 levels)
- Adding Redux, Zustand, or Context API would introduce unnecessary complexity and boilerplate for this scope

### Persistence Strategy

When a user changes an issue's status via the modal:
1. The `updateIssueStatus` function in `App.tsx` creates a new `issues` array with the updated status
2. `setIssues(updated)` triggers a re-render
3. `localStorage.setItem("issues", JSON.stringify(updated))` saves to the browser
4. On next page load, `loadIssues()` checks `localStorage` first before using the JSON data

---

## Installation

### Prerequisites

- **Node.js** v18 or later (LTS recommended)
- **npm** v9 or later (comes with Node.js)

### Step-by-Step Setup

```bash
# 1. Navigate to the project directory
cd issue-dashboard

# 2. Install all dependencies
npm install
# This installs:
#   - Production: react, react-dom, tailwindcss, @tailwindcss/vite
#   - Development: typescript, vite, vitest, testing-library, jsdom, oxlint

# 3. Start the development server
npm run dev

# 4. Open in browser
# Vite will display a local URL (typically http://localhost:5173)
# Press 'o' in the terminal to open automatically, or Ctrl+click the URL
```

### Troubleshooting Installation

| Issue | Solution |
|---|---|
| `npm install` fails | Delete `node_modules/` and `package-lock.json`, then run `npm install` again |
| Port 5173 is in use | Vite will automatically try the next available port (5174, 5175, etc.) |
| TypeScript errors on start | Run `npx tsc --noEmit` to check for type errors |

---

## Usage Guide

### Step-by-step Walkthrough

1. **Launch the App**
   - Run `npm run dev` and open the provided URL
   - You will see the dashboard header "Project Issues" with all 12 sample issues displayed in a card grid

2. **Search for an Issue**
   - Click the search input labeled "Search Issues"
   - Type any keyword (e.g., "login", "navbar", "dashboard")
   - The issue list filters in real time as you type
   - Clear the input to show all issues again

3. **Filter by Status**
   - Click the "Status" dropdown and select a value:
     - `All` (default) — shows all statuses
     - `Open` — shows only unresolved issues
     - `In Progress` — shows issues currently being worked on
     - `Resolved` — shows completed issues

4. **Filter by Priority**
   - Click the "Priority" dropdown and select a value:
     - `All` (default) — shows all priorities
     - `High` — shows critical issues
     - `Medium` — shows moderate-priority issues
     - `Low` — shows minor issues

5. **Combine Filters**
   - Example: Select Status = "Open" and Priority = "High" to see all open high-priority bugs
   - Example: Select Status = "Resolved" to see only completed issues

6. **Sort Issues**
   - Click the "Sort by Date" dropdown:
     - `Newest First` (default) — most recently created issues at the top
     - `Oldest First` — oldest issues at the top

7. **View Issue Details**
   - Click any issue card to open a modal overlay
   - The modal shows: title, full description, assignee, priority level, creation date, and current status

8. **Update Issue Status**
   - Inside the modal, use the "Status" dropdown to change the issue's status
   - Select `Open`, `In Progress`, or `Resolved`
   - The change is applied immediately and saved to localStorage
   - Close and reopen the modal to see the updated status

9. **Clear All Filters**
   - Click the red "Clear Filters" button to reset search, status filter, priority filter, and sort order all at once

10. **Handle Errors**
    - If data fails to load, an error message with a "Retry" button appears
    - Click "Retry" to attempt fetching again

---

## User Interface Walkthrough

### Header Section
- Bold "Project Issues" heading at the top of the page

### Search Bar
- Labeled input field with "Search by title..." placeholder
- Full-width input with blue focus ring on interaction

### Filter Bar
- Two dropdowns side by side (on desktop): Status and Priority
- Each has four options including the "All" default
- Red "Clear Filters" button to the right
- On mobile, filters stack vertically

### Sort Bar
- Dropdown labeled "Sort by Date" with two options
- Compact layout below the filters

### Issue Cards Grid
- Responsive grid layout (1 column on mobile, 2 on tablet, 3 on desktop)
- Each card displays:
  - Issue title (bold, larger font)
  - Description text (gray, truncated naturally)
  - Status badge (color-coded: blue/Open, yellow/In Progress, green/Resolved)
  - Priority badge (color-coded: gray/Low, orange/Medium, red/High)
  - Assignee name
  - Creation date

### Issue Modal
- Full-screen overlay with semi-transparent backdrop
- Centered white card (90% width, max 36rem/576px)
- Complete issue details with readable typography
- Status dropdown for updating
- Blue "Close" button

### Empty State
- When no issues match filters: centered "No issues found." message in gray text

### Loading State
- Centered "Loading..." text while data is being fetched

### Error State
- Red error message with a Retry button styled in blue

---

## Running Tests

### Test Command

```bash
# Run all tests in watch mode (default)
npm test

# Run tests with the Vitest UI (graphical dashboard)
npm run test:ui

# Run tests once (no watch mode)
npx vitest run
```

### What Is Tested

The test suite in `src/tests/App.test.tsx` covers three core scenarios:

| Test | What It Verifies |
|---|---|
| **renders dashboard title** | The "Project Issues" heading is rendered after data loads |
| **loads issues** | Issue data is fetched and displayed (searches for "Login page" text) |
| **search input exists** | The search input with placeholder "Search by title..." is present |

### Test Configuration

Tests use:
- **JSOM** as a browser-like environment for DOM simulation
- **Global mocks** for the `fetch` API to return controlled test data
- **`waitFor`** and **`findBy`** async queries for waiting on asynchronous rendering
- Setup file (`src/tests/setup.ts`) imports `@testing-library/jest-dom` for DOM matchers

### Adding Tests

To add tests for a new component:
1. Create a test file in `src/tests/` (e.g., `FilterBar.test.tsx`)
2. Import and render the component
3. Simulate user interactions using Testing Library's `fireEvent` or `userEvent`
4. Assert expected behavior

---

## Build for Production

```bash
# Build the project for production
npm run build

# The output will be in the dist/ directory
# Preview the production build locally
npm run preview
```

The production build:
- Bundles and minifies all JavaScript and CSS
- Optimizes assets with code splitting
- Outputs to the `dist/` directory
- Can be deployed to any static hosting service (Vercel, Netlify, GitHub Pages, etc.)

---

## Code Quality

```bash
# Run the linter (Oxlint)
npm run lint

# Run TypeScript type checking
npx tsc --noEmit
```

Oxlint is a Rust-based linter that runs significantly faster than ESLint. It checks for:
- Unused variables
- TypeScript-specific issues
- Best practice violations
- Code style inconsistencies

---

## Accessibility

The application is built with accessibility in mind:

| Feature | Implementation |
|---|---|
| **Form Labels** | Every input and select has an associated `<label>` element with `htmlFor` attribute |
| **Focus Indicators** | Visible focus rings on inputs using Tailwind's `focus:ring-2 focus:ring-blue-500` |
| **Semantic HTML** | Proper use of headings (`<h1>`, `<h2>`), paragraphs (`<p>`), and buttons |
| **Color Contrast** | Badge colors are paired with matching text colors for readability |
| **Modal Focus** | Modal uses a fixed overlay that captures visual attention |
| **Button Text** | All buttons have visible, descriptive text labels |
| **Screen Reader Support** | Labels, roles, and semantic structure aid screen reader navigation |

---

## Responsive Design

The dashboard adapts seamlessly to all screen sizes using Tailwind CSS responsive breakpoints.

| Breakpoint | Width | Layout |
|---|---|---|
| **Mobile (default)** | < 768px | Single column card grid, stacked filter controls, full-width inputs |
| **Tablet (`md:`)** | >= 768px | Two-column card grid, filters in a horizontal row |
| **Desktop (`lg:`)** | >= 1024px | Three-column card grid, comfortable spacing |

### Responsive Elements

| Element | Mobile | Desktop |
|---|---|---|
| Issue Cards | 1 column | 3 columns |
| Filter Controls | Stacked vertically | Side-by-side in a row |
| Modal | 90% width, centered | Max 36rem (576px) width |
| Input Fields | Full width | Full width |
| Container Padding | `p-10` with `min-h-screen` | Same |

---

## Future Improvements

### Short-term Enhancements

- **Issue Creation & Editing**: Add forms to create new issues or edit existing ones directly in the UI
- **Delete Issues**: Allow users to remove issues from the list
- **Bulk Actions**: Select multiple issues for batch status updates
- **Search by Assignee**: Extend search functionality to include assignee names
- **Multiple Sort Criteria**: Sort by priority, status, or assignee in addition to date

### Medium-term Enhancements

- **Backend Integration**: Replace local JSON with a real REST API (Express, NestJS, or Firebase)
- **Pagination / Virtualization**: Handle large issue lists with paginated views or virtual scrolling (react-window)
- **Drag and Drop**: Implement Kanban-style drag-and-drop for status changes (dnd-kit)
- **User Authentication**: Login/registration to personalize the dashboard per user
- **Dark Mode**: Theme toggle with light/dark mode support using Tailwind's `dark:` variants

### Long-term Enhancements

- **Real-time Updates**: WebSocket-based real-time syncing of issue changes across sessions
- **Notifications**: Toast notifications for status changes, new issues, or assignments
- **Analytics Dashboard**: Charts and metrics showing issue trends, resolution rates, and team workload
- **Internationalization (i18n)**: Multi-language support using react-intl or i18next
- **Role-based Access**: Different permission levels (Admin, Developer, Viewer)

---

## Assignment Context

This project was developed as a **front-end development assignment** to demonstrate proficiency in modern web development technologies and practices.

### Requirements Fulfilled

| Requirement | How It Was Met |
|---|---|
| Component-based architecture | 8 reusable components with single responsibilities |
| Type safety | Full TypeScript with strict mode, typed props, and interfaces |
| Async data loading | Simulated API service with loading and error states |
| Search functionality | Real-time title search with instant filtering |
| Filter functionality | Dual filter system by status and priority |
| Sort functionality | Date-based sorting with toggleable direction |
| Detail view | Modal overlay with full issue information |
| Data persistence | localStorage integration for status changes |
| Responsive design | Tailwind CSS responsive utilities (3 breakpoints) |
| Empty state handling | "No issues found" message when filters return zero results |
| Error state handling | Error message with Retry button |
| Loading state handling | "Loading..." indicator during data fetch |
| Unit tests | 3 integration tests covering core functionality |
| Code quality | TypeScript strict mode + Oxlint |
| Clean project structure | Organized into components, services, types, and tests directories |

### Key Design Decisions

- **No routing library** — The application is a single-view page; adding React Router would be unnecessary
- **No global state library** — useState is sufficient for the small number of state variables
- **Local JSON instead of API** — Eliminates backend dependency while demonstrating async patterns
- **Tailwind CSS** — Faster development than writing custom CSS; consistent design system
- **localStorage over backend** — Simple persistence without requiring a database

---

Built with React, TypeScript, Vite, and Tailwind CSS.
