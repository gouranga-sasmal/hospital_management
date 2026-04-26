---
page: daily_summary
---
SCREEN 19 — Daily Summary Report
Platform: Web Browser — Desktop (1280px+)

Required Design System Parameters:
**DESIGN SYSTEM (REQUIRED):**
## 1. Core Aesthetics
- **Style:** Clean, minimal, corporate yet calming healthcare aesthetic.
- **Corners:** Web Admin: 12px radius for main cards, 8px for smaller inputs/buttons.
- **Shadows:** Soft drop shadows on white cards.
- **Layout:** Sidebar (fixed 240px) + Main Content split. Grid-based layout for charts/data.

## 2. Color Palette
- **Primary:** Deep Teal (`#0D6E6E`).
- **Dark Primary:** Deep Teal (`#094F4F`) – Used for web admin sidebars.
- **Background:** Light Gray (`#F5F7FA`) – Main app and web background color to make white cards pop.
- **Surface:** White (`#FFFFFF`).
- **Text:** Dark (`#111827`) for headings, Gray (`#6B7280`) for secondary text.
- **Status Colors:**
  - **Success/Available:** Green.
  - **Pending/Warning:** Amber.

## 3. Typography
- **Font Family:** Clean, modern sans-serif (e.g., Inter, Manrope, or Roboto).
- **Hierarchy:**
  - **Headings:** 18px-24px bold dark.
  - **Body:** 13px-15px gray.

## 4. UI Components
- **Data Tables:** Alternating row backgrounds (White / `#F9FAFB`), row heights around 48px-64px.
- **Sidebar:** Deep Teal background `#094F4F`, white icons/text. Active items have a white background (8px radius) with Teal text `#0D6E6E`.
- **Charts:** Clean bar/line/pie charts using teal/green/amber palettes.

**Design Prompt:**
Design a hospital admin "Daily Summary Report" page for desktop web at 1280px.
LAYOUT: Standard teal sidebar (Reports active) + main content area.
PAGE HEADER: "Daily Summary Report" 24px bold dark + "15 Jan 2025" gray text. Right side controls: Date Picker, Export button (teal outline), Print button.
MAIN CONTENT GRID:
Top Row (3 Cards):
Card 1: "Total Revenue" ₹157,700 (+12%). Small line chart graphic flowing upwards in teal.
Card 2: "Total Footfall" 145 patients.
Card 3: "New Registrations" 22 patients.
Middle Row (Split):
Left Card (60%): "Revenue by Specialty" (18px bold). A clean, well-spaced horizontal bar chart. Labels: Cardiology, Orthopedics, General, Pediatrics. Bars in shades of Teal.
Right Card (40%): "Payment Breakdown" (18px bold). A clean donut/pie chart. Cash (Green), UPI (Teal), Card (Amber), Insurance (Gray). Include legend below.
Bottom Row:
"Doctor Performance" Table. White card, 12px radius.
Table Headers: DOCTOR / SPECIALTY / PATIENTS SEEN / REVENUE GENERATED.
Rows showing data for Dr. Sneha Sharma, Dr. Rahul Verma, etc.
OVERALL FEEL: A clean, highly professional analytics dashboard. No clutter. The charts should look modern and easy to read. Teal and Green should be the dominant data colors.
