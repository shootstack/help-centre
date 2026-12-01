# Emails: Guides article map

Group: Emails
Slug: guides/emails/
Sources reviewed: 2026-09-30, diamond-app 58e04146, diamond-server 40635e9, diamond-site 9ff5fa8

The app sidebar **Emails** opens the workspace **Gallery shares** email-history tab. **Templates** is the other tab. Photographers compose from an open gallery or the **Emails** tab of an existing gallery share; the workspace history has no compose action. An email record can be opened to see its status, events, and preview. It cannot be renamed, edited, deleted, or resent in this UI. A contact's **Emails** tab shows the same kind of records for that contact. Gallery share settings belong to Gallery shares; contact management belongs to Contacts.

## Articles (sidebar order)

### 1. Emails
- File: guides/emails/overview.mdx
- sidebarTitle: Overview
- Reader goal: Know where sent emails live and how to open one.
- H2 outline:
  - Where emails live
  - Open a sent email
  - Where to compose
  - Where templates live
- Limits to mention: none
- Writer notes: The sidebar **Emails** opens `/emails/gallery-shares`; its **Gallery shares** tab lists email records across the workspace, newest first. Click a row to open the detail panel. The detail has **Email events** and **Preview**, explained in the Activity article. The workspace list has no **New** or **Compose email** button. Composition starts from a gallery's **Share gallery** menu or from an existing gallery share's **Emails** tab; link to Send instead of repeating steps. The **Templates** tab holds reusable message bodies; link to Create templates. Email records have no rename or delete control. The same email can appear under its gallery share and recipient contact; those lists have no workspace search, filters, or sort toolbar. Do not imply that **Created at** is a scheduled send date.
- Cross-links: /guides/emails/send, /guides/emails/find, /guides/emails/activity, /guides/emails/create-templates; /guides/gallery-shares/overview; /guides/contacts/overview

### 2. Send a gallery share email
- File: guides/emails/send.mdx
- sidebarTitle: Send
- Reader goal: Choose a recipient, write the message, and send the gallery share.
- H2 outline:
  - Email a new gallery share
  - Email an existing gallery share
  - Write the message
  - What the recipient receives
- Limits to mention: 50 emails per gallery share: "You have reached the maximum number of emails for this gallery share. The maximum is {{max}} emails." The cap is fixed, not per plan (diamond-app/src/core/gallery-share/galleryShareSchema.jsx `MAX_EMAILS: 50`; diamond-server/src/helpers/gallery-share-helpers.js `assertEmailLimit`). The compose editor shows a 3000-character text limit; formatting can make the stored HTML exceed 5000 characters and trigger an estimate warning. Do not mention the workspace contact cap.
- Writer notes: From a gallery, **Share gallery** → **Compose email** opens a six-step sheet and creates the share when **Send email** is clicked at **Overview**. Cover the **Email** step and name the remaining steps, linking to the gallery share settings articles instead of duplicating them. From an existing gallery share, **Emails** → **Compose email** opens **Compose gallery share email**; its empty-state button does the same. A recipient can be an existing contact or a typed email. A typed new address can create a contact. Do not mention the workspace contact cap. The message editor shows a preview; **View gallery** in that preview is not clickable. A sent message includes the gallery password only when **Password protected** is on and the download PIN only when **PIN protected** is on. The existing-share compose preview can show stored values even while those switches are off, so describe the sent message from the server behavior. There is no success toast in either flow. If sending is paused, the dialog directs the photographer to support. **Insert email template** and **Save as email template** are covered in Use templates.
- Cross-links: /guides/emails/use-templates, /guides/emails/activity, /guides/gallery-shares/overview, /guides/gallery-shares/security, /guides/gallery-shares/downloads; /guides/contacts/overview (a typed address can create a contact)

### 3. Find gallery share emails
- File: guides/emails/find.mdx
- sidebarTitle: Find emails
- Reader goal: Locate a particular gallery share email in the workspace history.
- H2 outline:
  - Search emails
  - Filter by status or sent date
  - Sort the history
- Limits to mention: Search runs with an empty box or at least 2 characters; no numeric quota to mention.
- Writer notes: These controls are on workspace **Emails** → **Gallery shares**, not on a particular share's or contact's **Emails** tab. The header search icon has the **Search gallery share emails** tooltip and `/` shortcut. Do not mention that the shortcut is off while an email detail is open. The search results show subject with recipient and gallery; selecting one opens its detail. **Status** accepts more than one status. **Sent date** has four preset periods; **Clear filters** resets status and date. The sort control offers **Sent date** or **Last updated**, each ascending or descending. A fresh visit defaults to **Sent date**, descending. Do not present the status filter as a way to change delivery status.
- Cross-links: /guides/emails/overview, /guides/emails/activity

