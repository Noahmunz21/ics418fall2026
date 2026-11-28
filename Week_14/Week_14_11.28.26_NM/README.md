# UHMC Business Department Digital Signage

Team C's ICS 418 System Analysis and Design project for the University of Hawaiʻi Maui College Business Department.

Developed incrementally using Lean methodology for two touchscreen kiosks in the Ka Lama building. This is a working draft, not a completed MVP or verified public deployment. Team members are welcome to review and improve it.

## Week 14 update (Noah, November 28, 2026)

Prototyped a voice and text assistant, **Ask UHMC**, so visitors can ask a question instead of navigating menus. Built on Lily's November 25 version; no existing features were changed.

- **How it works:** An **Ask UHMC** button sits at the bottom right, opposite Help. The panel offers one-tap example questions, a microphone button, and a text box. Answers come from the kiosk's own search (rooms, places, programs, calendar, jobs), so they always match what the kiosk shows, and each answer has a button that opens the matching map, program card, or section.
- **Not generative AI:** The assistant is rule-based. It removes conversational words ("tell me about", "where is"), maps common spoken words (bathroom, deadline, major) to kiosk terms, and searches. A program is only offered when the visitor names it. Unknown questions get a friendly fallback with suggestions. A real AI chatbot would need a server-side proxy to protect an API key (for example, a Supabase Edge Function), a usage budget, content filtering, and instructor approval.
- **Voice:** Speech-to-text uses the browser's Web Speech API. In Chrome this sends audio to Google's speech service, so it needs internet access and may be blocked on the kiosk the same way external sites were. Plain-language messages cover a blocked microphone, no microphone, no network, and no speech heard. Read-aloud uses the device's built-in voice, which works offline, and can be turned off in the panel.
- **Privacy:** Answers are shown as plain text only. The panel asks visitors not to share personal information. Inactivity reset closes the panel and clears the conversation for the next visitor.
- **Files:** New `src/assistant.js`. Small additions to `src/kiosk.js` (shares the search with the assistant and clears it on reset), `src/index.html` (loads the script), and `src/styles.css` (assistant styles at the end of the file).
- **Validation:** Headless Chrome at 1080 × 1920 checked room, program, restroom, elevator, calendar, jobs, small talk, and unknown questions; the Show on map button for Room 207; and reset. The microphone and speaker still need to be tested on the physical kiosk.
- **Next physical test:** Confirm the kiosk has a working microphone and speaker. Tap the microphone in Ask UHMC and note any message shown. If voice is blocked, the assistant still works by typing and read-aloud.

## Week 14 update (Lily, November 25, 2026)

Tested the campus information kiosk on the 43-inch portrait Android touchscreen. The published GitHub Pages kiosk opened, but the header wrapped to two rows, Home shortcuts wrapped to three rows, the carousel stacked, and the Directory keypad extended below the first screen. The viewport dimensions used in development testing are estimates.

