# Hospital App Design System

**DESIGN SYSTEM (REQUIRED):**

## 1. Core Aesthetics
- **Style:** Clean, minimal, and calming healthcare aesthetic.
- **Corners:** Soft rounded edges (16px for large cards/modals, 12px for smaller list cards).
- **Shadows:** Soft drop shadows on white cards to create depth against the light background.
- **Layout:** Card-based layouts, segmented controls, and horizontal scrollable lists for space efficiency.

## 2. Color Palette
- **Primary:** Deep Teal (`#0D6E6E`) – Used for primary CTA buttons, icons, header gradients, and accents.
- **Background:** Light Gray (`#F5F7FA`) – Main app background color to make white cards pop.
- **Surface:** White (`#FFFFFF`) – Used for all content cards, forms, and input fields.
- **Status Colors:**
  - **Success/Available:** Green (e.g., "Available Today" badge, "Visited" state)
  - **Alert/Warning:** Red (e.g., "Booking Disabled" badge, "Missed" state, error messages)
  - **Inactive/Disabled:** Gray (e.g., grayed out buttons, booked time slots)
- **Category Accents:**
  - Soft Teal (General)
  - Soft Coral (Cardiology)
  - Soft Amber (Orthopedics)

## 3. Typography
- **Font Family:** Clean, modern sans-serif (e.g., Inter, Manrope, or Roboto).
- **Hierarchy:**
  - **Headings (H1/H2):** Bold and prominent (e.g., Doctor names at 16px bold).
  - **Body:** Regular weight for descriptions, readable size.
  - **Labels/Tags:** Smaller font size, often uppercase or semi-bold, within colored pills.

## 4. UI Components

### Buttons & CTAs
- **Primary Button:** Large, Deep Teal background, white text, 16px border radius.
- **Disabled Button:** Grayed out with explanatory tooltips (e.g., "Booking paused by hospital").
- **Secondary Actions:** Text-only links or outlined buttons.

### Inputs & Forms
- **Text Fields:** Floating labels, soft drop shadows, 16px radius.
- **Phone Input:** Includes a country code picker dropdown.
- **OTP Input:** 6 individual digit boxes, auto-advancing, centered.
- **Selects/Toggles:** Segmented controls (e.g., Gender, Tabs), horizontal scrollable chips (e.g., Branch selector, date picker).

### Cards & Lists
- **Dashboard Quick Actions:** 2x2 grid with flat icons and teal accents.
- **Illness Categories:** 2-column grid cards with soft colored backgrounds, simple flat icons, and doctor count badges.
- **Doctor List Cards:** Circular photo on the left, details on the right (Name, Specialty, Experience, Rating). Includes a colored availability pill.
- **Appointment Cards:** Vertical timeline connector line, date badge on the left, doctor info on the right, status pill at the bottom.

### Navigation & Headers
- **Bottom Navigation:** Fixed bar with Home, Search, Appointments, Profile icons.
- **Headers:** Wave/curved teal dividers (Dashboard) or large teal gradients (Doctor Profile).
- **Tabs:** Segmented tab bars for switching views (e.g., "About | Schedule | Reviews", "Upcoming | History").

## 5. Feedback & Interactions
- **Loading States:** Skeleton loading cards while fetching data.
- **Success States:** Lottie animations (checkmark) on booking confirmation screens.
- **Empty States:** Friendly illustrations when there are no appointments or search results.
- **Overlays:** Pull-to-refresh functionality on lists.
