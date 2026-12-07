# We can update this code w/ additional edits. Just created so I could update links in the submission w/ file path. As long as we keep the folder name, we can just clear this one out and re-upload one with any edits! 

# UH Maui College Campus Information Kiosk
**Team Members:** Noah Munz, Lily Gannone, and Coralia Montalvo

## Project Links

- **Final Working Prototype:** [GitHub Pages URL](https://noahmunz21.github.io/ics418fall2026/Final_Prototype/src/)
- **Final Lean Kanban Board:** [Kanban board](https://docs.google.com/presentation/d/1mLQuEMECQQ-ZkCeYQ3AGp4PKy2UE2g1u/edit)
- **Initial MVP Planning Document:** [Early MVP Document](https://docs.google.com/document/d/1ybFVW7jvCyGPxrJvOkVX24BKefMn6ipylPByfNNHj_8/edit?tab=t.0)
- **Initial Wireframes:** [Wireframes](https://docs.google.com/presentation/d/12vrWoqE-BPiUMqw-GjsLuUhqjqrojOtqnCyq5RE5QmA/edit?usp=sharing)

[Using the kiosk](#general-kiosk-use) · [Features](#features-and-functionality) · [Code structure](#technical-overview-and-code-structure) · [Administrator guide](#administrator-guide) · [Supabase](#supabase-implementation-and-survey-response-management) · [Troubleshooting](#troubleshooting) · [Development history](#development-history-and-notes)

## Project Overview

Team C developed this prototype for the UH Maui College Business Department in ICS 418, System Analysis and Design. It brings program information, directions, job resources, calendars, and feedback together for students, prospective students, and visitors using shared touchscreen kiosks in Ka Lama. The design emphasizes short touch paths, readable and accessible controls, and content that future maintainers can update.

The current prototype was developed to function entirely through GitHub Pages as a static website. The browser runs the interface, retrieves selected public information, and sends survey responses to hosted Supabase. A separately hosted application server is unnecessary.

## General Kiosk Use

1. Tap **Touch to Begin**. Home opens by default. A valid section link opens its destination after entry.
2. Swipe to move down the continuous page, or tap a pinned header link, Home tile, or quick find. Each major section is designed to fill roughly one usable screen below the header and can grow as its content requires. Tap the UHMC logo to return Home.
3. Search from Home, the header magnifier, or the side menu. Try **Room 207**, **accounting**, or **restroom**, then tap a result. In the Directory, switch floors, tap the map, or enter a room number on the touchscreen keypad.
4. Browse available external previews or scan a QR code with your phone. Use your phone for sign-ins, applications, and personal information. Surveys and feedback are optional. Tap **Help** at the lower left for navigation guidance or **Ask UHMC** at the lower right for suggested or typed questions.
5. After 60 seconds without recorded kiosk activity, a slideshow starts and resets the visit. Touch the slideshow to return Home.

## Features and Functionality

| Feature | Current behavior |
| --- | --- |
| Welcome and Home | A campus photo and **Touch to Begin** introduce the kiosk. Home combines the welcome message, search, six quick finds, section tiles, and a manual carousel with photo slides and today's academic entries. |
| Header and search | Eight pinned section links highlight the current section. The logo returns Home, the drawer offers navigation and search, and the header displays Hawaiʻi time and Kahului weather when available. Keyword search runs locally across sections, programs, rooms, facilities, calendars, and jobs. Results can select a calendar, highlight a program, or open a room on its floor. |
| Programs | Four bundled Business Department cards cover Business Administration, Hospitality & Tourism, Accounting, and ABIT. Credential guidance and a glossary accompany the cards. Each card offers an official catalog QR code. Other UHMC Programs is marked under development. |
| Building Directory | Two simplified, interactive SVG floor maps show Ka Lama rooms and common facilities. The keypad offers room matches, and selecting a room switches floors as needed. Restrooms, Elevator, and Stairs have dedicated controls. A Room 207 walkthrough is available. |
| Website and jobs | The official college homepage loads in a sandboxed iframe when reached, with **Retry website** and QR access. College Jobs uses a filtered SchoolJobs QR code. Student Jobs embeds the SECE search and offers a QR code and **Keep browsing**. |
| Student Surveys | Four single-choice questions allow partial submissions. About 20 seconds after entry, one invitation per visit offers a randomly selected question, with deferral while other overlays are in use. Visitors can decline, skip, submit that answer separately, or choose **Offer Additional Feedback** to open Student Surveys without submitting the popup answer. |
| Calendar and events | Academic Calendar displays official deadlines in a scrollable month view. Campus Events embeds the official events page. Each has its own QR code. |
| Kiosk Feedback | Six usability prompts combine selectable answers and free text. Visitors can submit a partial response or clear their input. |
| Help and navigation demonstration | Help explains controls and offers section links. The Home demonstration shows tap and swipe guidance at initial Home entry and on return after at least three continuous minutes of slideshow visibility. It closes with **Dismiss** or after six seconds and supports reduced motion. |
| Ask UHMC | The rule-based assistant offers example questions, typed entry, and links to matching kiosk destinations. Tap the microphone to speak. The browser's Web Speech API shows the English (US) transcript as you speak and submits it automatically when recognition finishes. The transcript uses the same local search as typed questions. The browser's speech service may send microphone audio externally and require internet access. If the microphone is unavailable, blocked, or unsupported, visitors can type. On supported browsers, speech synthesis reads answers aloud by default, and **Voice on/off** controls read-aloud. Microphone and speaker behavior still need additional verification on the physical kiosk. |
| Inactivity slideshow | Five campus photos rotate every eight seconds. Idle reset clears temporary responses, pending retry state, searches, assistant conversation, and open panels, and resets the directory to its configured floor. |

## Technical Overview and Code Structure

The entry point is `src/index.html`. HTML provides sections, forms, templates, and dialogs. Plain JavaScript renders local content and SVG maps, handles actions and timers, and uses browser APIs for cross-origin requests and embeds. CSS uses portrait breakpoints, scalable spacing, a measured header offset, and scrollable panels. Gotham fonts and kiosk media are bundled. There are no third-party frontend runtime libraries or build dependencies.

```text
README.md
src/
  index.html           Page structure, forms, dialogs, and Help copy
  styles.css           Branding, responsive layout, and touch controls
  kiosk.js             Navigation, search, timers, integrations, and survey writes
  directory.js         Floor geometry, keypad, and searchable places
  programs.js          Program rendering, catalog QR lookup, and search data
  assistant.js         Ask UHMC text, voice, and navigation behavior
  carousel-content.js  Editable Home slides
  program-content.js   Editable program summaries and catalog URLs
  survey-questions.js  Editable survey and feedback wording
  assets/              Photos, branding, fonts, and QR SVGs
```

Frontend service settings, including the Supabase REST endpoint and publishable key, are in `src/kiosk.js`. Hosted database schema, permissions, and reporting views are managed separately in Supabase.

## Administrator Guide

### Updating Survey Questions

1. Open `src/survey-questions.js`. Change the quoted wording in `campus` for both Student Surveys and the timed question, or in `feedback` for Kiosk Feedback. Keep the keys, question meaning, and feedback numbering. For example, the wording beside `"campus_events_source"` should still ask how students hear about events and announcements.
2. Preview both full forms and the timed question. Confirm the wording fits and the existing choices still answer the prompt. Missing or blank required prompts disable the affected form.
3. For answer choices, campus options live in the `surveyQuestions` array in `src/kiosk.js` and are shared by both campus forms. Feedback option labels and stored radio values are in `src/index.html`. Review stored values and reporting before changing choices. Adding or removing questions requires coordinated changes to form controls, answer mappings, and the applicable schema, permissions, and reporting views. Review `survey_version` when changing the meaning or structure so old and new results can be interpreted correctly.

### Updating Carousel Content

In `src/carousel-content.js`, edit a slide's `title` and `text`. For a photo, set `image` to a relative path such as `assets/Slideshow_Image_1.jpg` and update `imageAlt`. For a button, set `linkText` and `destination` to the label and an existing section ID such as `programs`, `directory`, or `events`, without a hash. Add, remove, or reorder whole entries in the array, keeping commas between entries. Preview using both arrow controls.

The special academic slide uses `academicToday: true`. Keep its `text` empty and `destination: "events"` for the existing calendar behavior. The kiosk fetches entries when the slide is selected and uses the Hawaiʻi date.

### Updating Program Information

Edit the relevant entry in `src/program-content.js`. Set `description`, `credentials`, `highlightLabel`, and `highlight` as appropriate. Aim for one or two short sentences in the description, a compact credential line, and one short highlight. Check that adjacent cards remain readable on the portrait display.

The bundled summaries are the kiosk's displayed program content and remain available when the catalog is unreachable. The current code does not fetch live program text. The development history records that official catalog and enrollment pages did not allow cross-origin retrieval from the Pages origin. Review the official catalog before updating the summaries. Keep the program `id` stable for search. If `catalogUrl` changes, regenerate `src/assets/<id>-qr.svg` for the same URL and scan it with a phone.

### Updating Photos and Images

Replace an asset in `src/assets/` using the same filename and format, or add a new file and update its reference in the relevant content file, `src/index.html`, `src/kiosk.js`, or `src/styles.css`. References start with `assets/` from the kiosk page. Match filename capitalization and extension exactly. Search for the old filename first because several campus photos are used in more than one section.

Use appropriately compressed landscape JPEGs for photos. Preview the carousel's 4:3 crop and program cards' 16:9 crop, keeping important subjects away from the edges. Check the slideshow on the portrait screen, where images are fitted without stretching. Update descriptive alt text when the subject changes. Keep approved UHMC branding and retain the square proportions of QR SVGs. [UHMC Brand Toolkit](https://maui.hawaii.edu/brand-toolkit)

### Updating Other Kiosk Information

| Update | Where to edit |
| --- | --- |
| Welcome, Home introduction, Help, and fixed instructions | Edit display text in `src/index.html`. Search destinations, keywords, quick finds, and some status messages are defined in `src/kiosk.js`. Changes to IDs or navigation actions require code review. |
| Idle photos or timing | Edit the `slides` array in `src/kiosk.js` with the asset filename and description. `INACTIVITY_DELAY` and `SLIDE_DELAY` are in milliseconds. Timing changes affect shared-session behavior. |
| Directory rooms, places, or starting floor | Edit `HOME_FLOOR`, `rooms`, or `facilities` in `src/directory.js`. The default is floor 1. Verify locations against current floor plans, then test map taps, keypad matches, and search results on both floors. |
| Website, calendars, or jobs | Source URLs and `jobBoards` are in `src/kiosk.js`. Changing an iframe or feed is a code change. Check frame permissions or feed format as applicable, regenerate the corresponding QR in `src/assets/`, and verify all occurrences scan to the intended destination. `UHMC_WEBSITE_CAN_EMBED` supports a QR-only website view if embedding becomes unsuitable. |

### Publishing Content Updates

1. Edit and save the relevant content or asset files, keeping the folder structure intact.
2. From the repository folder, run `python -m http.server 8000 --directory src` with Python installed. Open `http://localhost:8000` in a browser and preview the changes at the kiosk's usable size. This preview uses the configured live survey endpoint, so coordinate any test submissions with the Supabase owner.
3. In the GitHub repository, check **Settings → Pages** for the publishing source. Commit your saved changes and push them to the branch used for deployment, or merge them there through the repository's review process. The documented branch-based layout publishes from `/ (root)` and serves the kiosk at `https://OWNER.github.io/REPOSITORY/src/`. The actual publishing branch and final URL could not be verified from this project snapshot. [GitHub Pages publishing sources](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
4. Wait for the Pages deployment to succeed in **Actions**, then reopen the published HTTPS kiosk. Refresh the kiosk browser if it still shows old content and check the changed features on the physical display.

## Supabase Implementation and Survey Response Management

Supabase stores responses for the static site. On Submit, `src/kiosk.js` posts JSON directly to the hosted REST API for `public.survey_responses` using a publishable key. There is no visitor account. The frontend requires a secure context such as HTTPS or localhost for `crypto.randomUUID()`.

| Data | Fields used or expected |
| --- | --- |
| Record metadata | Client-generated UUID primary key `id`, `survey_id` (`campus_engagement` or `kiosk_feedback`), `survey_version` (currently `1`), and database-default `submitted_at`. |
| Campus engagement | `campus_events_source`, `business_program_interest`, `campus_participation_interest`, `career_opportunity_interest`. The timed survey sends only its selected question's field. |
| Kiosk feedback | `navigation_ease`, `navigation_comment`, `visibility_interaction`, `visibility_comment`, `information_found`, `information_found_comment`, `improvements`, `most_useful_information`, `additional_information`. |

Submission requires at least one answer, and written responses are limited to 800 characters each. Pending requests disable the controls and time out after 15 seconds. A successful API response clears the submitted form and shows confirmation. If saving cannot be confirmed, **Retry submission** resends the same answers and UUID held in memory. A REST conflict with the expected primary-key violation is treated as confirmation of that UUID. This protects retries of the same payload. Visitors can still make separate submissions. Clear, Skip, or inactivity discards local retry state. An earlier request may already have reached the database.

Public kiosk access is intended to be insert-only, with row-level security (RLS), an anonymous INSERT policy and column grants limited to allowed fields, and anonymous read and modification denied. Keep privileged credentials out of the frontend. The kiosk does not send a visitor name, email, login, or device identifier, and answers are kept in memory before submission. Free text can contain personal information if a visitor enters it. Public insert access can receive fabricated submissions. UUIDs identify records and cannot establish unique respondents.

Authorized staff can sign into the relevant Supabase project, open **Table Editor**, and review `public.survey_responses` or the approved reporting views if available. Filter by survey type, version, and submission date. Use the dashboard's CSV export for the approved view or query results and store exports in the approved location. Interpret partial responses and question versions when comparing results. The live schema, policies, export views, and deployed submission flow could not be verified from this snapshot. [Supabase dashboard and CSV export](https://supabase.com/database)

## External Information Sources and Integrations

| Source | How the kiosk uses it |
| --- | --- |
| [UHMC homepage](https://maui.hawaii.edu/) and [Campus Events](https://maui.hawaii.edu/events) | On-demand iframe previews show provider content with QR access. |
| [UHMC Academic Calendar feed](https://maui.hawaii.edu/wp-json/wp/v2/pages/13862?_fields=content) | The month view and Home's academic slide fetch the official WordPress content when opened. The kiosk extracts and deduplicates table entries and renders their text locally. The full calendar has a QR alternative. |
| [UHMC Catalog](https://catalog.maui.hawaii.edu/) | Bundled program summaries and program-specific QR codes are maintained manually. |
| [SchoolJobs](https://www.schooljobs.com/careers/hawaiiedu) and [UH SECE](https://sece.its.hawaii.edu/) | The kiosk points to provider-maintained listings using a filtered College Jobs QR and a filtered student jobs preview and QR. |
| [Open-Meteo](https://api.open-meteo.com/) | The header fetches Kahului conditions in Fahrenheit and refreshes about every 15 minutes while visible. |
| Supabase and browser speech services | Supabase receives submissions. Ask UHMC uses browser speech recognition when available and device/browser speech synthesis for read-aloud. Typed questions use the local index. |

## Error Handling, Fallbacks, and Reliability

- When the browser reports it is offline, the active kiosk shows a dismissible notice that clears on reconnection. Once loaded, bundled features such as maps, search, and program summaries can remain available. Opening or reloading the hosted kiosk still needs connectivity, and individual services can fail even while the browser reports it is online.
- Both academic views show loading feedback and use a 20-second timeout. If the request fails or the feed format is unusable, the full calendar offers collapse and reselect to retry, with a QR fallback. The Home slide directs visitors to the full calendar. Weather has a 10-second timeout and can keep a previous reading until it expires, then hide it.
- Website and Campus Events show loading messages, but a frame load event cannot confirm usable content. Retry the Website frame or scan the relevant QR code on a phone with connectivity. Campus Events and Student Jobs provide QR guidance when their previews fail. Activity inside external frames cannot extend the parent page's idle timer. Reset removes the frames while provider cookies and sign-in sessions can persist.
- Survey failures show the retry option described above. Ask UHMC remains usable by typing if recognition is unsupported, denied, or unavailable. Missing carousel or slideshow images are hidden on error.

## Troubleshooting

| Issue | Possible cause | Recommended action |
| --- | --- | --- |
| Kiosk fails to load | Wrong URL, network failure, or JavaScript disabled | Check network access and the deployed HTTPS URL, including `/src/` for root-based deployment. Confirm JavaScript is enabled and compare with a current browser. |
| Website, Campus Events, or jobs preview is blank | Provider frame restrictions or kiosk browser/network policy | Try **Retry website** where offered, open the source on another device, and scan the QR. Blank external content occurred during the Android kiosk test. |
| Academic deadlines unavailable | Request timeout, blocked cross-origin access, or changed source markup | Collapse and reopen the calendar. Test the official feed in the deployed environment and use the QR to reach the official page. The kiosk previously showed this fallback. |
| Survey save cannot be confirmed | Network, browser, Supabase availability, or insert permissions | Retry the retained payload. Confirm HTTPS, project availability, and authorized access to inspect logs or received rows. A physical test previously showed a confirmation error, and the history records that the project was subsequently restored. Retest on-device. |
| Programs still show old information | Bundled text has not been edited or deployed | Compare the deployed `program-content.js` with the intended change. Catalog edits require a corresponding kiosk content update. |
| New slide or prompt is missing | JavaScript syntax error, missing prompt key, stale deployment, or cached file | Preview locally, check the browser console and loaded file, and confirm that the deployed commit contains the edit. |
| Photos or QR images are missing | Wrong path, filename case, or omitted asset | Compare references to filenames in `src/assets/`, then open the deployed asset directly and scan any updated QR. |
| Content wraps, overflows, or lands under the header | Usable viewport, zoom, Android display scaling, or browser behavior differs from development | Record browser version and CSS viewport, check zoom and portrait orientation, and test navigation, touch scrolling, and keypad access on the installed device. |
| GitHub Pages shows old content | Deployment pending, failed, or pointing to a different branch | Check **Settings → Pages** and **Actions**, confirm the deployed commit, then refresh or compare with a fresh browser session. |

## Physical Kiosk and Display Considerations

The target is a 43-inch touchscreen mounted in portrait orientation, with an original 1080 × 1920 design target. The history identifies the device as a 4K Android 12 touchscreen. Hardware pixels and the usable CSS viewport differ with display scaling, browser chrome, and zoom. The pinned header is included in the page's sizing calculations. Sections aim to use the remaining viewport and scroll when their content exceeds it.

Physical testing exposed header and shortcut wrapping, a stacked carousel, and keypad overflow, prompting responsive refinements. A short viewport can still require scrolling to reach the full keypad. Confirm the actual browser, CSS viewport, touch fit, standing-distance readability, QR scanning, microphone and speaker, and live service behavior on the installed device. Managed-browser lockdown, session cleanup, and recovery after restart or network loss still require validation.

## Lean Development Methodology

Team C worked in weekly increments with Lean-Kanban-based task management. The planning phase was intensive in order to reduce possible waste in early development. The MVP was based around creating a basic user interface, offering business program information, building an information directory, and ensuring direct UHMC website access. The team prioritized the MVP around finding campus information in a few touches, keeping the main destinations and directory easy to reach before exploring additional features. Instructor feedback led to simplified navigation, administrator-minded coding, replacement of sketched maps with interactive SVGs, and clearer ownership of imported program content. Physical testing then exposed layout and service issues that shaped the portrait refinements and fallback guidance. Lean methodology enabled fast development and little waste.

Separating survey wording, slides, and program summaries from interaction code reduced routine maintenance work. Keeping the site static and using official sources, local summaries, and QR alternatives let the team adapt to embedding and cross-origin limits without adding an application server. The development log records the iterations and validation still outstanding. 

## Future Development and Recommendations

Priorities include completing physical kiosk validation, confirming directory locations and customer approval of program summaries, and verifying deployed Supabase permissions, CSV exports, and end-to-end submission. Campus alerts are a future possibility if the college identifies and approves a reliable source. The current prototype has no campus alert retrieval, display, or fallback.

### Future Survey Participation Incentives

Voluntary prize drawings, campus-sponsored giveaways, or small participation rewards coordinated through the Business Department or student organizations could encourage more visitors to respond. Any future collection of contact details should use a separate opt-in process with no link to anonymous survey responses, subject to campus approval, privacy requirements, and applicable policies. The current survey flow has no incentive mechanism.

## Development History and Notes

# UHMC Business Department Digital Signage

Team C's ICS 418 System Analysis and Design project for the University of Hawaiʻi Maui College Business Department.

Developed incrementally using Lean methodology for two touchscreen kiosks in the Ka Lama building. This is a working draft, not a completed MVP or verified public deployment. Team members are welcome to review and improve it.

## Week 15 update (Lily, December 1, 2026)

Began updating the final README and finalizing code for the final prototype.

## Week 15 update (Noah, December 6, 2026)

- Moved Lily's December 5 slideshow and offline-message changes into `Final_Prototype/src`, so the final prototype link shows the latest build.
- Raised the offline connection notice above the **Ask UHMC** button so they no longer overlap in the lower-right corner.
- Pointed the repository's main site link to `Final_Prototype/src/` and updated the main README (links, team, tech stack, structure, and status).
- Checked in headless Chrome at 1080 × 1920: entry, Ask UHMC, the offline notice and embed message, and the new slideshow screen. No page errors.

## Week 15 update (Lily, December 5, 2026)

- Restyled the inactivity slideshow to match the welcome screen. The UHMC logo, kiosk title, and **Touch to Explore** button stay visible over rotating campus photos.
- Added an offline message over the UHMC Website, Campus Events, and Student Jobs embeds. It directs visitors to **Show QR Code** while the kiosk is offline. Open embeds reload once when the browser reports that the connection has returned.
- Verified the offline and reconnect behavior with simulated browser events. Visual testing on the physical kiosk is pending.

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
