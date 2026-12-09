# Updating Projects

Project content is centralized in [`src/data/projects.js`](./src/data/projects.js). The React components render every project from this file; they do not contain project-specific copy.

## Editing content

- Change a project's `title`, `subtitle`, `description`, `status`, `projectType`, `role`, or `started` fields directly.
- Add or remove technologies in `technologies`. Put planned tools in `plannedTechnologies` so they are not confused with the current stack.
- Replace `TODO:` text with confirmed information. TODO text is hidden from the site until you replace it.
- Optional sections appear when they contain content. Leave a string blank or an array empty to hide that section. Empty GitHub/demo links hide their buttons.

## Adding images

Put image files in `public/projects/<project-id>/`, for example `public/projects/redemption/hero.png`. Set `heroImage` to `/projects/redemption/hero.png` and add a useful `heroImageAlt`. Add more screenshots to `gallery` with `src`, `alt`, and an optional `caption`. The same image-path pattern works for feature images. If no hero image is set, the page displays a labeled placeholder.

## Adding features, challenges, and build-log entries

Copy an object in the matching array and edit its fields:

- `features`: `title`, `description`, and optional `image`, `alt`, or `detail`.
- `challenges`: `title`, `problem`, `solution`, and `lesson`.
- `buildLog`: `date` (`YYYY-MM-DD`), `title`, and `description`.
- `learning` and `futurePlans`: add or remove plain text list items.

Sections with no usable entries are omitted automatically.

## Adding another project

Copy a project object in `src/data/projects.js`, paste it into the `projects` array, then change its content and give it a unique `id` using lowercase letters and hyphens. Its detail view will be available at `#/projects/<id>` without adding a component or route. Keep links blank and arrays empty until you have real content to show.