- **Portrait layout:** Fit the eight header links on one row at supported kiosk widths. Compact Home search, two rows of shortcuts, and a side-by-side carousel leave more room for the Home tiles. Tightened Programs image and group spacing, Directory controls, the survey panel, and the navigation tutorial. The major sections fill the available space below the pinned header and can grow with their content.
- **Navigation:** Opening a valid section link now takes the visitor to that section after Touch to Begin. Inactivity still returns visitors to Home. Local browser checks covered pinned links, direct Directory links, Room 207 search, manual scrolling, and section sizing at portrait widths from 640 to 1080 CSS pixels.
- **External access:** The physical kiosk showed the Academic Calendar fallback and a survey confirmation error. External iframe access also failed during the test. A remote check of the official calendar feed returned the expected table markup and allowed the published GitHub Pages origin. UHMC Website, Campus Events, and Student Jobs returned successful direct responses during the remote check. Actual rendering inside the Android kiosk remains to be verified.
- **Programs:** Following the instructor's feedback on how kiosk content is imported, moved the four Business Department summaries into `src/program-content.js`. The UHMC catalog and enrollment pages did not return CORS permission for the GitHub Pages origin, so the kiosk uses the bundled summaries. Updated the Business Administration transfer wording, added both Hospitality certificates, and named the ABIT certificates using the official catalog. Each card opens a bundled QR code for its official catalog page.
- **General program content editing guide:** Edit the quoted descriptions, credentials, or highlights in `src/program-content.js`. Keep each `id` stable so search still opens its card. If a `catalogUrl` changes, regenerate `src/assets/<id>-qr.svg` for that URL and verify it with a phone. 
- **Compact portrait fit:** Reduced excess spacing across the major sections and reserved more room for controls beside the Website and Campus Events previews. In Chrome, the Directory legend fit on one line at 780 and 790 CSS px. The full keypad fit at 790 × 1400, while Backspace and Clear still required a short scroll at 780 × 1200.
- **Academic Calendar:** Loaded deadlines now scroll inside the Events card with the month controls, QR button, and Collapse button in view. Changing months returns the list to the top. Verified with simulated deadlines at five portrait sizes from 750 × 900 to 1080 × 1920.
- **Header weather:** At 760–899 CSS px, the weather icon and temperature sit above the clock. Chrome checks with simulated weather confirmed that the title stayed on one line, the header kept its height, and the search button retained its full tap area.
- **Next physical test:** Record the Android browser version and usable viewport. Check the one-row header, live weather, Home layout, section headings, and Directory controls. Retest calendar touch scrolling, embedded pages, and QR codes. Verify survey submission after the Supabase project URL is confirmed.
- **Supabase:** Project was timed out. Confirmed that it was an existing issue in browser and not just in the kiosk. Restored the project on Supabase. Good to go.

## Week 14 update (Lily, November 23, 2026)

Refined the portrait Home screen, added a brief introduction for new visitors, and improved guidance during connectivity interruptions.

- **Navigation tutorial:** Added a dismissible overlay below the Home search shortcuts that demonstrates tapping to search and swiping to explore. It appears after welcome entry and after returning from a slideshow that has been continuously visible for at least three minutes. It stays open during kiosk interactions until the visitor taps **Dismiss** or six seconds pass. It uses static icons with reduced motion. The 60-second inactivity timeout and eight-second photo rotation remain the same.
- **Home layout:** Home fills the first 1080 × 1920 screen below the pinned header, with Programs starting below it. Enlarged the Aloha heading and search controls, and balanced the two-column tile grid with shorter tiles and larger icons and text. Widened the carousel photos to a 4:3 crop so more of each photo is visible.
- **Readability:** Darkened Home tile chevrons, enlarged the directory map legend and swatches, gave the carousel counter more emphasis, and softened unselected survey and feedback answer borders while retaining clear selected states.
- **Offer Feedback:** Matched the Student Surveys question borders, heading styles, spacing, and button alignment. Kept the existing questions, written-response fields, and submission behavior.
- **Pinned navigation:** Increased the single-row navigation labels from 18 to 19 px while keeping Gotham Medium and the existing header height.
- **Connectivity:** Added a small notice with a yellow warning triangle that appears in the active kiosk when the browser reports it is offline. Visitors can dismiss it for the current outage. It clears automatically when the connection returns and can reappear on the next outage, with no page reload or change to the header or section dimensions. The welcome screen and inactivity slideshow keep their existing presentation.
- **External content:** Clarified the Student Jobs QR instructions for cases where postings do not appear. Added **Retry website** next to the UHMC Website QR button so visitors can reload just the embedded website. The existing calendar and survey fallbacks remain available.
- **Connectivity validation:** Local headless Chrome checks at 1080 × 1920 covered simulated offline and online transitions, notice dismissal and redisplay on a new outage, stable header and section dimensions, welcome and slideshow behavior, local Directory navigation, both jobs QR paths, blocked calendar and website content, and a simulated survey failure followed by a manual retry with the same submission payload. Live services, the published GitHub Pages site, and physical Android kiosk behavior still require verification.
- **Validation:** Headless Chrome checks at 1080 × 1920 covered the one-screen Home layout, search focus and scrolling, carousel, directory floor selection, Help, and the welcome, slideshow, and tutorial flow. Confirmed that all eight navigation links fit on one row at 19 px and that Offer Feedback matches the survey styling while preserving full-row touch selection. Local survey pop-up, website QR dialog, and calendar controls were checked with external requests blocked. Physical Android kiosk touch and readability, live embedded content, QR scanning, and live survey submissions remain to be verified on the deployed kiosk.

