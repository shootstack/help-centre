# Projects: Guides article map

Group: Projects
Slug: guides/projects/
Sources reviewed: 2026-09-26, diamond-app 702f16c5, diamond-server 1d901c6

## Articles (sidebar order)

### 1. Projects
- File: guides/projects/overview.mdx
- sidebarTitle: Overview
- Reader goal: Start a project for a shoot and find their way around it.
- H2 outline:
  - Create a project
  - Open a project
  - Rename a project
  - Set the cover photo
  - Search projects
  - Delete a project
  - Inside a project
- Writer notes: An open project is an overlay. The header close control is an unlabeled X at the top left and returns to **Projects**. **Back to projects** is the load-error action, not the normal close.
- Limits to mention: none. Name max 64 characters (`MAX_NAME`) is field validation. Search runs at 2+ characters.
- Cross-links: /guides/projects/status, /guides/projects/favorites; /guides/media-folders/overview, /guides/galleries/overview, /guides/gallery-shares/overview, /guides/tasks/overview, /guides/notes/overview (tabs point to these)

### 2. Manage projects by status
- File: guides/projects/status.mdx
- sidebarTitle: Status
- Reader goal: Track where each shoot is and pull up the right projects fast.
- H2 outline:
  - Set a project's status
  - Filter projects
  - Sort projects
- Limits to mention: none
- Cross-links: /guides/projects/overview, /guides/projects/favorites

### 3. Favorites
- File: guides/projects/favorites.mdx
- sidebarTitle: Favorites
- Reader goal: Keep current shoots at hand without searching.
- H2 outline:
  - Add a project to favorites
  - Open a favorite project
  - Remove a project from favorites
- Writer notes: Hovering the project name on a **Projects** card opens a preview; the star in that preview adds or removes the favorite. The star beside the name inside the project does the same. The sidebar row only removes a favorite.
- Limits to mention: 10 favorites: "You can favorite up to 10 projects"
- Cross-links: /guides/projects/overview, /guides/projects/status

## Do not document
- Archive a project: no component under diamond-app/src/components/project/
- Duplicate a project: not in ProjectOptions.jsx
- Status board or grouping by status: the list is a single card grid (ProjectEntityInfiniteGrid.jsx)
- Favorites section or tab on the Projects page: favorites only appear in the sidebar group and as a star
- **Learn more** button in the empty state: rendered without a click handler (project.json `project_entity_grid.empty.learn_more_button`)
- Changing the cover from the list card menu: cover is set only from the Content sidebar; the card menu only offers **Change focal point** once a cover exists
- The 1000-project workspace cap: it is a safety ceiling in `ProjectRules`, not a limit a photographer plans around. Do not mention it
- Success toasts for create, status change, and starring: `showSuccessMsg` is off for these; only delete and sidebar unfavorite toast
- **Done** saving the focal point: dragging saves automatically (800 ms debounce, UpdateProjectCoverFp.jsx); **Done** only closes the dialog
- **Upload cover photo** dropzone when a cover already exists: it renders only while the project has no cover

## Open questions
- none
