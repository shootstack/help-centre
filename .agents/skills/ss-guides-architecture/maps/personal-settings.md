# Personal settings: Guides article map

Group: Personal settings
Slug: guides/personal-settings/
Sources reviewed: 2026-10-01, diamond-app 58e04146, diamond-server 40635e9, diamond-site 9ff5fa8

## Scope and article decisions

This group covers the settings sidebar's **Personal** group: **General**, **Appearance**, and **Notifications**. **General** opens the page headed **Personal settings**. The entry is **Personal settings** in the workspace-name menu at the top of the app sidebar, not the user-name menu at the bottom. The routes are `/settings/user`, `/settings/appearance`, and `/settings/notifications`; `/settings` opens General.

Workspace Settings is out of scope, including workspace General, Branding, Plans, Billing, and Custom fields. The footer's separate account modal is an unverified external surface, not part of these three pages. The notification inbox is also a separate surface.

Five articles fit the existing 3–6 article convention. Overview provides entry and orientation. Profile has its own upload, crop, and removal dialogs. Language, country, and timezone form one job on General: choose the account's local settings. Appearance has its own page. Notifications has its own page; its fixed business-hours switch is a single-click change folded into that article. Per-notification-type switches are excluded because their current save callback is defective.

Settings are preferences, not objects to create, rename, or delete. Do not force those headings into Overview. Removing a profile photo belongs in Profile. The approved **Personal settings** group belongs inside the existing **Settings** navigation wrapper.

## Articles (sidebar order)

### 1. Personal settings
- File: guides/personal-settings/overview.mdx
- sidebarTitle: Overview
- Reader goal: Find the right page for a personal preference and return to the workspace afterward.
- H2 outline:
  - Open personal settings
  - Find the setting you need
  - Return to your workspace
- Limits to mention: none
- Writer notes: Start from the workspace name at the top of the app sidebar, then choose **Personal settings**. Explain the three pages in a short list and link to the four task articles. **General** holds profile details, language, country, and timezone. **Appearance** holds the app theme and color. **Notifications** holds notification preferences. Clicking the **Settings** header returns to app home. Keep detailed edits in the task articles. Do not direct readers to the footer account menu for these pages. Profile and local settings belong to the account; appearance is saved in this browser. Do not claim every preference is synchronized across devices. Workspace settings and Branding are separately owned; name them only when needed to distinguish the destination, and link /guides/workspace-settings/overview and /guides/branding-settings/overview.
- Cross-links: /guides/personal-settings/profile, /guides/personal-settings/language-region, /guides/personal-settings/appearance, /guides/personal-settings/notifications

### 2. Update your profile
- File: guides/personal-settings/profile.mdx
- sidebarTitle: Profile
- Reader goal: Update the name and photo shown for the account.
- H2 outline:
  - Change your name
  - Upload or replace your profile photo
  - Remove your profile photo
- Limits to mention: Original photo up to 10 MB (10,000,000 bytes); JPG/JPEG, PNG, or WEBP. Exact validation references: "Size cannot exceed {{max}}" (10 MB), "Content type is invalid". State the size limit in plain words, with exporting a smaller copy as the next step; do not paste errors. Do not mention the 15,000-pixel side cap.
- Writer notes: Names are inline fields that save after typing stops; there is no Save button. **Upload photo** opens file selection even when replacing a photo. A valid image opens **Crop photo**; position the crop, adjust **Zoom** if needed, and click **Apply**. **Cancel** discards the selection. Original-file validation happens before cropping. **Remove photo** appears when a photo exists and opens the confirmation; place a warning before the removal steps. Photo changes use the account photo. Do not promise changes to client-facing branding or gallery photos. The visible helper text says JPG/PNG while the actual accept list and validation also support WEBP; copy labels verbatim, but describe formats from the wired validation. Success toasts and numeric crop-slider values are reference details, not article content.
- Cross-links: /guides/personal-settings/overview, /guides/personal-settings/language-region