### 4. Check email activity
- File: guides/emails/activity.mdx
- sidebarTitle: Activity
- Reader goal: Tell whether an email reached its recipient or was opened, and inspect its timeline.
- H2 outline:
  - Read the status
  - Read email events
  - Review the sent preview
- Limits to mention: none
- Writer notes: The status badge is on the email-history row. Opening a row shows recipient, gallery, subject, date, an **Email events** timeline with timestamps, and **Preview** of the stored message. Events come from delivery tracking; one email may show multiple events. The timeline can be empty. Keep the description to what the app displays; do not promise an open or click event for every recipient. The preview's **View gallery** button is disabled. The detail is read-only and offers no resend, edit, delete, or status-change action. A recipient who is suppressed or otherwise blocked may still produce an email record with **Blocked**; do not imply every record was sent by the provider.
- Cross-links: /guides/emails/overview, /guides/emails/find, /guides/emails/send

### 5. Troubleshoot email delivery
- File: guides/emails/deliverability.mdx
- sidebarTitle: Delivery
- Reader goal: Understand what happened to an email, and keep gallery emails out of spam.
- H2 outline:
  - How Shootstack sends your emails
  - Check an address before you send
  - What each status means
  - When an email bounces or is blocked
  - Keep your emails out of spam
  - Spam policy
- Limits to mention: none
- Writer notes: No **Steps** in this article; it links to Activity for where to find the status and to Send for the compose flow instead of repeating them. Statuses stay in plain words, never bold. The sender address notify@gallery.shootstack.site and the workspace-name sender come from diamond-server (`src/lib/resend/workspace-service.js`); Reply-To is the Business details contact email or the owner's account email. Undeliverable and spam-reported addresses are not sent and appear as Blocked; risky and unknown still send (`gallery-share-email-service.js`). Do not say that other warnings still send. A complaint or a permanent bounce adds the address to the cross-workspace blocked list; the list can't be edited in the app. `email.delivery_delayed` shows Delayed and does not block the address. Every `email.bounced` shows Bounced, but only a `Permanent` bounce (or one with a missing or unknown `bounce.type`) blocks the address. `Transient`, `Temporary`, and `Undetermined` bounces, such as MailboxFull, leave it open (`gallery-share-email-helpers.js`; `suppressed-email-helpers.js`; Resend bounce webhook). The app has one Bounced badge, so do not tell the reader to look up the bounce type; a following Blocked email is the sign of a permanent rejection. Say "repeated spam complaints" without a number, matching the paused dialog. The blocked-address fix is asking the client for another address; offer no support review. Content advice is tailored to the sent layout (workspace name, cover photo, gallery name, message, **View gallery** button in `GalleryShareEmailPreview.jsx`).
- Cross-links: /guides/emails/activity, /guides/emails/send, /guides/contacts/details, /guides/branding-settings/contact-info, /guides/workspace-settings/general; /troubleshooting/email-not-received

### 6. Create email templates
- File: guides/emails/create-templates.mdx
- sidebarTitle: Create templates
- Reader goal: Build and maintain the template library in the workspace.
- H2 outline:
  - Create a template
  - Open and edit a template
  - Search and sort templates
  - Delete a template
- Limits to mention: The editor shows a 3000-character text limit, with an estimate warning if formatting pushes stored HTML over 5000 characters.
- Writer notes: On **Emails** → **Templates**, **New** or the empty-state **Create template** creates a blank card and leaves the list open. Click a card, or its **Open** menu item from the ⋯ or right-click menu, to open **Edit template**. The title and body auto-save. The rich-text editor has the standard text toolbar; do not list every icon unless a reader needs it for this job. Search opens from the header icon with `/`. Do not mention that the shortcut is off while the editor is open. It runs with an empty box or at least 2 characters. **Create template** in an empty search opens the new editor, unlike header **New**. Sort defaults to **Creation date**, descending. There is no template filter or view toggle. Deletion is from the card menu and has a confirmation. The template has no project or contact fields and does not itself send an email. Linking a template to a compose message belongs to Use templates.
- Cross-links: /guides/emails/use-templates, /guides/emails/send

### 7. Use email templates
- File: guides/emails/use-templates.mdx
- sidebarTitle: Use templates
- Reader goal: Reuse a prepared body while composing, or turn the current message into a template.
- H2 outline:
  - Insert a template
  - Save a message as a template
- Limits to mention: The template content editor shows a 3000-character text limit.
- Writer notes: Both controls appear inside the gallery share email compose form, whether the share is new or already exists. **Insert email template** is available only while the body is empty; selecting one fills the body but not the subject. **Save as email template** opens a dialog prefilled from the current subject and body, and both can be changed before **Save template**. Saving the template does not send the gallery share email. It shows a success toast. Link to Create templates for editing, sorting, and deleting the saved item; do not repeat those steps here.
- Cross-links: /guides/emails/send, /guides/emails/create-templates