## Week 13 update (Lily, November 20, 2026)

Refined the portrait kiosk in response to the November 18 instructor feedback.

- **Portrait layout and navigation:** Short sections fill about one screen below the pinned header, and longer sections can scroll. Home uses the same white card as the other sections, with a smaller gap below the header. Removed the seven bottom Return to Home links. Home remains accessible from the pinned navigation, UHMC logo, and left-side drawer.
- **Homepage carousel:** Added a manual carousel below Search and the quick finds, with aligned slide controls and pill-shaped destination links. Today's Academic Events lists official entries for the current Hawaiʻi date and links to the full Academic Calendar.
- **Surveys and Help:** Added one automatic “Answer a quick survey?” invitation per visit. Yes opens the existing question in a softened panel. Moved editable Student Survey and Kiosk Feedback prompts into a dedicated file. Existing answer choices, validation, and Supabase submission logic were preserved. Help now reflects the current navigation, typed search, Room 207 example, and survey controls.
- **Programs and Directory:** Tightened the program cards while keeping all four summaries and making credential lines easier to read. Grouped the keypad and Places controls into matching panels, added an example to the empty room display, and moved the walkthrough below the keys.
- **Job Opportunities:** Shows the full campus photo, shorter visitor-facing instructions, and the existing College Jobs and Student Jobs QR codes for direct scanning.
- **Academic Calendar:** Deadlines scroll inside the Events card while the month and QR controls stay above the list. Switching months returns the list to the top.
- **Validation:** Headless Chrome checks covered the 1080 × 1920 portrait layout, navigation breakpoints, narrow screens, typed search, directory lookup, and survey and carousel interactions. Academic date filtering and survey submission were checked with simulated responses. Physical kiosk touch and scaling, direct QR scanning, and live calendar and survey checks remain to be verified on the deployed kiosk.
- **Next steps:** Verify the portrait kiosk on the physical device, research AI Navigation Assistant feasibility (began a bit-- tougher to keep up w/ a strict GitHub pages only deployment), and continue to refine the content and design.

### Administrator update instructions

**Home carousel**

1. Open `src/carousel-content.js`. Each block inside `window.KioskCarouselContent` is one slide. Edit the quoted `title` and `text` for a regular slide. To add, remove, or reorder slides, copy, delete, or move a whole block and keep a comma between blocks.
2. For an optional photo, place the image in `src/assets/`, use a path like `assets/campus-photo.jpg` in `image`, and describe the image briefly in `imageAlt`. Match the filename's capitalization.
3. For an optional destination button, set `destination` to an existing section ID such as `programs`, `directory`, or `events`. Leave off the `#`. Set `linkText` to the button label.
4. The **Today's Academic Events** slide uses `academicToday: true` to pull entries from the official Academic Calendar. You can edit its `title` and `linkText`. Leave `text` empty and keep `destination: "events"` for the calendar button.

**Survey questions**

1. Open `src/survey-questions.js`. Edit the wording inside the quotes on the right side of each entry. The `campus` group supplies both the full **Student Surveys** section and the timed question. The `feedback` group supplies the **Kiosk Feedback** prompts and includes their displayed numbering.
2. Keep the keys on the left, the numbering, and the meaning of each question. Changes to what a question measures, its answer choices, or the number of questions need a separate review because existing submissions and reports use the current fields.
3. Preview both survey sections and confirm that the wording still matches the available answers. For carousel edits, check each slide, image, and destination button. Use the local server in **Run locally** to preview before publishing to GitHub Pages.

## Week 13 update (Lily, November 17, 2026)

Built on the November 14 version to make sections easier to reach and the automatic survey less intrusive.

