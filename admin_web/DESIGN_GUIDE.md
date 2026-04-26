# Hospital Admin Web Design Guide (React)

This guide is derived from the current admin design set (login, dashboard, appointments, doctor manager, add doctor, queue, billing drawer, end-of-day close) and is intended for implementation in React.

## 1) Design Principles

- Tone: professional, calm, operationally clear.
- Visual anchor: deep teal sidebar + clean white cards on light gray canvas.
- Density: information-rich, but with strict spacing and predictable hierarchy.
- Priorities: scan speed, status visibility, and action clarity.

## 2) Core Tokens

### 2.1 Color Palette (Semantic)

Use semantic names in code. Keep raw hex values only in token definitions.

- `primary`: `#0D6E6E` (main CTA, active accents)
- `primary-dark`: `#094F4F` (sidebar, login left panel)
- `primary-soft`: `#E6F4F4` (selected surfaces, soft tint)

- `bg-app`: `#F5F7FA` (global page background)
- `bg-surface`: `#FFFFFF` (cards, forms, tables)
- `bg-muted`: `#F9FAFB` (alternate rows, subtle containers)

- `text-strong`: `#111827` (headings)
- `text-body`: `#374151` (default body)
- `text-muted`: `#6B7280` (secondary text)
- `text-faint`: `#9CA3AF` (tertiary metadata)

- `border-default`: `#E5E7EB`
- `border-strong`: `#D1D5DB`

- `success`: `#16A34A`
- `success-bg`: `#DCFCE7`
- `warning`: `#D97706`
- `warning-bg`: `#FFFBEB`
- `warning-bg-strong`: `#FEF3C7`
- `danger`: `#DC2626`
- `danger-bg`: `#FEF2F2`
- `info`: `#2563EB`
- `info-bg`: `#DBEAFE`

- `queue-current-accent`: `#F59E0B` (current queue emphasis)

### 2.2 Typography

Recommended font stack:

- `font-sans`: Inter, Manrope, Roboto, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif

Weight scale:

- `regular`: 400
- `medium`: 500
- `semibold`: 600
- `bold`: 700

Size scale (desktop-first):

- `xs`: 12px / 1rem line-height 16px
- `sm`: 13px / line-height 18px
- `base`: 14px / line-height 20px
- `md`: 15px / line-height 22px
- `lg`: 16px / line-height 24px
- `xl`: 18px / line-height 26px
- `2xl`: 20px / line-height 28px
- `3xl`: 24px / line-height 32px
- `4xl`: 28px / line-height 36px
- `5xl`: 32px / line-height 40px

Usage mapping:

- Page titles: 22-28px bold
- Section headers: 16-20px semibold/bold
- Table headers: 12-13px semibold uppercase
- Body text: 14-15px regular
- Labels and helper text: 12-13px
- KPI numbers: 32-40px bold

### 2.3 Spacing, Layout, and Sizing

Spacing scale:

- `space-1`: 4px
- `space-2`: 8px
- `space-3`: 12px
- `space-4`: 16px
- `space-5`: 20px
- `space-6`: 24px
- `space-8`: 32px
- `space-10`: 40px

Layout constants:

- Sidebar width: 240px
- Top bar height: 64px
- Content max width (report pages): 960px
- Centered form max width (login form): 380px
- Drawer width (billing/remove doctor): 400px
- Standard content padding: 24px
- Card internal padding: 16px to 20px

Grid guidance:

- Dashboard KPIs: 4 columns on desktop, 2 columns on tablet
- Main content with side panel: 1fr + 280/300px
- Dense table screens: maintain horizontal scroll rather than shrinking text below 12px

### 2.4 Radius and Border

- `radius-sm`: 8px (inputs, small buttons)
- `radius-md`: 12px (cards, tables, major containers)
- `radius-lg`: 14px (summary cards)
- `radius-xl`: 16px (large mobile-style cards if reused)
- `radius-full`: 9999px (avatars, pills)

Border defaults:

- standard: 1px solid `border-default`
- focus: 2px solid `primary`
- danger focus: 2px solid `danger`

### 2.5 Shadow / Elevation

- `shadow-1`: `0 1px 2px rgba(0,0,0,0.04)`
- `shadow-2`: `0 2px 12px rgba(0,0,0,0.06)` (default card)
- `shadow-3`: `0 8px 24px rgba(0,0,0,0.12)` (floating panels)
- `shadow-drawer`: `0 0 40px rgba(0,0,0,0.15)`

## 3) Interaction and State Rules

- Hover states should increase clarity, not drama:
  - table row hover: soft tint (`bg-app` or `#F0FDF4` for positive workflows)
  - button hover: ~6% darker for filled actions
- Focus must be keyboard-visible with 2px ring in `primary`.
- Disabled elements use reduced contrast and no elevation.
- Status is always color + text, never color only.
- Loading states:
  - primary actions: replace label with inline spinner
  - table/card loads: skeleton rows/cards
- Motion:
  - drawers: 180-220ms ease-out slide
  - accordion/day-card expand: 180-240ms ease
  - toasts: 160ms in, auto-dismiss around 4s