## Do not document
- Removing an address from the blocked list. No app route deletes a suppression; the fix is asking the client for another address (diamond-server/src/services/suppressed-email-service.js).
- That a blocked address is blocked in every workspace, or that it can show Blocked the first time you email it. The suppression list is global, but that is an internal detail (diamond-server/src/models/suppressed-email-model.js).
- Turning email sending back on in the app. A paused workspace is restored through support only (diamond-app/src/layouts/dialogs/EmailDisabledDialog.jsx).
- The complaint threshold number. Say "repeated spam complaints", matching the paused dialog.
- An unsubscribe link in gallery share emails. The template has no List-Unsubscribe header or unsubscribe link (diamond-server/src/lib/resend/shared.js).
- A "Risky" label. Risky addresses show the same valid icon and tooltip as verified ones (diamond-app/src/components/contact/ContactEmailVerificationIcon.jsx).
- Sending, resending, scheduling, editing, or deleting an email from the workspace history. The workspace header has only search on **Gallery shares**, and the detail is read-only (diamond-app/src/pages/emails/(root)/_layouts/HeaderLayout.jsx; diamond-app/src/pages/emails/gallery-share-emails/gallery-share-email/(root)/GalleryShareEmailPage.jsx).
- A global **Compose email** or **New** action on the workspace **Gallery shares** tab. Composition starts from a gallery or gallery share (diamond-app/src/pages/emails/(root)/_layouts/HeaderLayout.jsx; diamond-app/src/pages/projects/project/gallery-shares/gallery-share/gallery-share-emails/_layouts/ToolbarLayout.jsx).
- **Learn more** as a working action in either empty state; those buttons have no handler (diamond-app/src/components/gallery-share-email/GalleryShareEmailInfiniteTable.jsx; diamond-app/src/components/email-template/EmailTemplateInfiniteGrid.jsx).
- **View gallery** in the email preview as a clickable link; it has `pointer-events-none` (diamond-app/src/components/gallery-share-email/GalleryShareEmailPreview.jsx).
- A compose preview as proof that password and PIN are sent. The preview can show stored values when their switches are off, while the server sends them only when enabled (diamond-app/src/components/gallery-share-email/GalleryShareEmailPreview.jsx; diamond-server/src/helpers/gallery-share-helpers.js).
- **Insert email template** after the email body has text. The control renders only for an empty rich-text body (diamond-app/src/components/gallery-share-email/InsertEmailTemplate.jsx).
- A template filter, grid/list switch, duplication, or template variables. The template toolbar contains sorting only, and its card menu contains **Open** and **Delete** (diamond-app/src/pages/emails/email-templates/(root)/_layouts/ToolbarLayout.jsx; diamond-app/src/components/email-template/EmailTemplateOptions.jsx).
- Search, filter, or sort on an individual gallery share's or contact's **Emails** tab. Those controls belong to the workspace list (diamond-app/src/pages/projects/project/gallery-shares/gallery-share/gallery-share-emails/GalleryShareEmailsPage.jsx; diamond-app/src/pages/contacts/contact/emails/_layouts/EmailsLayout.jsx).
- A plan requirement for email sending. Trial has `emails: false`, but the send path does not enforce that flag and `validateFeature` is never mounted (diamond-server/src/scripts/config/plans.js; diamond-server/src/services/gallery-share-email-service.js; diamond-server/src/middlewares/quota/plan-feature.js). **Email sending paused** is a blocking dialog, not a plan limit.
- Per-minute limits (20 email creates, 30 searches) as numbers to plan around. The photographer only sees "You've tried too many times. Try again in a few minutes." (diamond-server/src/api/app/gallery-share-email/gallery-share-email-limits.js; diamond-app/public/locales/en/layouts/errors.json).
- `/` as a search shortcut anywhere but workspace **Emails**, or that the shortcut is off while an email or template is open. `/` searches on the workspace **Gallery shares** and **Templates** tabs only (diamond-app/src/pages/emails/(root)/_layouts/HeaderLayout.jsx).
- **Back to emails** as a normal control. It is a load-error action.
- Subject/title length and character rules as separate guidance. They are field validation; retain the editor's visible body count and the 50 emails per gallery share. Do not mention the 50-template workspace cap (diamond-app/src/core/gallery-share-email/galleryShareEmailSchema.jsx; diamond-app/src/core/email-template/emailTemplateSchema.jsx).
- Success toasts after sending or inserting a template. Both paths leave success toasts off; saving a template does show one (diamond-app/src/components/gallery-share-email/CreateGalleryShareEmail.jsx, InsertEmailTemplate.jsx, SaveEmailAsTemplate.jsx).
- The client's gallery interface, contact management, or project activity feed as Emails workflows. Those belong to Gallery shares, Contacts, and Projects (diamond-site/src/core/app/appRouter.jsx; diamond-app/src/pages/contacts/contact/emails/_layouts/EmailsLayout.jsx; diamond-app/src/core/app/appRouter.jsx).

## Open questions
- none