- **Pinned navigation:** Added all eight existing navigation links beneath the UHMC header. They fit in one row at 1,080 CSS px and above and in two rows from 640 to 1,079 CSS px. Links jump to sections on the same scrolling page, and an underline follows the current section. Section headings clear the pinned header.
- **Hamburger menu:** Kept the toggle and its search available at every width, including alongside the pinned links. The menu opens below the header and uses lighter borders and surfaces.
- **Automatic Student Survey:** Replaced the centered modal with a compact, right-aligned dropdown that lets visitors keep using the kiosk. Softer corners, lighter answer outlines, and a tinted action footer match the existing controls. **Submit** closes the dropdown after a confirmed save, **Skip** dismisses it, and **Offer Additional Feedback** closes it and opens Student Surveys. The survey timing, questions, validation, and storage are unchanged.
- **Help button:** Refined the question-mark button with a rounded shape, lighter border, and subtle shadow. It stays in the bottom-left corner and opens the same Help dialog.
- **Validation:** Headless Chrome checks covered the 1080 × 1920 portrait layout, responsive navigation, and survey interactions. Physical kiosk scaling and touch fit still need an on-device check.

### Additional November 17th edits 

- **Header:** Added a Hawaiʻi clock and Kahului weather in °F. Weather refreshes every 15 minutes and disappears when no usable reading is available. Polished the search icon, kept the college name on one line at the portrait kiosk size, and made the UHMC logo a Home link.
- **Pinned navigation:** Added an inset soft-blue highlight with an underline inside the active label. All eight links still fit on one row at 1,080 CSS px.
- **Programs and calendar:** Added an expandable Business credentials summary and abbreviation glossary. Calendar and Events now shows today’s date in Hawaiʻi.
- **Building Directory:** Added a keypad hint and a collapsible Room 207 example. Entering 207 switches to the second floor and highlights the room.
- **Shared kiosk reminder:** Added a small note in UHMC Website and Job Opportunities directing visitors to their phones for sign-ins and personal information.
- **Automatic Student Survey:** Softened the panel background and shadow, refined heading and answer spacing, and matched the Submit and Skip corners to the kiosk’s buttons. Survey timing and submission behavior remain the same.
- **Logo:** Tapping the logo returns to Home, and the logo is now a Home link in the pinned header.

## Week 13 update (Noah, November 14, 2026)

Built on Lily's November 11 version, responding to the instructor's feedback: replace the hand-sketched floor plans and give the design more attention.

- **Digital floor maps:** The hand-sketched Ka Lama floor plan images are gone. `directory.js` now draws both floors as vector graphics (SVG) from room data, so the maps stay sharp on the 4K kiosk and need no image files. Each room is a real tappable shape. Restrooms, the elevator, and stairs are color-coded with a legend, and the selected place fills in UHMC blue with a soft pulse. The maps are simplified diagrams recreated from the floor plans and are not to scale.
- **Home screen:** A hero with a campus photograph holds the greeting, a larger search field, and the one-touch shortcuts. The six sections are now icon tiles, two per row, with short descriptions.
- **Welcome screen:** Campus photograph behind UHMC blue, with a larger gold Touch to Begin button.
- **Sections:** Each destination sits on its own white card with a left-aligned heading. Return to Home is styled as a button. Corners, shadows, and spacing are consistent across cards, buttons, and dialogs.
- No behavior was removed. Search, the keypad, surveys, calendars, job boards, Help, and the idle reset work as before.

