# Notes: Guides article map

Group: Notes
Slug: guides/notes/
Sources reviewed: 2026-09-30, diamond-app 58e04146, diamond-server 40635e9

Notes is a workspace list under **Notes**, with a **Templates** tab beside it. The same notes also appear on a project's **Notes** tab and a contact's **Notes** tab. A note is a title and body, with an optional project and contact. Projects and contacts belong to their own groups.

## Articles (sidebar order)

### 1. Notes
- File: guides/notes/overview.mdx
- sidebarTitle: Overview
- Reader goal: Write down shoot details and attach them to the right project or client.
- H2 outline:
  - Create a note
  - Open a note
  - Name a note
  - Link a project or contact
  - Search notes
  - Delete a note
  - On a project or contact
- Limits to mention: none. Search runs when the box is empty or has at least 2 characters.
- Writer notes: **New** is on the Notes header. The empty state uses **Create note**. Clicking **New** or **Create note** adds a card and stays on the list. It does not open the note and does not toast success. Creating from the search empty state does open **Edit note**. Click a card, or choose **Open** from the card ⋯ menu or a right-click, to open **Edit note**. The title has a placeholder and no field label. It saves on its own. The project and contact controls can be cleared; those resets have no text label. Creating from a project preselects that project. Creating from a contact preselects that contact. Either can still be changed or cleared. A project or contact badge on the card opens that project or contact. Search is a header icon (tooltip **Search note...**, `/` shortcut) on the workspace Notes tab only. Do not mention that the shortcut is off while **Edit note** is open. Delete is from the card menu only. Delete toasts "Note deleted successfully" and shows the title above the confirmation. On a narrow screen the project and contact Notes headers show the plus icon without the word **New**. The sidebar **Notes** entry has no count badge. A project or contact **Notes** tab badge counts every note on that record. **New** on those tabs is only on the Notes tab, not on the other tabs of the overlay. There is no search on a project or contact Notes tab.
- Cross-links: /guides/notes/write, /guides/notes/templates, /guides/notes/filter; project and contact pickers point at Projects and Contacts.

### 2. Write a note
- File: guides/notes/write.mdx
- sidebarTitle: Write
- Reader goal: Turn a blank note into something they can hand over.
- H2 outline:
  - Format the note
  - Add a link
  - Add a list
  - Export a PDF
- Limits to mention: 3000 characters of text. The counter shows the count against that max. If formatting pushes the stored note over 5000 characters, the editor shows the estimate warning above.
- Writer notes: The body saves on its own. Field updates do not toast success. Bold, italic, underline, strikethrough, undo, redo, emoji, and the line break are icon buttons with no text label. Text size and lists are menus. **Link** is a popover: **Insert** on a new link, **Update** when one is already selected. **Export PDF** is one click in the footer, with no dialog and no success toast. The file uses the title, or `note.pdf` when the title is empty. The PDF includes the workspace name, and **Project**, **Contact**, and **Exported** when those values exist. The same editor is on a template; point at the templates article instead of repeating these controls there. Status text in the footer stays out of the article.
- Cross-links: /guides/notes/overview, /guides/notes/templates

### 3. Note templates
- File: guides/notes/templates.mdx
- sidebarTitle: Templates
- Reader goal: Reuse a shot list or questionnaire instead of retyping it.
- H2 outline:
  - Create a template
  - Open a template
  - Insert a template
  - Save a note as a template
  - Delete a template
- Limits to mention: The template body uses the same 3000-character text limit as a note.
- Writer notes: **New** is on the Templates header. The empty state uses **Create template**. Header create stays on the list and does not toast success. Creating from the search empty state opens **Edit template**. Click a card, or choose **Open** from the ⋯ menu or a right-click, to open it. A template is a title and body only: no project, no contact, and no **Export PDF**. Formatting is the same toolbar as a note; link to the Write article and do not repeat it. **Insert note template** is under **Note templates** on the note, and it renders only while the body is empty. Picking one replaces that empty body. There is no success toast. **Save as note template** opens **Save note template** already filled with the note title and body, and the photographer can change both before **Save template**. That save toasts "Note saved as template successfully". Delete is from the template card only and toasts "Note template deleted successfully". Search matches the Notes search (tooltip **Search template...**, `/`, at least 2 characters). Do not mention that the shortcut is off while **Edit template** is open. Sort is on the Templates toolbar only. A new visit sorts by **Creation date**, **Descending**. There is no filter on Templates.
- Cross-links: /guides/notes/overview, /guides/notes/write

### 4. Filter and sort notes
- File: guides/notes/filter.mdx
- sidebarTitle: Filter
- Reader goal: Pull up the notes from a stretch of time.
- H2 outline:
  - Filter notes
  - Sort notes
- Limits to mention: none
- Writer notes: Filter and sort exist only on the workspace Notes tab. Project and contact Notes tabs have neither, and Templates has sort only (that sort is in the templates article). A new workspace sorts notes by **Last updated**, **Descending**. If sorting is missing, the app falls back to **Creation date**, **Ascending**, because notes are not in the client fallback map. The filter menu only renders date fields: **Created at** and **Updated at**. Each offers **This week**, **This month**, **This quarter**, and **This year**. **Project** and **Contact** are seeded as filterable text fields, and the menu drops text fields, so they never appear. **Title** and **Content** are not filterable. There is no columns control. Filter and sort do not toast success.
- Cross-links: /guides/notes/overview, /guides/notes/templates

## Do not document
- **Learn more** on every empty state: rendered without a click handler (`NoteEntityInfiniteGrid.jsx`, `NoteTemplateInfiniteGrid.jsx`, project and contact `NotesLayout.jsx`)
- A success toast for creating a note or template: the strings exist, and create buttons never pass `showSuccessMsg` (`CreateNote.jsx`, `CreateNoteTemplate.jsx`)
- Delete from **Edit note** or **Edit template**: `DeleteNoteLayout` and `DeleteNoteTemplateLayout` under the edit routes are exported and never mounted (`NotePage.jsx`, `NoteTemplatePage.jsx`)
- **New note** and **New template**: fallback labels on the create buttons; every header and empty state passes its own label (**New** or **Create note** / **Create template**)
- A project or contact on a template: the template page is title and body only (`DetailsLayout.jsx` under note-template)
- **Export PDF** on a template: the template footer is the save status only
- Inserting a template into a note that already has text: `InsertNoteTemplate.jsx` returns null unless the body is empty
- Search, filter, or sort on a project or contact Notes tab
- A filter on Templates
- Filtering by **Project**, **Contact**, **Title**, or **Content**: title and content are not filterable; project and contact are text fields the filter menu does not render
- Custom fields or a columns menu for notes: **Custom fields** settings cover projects and contacts only (`src/pages/settings/entity/`)
- Favorites for notes: sidebar favorites are projects and contacts only
- A client-facing note page: no note surface in diamond-site
- Workspace note and template caps: 5000 notes and 50 templates are safety ceilings in `NoteRules` and `NoteTemplateRules`. Do not mention them. The 3000-character body limit stays
- Title length (64), the required-title message, and the profanity check: field validation, not a planning limit
- Search length (100) and "Search term contains invalid characters": field validation
- A horizontal rule in the editor: `useTipTapEditor.jsx` turns `horizontalRule` off
- A fourth heading level: the size menu is **Title**, **Heading**, **Subheading**, and **Body**
- Keyboard shortcuts other than `/` on the Notes and Templates search buttons
- A note preview page: hovering the card title shows **Created at** and **Updated at** on the card (`NotePreview.jsx`); it is not its own screen

## Open questions
- none