## 4) React Component Catalog (Common Components)

Build these as reusable primitives and compose per screen.

### 4.1 Layout Components

#### `AppShell`
Purpose: global admin frame with sidebar + topbar + content region.

Key props:

- `sidebar`
- `topbar`
- `children`
- `rightPanel` (optional)

#### `SidebarNav`
Purpose: primary navigation rail.

Key props:

- `items: { id, label, icon, href }[]`
- `activeId`
- `onNavigate`
- `user: { name, role, avatarUrl }`

Variants:

- `default`
- `compact` (optional for narrower screens)

#### `TopBar`
Purpose: contextual page header area (title/date/actions/profile).

Key props:

- `title`
- `subtitle`
- `leftSlot`
- `rightSlot`

### 4.2 Input and Form Components

#### `TextField`
Purpose: labeled input for text/email/tel/password.

Key props:

- `label`
- `type`
- `value`
- `onChange`
- `placeholder`
- `error`
- `helperText`
- `leftIcon`
- `rightIcon`

#### `SelectField`
Purpose: standardized dropdown with optional search.

Key props:

- `label`
- `value`
- `onChange`
- `options`
- `searchable`

#### `CheckboxField`
Purpose: checkbox with label and helper/error support.

#### `SegmentedControl`
Purpose: schedule mode, duration choices, board/list toggle.

Key props:

- `options: { value, label, icon? }[]`
- `value`
- `onChange`

#### `DayChipSelector`
Purpose: active working days chips.

Key props:

- `days`
- `selectedDays`
- `onToggleDay`

#### `ImageUploadField`
Purpose: profile photo upload area with preview.

Key props:

- `value`
- `onChange`
- `accept`
- `maxSizeMb`

### 4.3 Data and Status Components

#### `KpiCard`
Purpose: top-level operational metrics.

Key props:

- `label`
- `value`
- `icon`
- `trend?: { direction: "up" | "down" | "neutral", text }`
- `tone?: "primary" | "success" | "warning" | "danger"`

#### `StatusBadge`
Purpose: consistent status pills across table rows/cards.

Key props:

- `status`
- `tone`
- `size: "sm" | "md"`

Recommended tones:

- `booked` -> info
- `visited` -> success
- `paid` -> success (strong)
- `pending` -> warning
- `missed` -> neutral
- `overdue` -> danger

#### `Avatar`
Purpose: user/doctor/patient identity circles.

Key props:

- `src`
- `name`
- `size`
- `fallbackInitials`

#### `DataTable`
Purpose: shared table shell for doctor list, queue, appointments.

Key props:

- `columns`
- `rows`
- `rowKey`
- `striped`
- `onRowClick`
- `rowActions`
- `emptyState`

### 4.4 Workflow Components

#### `FilterBar`
Purpose: search + dropdown filters + date navigation.

Key props:

- `searchValue`
- `onSearchChange`
- `filters`
- `actions`

#### `DateNavigator`
Purpose: previous/next date with current label.

Key props:

- `value`
- `onPrev`
- `onNext`
- `onPick`

#### `ActivityFeed`
Purpose: dashboard timeline panel.

Key props:

- `items: { id, tone, text, timestamp }[]`

#### `QueueBoard`
Purpose: board/list queue representation (waiting, with-doctor, billing).

Key props:

- `columns`
- `cards`
- `onPrimaryAction`
- `onSecondaryAction`

#### `InvoiceDrawer`
Purpose: billing and mark-paid workflow.

Key props:

- `open`
- `patient`
- `fee`
- `paymentMode`
- `onFeeChange`
- `onPaymentModeChange`
- `onMarkPaid`
- `onClose`

#### `EndOfDaySummaryCard`
Purpose: closeout summary and blockers.

Key props:

- `totals`
- `pendingItems`
- `canClose`
- `onCloseDay`

### 4.5 Overlay Components

#### `Drawer`
Purpose: right-side contextual operations.

Key props:

- `open`
- `title`
- `width` (default 400)
- `onClose`

#### `Modal`
Purpose: blocking confirmation for irreversible actions.

Key props:

- `open`
- `title`
- `description`
- `confirmLabel`
- `cancelLabel`
- `onConfirm`
- `onCancel`

#### `AlertBanner`
Purpose: warning/error notice with optional actions.

Key props:

- `tone: "info" | "success" | "warning" | "danger"`
- `title`
- `message`
- `actions`

### 4.6 Primitive Buttons

#### `Button`
Variants:

- `primary` (teal fill, white text)
- `secondary` (neutral fill)
- `outline` (bordered)
- `ghost` (text-only)
- `danger` (red fill)

Sizes:

- `sm` 32px
- `md` 40px
- `lg` 48px
- `xl` 52px

Behavior:

- disabled state tokenized
- loading state with spinner
- optional leading/trailing icon

## 5) Screen-to-Component Mapping