## Week 12 update (Lily, November 11, 2026)
- **Survey Responses:** Supabase database integration to store survey responses.
- **Program photographs:** Added the existing BA, HT, ACCT, and ABIT photographs at the top of their matching program cards, with consistent image sizing and spacing. Descriptions and career highlights flow naturally below the titles and credentials.
- **Programs styling:** Refined card spacing, the development notice, and spacing above Return to Home while preserving program text, Gotham fonts, and UHMC branding.
- **Homepage polish:** Made small CSS refinements to tile shadows, interaction states, search controls, welcome text, the homepage background, and vertical spacing. Kept the existing six-tile grid, shortcuts, and scrolling layout.
- **Header search:** Added a search icon to the pinned header that opens the existing kiosk search in a compact panel. An upward-chevron button, the header icon, or Escape minimizes it without clearing the query.
- **Survey popup:** Changed Offer Additional Feedback to open Student Surveys. The timed survey popup now preserves the header search panel's open state, query, and results; dismissing the survey restores focus.
- **College Jobs:** Reduced the QR popup to fit its messaging, QR code, and controls instead of filling most of the screen. Student Jobs retains its larger browsing window.
- **Campus Events:** Added a loading message while the embedded calendar loads, retaining the QR fallback guidance.
- **Validation:** JavaScript syntax and targeted behavior checks passed. Visual readability, spacing, and touch interactions still need verification on the physical kiosk.

## Week 12 update (Noah, November 7, 2026)

Built on Lily's November 6 version, following the instructor's direction from the November 3 meeting: keep it simple, keep every task within three touches, and make sure nothing breaks.

- **Keyword search:** Search on Home and in the menu now finds sections, individual programs, Ka Lama rooms, restrooms, the elevator, stairs, calendars, and job boards. Results show what each item is and where it is, and one touch goes straight there. Common words like "where is" are ignored, so "where is room 207" works.
- **Quick finds:** One-touch shortcuts under Home search for Restrooms, Elevator, Academic calendar, Campus events, Student jobs, and Kiosk feedback.
- **Interactive Building Directory:** Ka Lama 1st and 2nd floor plans with a floor switch, an on-screen room keypad (no phone-style keyboard needed), tappable rooms on the map, and Restrooms, Elevator, and Stairs buttons. A pulsing marker shows the selected location, and the map switches to the right floor automatically.
- Idle reset also clears the directory and returns it to the kiosk's floor.

## Run locally

1. Download or clone the repository, keeping its folder structure intact.
2. Open `src/index.html` in a browser with JavaScript enabled.
3. Touch **Touch to Begin** to enter the homepage.
4. Leave the kiosk untouched for 60 seconds to start the slideshow.

Alternatively, run `python -m http.server 8000 --directory src` from the repository and visit `http://localhost:8000`. No install or build is required. External websites and calendars require internet access.

## Current functionality

- **Navigation:** six Home icon tiles, quick-find shortcuts, a collapsible side menu, keyword search across sections, programs, rooms, and places, Return to Home links, and a Help popup. Sections share one continuous scrolling page with a sticky UHMC header.
- **Programs:** four Business Department summaries generated from `programs.js`: Business Administration, Hospitality & Tourism, Accounting, and ABIT. Content is draft material pending review.
- **Building Directory:** interactive digital Ka Lama floor maps drawn by `directory.js`. Type a room number on the keypad, tap a room on the map, or choose Restrooms, Elevator, or Stairs. Room numbers come from the floor plans; room names and uses are pending verification.
- **UHMC Website:** loads the official homepage inline when reached, with loading feedback and **Show QR Code** for phone access.
- **Job Opportunities:** College Jobs opens a phone QR code; Student Jobs opens the official SECE search with a QR option. **Keep browsing** restarts the inactivity countdown.
- **Calendar and Events:** Academic Calendar retrieves official deadlines with month controls; Campus Events displays the official calendar inline. Both provide QR access.
- **Student Surveys:** four single-choice campus questions with optional answers and Supabase submission. After 20 seconds, a popup offers one randomly selected question, deferred while another modal is open. **Submit** saves that answer as a separate partial campus submission; **Skip** closes without submitting; **Offer Additional Feedback** opens Kiosk Feedback without automatically saving the popup answer. Closing or idle reset clears popup input and retry state. A successful popup submission disables Submit to avoid submitting the same answer again.
- **Kiosk Feedback:** six usability questions with selectable answers and optional written responses, submitted to Supabase. At least one answer is required. Success clears the submitted survey; failed requests retain the exact answers and submission ID for retry. **Clear answers** discards temporary input, not records already received.
- **Idle slideshow:** five campus photographs rotate every 8 seconds after 60 seconds without activity. A touch returns Home. Idle reset clears temporary answers, searches, and open panels.

