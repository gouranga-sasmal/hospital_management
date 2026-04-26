# Hospital App & Web Admin Design System

Based on the requirements outlined in `mobile_app.md` and `web_admin_app.md`, here is the unified design system for both the patient mobile application and the hospital web admin portal.

## 1. Core Aesthetics
- **Style:** Clean, minimal, corporate yet calming healthcare aesthetic.
- **Corners:** 
  - Mobile: Soft rounded edges (16px for large cards/modals, 12px for list cards).
  - Web Admin: 12px radius for main cards, 8px for smaller inputs/buttons.
- **Shadows:** Soft drop shadows on white cards to create depth against the light background, and deeper shadows (e.g., left box-shadows) for drawers.
- **Layout:** 
  - Mobile: Card-based layouts, segmented controls, and horizontal scrollable lists.
  - Web Admin: Sidebar (fixed 240px) + Main Content split, or split panels (e.g., 45% / 55% for login), horizontally centered forms for specific tasks.

## 2. Color Palette
- **Primary:** Deep Teal (`#0D6E6E`) – Used for primary CTA buttons, icons, header gradients, and accents.
- **Dark Primary:** Deep Teal (`#094F4F`) – Used for web admin sidebars and login panels.
- **Background:** Light Gray (`#F5F7FA`) – Main app and web background color to make white cards pop.
- **Surface:** White (`#FFFFFF`) – Used for all content cards, forms, and input fields.
- **Text:** Dark (`#111827`) for headings, Gray (`#6B7280`) for secondary text.
- **Status Colors:**
  - **Success/Available:** Green (e.g., "Available Today", "Visited" state, Checkmarks). Light Green bg (`#DCFCE7`), Dark Green text.
  - **Pending/Warning:** Amber (e.g., "Pending", wait times). Light Amber bg (`#FFFBEB` or `#FEF3C7`), Amber text.
  - **Alert/Danger:** Red (e.g., "Booking Disabled", "Missed" state, error messages, disabled switches).
  - **Inactive/Disabled:** Gray (e.g., grayed out buttons, booked time slots).
- **Category Accents (Mobile):** Soft Teal (General), Soft Coral (Cardiology), Soft Amber (Orthopedics).

## 3. Typography
- **Font Family:** Clean, modern sans-serif (e.g., Inter, Manrope, or Roboto).
- **Hierarchy (Web & Mobile):**
  - **Headings (H1/H2):** Bold and prominent (e.g., 22px-32px on Web, 16px-20px on Mobile).
  - **Body:** Regular weight for descriptions, readable size (13px-15px).
  - **Labels/Tags:** Smaller font size (12px-13px), often uppercase or semi-bold, within colored pills.

## 4. UI Components

### Buttons & CTAs
- **Primary Button:** Large, Deep Teal background, white text (16px radius for mobile, 8px radius for web).
- **Secondary Actions:** Text-only links, outlined buttons (e.g., Gray/Teal/Red outlines).
- **Disabled Button:** Grayed out. Replaced with a loading spinner + disabled state during processing.

### Inputs & Forms
- **Text Fields:** Floating labels (Mobile) or standard labels (Web), soft drop shadows/borders (1px `#E5E7EB`), 14px text. Focus state has 2px Teal border.
- **Phone & OTP Input:** Phone features country code dropdown. OTP is 6 individual digit boxes.
- **Selects/Toggles:** Segmented controls (Mobile), large tab-style toggles (Web), and standard toggle switches (Teal = ON, Red/Gray = OFF). Checkboxes turn teal when checked.

### Cards & Tables (Web Admin)
- **KPI Cards:** White cards, 12px radius, shadow, with metric label + colored icon + bold numbers + trend indicators.
- **Data Tables:** Alternating row backgrounds (White / `#F9FAFB`), row heights around 48px-64px, clickable hover states (e.g., `#F0FDF4` or `#F5F7FA`). Includes sort arrows on headers, circular avatars, and colored status dots.

### Navigation, Drawers & Headers
- **Bottom Navigation (Mobile):** Fixed bar with Home, Search, Appointments, Profile icons.
- **Sidebar (Web Admin):** Deep Teal background (`#094F4F`), white icons/text. Active items have a white background (8px radius) with Teal text (`#0D6E6E`).
- **Headers:** Wave/curved teal dividers (Mobile Dashboard) or clean white top bars with breadcrumbs (Web).
- **Drawers (Web Admin):** Slide in from the right over content, used for tasks like Billing or Removing Doctors. 400px wide, white background, left box-shadow.

## 5. Feedback & Interactions
- **Live Updates & Toasts:** Slide-in toasts for new bookings or success confirmations. Auto-refreshing timelines.
- **Loading & Success States:** Skeleton loading cards, checkmark animations, and localized button spinners.
- **Expanding Sections:** Accordions (e.g., doctor-wise appointment lists) and smooth height animations (e.g., active day cards in the schedule editor).
- **Empty States & Warnings:** Friendly illustrations for empty mobile screens. Amber warning cards for unresolved items before irreversible web actions.
