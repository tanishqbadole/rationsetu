# RationSetu Design System

## Purpose
This design system is the reusable UI foundation for the existing React + Vite + Tailwind app. It is intentionally scoped to utilities and components only so future pages can stay consistent without changing layouts or routes.

## Usage Guidelines
- Use the shared tokens from the theme layer for color decisions.
- Prefer the reusable classes in the design system for buttons, inputs, cards, badges, loading states, and empty states.
- Keep page-specific layout changes in the pages themselves; use the shared primitives for presentation.

## Token Usage
- Primary / Secondary / Accent: use for product emphasis, navigation, and stateful UI.
- Success / Warning / Danger / Info: use for validation, alerts, and status indicators.
- Background / Surface / Glass: use for page shells, cards, and elevated surfaces.
- Text Primary / Secondary / Muted: use for hierarchy and readability.

## Component Usage
- Buttons: use `ds-btn`, `ds-btn-primary`, `ds-btn-outline`, `ds-btn-ghost`, `ds-btn-danger`, and `ds-btn-icon`.
- Inputs: use `ds-input` with validation classes `ds-input-error` or `ds-input-success`.
- Cards: use `ds-card`, `ds-card-glass`, `ds-card-dashboard`, `ds-card-stat`, or `ds-card-action`.
- Badges: use `ds-badge-*` for queue, crowd, success, warning, and error states.
- Loading: use `ds-spinner`, `ds-skeleton-card`, or `ds-skeleton-table`.
- Empty states: use `ds-empty` for no-bookings, no-history, and no-notifications contexts.
- Toasts: use `ds-toast`, `ds-toast-success`, `ds-toast-error`, `ds-toast-warning`, or `ds-toast-info`.

## Responsive Rules
- Mobile-first: start with stacked layouts and expand to larger screens using Tailwind breakpoints.
- Tablet: use two-column layouts where content benefits from side-by-side comparison.
- Desktop / large screens: increase content density while preserving spacing and breathing room.

## Accessibility Rules
- Keep focus states visible with the shared ring styles.
- Use semantic labels, ARIA-friendly live regions, and high-contrast text pairs.
- Ensure keyboard navigation remains intuitive for all interactive controls.
