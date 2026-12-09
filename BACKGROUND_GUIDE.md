# Updating The Journey

All Journey content lives in [`src/data/background.js`](./src/data/background.js). The layout and GSAP/ScrollTrigger behavior live in [`src/components/Background/Background.jsx`](./src/components/Background/Background.jsx). You should not need to edit the component or its animation when changing story content.

Edit `intro` to change the page eyebrow, heading, and short introduction.

## Editing milestones

- Each object in `milestones` represents one past experience. Replace its `TODO:` values with confirmed details; empty or TODO-only story fields stay out of the rendered page.
- Each milestone has a unique `id`, editable `number`, `label`, `title`, and three story fields: `summary` (what happened), `significance` (why it mattered), and `growth` (what changed or what you learned).
- To add a milestone, copy an object in `milestones`, give it a unique `id`, update its number and content, then save. To remove one, delete its object. To reorder milestones, move their objects up or down in the array.
- Milestones alternate left and right automatically, starting on the left. Set `side: 'left'` or `side: 'right'` on an individual object to override its position.
- A milestone's `date` is optional. Leave it out until you have a date you want to show.

## Images and project links

- Add an image under `public/background/` and set `image` to its public path, such as `/background/redemption.png`. Add descriptive `imageAlt` text and an optional `caption`. Images are optional.
- Set `relatedProject` to an existing project ID to add its project link. For example, use `redemption` or `minecraft-mod`. Project titles and URLs are read from [`src/data/projects.js`](./src/data/projects.js); do not duplicate them in this file.

## Present and future

- Edit `present.description`, `present.approach`, and `present.currentFocus` to describe where you are now and how your experiences shape your approach. A focus item can refer to an existing project with `projectId`; its title is looked up from the project data. Use `description` for a learning focus that is not a project.
- Edit `future.summary`, `future.growth`, `future.areasOfInterest`, and `future.opportunities` to describe the direction you want to pursue. Keep them as TODOs until you have confirmed details to add.
- Optional `interests` can be added as objects with a unique `id`, `title`, and/or `description`. Leave the array empty to omit that section.

The solid line and traveling marker end at “You Are Here”; the dashed line leads toward the open future. Reduced-motion preferences keep the full timeline visible without scroll-linked animation.