- Login: `TextField`, `SelectField`, `CheckboxField`, `Button`
- Dashboard: `AppShell`, `SidebarNav`, `TopBar`, `KpiCard`, `DataTable`, `ActivityFeed`
- Doctor Manager: `FilterBar`, `DataTable`, `StatusBadge`, `Drawer`, `AlertBanner`
- Add/Edit Doctor: `SegmentedControl`, `ImageUploadField`, `TextField`, `SelectField`, `DayChipSelector`, `Button`
- Appointments View: `DateNavigator`, `FilterBar`, `StatusBadge`, `DataTable`, accordion section wrapper
- Today's Queue: `QueueBoard` or queue `DataTable`, `StatusBadge`, `Button`, `AlertBanner`
- Billing: `InvoiceDrawer`, `SegmentedControl`, `CheckboxField`, `Button`
- End of Day: `AlertBanner`, `EndOfDaySummaryCard`, `CheckboxField`, `Button`

## 6) Suggested React Project Structure

```
admin_web/src/
  design/
    tokens.css
    tailwind.preset.js
  components/
    layout/
      AppShell.tsx
      SidebarNav.tsx
      TopBar.tsx
    forms/
      TextField.tsx
      SelectField.tsx
      CheckboxField.tsx
      SegmentedControl.tsx
      ImageUploadField.tsx
      DayChipSelector.tsx
    data/
      KpiCard.tsx
      StatusBadge.tsx
      Avatar.tsx
      DataTable.tsx
      ActivityFeed.tsx
    workflows/
      FilterBar.tsx
      DateNavigator.tsx
      QueueBoard.tsx
      InvoiceDrawer.tsx
      EndOfDaySummaryCard.tsx
    overlays/
      Drawer.tsx
      Modal.tsx
      AlertBanner.tsx
    primitives/
      Button.tsx
  features/
    auth/
    dashboard/
    doctors/
    appointments/
    queue/
    billing/
    closeout/
```

## 7) CSS Variables Starter

```css
:root {
  --color-primary: #0D6E6E;
  --color-primary-dark: #094F4F;
  --color-primary-soft: #E6F4F4;

  --color-bg-app: #F5F7FA;
  --color-bg-surface: #FFFFFF;
  --color-bg-muted: #F9FAFB;

  --color-text-strong: #111827;
  --color-text-body: #374151;
  --color-text-muted: #6B7280;
  --color-text-faint: #9CA3AF;

  --color-border-default: #E5E7EB;
  --color-border-strong: #D1D5DB;

  --color-success: #16A34A;
  --color-success-bg: #DCFCE7;
  --color-warning: #D97706;
  --color-warning-bg: #FFFBEB;
  --color-warning-bg-strong: #FEF3C7;
  --color-danger: #DC2626;
  --color-danger-bg: #FEF2F2;
  --color-info: #2563EB;
  --color-info-bg: #DBEAFE;

  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 14px;
  --radius-full: 9999px;

  --shadow-1: 0 1px 2px rgba(0, 0, 0, 0.04);
  --shadow-2: 0 2px 12px rgba(0, 0, 0, 0.06);
  --shadow-3: 0 8px 24px rgba(0, 0, 0, 0.12);
  --shadow-drawer: 0 0 40px rgba(0, 0, 0, 0.15);
}
```

## 8) Tailwind Theme Starter

```js
// tailwind.config.js
export default {
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#0D6E6E",
          dark: "#094F4F",
          soft: "#E6F4F4"
        },
        app: {
          bg: "#F5F7FA",
          surface: "#FFFFFF",
          muted: "#F9FAFB"
        },
        text: {
          strong: "#111827",
          body: "#374151",
          muted: "#6B7280",
          faint: "#9CA3AF"
        },
        border: {
          DEFAULT: "#E5E7EB",
          strong: "#D1D5DB"
        },
        success: { DEFAULT: "#16A34A", bg: "#DCFCE7" },
        warning: { DEFAULT: "#D97706", bg: "#FFFBEB", strongBg: "#FEF3C7" },
        danger: { DEFAULT: "#DC2626", bg: "#FEF2F2" },
        info: { DEFAULT: "#2563EB", bg: "#DBEAFE" }
      },
      borderRadius: {
        sm: "8px",
        md: "12px",
        lg: "14px"
      },
      boxShadow: {
        card: "0 2px 12px rgba(0,0,0,0.06)",
        floating: "0 8px 24px rgba(0,0,0,0.12)",
        drawer: "0 0 40px rgba(0,0,0,0.15)"
      }
    }
  }
};
```

## 9) Implementation Notes (React)

- Keep all business statuses as enums and map to `StatusBadge` tones in one place.
- Keep table column definitions per feature, but render through one `DataTable` component.
- Use one shared `Drawer` primitive for billing and remove-doctor workflows.
- Keep form schema-driven where possible for add/edit doctor steps.
- Use optimistic local updates for queue state changes, then reconcile with server response.

## 10) Accessibility Baseline

- Minimum text contrast: WCAG AA.
- Focus ring visible for all interactive controls.
- Icon-only buttons require `aria-label`.
- Status badges should include readable text labels.
- Error messages should be linked to inputs via `aria-describedby`.
