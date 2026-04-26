Screen 1 — Splash / Login
Functionality: App logo + tagline display for 2s, then auto-routes to login. Login via mobile number → OTP verification. Option to register if first time.
Design prompt: Clean minimal splash with centered hospital logo on white/soft-blue background. Below: phone number input field with country code picker, primary CTA button "Send OTP", secondary link "Register as new patient". Soft drop shadows, rounded corners (16px). Calm healthcare palette: deep teal #0D6E6E primary, white cards, light gray background #F5F7FA.

Screen 2 — OTP Verification / Registration
Functionality: 6-digit OTP input with 60s resend timer. Registration collects: name, age, gender, blood group, branch selection (hospital branch nearest to them). Profile photo optional.
Design prompt: OTP screen: 6 individual digit boxes centered on screen, auto-advance focus on input, countdown timer below. Registration: card-based form with floating labels, branch selector as horizontal scrollable chips, gender as segmented control, blood group as dropdown. Progress indicator (step 1 of 2) at top.

Screen 3 — Dashboard / Home
Functionality: Greeting with patient name, upcoming appointment card (if any), search bar at top (searches doctors + illnesses), quick-action grid (Browse Doctors, Search by Illness, My Appointments, My Profile), recent doctors carousel, branch switcher in top-right.
Design prompt: Top section with wave/curved divider in teal, patient name greeting and branch name. Prominent search bar with placeholder "Doctor name or illness…". 2×2 quick action grid with icon cards (flat icons, teal accent). Horizontal scrollable "Recently viewed doctors" row below. Bottom navigation bar: Home, Search, Appointments, Profile.

Screen 4 — Search by Illness
Functionality: Grid of illness categories (Fever, Cardiology, Orthopedics, Skin, Eyes, Dental, etc.) with icons. Tapping an illness filters and shows doctors who treat it. Illnesses are tagged to doctors by admin.
Design prompt: Full-screen grid of illness category cards (2 columns), each with a simple flat icon, illness name, and doctor count badge. Soft colored backgrounds per category (teal for general, coral for cardiac, amber for ortho). Top search bar for typing illness name with live filter. Loading skeleton cards while fetching.

Screen 5 — Doctor List
Functionality: List of doctors filtered by specialty or illness. Each card shows: photo, name, specialty, experience, hospital branch, availability status (Available Today / Booking Disabled badge in red). Sorting by rating, availability. Branch filter chip row.
Design prompt: Vertical list of doctor cards. Each card: left circular photo, right block with name (bold 16px), specialty (teal tag), "X years exp", star rating, branch label, and a colored availability pill — green "Available" or red "Booking disabled". Card has soft shadow and 12px radius. Filter chips scrollable at top.

Screen 6 — Doctor Profile
Functionality: Full profile: photo, name, credentials, about, languages. Availability schedule shown as weekly days (Mon–Sat with time slots) or monthly view (specific dates). Shows real-time booking status (enabled/disabled by hospital). Book Appointment CTA button (disabled + tooltip if booking is off).
Design prompt: Hero section: large circular doctor photo on teal gradient header. White card below slides up with name, degree, hospital. Tab row: "About | Schedule | Reviews". Schedule tab shows week grid — days as column headers, time slots as green/gray pills. Monthly view toggles to a calendar with marked available dates. Sticky bottom CTA: large teal "Book Appointment" button. If disabled: button grayed out with info banner "Booking paused by hospital".

Screen 7 — Book Appointment
Functionality: Select date → select time slot from available ones → show current serial/queue number (e.g., "You will be patient #14 today"). Option to add to Google Calendar (pre-appointment reminder: 1 day before or 4 hours before). Confirm booking with summary.
Design prompt: Step 1 — date picker (horizontal scrollable date strip). Step 2 — time slot grid (morning/afternoon/evening sections, slots as pill buttons, booked = grayed). Step 3 — confirmation card showing: serial number prominently in large teal circle badge, doctor name, date/time, branch address. Google Calendar button with calendar icon. "Confirm Booking" CTA in teal.

Screen 8 — Booking Confirmation
Functionality: Success screen with booking details, serial number, QR code (optional for check-in), add-to-calendar options (1 day before / 4 hours before), share appointment details.
Design prompt: Lottie success animation (checkmark) at top. Booking details card with serial number in large font inside a teal hexagon or circle badge. Two calendar reminder chips: "Remind 1 day before" and "Remind 4 hours before" — tap to add to Google Calendar. Share button. "View Appointments" secondary link.

Screen 9 — My Appointments
Functionality: Two tabs: Upcoming and History. Upcoming shows future bookings with countdown. History shows past appointments (visited/missed/paid status), searchable by date. Tap to see full booking details.
Design prompt: Segmented control: Upcoming | History. Upcoming list: cards with vertical timeline connector line, date badge on left, doctor info on right, status pill (Confirmed / Visited / Paid). History cards add a "Visited" green badge or "Missed" gray badge. Pull-to-refresh. Empty state illustration if no appointments.