The frontend uses HTML, CSS, and JavaScript without third-party runtime libraries. Embedded external sites load their own resources.

## Project structure

```text
Kiosk/
├── README.md
└── src/
    ├── index.html       # Screens, sections, forms, and dialogs
    ├── styles.css       # UHMC styling and responsive layout
    ├── programs.js      # Program data and card rendering
    ├── directory.js     # Ka Lama room data, digital floor maps, and keypad
    ├── kiosk.js         # Navigation, Help, calendars, and idle behavior
    └── assets/          # Branding, photographs, fonts, and QR SVGs
```

Asset filenames use underscores instead of spaces or hyphens. Preserve capitalization and matching references. The interface uses `Branding_Image_5.png`; other supplied branding assets are retained.

## Add or change a program

Edit the `departments` list near the top of `src/programs.js`:

- **Edit:** update a program's text.
- **Add a program:** copy an entry inside a department's `programs` list.
- **Add a department:** copy a department entry. An empty `programs` list displays its `emptyMessage`.

No HTML changes are needed. Program content is inserted as plain text.

## Directory settings

Near the top of `src/directory.js`:

- `HOME_FLOOR` is the floor the kiosk stands on; the directory opens there. Set it to `2` for the 2nd-floor kiosk.
- `rooms` lists each room's number, floor, and `box` on the map: `[left, top, width, height]` on a 740 × 520 drawing area. To add, move, or resize a room, edit its entry. Rows of equal rooms use the `series` helper.
- `facilities` lists restrooms, elevator, and stairs for each floor.

## Change the timing

Settings are near the top of `src/kiosk.js`:

```js
var INACTIVITY_DELAY = 60 * 1000;
var SLIDE_DELAY = 8 * 1000;
```

Values are milliseconds. Restore these defaults after testing. Search destinations and terms, quick finds, Help instructions, survey questions, and job-board URLs are also maintained in `kiosk.js`. Search automatically includes every program in `programs.js` and every room and place in `directory.js`.

## Manual testing

Keep the browser tab visible during idle checks. Returning from a hidden tab starts a fresh inactivity countdown.

| Check | Expected result |
| --- | --- |
| Open or refresh, then wait | Welcome remains until deliberately entered. |
| Use Home tiles, menu, search, Help, and Return to Home | Correct sections open; headings remain below the header. |
| Search for calendar and an unmatched phrase | Relevant section or helpful no-results text appears. |
| Search 207, accounting, and bathroom; touch each first result | Room 207 is highlighted on the 2nd floor map; the Accounting card is outlined; restrooms are highlighted. |
| In Directory, type 1, 0, 4 on the keypad, then A | Rooms 104A and 104B are listed; A marks Room 104A on the 1st floor. |
| Tap a room on the map; switch floors with Restrooms selected | The room is highlighted; restrooms stay highlighted on the new floor. |
| Use each quick find under Home search | Each opens its destination in one touch. |
| Open Website and Student Jobs; use Show QR Code and Close | Frames remain usable; QR dialogs close without reloading them. |
| Select each calendar and change academic months | Content, status messages, and QR destinations match the selection. |
| Submit a partial campus survey and text-only feedback | Each creates one row of the correct survey type; success clears only that survey. |
| Submit no answers; disconnect the network and submit an answer | Empty submission is blocked; network failure offers retry without claiming success. |
| Retry a failed submission; clear answers while a request is pending | Retry reuses the exact submission ID; cleared input is not restored by a delayed response. |
| Answer surveys and feedback, then wait 60 seconds | Slideshow starts; temporary answers, retry payloads, and messages clear. |
| Watch all five photos, then touch once | Photos change every 8 seconds; Home returns without activating a tile underneath. |
| Repeat idle/return three times and interact between checks | Timers remain consistent; deliberate activity postpones idle. |
| Use Tab, Escape, and different viewport sizes | Focus is visible, dialogs remain usable, and content does not overflow horizontally. |

