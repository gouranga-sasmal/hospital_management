---
page: my_appointments
---
A My Appointments screen for the Hospital App.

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

## 3. Typography
- **Font Family:** Clean, modern sans-serif (e.g., Inter, Manrope, or Roboto).
- **Hierarchy:**
  - **Headings (H1/H2):** Bold and prominent.
  - **Body:** Regular weight for descriptions, readable size.
  - **Labels/Tags:** Smaller font size, often uppercase or semi-bold, within colored pills.

## 4. UI Components
- **Tabs:** Segmented tab bars for switching views (e.g., "Upcoming | History").
- **Appointment Cards:** Vertical timeline connector line, date badge on the left, doctor info on the right, status pill at the bottom.

**Page Structure:**
1. Top header "My Appointments" with segmented control tabs: "Upcoming | History".
2. Currently on "Upcoming" view.
3. List of appointment cards. Each card has a vertical timeline connector line, a date/time badge on the left, doctor details on the right, and a status pill ("Confirmed", "Visited", "Paid").
4. Cards for "History" (or past) might have a "Visited" green badge or "Missed" gray badge. Give one example of a confirmed upcoming appointment.
