HOSPITAL ADMIN SYSTEM (WEB)

SCREEN 11 — Admin / Staff Login
Platform: Web Browser — Desktop (1280px+)
Design Prompt:
Design a professional, trust-inspiring hospital admin login page for desktop web browser at 1280px+ width.
LAYOUT: Two-column full-height split. Left panel 45% width, right panel 55% width.
LEFT PANEL: Deep teal background (#094F4F), full viewport height. Vertically centered content. Hospital logo (white, 48px) at top of centered block. Tagline "Hospital Management System" in 32px bold white below logo, 16px margin. Sub-tagline "Manage appointments, staff and patient flow efficiently" in 16px white at 60% opacity. Bottom of panel: subtle geometric cross-hatch or medical cross pattern in white at 5% opacity as a decorative texture — no literal medical imagery. No gradients.
RIGHT PANEL: Pure white background, full height, vertically centered. Form container max-width 380px, horizontally centered in panel.
FORM HEADER: "Welcome back" in 28px bold dark #111827. "Sign in to your account" in 15px gray #6B7280 below.
FORM FIELDS (32px top margin): Labels above fields in 13px bold gray. Fields: 48px height, 8px border-radius, 1px border #E5E7EB, 14px font, 12px padding. Focus: 2px teal border #0D6E6E. Error: 2px red border + red helper text below field 12px.
Email address field (text input). Password field (password input) with eye icon on right to toggle visibility. Role selector (styled dropdown, chevron arrow): options — Super Admin / Branch Admin / Reception Staff.
UTILITY ROW: "Remember me" checkbox (teal when checked) left-aligned. "Forgot password?" teal underline link right-aligned.
SIGN IN BUTTON: Full-width, 48px height, teal fill #0D6E6E, white semibold text "Sign In", 8px radius. Loading state: spinner replaces text, button disabled.
FOOTER TEXT: "v2.1 — Secure Admin Portal" in 12px gray centered at very bottom of right panel.
OVERALL FEEL: Corporate, trustworthy, institutional. Left panel gives it identity and weight. Right panel is pure clean form design. No gradients, no illustrations beyond the subtle left panel texture.

SCREEN 12 — Main Dashboard
Platform: Web Browser — Desktop (1280px+)
Design Prompt:
Design a hospital admin web dashboard at 1280px desktop width. Data-management focused, clean and professional.
LAYOUT: Left sidebar 240px fixed + main content area (remaining width).
LEFT SIDEBAR: Deep teal background #094F4F, full height. Top: hospital logo (white, 32px) + hospital name in 14px bold white, 20px padding. Navigation items with icons (24px flat white icons): Dashboard (active), Doctor Manager, Appointments, Today's Queue, Billing, Reports, Settings. Active nav item: white background (8px radius), teal text #0D6E6E. Inactive items: white icon + text at 60% opacity, hover = white at 80%. Bottom of sidebar: logged-in user avatar (circular 32px) + name + role in 13px white + Logout link.
TOP BAR: White background, 64px height, bottom border 1px #E5E7EB, horizontal shadow. Left: "Dashboard" breadcrumb in 14px gray. Center: "Today: Wednesday, 15 January 2025" in 15px bold dark. Right: Branch selector dropdown (if Super Admin) + notification bell + admin avatar circle.
PAGE BACKGROUND: Light gray #F5F7FA.
KPI CARDS ROW: 4 equal-width white cards, 12px radius, shadow (0 2px 12px rgba(0,0,0,0.06)). Each card: 20px padding. Top row: metric label 13px gray + icon 24px right-aligned (teal/green/amber/dark green). Middle: metric number in 36px bold dark. Bottom: trend indicator "+12% vs yesterday" in green with up arrow, or red with down arrow, 13px.
Card 1: "Total Booked Today" — number 34, teal calendar icon.
Card 2: "Checked In" — number 18, green checkmark icon.
Card 3: "Pending" — number 10, amber clock icon.
Card 4: "Revenue Collected" — "₹17,500", dark green rupee icon.
DOCTOR APPOINTMENT TABLE: White card, 12px radius. Header "Today's Appointments by Doctor" 18px bold + date. Table columns: Doctor (avatar 32px + name bold + email gray stacked), Specialty (gray pill), Total Booked, Checked In, Pending (numbers), Status (colored dot: green = all good, amber = many pending, red = issues). Rows 48px height, alternating white/#F9FAFB, hover = #F0FDF4, clickable → routes to that doctor's queue.
RIGHT ACTIVITY FEED (280px panel): White card. "Recent Activity" 16px bold header. Scrollable timeline list — each entry: colored dot (green/amber) + text "Patient #12 checked in — Dr. Sharma" + timestamp "10:45 AM" in 12px gray. Auto-refreshes.
OVERALL FEEL: Data-dense but organized and calm. Teal sidebar is the visual anchor. White content cards float on gray background. Numbers are prominent and instantly readable.

SCREEN 13 — Doctor Manager
Platform: Web Browser — Desktop (1280px+)
Design Prompt:
Design a hospital admin doctor management page for desktop web at 1280px. This is a critical management screen — clarity and control are paramount.
LAYOUT: Standard teal sidebar (same as dashboard) + main content area.
PAGE HEADER: "Doctor Manager" in 24px bold dark. "Manage doctor profiles and booking availability" in 14px gray below. Right side of header: "+ Add Doctor" primary button — teal fill #0D6E6E, white text, 40px height, 8px radius.
TABS ROW: "Active (24)" and "Archived (3)" as tab buttons below header. Active tab: teal bottom border 2px, teal text 15px bold. Inactive: gray text.
FILTER/SEARCH ROW: Left: search input 280px "Search by name or specialty..." with search icon inside. Right: "Branch" dropdown filter + "Specialty" dropdown filter. All 40px height.
TABLE: Full-width white card, 12px radius, shadow. Column headers: 13px uppercase gray with sort arrows — DOCTOR / SPECIALTY / BRANCH / SCHEDULE / BOOKING STATUS / ACTIONS.
Row height 64px, alternating white and #F9FAFB, hover state = #F5F7FA.
Row content: Checkbox (for bulk actions). DOCTOR column: 36px circular avatar + doctor name 14px bold + email 12px gray stacked. SPECIALTY: gray outlined pill badge 12px. BRANCH: 📍 icon + branch name 13px. SCHEDULE: "Weekly" — green filled badge OR "Monthly" — blue filled badge, 12px text. BOOKING STATUS: Toggle switch (40px wide, 22px tall) — ON position = teal switch, "Enabled" label in teal 13px beside. OFF position = red switch, "Disabled" label in red. ACTIONS: "Edit" teal text link + three-dot overflow menu (Edit Schedule, View Appointments, Remove Doctor).
REMOVE DOCTOR DRAWER: Slides in from right, 400px wide. White background, left box-shadow for depth. Header "Remove Doctor" 18px bold + × close. Doctor info card at top (avatar + name + specialty). IF future appointments exist: amber warning box — "⚠ This doctor has 8 upcoming appointments" in amber bold. Below: two resolution buttons — "Cancel All & Notify Patients" (red outlined, 44px) and "Reassign to Another Doctor" (teal outlined, 44px, opens doctor picker). "Proceed with Removal" dark red filled button — appears only after one resolution option is completed. IF no future appointments: simple "Confirm removal of Dr. Sneha Sharma?" + red "Remove Doctor" button.
ARCHIVED TAB: Same table, rows at 60% opacity, Booking Status column replaced by "Archived — 10 Jan" in 13px gray. Actions column: "Restore" teal text link only.

SCREEN 14 — Add / Edit Doctor Form
Platform: Web Browser — Desktop (1280px+)
Design Prompt:
Design a 4-step doctor onboarding form for hospital web admin at 1280px desktop. This is a full-page form, not a modal.
LAYOUT: 3-column layout. Left column 200px: step progress indicator. Center column 560px: active form step. Right column 320px: live patient app preview panel.
LEFT STEP INDICATOR: Vertical list of 4 steps connected by a vertical line. Each step: numbered circle (32px) + label text right of circle. Completed step: teal filled circle with white ✓ checkmark, teal label. Current step: teal ring outline with bold number inside, bold dark label. Future step: gray circle, gray label. Line segment between steps: teal if both steps complete/current, gray otherwise.
Step labels: 1. Basic Info / 2. Credentials / 3. Schedule / 4. Branch & Fee.
CENTER FORM:
STEP 1 — BASIC INFO: Drag-and-drop photo upload zone at top — dashed 2px teal border, 160px tall, "Drag photo here or click to browse" centered text in gray. If photo uploaded: circular 120px crop preview with edit overlay. Two-column form grid below: Full Name (text), Gender (radio: Male / Female / Other), Phone (tel input), Email (email input). Full-width: Date of Birth (date picker with calendar icon).
STEP 2 — CREDENTIALS: Specialty (searchable dropdown — type to filter — with "+ Add custom specialty" at bottom of list). Degrees (tag input — type degree and press Enter to create pill tag — pills show × to remove). Experience (number input with "years" suffix text). Languages (multi-select chip list — tap chip to toggle selected/unselected). Bio (textarea 5 rows, character counter "187 / 300" bottom-right).
STEP 3 — SCHEDULE: Prominent toggle: "⟳ Weekly" and "📅 Monthly" as two large tab-style buttons at top.
Weekly view: 7 day card tiles in a row (Mon–Sun). Each tile: day name + active toggle switch. Inactive tile: 48px height, gray. Active tile: expands to 120px with smooth animation, teal left border 3px. Inside expanded: "From [time] To [time]" on one row, "Slot duration [15/20/30 min selector] · Max patients [- number +]" on next row.
Monthly view: Full month calendar. Click dates to toggle available (teal fill) or unavailable (gray). Below calendar: default time and max patient settings applied to all selected dates.
STEP 4 — BRANCH & FEE: Branch list with checkbox for each branch — branch name + location + checkbox. Consultation Fee: large input with "₹" prefix, 24px font, centered. Appointment duration: 4-option segmented button: 15 / 20 / 30 / 45 min.
RIGHT PREVIEW PANEL: Header "Patient app preview" 13px gray italic. Phone frame mockup (300px tall, rounded corners). Inside: shows how the doctor card looks in the patient app, updating live as fields are filled. "Live preview — unsaved" in 12px amber at bottom.
BOTTOM NAVIGATION BAR: Sticky at bottom. Left: "← Back" gray outlined 40px. Right: "Next →" teal filled (Steps 1–3) OR "Save as Draft" gray outlined + "Save & Publish" teal filled (Step 4). Saving shows loading spinner.
OVERALL FEEL: Professional multi-step form. Step indicator gives orientation. Preview panel builds confidence. Generous field spacing (20px between all fields).

SCREEN 15 — Appointments View (Date-wise)
Platform: Web Browser — Desktop (1280px+)
Design Prompt:
Design a date-wise appointment overview screen for hospital web admin at 1280px desktop. Split-panel layout combining a calendar with a detailed list.
LAYOUT: Standard sidebar + main content split into LEFT PANEL (280px) + RIGHT PANEL (remaining width, scrollable).
LEFT PANEL: White card, 12px radius, shadow. "Select Date" header 14px bold. Compact month calendar — day headers Mon–Sun in 12px gray. Date numbers in 15px. Today: teal filled circle. Selected date: darker teal filled circle, white number. Dates with appointments: small teal dot beneath the date number. Dates without: no dot. Navigation: "← Feb 2025 →" with small arrow buttons. Below calendar: mini legend — "● Has appointments" in teal + "○ No appointments" in gray.
RIGHT PANEL HEADER: "Appointments — Wednesday, 15 Jan 2025" in 20px bold dark. Right side: Doctor filter dropdown "All Doctors" + Export row "Export:" with PDF button (red icon) and CSV button (green icon), both 36px height outlined.
STAT CHIPS ROW: 4 horizontally arranged count chips — "Total: 34" (gray), "Visited: 18" (green), "Pending: 10" (amber), "Paid: 14" (dark green). Each chip: colored dot + count + label, outlined pill shape 32px height.
STATUS FILTER TABS: "All | Booked | Visited | Paid | Missed" as text tabs with counts. Active: teal bottom border.
DOCTOR ACCORDION SECTIONS: Each doctor has a collapsible section. Section header (48px, light gray background #F9FAFB): doctor avatar 32px + name bold 15px + specialty 13px gray + "12 appointments" badge in teal + chevron (↓ expand / ↑ collapse) right. Clicked: expands smoothly to show appointment table.
APPOINTMENT TABLE (inside each doctor section): Columns: # (serial) | Patient Name | Time | Status | Actions. Row height 48px, alternating white/#FAFAFA. Serial: bold number in 28px gray circle. Name: 14px bold. Time: 13px gray. Status: colored pill badge — Booked (blue), Visited (green), Paid (dark green filled), Missed (gray outlined). Actions: eye icon to view patient detail.
OVERALL FEEL: Power user appointment viewer. Calendar interaction drives the list. Accordion structure makes multi-doctor management scannable. Dense but organized.

SCREEN 16 — Today's Queue (Live)
Platform: Web Browser — Desktop (1280px+)
Design Prompt:
Design a live patient queue management screen for hospital web admin at 1280px desktop. This is an operational screen used during busy clinic hours — speed and clarity take priority over decoration.
LAYOUT: Standard sidebar + main content with a right summary panel (300px).
PAGE HEADER: "Today's Queue" in 22px bold dark. Sub-text "Dr. Sneha Sharma — Cardiology — 15 Jan 2025" in 14px gray. Right: Doctor selector dropdown (if staff manages multiple) + green pulsing dot + "Auto-refresh ON" 13px green + "Last updated 10:43 AM" 12px gray.
STAT SUMMARY PILLS ROW: Large count badges in a horizontal row — "Waiting: 8" (amber background #FEF3C7, amber text), "Current: 1" (teal background, white text, gentle pulse animation on the dot), "Visited: 10" (green background #DCFCE7, green text), "No Show: 2" (gray background, gray text). Each pill: 14px bold, 20px horizontal padding, 8px radius.
CURRENT PATIENT CARD: Elevated white card with amber left border 5px and amber background tint #FFFBEB. Slightly larger than queue rows. Left: large serial badge "#12" — 56px circle, teal fill, white 24px bold. Center: patient name "Rahul Das" 20px bold. "Appointment: 10:30 AM · Booked" 14px gray. Right: two action buttons — "Mark Visited ✓" large teal filled 44px height + "Mark No Show ✗" red outlined 44px height. Card has a gentle amber border pulse animation (box-shadow pulsing).
WAITING QUEUE TABLE: White card, 12px radius. Column headers: # | PATIENT NAME | APPT TIME | WAITING SINCE | ACTIONS. Row height 56px, alternating white/#F9FAFB.
Row contents: Serial number in gray circle badge 32px bold. Patient name 14px bold. Appointment time 13px gray. "Waiting 45 min" in amber 13px (shows when wait is long). Actions column: "Mark Visited" teal outlined button 36px (always visible for top 3 rows, others show on row hover). Three-dot for more options.
VISITED/COMPLETED SECTION: Collapsible section below active queue. Header: "Completed (10) ▼" in 15px bold. Rows: same structure, status replaced by "Visited ✓" green pill or "Paid ✓" darker green pill. Entire section at reduced opacity 70%.
RIGHT SUMMARY PANEL: White card. "Queue Summary" 16px bold. Circular progress indicator: "10 of 20 seen" — teal arc on gray circle. Estimated finish: "~1:30 PM" 20px bold amber below circle. Divider line. "Call Next Patient" full-width teal button 48px — activates next waiting patient as current.
TOAST NOTIFICATION: When a new booking arrives from the patient app — slide-in toast top-right: "New booking: Patient #21 Sita Roy added to queue" with teal background, white text, auto-dismisses after 4 seconds.

SCREEN 17 — Billing / Mark Paid
Platform: Web Browser — Desktop (1280px+)
Design Prompt:
Design a patient billing and payment collection drawer for hospital web admin at 1280px desktop. This slides in from the right over the queue screen — NOT a full-page takeover.
DRAWER DIMENSIONS: 400px wide, full viewport height. White background. Left box-shadow (0 0 40px rgba(0,0,0,0.15)) for depth separation from the queue behind. Slides in from right with 200ms ease animation.
DRAWER HEADER: "Patient Visit — Billing" in 18px bold dark. × close icon top-right (gray, closes drawer). Thin border-bottom #E5E7EB separating header from content.
PATIENT SUMMARY CARD: Light gray background #F9FAFB, 8px radius, 16px padding. Top row: serial badge "#12" small teal circle + "Rahul Das" 16px bold. Second row: "Appointment: 10:30 AM · Today" 13px gray. Third row: "Dr. Sneha Sharma — Cardiologist" 13px gray. Fourth row: "Apollo Haldia Branch" 13px gray with branch icon.
CONSULTATION FEE SECTION: Label "Consultation Fee" 14px bold dark, 24px margin top. Large centered input: "₹" prefix in 20px gray, fee amount "500" in 28px bold dark, centered in a wide rounded input (64px height, 12px radius, 2px teal border). "Pre-set by doctor settings — edit if needed" in 12px gray below as helper text.
PAYMENT MODE SELECTION: Label "Payment Mode" 14px bold. Three equal-width buttons in a row (each ~110px, 52px height, 8px radius): [💵 Cash] [💳 Card] [📱 UPI]. Default: white fill, gray border, gray text. Selected: 2px teal border, teal text, light teal background tint #E6F4F4, teal icon.
MINI RECEIPT PREVIEW: Appears with a slide-in animation after fee and payment mode are both selected. Thin dashed border box, 8px radius. Shows: Patient name, Fee amount, Payment mode, Date, Time. "Send SMS receipt to patient" checkbox (teal when checked).
ACTION BUTTONS: "Mark as Paid ✓" — full-width, 48px, teal fill #0D6E6E, white semibold 16px, 8px radius. "Skip — Mark as No Show" — full-width text link in red, 14px, centered, 16px below main button.
SUCCESS STATE: Teal overlay fills drawer from bottom, green checkmark animation, "₹500 received via Cash — Recorded!" white text. Drawer auto-closes after 1.5 seconds, queue row updates to "Paid ✓" green.
OVERALL FEEL: Fast, frictionless checkout. Large payment mode buttons for quick selection during busy clinic hours. Pre-filled fee reduces errors. Drawer feels layered on top of the queue, not replacing it.

SCREEN 18 — End of Day Close
Platform: Web Browser — Desktop (1280px+)
Design Prompt:
Design a clinic end-of-day closure confirmation screen for hospital web admin at 1280px desktop. Centered content layout — serious and confirmatory.
LAYOUT: Standard sidebar + centered main content. Max content width 680px, horizontally centered in main area. Page background light gray #F5F7FA.
PAGE HEADER: "Close Today's Clinic" in 26px bold dark #111827. Below: "Wednesday, 15 January 2025 — Dr. Sneha Sharma — Apollo Haldia Branch" in 15px gray. Right: "← Back" gray text link.
WARNING SECTION (conditional — shown only if pending/waiting patients remain): Amber card with 4px left border (#D97706), amber background #FFFBEB, 12px radius. Header row: ⚠ icon + "3 patients are still in Waiting status" in 15px bold amber. Expandable patient list below: each row — serial + patient name + appointment time + "Mark Visited" teal text link + "Mark No Show" red text link. Footer of warning card: "Please resolve all waiting patients before closing the day." 13px amber italic.
DAY SUMMARY PREVIEW CARD: White card, 14px radius, shadow. "Today's Summary Preview" header 18px bold dark, thin divider below. Four summary rows (48px each, alternating background): Label left 15px dark, value right 15px bold. Rows: "📅 Total Appointments Booked" — "20", "✅ Patients Visited" — "16" in green, "💰 Payments Collected" — "14" in green, "❌ Missed / No-Show" — "4" in red.
Revenue row (teal background tint): "Total Revenue" label, "₹7,000" in 22px bold green. Below: "Cash ₹4,000 · Card ₹2,000 · UPI ₹1,000" in 13px gray.
CONFIRMATION CHECKBOX: White card with 8px radius. Large checkbox (20px) left-aligned + label "I confirm all patients have been attended to and today's clinic session is complete." in 14px dark. Checkbox turns teal when checked. This checkbox is REQUIRED before the close button activates.
CLOSE BUTTON: "Close Day & Generate Report" — full content-width, 52px height, teal fill. DISABLED state (gray fill, gray text) until checkbox is ticked AND no pending patients. Enabled state: teal fill, white text, teal shadow.
PROCESSING STATE: Button becomes full-card spinner overlay. "Closing clinic and generating daily summary report..." centered text in gray below spinner. Takes 2-3 seconds, then transitions to Daily Summary screen.
OVERALL FEEL: Intentional and serious. Amber warning creates urgency without alarm. The checkbox adds a conscious confirmation moment to an important irreversible action. Clean centered layout gives it gravitas.

SCREEN 19 — Daily Summary Report
Platform: Web Browser — Desktop (1280px+)
Design Prompt:
Design a daily clinical summary report page for hospital web admin at 1280px desktop. Should look clean and professional — almost print-ready.
LAYOUT: Standard sidebar + centered content area max-width 960px. White page background.
REPORT HEADER: Three-column row — hospital logo (48px) left, "Daily Clinical Report" 22px bold dark center, date "15 January 2025" 16px gray right. Below: full-width thin divider line in teal. Sub-row: "Apollo Haldia Branch" 14px bold left, "Generated at 6:32 PM by Admin Prasad" 13px gray right.
KPI CARDS ROW: 4 equal-width white cards, 12px radius, shadow, 20px padding. Number in 40px bold centered. Icon 28px above number in color. Label below number in 14px gray. Trend note below label in 13px green/red.
Card 1: "20" — Total Appointments — teal calendar icon.
Card 2: "16" — Patients Visited — green checkmark icon — "+80% visit rate" in green below.
Card 3: "14" — Payments Collected — dark green rupee icon.
Card 4: "4" — Missed / No-Show — gray × icon.
VISUAL BREAKDOWN ROW: Two white cards side by side.
LEFT CARD — VISIT RATE DONUT CHART: "Visit Breakdown" header 16px bold. Donut chart 180px diameter — Visited segment teal, Missed segment gray, Pending segment light gray. Center label: "80%" in 28px bold teal, "visit rate" in 13px gray below. Legend below chart: colored dot + label + count for each segment.
RIGHT CARD — REVENUE BREAKDOWN: "Revenue Collected" header. "₹7,000 Total" in 28px bold green centered. Three horizontal bars below: Cash — teal bar, width proportional to ₹4,000, label "Cash ₹4,000 (57%)" right. Card — blue bar, ₹2,000 (29%). UPI — purple bar, ₹1,000 (14%). Bars: 12px height, 8px radius, gap 12px between.
DOCTOR-WISE TABLE: "Breakdown by Doctor" header 18px bold. White card. Table columns: DOCTOR | TOTAL BOOKED | VISITED | PAID | MISSED | REVENUE. Column headers 12px gray uppercase. Data rows 48px, alternating backgrounds. Last row: "TOTAL" in 14px bold, teal background tint, all columns summed in bold.
EXPORT ROW: "Export Report" label 14px bold. Buttons: "📄 Export PDF" red outlined 40px + "📊 Export CSV" green outlined 40px + "✉ Email Report" gray outlined 40px with envelope icon. "← Back to Dashboard" gray text link far right.
OVERALL FEEL: Professional report. Numbers are the star. Charts add visual communication without being decorative. Print-ready means generous white space, clear hierarchy, high contrast. No dark backgrounds — this needs to look good on paper too.

SCREEN 20 — Doctor Schedule Editor
Platform: Web Browser — Desktop (1280px+)
Design Prompt:
Design a doctor schedule editor/configurator for hospital web admin at 1280px desktop.
LAYOUT: Standard sidebar + 2-column main content. Left editor column 640px + right preview panel 320px, 32px gap between.
PAGE HEADER: "Edit Schedule" in 22px bold dark + "Dr. Sneha Sharma — Cardiologist — Apollo Haldia" in 14px gray below. Right side: "● Unsaved changes" in 14px amber (only shows if edits have been made, hidden initially) + "Cancel" gray outlined button 40px + "Save Schedule" teal filled button 40px.
SCHEDULE TYPE TOGGLE: Two large tab-style buttons spanning editor column width, 48px height, 12px radius. "⟳ Weekly" left, "📅 Monthly" right. Active: teal fill white text. Inactive: white fill teal text teal border. This is a prominent choice — not a small toggle.
EFFECTIVE FROM ROW: Below toggle — "Apply schedule from:" label 14px + date picker input 200px wide (defaults to today's date) + "onwards" suffix text. Helps schedule future rotations without affecting current bookings.
WEEKLY MODE — 7 DAY CARDS:
Stacked vertically with 8px gap. Each card: white background, 8px radius, 1px border #E5E7EB, 16px padding.
INACTIVE DAY CARD (48px total height): Day name "Monday" 15px bold left, toggle switch (gray/off) right. Gray background tint. Muted appearance.
ACTIVE DAY CARD (expanded, ~130px): Smooth height animation on toggle activation. Teal left border 3px. Day name bold left, toggle (teal/on) right. Expanded section below divider: Row 1 — "Start Time" [time input 09:00 AM] → arrow → "End Time" [time input 05:00 PM]. Row 2 — "Slot duration" segmented control [15 | 20 | 30 | 45 min] left, "Max patients/slot" stepper [– 10 +] right.
MONTHLY MODE — CALENDAR:
Full month calendar grid (42px per cell). Tappable dates. Available: teal circle fill, white number. Unavailable (not selected): no special treatment. Already has bookings: teal circle + small gray badge showing booking count "12" at bottom-right of cell. Previous month dates: shown in gray, non-selectable. Below calendar: "Default settings for selected dates" — time range inputs + max patients stepper. Per-date override: click a selected date to open a small popover with that date's specific settings.
RIGHT PREVIEW PANEL: White card, 12px radius. Header "How patients will see this" 14px bold dark. Below: compact schedule view as it appears in the patient app — either day tiles (weekly) or month calendar (monthly), updating live as the editor changes. "Preview — changes not saved yet" 12px amber at panel bottom.
CONFLICT WARNING BANNER: If a change would remove availability where future bookings exist — red banner slides down from top of editor: "⚠ 8 existing bookings will be affected by this change." Two options: "Review affected bookings" teal link + "Continue anyway" red text link.
BOTTOM ACTIONS (sticky): Left: "← Cancel" gray outlined 40px. Right: "Save Schedule" teal filled 40px. On save: loading spinner, then success toast "Schedule updated — live in patient app" slides in from top-right.
OVERALL FEEL: Configuration tools need precision above all. The day card expand animation is the key satisfying interaction. The preview panel removes guesswork. Conflict detection prevents data integrity issues. Clean and purposeful.