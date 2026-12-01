# Workspace settings: Guides article map

Group: Workspace settings
Slug: guides/workspace-settings/
Sources reviewed: 2026-10-01, diamond-app 58e04146, diamond-server 40635e9, diamond-site 9ff5fa8
Contact custom fields refreshed: 2026-10-11, diamond-app 95056817, diamond-server 457fbbe

## Scope and article decisions

This group covers **General**, **Plans**, and **Billing** under **Workspace** in the settings sidebar. Open it from the workspace name at the top of the app sidebar, then **Workspace settings**. The routes are `/settings/workspace`, `/settings/plans`, and `/settings/billing`. General has the page title **Workspace settings**. The new group belongs inside the existing **Settings** navigation wrapper when its articles are written.

**Branding** has its own group, Branding settings (/guides/branding-settings/overview). **Contact custom fields** was released and documented on 2026-10-11 at `/guides/contacts/custom-fields`. Field management belongs to Contacts; this overview links to it without duplicating its workflow. Personal settings belongs to the existing Personal settings group.

Five articles fit the 3–6 article convention. Overview provides orientation. Workspace name and icon form one job on General; the icon has upload, crop, and removal dialogs. Plans has its own comparison and checkout workflow. Subscription management has status information and billing-portal entry points on Billing. Current usage has a separate card, its own Refresh control, and plan-dependent limits, so it receives its own article.

These pages manage an existing workspace. Do not force create, open-object, rename-dialog, or delete-workspace headings into Overview. Changing the name and removing the icon belong in the General task article.

Existing subscribers cannot change plans from the Plans table: all selection buttons are disabled for active, past_due, canceled, and unpaid subscriptions. The supported app entry point is **Manage plan** on Billing. New or restartable subscriptions use **Choose plan** and external checkout. Keep these workflows distinct and cross-link them.

## Articles (sidebar order)

### 1. Workspace settings
- File: guides/workspace-settings/overview.mdx
- sidebarTitle: Overview
- Reader goal: Open workspace settings and find the page for the change or information needed.
- H2 outline:
  - Open workspace settings
  - Find the setting you need
  - Return to your workspace
  - Related
- Limits to mention: none
- Writer notes: Start from the workspace name at the top of the app sidebar and choose **Workspace settings**. Distinguish **General** under Workspace from General under Personal. Give a short list: General for workspace name and icon, Plans for comparison and choosing a subscription, Billing for subscription details, billing management, and current usage. General also shows the existing unique domain as a read-only value; a one-line explanation is enough. The Settings header returns to the app's home destination, currently Projects, rather than the previous page. Briefly name Branding as separately owned and add its link only when that group exists. Link Contact under Custom fields to /guides/contacts/custom-fields, which owns field definitions. Do not describe a workspace switcher or creation/deletion workflow. Link the four task articles rather than repeating their steps.
- Cross-links: /guides/workspace-settings/general, /guides/workspace-settings/plans, /guides/workspace-settings/billing, /guides/workspace-settings/usage, /guides/contacts/custom-fields. Personal settings and Branding settings can be named in orientation (/guides/personal-settings/overview, /guides/branding-settings/overview).

### 2. Change your workspace name and icon
- File: guides/workspace-settings/general.mdx
- sidebarTitle: General
- Reader goal: Update the workspace identity shown in Shootstack and shared gallery headers.
- H2 outline:
  - Change your workspace name
  - Upload or replace your workspace icon
  - Remove your workspace icon
  - Related
- Limits to mention: Original icon file up to 5 MB (5,000,000 bytes) and no more than 2048 pixels wide or high. JPG/JPEG, PNG, and WebP are accepted. Exact validation references: "Size cannot exceed {{max}}" (5 MB), "Width cannot exceed {{max}} pixels" (2048), "Height cannot exceed {{max}} pixels" (2048), "Content type is invalid". State limits in plain words with resizing or choosing another file as the next step; do not paste errors.
- Writer notes: Name is an inline field that saves after typing stops; there is no Save button or rename dialog. **Upload icon** also replaces an existing icon. Choose a valid file, position the square crop, adjust **Zoom** if needed, then **Apply**. **Cancel** discards the selection. Original-file validation happens before cropping, so resize an oversized source before uploading. The visible helper mentions JPG/PNG, while the wired accept list and app/server validation also accept WebP; preserve button labels and describe actual supported formats. **Remove icon** appears only when an icon exists and opens a confirmation. Place a warning immediately before removal steps; say it removes the workspace icon and cannot be undone, without implying it deletes the workspace. Workspace name/icon appear in the app sidebar and shared gallery header. Gallery logos and other client-facing design settings belong to Branding and Galleries. Do not claim that changing the name changes the unique domain.
- Cross-links: /guides/workspace-settings/overview, /guides/personal-settings/profile, /guides/galleries/design. Add a Branding link when its group exists.