Earlier development checks covered navigation, timers, dialogs, QR decoding, embedded content, and several simulated screen sizes. Later refinements received targeted code checks. These do not replace physical kiosk testing or establish complete verification of the current version.

### Physical kiosk testing still required

Target hardware: **43-inch 4K touchscreen, Android 12.0, native 3840 × 2160 resolution**. Confirm orientation, browser, CSS viewport, scaling, and zoom on the actual device.

Check standing-distance readability, touch accuracy, on-screen keyboard behavior, scrolling, QR scanning, external-site compatibility, idle cleanup, and recovery after restarts or network loss.

## Not yet implemented

- Final customer-approved program content and verified directory information.
- Live Supabase permission, export, and end-to-end submission verification on the deployed kiosk.
- Completed physical kiosk validation and managed-device deployment.
- Automatic campus emergency alerts; research did not establish a reliable active-emergency data source.

### Possible AI kiosk navigation assistant

A small AI question field could be added to Help while keeping the existing frontend. It would interpret questions and suggest approved kiosk destinations. A genuine AI integration would require a secure backend/API connection, usage limits, and visitor-input cleanup. This remains a proposal; nothing is implemented or approved for development.

## Security and deployment considerations

Local searches are not transmitted. Survey/feedback answers are sent to Supabase only on Submit; they are not saved in browser storage. Idle reset clears temporary input and pending retry state, but **does not clear external websites' cookies or signed-in sessions**. Avoid signing in or applying for jobs on the shared kiosk until managed-browser session cleanup is verified; QR access supports personal-phone use.

### Supabase surveys

`src/kiosk.js` calls the hosted Supabase REST API with a browser-safe publishable key. No Express server, npm installation, environment file, or frontend SDK is needed. Use HTTPS (GitHub Pages) or localhost; submission IDs require `crypto.randomUUID()`.

The database must have the `public.survey_responses` schema from the setup guide: UUID primary key `id`, `survey_id`, `survey_version`, a database-default `submitted_at`, the four campus answer columns, and nine feedback answer/comment columns. Enable RLS, grant the `anon` role INSERT on the allowed columns only, and create an INSERT policy. Do not grant anonymous SELECT, UPDATE, or DELETE. Leave `submitted_at` out of the insert grant so the database supplies it. Exports are handled by trusted staff in the Supabase dashboard using the two export views from the guide.

The frontend sends no visitor login, name, email, or device identifier. It uses a 15-second request timeout and retains an immutable payload in memory for retries. A duplicate of its retained UUID is acknowledged only for the expected `survey_responses_pkey` constraint. An aborted request may already have reached the database; clearing input does not delete received records. Neither anonymous submissions nor generated UUIDs establish unique respondents.

Before public collection, verify anonymous reading and modification are denied, test both submission paths with synthetic data, and confirm CSV handling of written feedback. Public insert access can attract fabricated submissions; RLS alone is not rate limiting. Configure additional abuse controls if required. Never put a database password, secret key, or service-role key in this frontend.

Interactions inside external frames cannot be observed by the kiosk's inactivity handler. The 60-second timeout still applies based on activity in the parent kiosk; Student Jobs includes **Keep browsing** to extend it.

External providers may change embedding permissions or linked-page behavior. QR access remains available. `UHMC_WEBSITE_CAN_EMBED` can disable website embedding if needed. An iframe load event is not proof that content loaded successfully.

Before public deployment, confirm browser/Android lockdown, external-navigation restrictions, session cleanup, recovery behavior, and permission to distribute supplied assets. The application alone does not enforce kiosk lockdown. Branding reference: [UHMC Brand Toolkit](https://maui.hawaii.edu/brand-toolkit).

### Hosting

The frontend is static and can be served locally or through static hosting. For branch-based GitHub Pages publishing, choose the intended branch and `/ (root)`, then visit `https://OWNER.github.io/REPOSITORY/src/`.

Preserve relative paths and filename capitalization. If an approved job-board URL changes, update `jobBoards` and regenerate the corresponding local QR SVG; keep their destinations consistent. Hosting, publication, and repository settings must be handled separately.
