# Test Setup Guide

## Overview

This project uses **Vitest** + **React Testing Library** for testing.

## Running Tests

### Watch Mode (re-runs on file changes)

```bash
bun run test
```

### Run Once

```bash
bun run test:run
```

### Interactive UI Dashboard

```bash
bun run test:ui
```

Then open `http://localhost:51204/__vitest__/` in your browser.

### Coverage Report

```bash
bun run test:coverage
```

## Test Files Created

### 1. `lib/utils.test.ts` - 8 tests

Tests the `cn()` utility function that merges Tailwind CSS classes:

- Basic class merging
- Null/undefined handling
- Conditional classes
- Conflicting class resolution
- Object and array inputs

### 2. `components/grievance-ticket.test.tsx` - 15 tests

Tests the GrievanceTickets component:

- Rendering tickets
- Ticket ID formatting (TKT-001)
- Badge status colors (OPEN/CLOSED)
- Ticket display (heading, content, email, timestamp)
- Multiple ticket rendering
- Callbacks (onClose, onDelete)

### 3. `components/user-header.test.tsx` - 5 tests

Tests the UserHeader component:

- Loading skeleton display
- "Not logged in" state
- User email display when logged in
- Logout button visibility based on auth state

## Configuration Files

### `vitest.config.ts`

Main Vitest configuration with React support and jsdom environment.

### `vitest.setup.ts`

Imports testing-library jest-dom matchers.

## Dependencies Installed

- **vitest**: Test framework
- **@vitest/ui**: Visual test dashboard
- **@testing-library/react**: Component testing utilities
- **@testing-library/jest-dom**: DOM matchers
- **@testing-library/user-event**: User interaction simulation
- **jsdom**: DOM environment for Node.js
- **@vitejs/plugin-react**: React support for Vite

## Next Steps

- Run tests in watch mode while developing: `bun run test`
- Check coverage with: `bun run test:coverage`
- Add more tests for server actions and utility functions as needed