### 3. Set your language and region
- File: guides/personal-settings/language-region.mdx
- sidebarTitle: Local settings
- Reader goal: Use the preferred language and keep account location settings current.
- H2 outline:
  - Change your preferred language
  - Choose your country
  - Set your timezone
- Limits to mention: none
- Writer notes: All three controls are on General and save on selection, without a Save button. The language picker offers English, Dutch, German, and French; native option names and English descriptions come from `Intl.DisplayNames`, not fixed locale labels. Do not invent a fifth language or promise translation of client gallery content. Country is searchable. Timezone is searchable and shows zones for the chosen country first, then all zones under **Other**; choices include UTC offsets where available. Choosing a country does not change the timezone automatically. These are account preferences, separate from workspace region. The app uses them when configuring language and date display, but do not promise every date format is controlled by country alone, or that every date-only field shifts when timezone changes. This timezone does not set notification business hours. Those hours use the timezone on the computer or phone, which the Novu session stores when the app opens.
- Cross-links: /guides/personal-settings/overview, /guides/personal-settings/profile

### 4. Change appearance
- File: guides/personal-settings/appearance.mdx
- sidebarTitle: Appearance
- Reader goal: Adjust the app's appearance in the current browser.
- H2 outline:
  - Choose a theme
  - Choose a color
- Limits to mention: none
- Writer notes: Selecting a theme or color applies directly. **System** uses the device's light or dark preference when the theme is applied; avoid promising continuous live tracking of operating-system changes. Preferences persist in this browser's local storage, not on the account or workspace. Despite the page's workspace wording, this does not change other members' appearance or gallery design. There is no custom color or hex-value input. Gallery design is separately owned and should be linked if the reader wants to change the gallery clients see.
- Cross-links: /guides/personal-settings/overview, /guides/galleries/design

### 5. Choose notification preferences
- File: guides/personal-settings/notifications.mdx
- sidebarTitle: Notifications
- Reader goal: Choose account notification channels and enable the fixed business-hours schedule.
- H2 outline:
  - Choose how you receive notifications
  - Limit notifications to business hours
- Limits to mention: Business-hours schedule is fixed to Monday–Friday, 8:00 AM–6:00 PM, with weekends excluded. No custom days or hours. The schedule description above is the exact UI reference, not text to paste into a Note. Hours use the timezone on the computer or phone. The Novu browser session (`@novu/js` 3.19.0 `Session.initialize`) sends `Intl.DateTimeFormat().resolvedOptions().timeZone` because `NovuProvider` passes no subscriber timezone, and Novu's inbox session upsert stores it when the subscriber hash allows the update. `diamond-server` create and update send email only, so the account timezone on General is never copied across. With no stored timezone, Novu evaluates the schedule in UTC. Email steps follow the schedule. In-app steps are delivered anyway.
- Writer notes: Open Notifications under Personal, then change **Email notifications** or **In-app notifications** to choose account-wide channels. The business-hours switch updates a fixed weekly schedule; fold it into this article rather than creating a one-toggle article. Preferences save directly without a Save button. Global switches are disabled without a global preference object; the schedule switch is disabled without a schedule. Do not promise defaults for a new account. The five visible workflow rows are currently excluded from instructional steps because their callbacks do not pass the mutation's expected values. Record this in the map, not as developer detail in the customer article. Business hours use the timezone on the computer or phone, read when the app opens. Do not say the timezone on General sets them. Email follows the hours. In-app notifications arrive at any time. Do not infer how a skipped email is delivered afterward or promise the channel settings control client gallery share emails. Inbox read, archive, and snooze actions belong to a separate Notifications article when planned; no placeholder internal link.
- Cross-links: /guides/personal-settings/overview, /guides/tasks/complete; Notifications inbox when its own section exists

