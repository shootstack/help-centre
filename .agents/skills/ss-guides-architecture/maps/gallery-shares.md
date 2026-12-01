# Gallery shares: Guides article map

Group: Gallery shares
Slug: guides/gallery-shares/
Sources reviewed: 2026-09-27, diamond-app 702f16c5, diamond-server 00f52a2, diamond-site 8c28446

A gallery share is the link a client opens. Create it from an open gallery with **Share gallery** → **Create link**. Creating a share can also start from **Compose email** on the gallery; that workflow belongs to Emails (/guides/emails/send), and this group does not document it. Shares are listed on the project tab **Gallery shares** (`GallerySharesPage`): open, rename, copy the link, delete. The individual gallery share page (`GallerySharePage`) is in this group, split by job. Settings on that page are Security (password, expiry), Favorites (allow, cap), Downloads (PIN, gallery and photo limits), and Reviews (questions). Activity on that share stays on those same articles: the **Favorites** tab (the list for that share, copy into a media folder), the **Gallery downloads** and **Photo downloads** tabs (what was downloaded), and the **Reviews** tab (submissions). Do not fold those into one Activity article. There is no Activity tab. The gallery itself (folders, design, cover) stays in Galleries. Photos stay in Media folders.

## Articles (sidebar order)

### 1. Gallery shares
- File: guides/gallery-shares/overview.mdx
- sidebarTitle: Overview
- Reader goal: Send a gallery to a client and find that share again on the project.
- H2 outline:
  - Where gallery shares live
  - Create a gallery share
  - Open a gallery share
  - Rename a gallery share
  - Share the link
  - Delete a gallery share
  - Inside a gallery share
- Limits to mention: 50 gallery shares per project: "Gallery share limit reached. You can create up to {{max}} gallery shares per project." The cap is fixed, not per plan. Monthly gallery views follow the plan. The share screen does not show the number. When the workspace reaches it, the client sees **Gallery unavailable** / "This gallery isn't available right now. Please contact {{workspaceName}}." The photographer email subject is "You've reached your gallery view limit". The body says galleries are temporarily unavailable until the limit resets on the first day of next month. Do not list plan numbers.
- Writer notes: There is no workspace-sidebar Gallery shares item. The project header tab **Gallery shares** shows a count and opens `/projects/:projectId/gallery-shares` (`GallerySharesPage`) inside the project overlay. That list stays in this article: open, rename, copy the link, delete. It is a table, newest first. It has no search, filter, sort control, view toggle, or **New**. Count columns (**Visits**, **Favorites**, **Gallery downloads**, **Photo downloads**) are this list; the activity tables are the later articles. Create from an open gallery: toolbar **Share gallery** (the label hides on a narrow screen) then **Create link**. The sheet is titled **Share gallery**. **Create link** walks **Security**, **Favorites**, **Download**, **Review**, and **Overview**, then **Create link**. Name those steps and link the later articles; do not explain each switch here. Creating a share can also start from **Compose email** on the gallery; that workflow belongs to Emails (/guides/emails/send). That is the only email sentence in this article. Do not document compose, resend, delivery, the workspace **Emails** → **Gallery shares** list, or templates. The share sheet also has an **Emails** tab; do not document it. Closing a dirty **Create link** sheet asks **Discard gallery share?**. Success returns to the Gallery shares list. There is no success toast. The share name is copied from the gallery. A new share starts online. Click the row, the hover **⋯**, or right-click. **Open** opens the gallery share page (`GallerySharePage`), a sheet titled **Gallery share**, not the share name, on **Info**. **Rename** is a command dialog headed **Options**. No success toast. **Gallery share link** on the table and on the Info card copies the URL. **Visibility** is a switch on the table and on that card; it saves with no success toast. **Open live** opens the client gallery in a new tab. If the share is off, **Publish gallery share online?** offers **Publish and open**. Failure toasts **Failed to update visibility**. Delete toasts **Gallery share deleted successfully**. A share whose gallery was deleted stays in the list with the hover **The gallery linked to this share has been deleted**. **Access type** is **Password** or **Public** and belongs to Security. **Back to gallery shares** is the load-error action. Inside the share page, name Security, Favorites, Downloads, and Reviews and link them. Settings and activity for each job stay in that article. Do not invent an Activity tab. Do not document gallery design, folders, or the cover.
- Cross-links: /guides/gallery-shares/security, /guides/gallery-shares/favorites, /guides/gallery-shares/downloads, /guides/gallery-shares/reviews; /guides/emails/send (**Compose email** on the gallery); /guides/galleries/overview (the gallery you share; deleting a gallery invalidates its shares); /guides/media-folders/overview; /guides/projects/overview; /guides/workspace-settings/plans (monthly gallery views)