### 3. Choose a plan
- File: guides/workspace-settings/plans.mdx
- sidebarTitle: Plans
- Reader goal: Compare available plans and open checkout for a new or restartable subscription.
- H2 outline:
  - Compare plans
  - Start your subscription
  - Related
- Limits to mention: Plan quotas are dynamic. Direct readers to the amounts shown in Plans for photo storage, contact file storage, monthly download bandwidth, and monthly gallery views. Do not publish seed prices or a fixed quota comparison table. Existing-plan selection restrictions belong in prose, without an enum/status table.
- Writer notes: Open Plans under Workspace. Monthly is the initial comparison interval; Yearly changes the displayed plan variants. Prices display per month with a **Billed monthly** or **Billed yearly** label; explain the billing interval without promising a particular annual discount, tax amount, or charge total. Compare the visible quotas and feature availability, then click **Choose plan** to open external checkout in the same tab. Stop at the checkout handoff; hosted checkout field names, payment methods, and return-screen details are not verified. **Choose plan** on Billing's free-trial card is a verified faster route to Plans. For a workspace with an existing plan, the table's selection buttons are disabled even after changing the interval; direct the reader to the Billing article and **Manage plan**. **Current plan** is a comparison marker when the matching plan variant is visible. Do not describe it as an editable selector. Do not repeat the FAQ/footer claim that every plan or trial includes every feature: the seeded configuration contradicts it.
- Cross-links: /guides/workspace-settings/overview, /guides/workspace-settings/billing, /guides/workspace-settings/usage

### 4. Manage your subscription
- File: guides/workspace-settings/billing.mdx
- sidebarTitle: Billing
- Reader goal: Find subscription information and open the appropriate billing-portal entry point.
- H2 outline:
  - Review your subscription
  - Open plan management
  - Open billing management
  - Related
- Limits to mention: none in the initial article. Trial length, cancellation/access cutoffs, grace periods, and retention guarantees are excluded until the conflicting claims below are resolved. Refer to the dates shown on the reader's Billing page without making an independent promise about deactivation or deletion.
- Writer notes: Open Billing under Workspace. Trial and plan cards show the current subscription information and relevant dates. **Choose plan** routes to Plans. **Manage plan**, **Update payment**, and **Pay invoice** open the same external billing portal for their respective subscription situations. The separate **Manage billing** card also opens that portal and is available for active, past_due, canceled, or unpaid subscriptions. Use the visible action rather than reproducing a matrix of statuses. The app describes billing management as covering payment method, billing information, and invoices; explain that purpose and stop at opening the portal. It opens in the same tab, not a new tab. Do not document buttons, confirmation, timing, proration, refunds, or reactivation inside the Stripe billing portal. The photographer follows that screen. **Contact support** opens support chat when no plan is found. Do not publish a support email address. Current usage belongs to its own linked article.
- Cross-links: /guides/workspace-settings/overview, /guides/workspace-settings/plans, /guides/workspace-settings/usage

### 5. Check workspace usage
- File: guides/workspace-settings/usage.mdx
- sidebarTitle: Usage
- Reader goal: Check current usage against the workspace's limits before uploading or sharing more photos.
- H2 outline:
  - Check and refresh usage
  - Check your storage
  - Check monthly gallery usage
  - Related
- Limits to mention: Amounts depend on the current plan or trial and are shown beside usage. Download bandwidth and gallery views are measured by calendar month and start a new monthly period at the start of each month; photo and contact-file storage are totals, not monthly allowances. Do not invent a universal quota, unlimited storage, or an account-timezone reset time. No static quota table is needed.
- Writer notes: Open Billing and find Current usage. **Refresh** updates the displayed workspace information; it recalculates storage/photo metrics and fetches the current monthly usage record, rather than resetting the counters or freeing space. Explain the five items briefly: Total photos is a count; Photo storage is space used by all workspace photos; Contact file storage is space used by attached contact files; download bandwidth covers photo, gallery, and contact file downloads by the photographer or contacts; gallery views counts shared-gallery page views, not unique visitors. Limits come from the trial configuration while trialing and the plan otherwise. Do not infer unlimited allowance from a missing limit label. For photo storage, link to the existing Media folders guide for deleting photos or changing the plan; for contact-file storage, link to Contacts. For monthly allowances, direct readers to their current limits and the plan-management article. Do not teach uploads, contact-file deletion, gallery sharing, or downloads here.
- Cross-links: /guides/workspace-settings/billing, /guides/workspace-settings/plans, /guides/media-folders/organize, /guides/contacts/files

## Do not document