## Do not document
- Workspace General, Branding, Plans, Billing, or Custom fields: explicitly out of scope; separate sidebar group in `diamond-app/src/layouts/settings/components/SettingsNavigation.jsx` and `public/locales/en/layouts/settings.json`.
- Per-notification-type changes as working: both workflow switches call `handleUpdatePreferences` with one object, but the handler expects three positional arguments; the mutation then receives a wrapper without `update()`. Verified in `diamond-app/src/integrations/novu/NovuWorkflowPreferences.jsx` and `novuHooks.jsx`. Recheck after a product fix before expanding the notification article.
- Custom business hours, a day selector, or per-day time ranges: `diamond-app/src/integrations/novu/NovuSchedulePreferences.jsx` exposes one fixed-schedule switch. The hours are wall-clock strings with no timezone field. Timezone comes from the browser session, not from a picker and not from General.
- Account email/password changes, two-factor authentication, connected accounts, or deleting the account as actions on General: none are mounted by `diamond-app/src/pages/settings/user/UserSettingsPage.jsx`. The footer's Clerk account modal is a different surface with unverified third-party labels; see Open questions, rather than claiming these capabilities are absent everywhere.
- Referral, specialties, onboarding status, or resetting setup from General: components exist but are not mounted in `diamond-app/src/pages/settings/user/UserSettingsPage.jsx` and its `_layouts/`.
- Creating, renaming, or deleting a personal-settings record: `diamond-app/src/pages/settings/{user,appearance,notifications}/` renders preferences, not an object list. Photo removal is the only deletion covered here.
- A separate Save button, successful-save toasts, or debounce timing as steps: `diamond-app/src/components/user/UpdateUser*.jsx` saves inline and suppresses success messages by default; the appearance and Novu controls apply directly.
- Name length, allowed characters, profanity checks, country-code length, timezone-string length, or photo filename validation: field validation from `diamond-app/src/core/user/userSchema.jsx` and `public/locales/en/schemas/user.json`, not planning limits.
- The 15,000-pixel profile-photo cap: a safety ceiling in `userSchema.jsx`, above a normal photo. The 10 MB size limit stays.
- Plan-based personal-setting quotas, the backend user cap, or update request rate limits: no plan gate is wired to these personal pages. `diamond-server/src/models/user-model.js` and `src/api/app/user/user-limits.js` hold operational rules, not guide topics.
- Appearance synchronization across accounts/devices, a shared workspace appearance, a custom accent color, or live tracking of OS-theme changes: `diamond-app/src/hooks/useTheme.jsx` uses browser-local storage and reads the OS preference without a change listener; `src/components/app/UpdateAppColor.jsx` exposes six choices.
- Client-facing gallery design or branding changes through Appearance: those controls belong to Galleries and Branding. Personal settings has no viewer route in `diamond-site/src/core/app/appRouter.jsx`; gallery appearance comes from `diamond-site/src/core/gallery/galleryProvider.jsx`.
- Inbox filters, reading, archiving, snoozing, and notification-opening actions: separate drawer owned by `diamond-app/src/layouts/auth/components/AppNotifications.jsx` and `src/integrations/novu/{NovuInbox,NotificationOptions}.jsx`.
- Changing country as an automatic timezone change: `diamond-app/src/components/user/UpdateUserCountry.jsx` updates only country; `UpdateUserTimezone.jsx` has a separate selection.

## Open questions
- Should the per-workflow notification callback be corrected before writing its steps? This map excludes those steps until a fix is verified.
- The photo helper says JPG/PNG while the wired picker and schema accept WEBP too. The article can accurately use the wired formats, but the product copy mismatch remains to reconcile.
- Should the separate footer account modal receive its own future Guides scope? Shootstack source only proves the `UserButton` entry with `userProfileMode='modal'` in `diamond-app/src/layouts/app/components/UserSettingsMenu.jsx`. Its email/security/deletion controls and labels have not been verified and are excluded from this map.