### 2. Set a password and expiry
- File: guides/gallery-shares/security.mdx
- sidebarTitle: Security
- Reader goal: Decide who can open the link, and until when.
- H2 outline:
  - Require a password
  - Set an expiration date
  - What the client sees
- Limits to mention: none
- Writer notes: These settings are in scope on the **Security** step of **Create link** and on the gallery share page Info card **Security settings** (password, expiry). Do not document them inside **Compose email**. A new share has both switches off. **Generate** fills 8 characters. A password is still stored when **Password protected** is off; the client is not asked for it until the switch is on. Do not mention a minimum of 8. `MIN_PASSWORD` in `rules.js` is not applied here. The password field hides while the switch is off. On Info, the expiry switch is **Expires**, then the field **Expiration date**. In the wizard the switch itself is labeled **Expiration date**. The date field hides while the switch is off. There is no maximum window. Changes on Info save immediately. No success toast. **Access type** on the list becomes **Password** or **Public**. One sentence on what the client sees: a password gate, or **Gallery no longer available** once the date has passed. **Visibility** is the Overview article, not this one. The download PIN is the Downloads article.
- Cross-links: /guides/gallery-shares/overview, /guides/gallery-shares/downloads

### 3. Collect favorites
- File: guides/gallery-shares/favorites.mdx
- sidebarTitle: Favorites
- Reader goal: Collect the photos a client likes and bring them into the project.
- H2 outline:
  - Allow favorites
  - Set a favorites limit
  - Review favorite photos
  - Copy favorites to a folder
- Limits to mention: a limit the photographer turns on is 1 to 500: "Photo favorites limit cannot exceed {{max}}". With **Photo favorites limit** off, a client can still favorite up to 500. A new share allows favorites, leaves the limit switch off, and stores 25, which is not enforced until the switch is on.
- Writer notes: Settings are in scope on the **Favorites** step of **Create link** and on the gallery share page Info card **Favorites settings** (allow, cap). Do not document those switches inside **Compose email**. The number field hides until **Photo favorites limit** is on. Info labels that field **Favorites limit**. No success toast when the settings change. Activity for this share is the **Favorites** tab: the favorites list for that share. This is the primary activity article. Gallery downloads and photo downloads stay in Downloads. Do not fold them into this article. There is no Activity tab. **Copy to folder** asks for a **Name** and creates a media folder in this project; creating and opening folders belongs to Media folders. A complete copy does not toast. A partial copy toasts **Copied {{count}} of {{expected}} photos**. **Copy filenames** is for Lightroom, Capture One, or a file manager. Download one favorite from the row; there is no success toast. **Web optimized photo file** and **Original photo file** are the choices. Delete removes it from this share's favorites and toasts. The **Comment** column is what the client wrote. Do not document the client's **Share favorites** screen. Empty state has no button.
- Cross-links: /guides/gallery-shares/overview, /guides/gallery-shares/downloads; /guides/media-folders/overview (the folder **Copy to folder** creates)

### 4. Allow downloads
- File: guides/gallery-shares/downloads.mdx
- sidebarTitle: Downloads
- Reader goal: Control downloads and check what a client took.
- H2 outline:
  - Require a download PIN
  - Allow a gallery download
  - Allow photo downloads
  - See download activity