- **Branding settings:** owned by Branding settings. Logos, color palettes, watermarks, contact information, social information, and legal information belong there. Checked `diamond-app/src/pages/settings/branding/` and `diamond-app/src/layouts/settings/components/SettingsNavigation.jsx`.
- **Contact custom field management:** owned by Contacts at `/guides/contacts/custom-fields` following the 2026-10-11 release. The Workspace settings overview links Contact under Custom fields; do not duplicate create/edit/delete instructions. Project custom fields are not part of this release. Checked `diamond-app/src/layouts/settings/components/SettingsNavigation.jsx` and `diamond-app/src/pages/settings/entity/contact/`.
- **Personal profile, language/region, appearance, and notifications:** owned by Personal settings. Cross-link that group rather than duplicating it. Checked `diamond-app/src/layouts/settings/components/SettingsNavigation.jsx` and the existing `maps/personal-settings.md`.
- **Create, switch, or delete a workspace; invite or manage members; change the workspace region:** no corresponding settings or workspace-menu UI found in `diamond-app/src/layouts/`, `src/pages/`, `src/components/`, `src/core/workspace/`, and `src/api/workspace/`. Server member models or administrative cleanup scripts do not establish an end-user workflow. General's Delete dialog removes the icon only.
- **Set, edit, or replace the unique domain; connect a custom domain:** General renders a disabled, read-only domain preview. Claiming the Shootstack subdomain is an onboarding workflow, not a settings action. Checked `diamond-app/src/components/workspace/WorkspaceSlugPreview.jsx`, `CreateWorkspaceSlug.jsx`, `src/pages/onboarding/workspace/_layouts/WorkspaceLayout.jsx`, and `src/core/app/appProvider.jsx`.
- **Change an existing subscription by selecting another plan in Plans:** all Choose plan buttons are disabled for valid-plan statuses, regardless of the interval switch. Use Billing's portal entry point. Checked `diamond-app/src/components/plan/PlanTable.jsx` and `src/core/subscription/subscriptionSchema.jsx`.
- **Steps inside the Stripe billing portal or hosted checkout:** the article stops when the portal opens. Do not name its buttons, confirmation, timing, proration, refunds, or reactivation. The photographer follows that screen. Checked `diamond-server/src/lib/stripe.js`, `src/services/billing-service.js`, and `diamond-app/src/components/subscription/SubscriptionBillingDetails.jsx`.
- **Firm cancellation/access/deletion timing or full-access trial promises:** current FAQ, subscription copy, and validity/configuration rules disagree; see Open questions. Do not turn them into guarantees. Checked `diamond-app/public/locales/en/pages/plans-settings.json`, `src/components/subscription/subscriptionUtils.jsx`, `src/core/workspace/workspaceSchema.jsx`, `diamond-server/src/helpers/subscription-helpers.js`, and `src/scripts/config/plans.js`.
- **A permanent plan-price/allowance table or a guaranteed annual discount:** plan data is loaded dynamically; seed amounts and promotional copy do not verify live checkout charges. Checked `diamond-app/src/components/plan/PlanTable.jsx`, `src/pages/settings/plans/_layouts/PlansLayout.jsx`, and `diamond-server/src/scripts/config/plans.js`.
- **Site, Bookings, Video, site views, video storage, or streaming-minute workflows:** PlanTable filters these features/limits out even though locale keys and helper definitions exist. Checked `diamond-app/src/components/plan/PlanTable.jsx` and `public/locales/en/features/plan.json`.
- **Email usage, unique visitor counts, usage reset buttons, or storage reset on renewal:** none is a control/metric on Current usage. Refresh fetches usage and recalculates metrics; it does not reset allowances. Checked `diamond-app/src/components/subscription/SubscriptionUsage.jsx`, `public/locales/en/features/subscription.json`, and `diamond-server/src/api/app/workspace/workspace-controller.js`.
- **Routine field validation, crop-slider numbers, success toasts, transient statuses, or error-message transcripts:** keep these out under help-mdx-copy. Workspace names cap at 32 characters, but this is not a planning quota. Icon file size and dimensions do belong in the General article. Checked `diamond-app/src/core/workspace/workspaceSchema.jsx`, `src/constants/rules.js`, `src/components/_common/ImageCropper.jsx`, and `public/locales/en/schemas/workspace.json`.

## Open questions

- **Subscription timing:** cancellation copy says access ends at the current period end, while app/server validity rules allow a 14-day grace period for active, past_due, and canceled statuses. Which customer-facing access cutoff is intended, and how does it relate to retention? Until clarified, describe only the dates visible on Billing and omit deactivation/deletion guarantees. Sources: `diamond-app/public/locales/en/features/subscription.json`, `src/components/subscription/subscriptionUtils.jsx`, `src/core/subscription/subscriptionSchema.jsx`, `src/core/workspace/workspaceSchema.jsx`, `diamond-server/src/helpers/subscription-helpers.js`.
- **Trial and feature availability:** the FAQ says 14 days of full access, and the footer says all plans include all features. The seed trial disables contact files, bookings, video, and emails; Starter also lacks some features. Which claims reflect production? Until clarified, use the live Plans comparison and Current usage amounts and omit the blanket promises. Sources: `diamond-app/public/locales/en/pages/plans-settings.json`, `src/components/plan/PlanTable.jsx`, `diamond-server/src/scripts/config/plans.js`.

These questions affect the excluded claims, not the five-page structure.