- Limits to mention: gallery download limit 1 to 50: "Gallery download limit cannot exceed {{max}}". A new share allows gallery download with the limit on at 5. With **Gallery download limit** off, a client still stops at 50. Photo download limit 1 to 500: "Photo download limit cannot exceed {{max}}". A new share allows photo download with the limit off and stores 50, which is not enforced until the switch is on. With that switch off, a client still stops at 500. The PIN field is 4 digits. Bandwidth follows the plan; the message does not name a number. Do not list plan gigabytes.
- Writer notes: Settings are in scope on the **Download** step of **Create link** and on the gallery share page: **Download PIN settings** (PIN), **Gallery download settings** (gallery limit and file types), and **Photo download settings** (photo limit and file types). Do not document those controls inside **Compose email**. **PIN protected** is off on a new share. A 4-digit PIN is still stored; the client is not asked for it until the switch is on. Both download switches start on. Both file lists start with **Original file** and **Web optimized file** checked. The client can download only a type that stays checked. Do not say one box must stay checked. Limit fields hide until their switches are on. Settings save with no success toast. Activity on that share is the **Gallery downloads** and **Photo downloads** tabs: read what was downloaded. They are read-only tables with a title and no row menu. Favorites stay in the Favorites article. Do not fold favorites, gallery downloads, and photo downloads into one Activity article. There is no Activity tab. Gallery download status uses **Failed**, **Partial**, **Pending**, **Success**, and **No status**. The photo download type cell shows the stored value `original` or `web`, not **Original file**. Say "original or web-optimized" in prose rather than inventing a badge label. A gallery download is prepared for the client and can sit at **Pending**. The 100 GB gallery storage dialog belongs to Galleries. One sentence on the client: they enter the PIN in **Unlock downloads** before a download, and a watermarked photo cannot be downloaded. Do not write the client's download-page states.
- Cross-links: /guides/gallery-shares/overview, /guides/gallery-shares/security, /guides/gallery-shares/favorites; /guides/galleries/folders (gallery storage); /guides/branding-settings/watermarks; /guides/workspace-settings/plans (bandwidth)

### 5. Collect reviews
- File: guides/gallery-shares/reviews.mdx
- sidebarTitle: Reviews
- Reader goal: Turn reviews on and read them.
- H2 outline:
  - Allow reviews
  - Choose the questions
  - Read a review
  - What's next for reviews
- Limits to mention: none
- Writer notes: Settings are in scope on the **Review** step of **Create link** and on the gallery share page Info card **Review settings** (the questions). Do not document those switches inside **Compose email**. A new share has **Allow reviews** on and all eight questions on. The question checkboxes hide until reviews are allowed. On Info they are grouped as **Review fields**. Changes save with no success toast. Use the photographer's question labels. The client's form words some of them differently (**Photoshoot**, **Price / quality**, **Final photo quality**, **In a few words**, **Your experience**) and also asks for name, email, and consent. Those are not settings. Activity on that share is the **Reviews** tab: submissions. It is a read-only table. A row does not open, and the answers are not shown. Status is a badge only. There is no approve or decline action. Empty state has no button. Do not fold this tab into an Activity article. There is no Activity tab. Close with **What's next for reviews**: reviews can be collected and read now. Managing them and showing them on the photographer's own portfolio site is a stated future capability, not a current control. Do not name buttons, screens, or a date for it.
- Cross-links: /guides/gallery-shares/overview

## Do not document
- **Learn more** on the empty gallery shares list: the button has no click handler (diamond-app/src/components/gallery-share/GalleryShareInfiniteTable.jsx)
- A workspace-sidebar entry that opens the project shares table: workspace nav is Notifications, Tasks, Notes, Emails, Projects, and Contacts. **Emails** opens the sent-email list (diamond-app/src/layouts/app/components/AppNavigation.jsx)
- **New**, search, filter, sort, or reorder on the project Gallery shares tab: the page is the table only, newest first (diamond-app/src/pages/projects/project/gallery-shares/(root)/_layouts/GallerySharesLayout.jsx, diamond-server/src/helpers/gallery-share-helpers.js `buildGalleryShareListSort`)
- A name field while creating a share: the name is copied from the gallery (diamond-server/src/services/gallery-share-service.js). Rename is after it exists
- Success toasts for create link, rename, visibility, and every Info-tab setting: `showSuccessMsg` stays off. Delete toasts **Gallery share deleted successfully**. Copy link toasts. A partial copy-to-folder toasts. A complete copy-to-folder does not
- **Back to gallery shares** as a normal control: it is the load-error action
- A keyboard shortcut for the shares list: the project Gallery shares table has none
- An enable/disable control besides **Visibility**: `isEnabled` defaults to true and has no photographer control (diamond-server/src/models/gallery-share-model.js)
- Approving or declining a review: **Reviews** is a read-only table. **Approved**, **Declined**, and **Waiting** are badges only (diamond-app/src/components/review/ReviewStatusBadge.jsx)
- A maximum of 10 reviews: `MAX_REVIEWS` is 10 and the server throws `Review limit exceeded`, and the app never shows that number (diamond-app/src/core/gallery-share/galleryShareSchema.jsx, diamond-server/src/helpers/gallery-share-helpers.js)
- Plan tables for gallery views or bandwidth: the gallery view limit email and the bandwidth toast do not name a number (diamond-server/src/scripts/config/plans.js, diamond-server/src/i18n/locales/en/emails.js)
- Name and password length, characters, or language checks: field validation. App caps are name 64 and password 64 (diamond-app/src/constants/rules.js, diamond-app/src/core/gallery-share/galleryShareSchema.jsx)
- A minimum password of 8: `MIN_PASSWORD` is not applied to gallery share passwords. **Generate** happens to use 8 characters (diamond-app/src/constants/rules.js, diamond-app/src/core/gallery-share/galleryShareSchema.jsx)
- "Unlimited" favorites or downloads when the limit switch is off: the server still stops favorites at 500, gallery downloads at 50, and photo downloads at 500 (diamond-server/src/helpers/gallery-share-helpers.js)
- The stored password or PIN as something the client must enter while the switch is off: `getPassword` and `getDownloadPin` return null until the switch is on
- Gallery design, media folders on the gallery, and the cover: owned by Galleries (diamond-app/src/pages/projects/project/project-content/gallery/_layouts/ToolbarLayout.jsx)
- **View preview**: that is the gallery preview, not the share link (Galleries map)
- Uploading, sorting, or downloading the photographer's own folder photos: owned by Media folders. Downloading one favorite from the share is this group
- Project tasks, notes, and the activity feed: other project tabs. The header **New task** is on every project tab, including Gallery shares
- An Activity tab that combines favorites, gallery downloads, and photo downloads: those are separate tabs on the gallery share page, documented on Favorites, Downloads, and Reviews
- Duplicate, archive, or a status on a gallery share: the row menu is **Open**, **Open live**, **Rename**, and **Delete** (diamond-app/src/components/gallery-share/GalleryShareOptions.jsx)
- List filters for online, password, or expiry: `buildGalleryShareListQuery` can match them, and the app list does not send them (diamond-server/src/helpers/gallery-share-helpers.js, diamond-server/src/api/app/gallery-share/gallery-share-validations.js `checkList`)
- Seeded workspace filter fields for shares: entity seeding covers contacts, projects, tasks, and notes (diamond-server/src/helpers/entity-helpers.js)
- Zip part sizes, a 10-zip cap, download attempts, or a 3-day download-link expiry as photographer instructions: no app sentence states them. The 100 GB dialog is Galleries
- A rule that at least one of **Original file** or **Web optimized file** must stay checked: no such message
- Photo download history labels **Original file** and **Web optimized file**: the cell shows `original` or `web` (diamond-app/src/components/photo-download/PhotoDownloadInfiniteTable.jsx)
- The client's cover, theme, slideshow, or gallery navigation: the client opens a gallery share; those screens belong to the gallery design, not this task
- Client review fields **Name**, **Email**, and the consent line as settings the photographer turns on

## Emails (owned by guides/emails)

Do not add `guides/gallery-shares/emails.mdx`. Do not document compose, resend, delivery, the workspace **Emails** list, or templates in this group; see `maps/emails.md`. Overview keeps one link: creating a share can also start from **Compose email** on the gallery (/guides/emails/send).

## Open questions
- none
