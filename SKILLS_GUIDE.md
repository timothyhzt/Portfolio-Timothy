# Updating Skills

Edit [`src/data/skills.js`](./src/data/skills.js) to maintain the Skills page. The page builds its filters, rows, details, and learning list from this file.

- **Add a skill:** copy an object, give it a unique `id`, and update its name, category, level, and confirmed details.
- **Remove a skill:** delete its object from the array.
- **Change proficiency:** set `level` to `Strong`, `Comfortable`, `Familiar`, or `Learning`. Use a `TODO:` value until you are ready to choose.
- **Change category:** edit `category`; the page creates the category filter automatically.
- **Connect a project:** add its ID to `projects`. IDs are listed in `src/data/projects.js`. The page reads the project title, status, and current/planned technologies from that source.
- **Add concepts:** add confirmed concepts to `concepts`; leave it empty to hide that section.
- **Mark as currently learning:** set `currentlyLearning: true` and fill in `learningDescription` when you have specific details. Set it to `false` to remove it from the learning area.
- **Mark recently used:** manually set `recentlyUsed: true`; it is never inferred automatically.
- **Hide optional information:** leave descriptions blank, arrays empty, or text as a `TODO:` placeholder. Those blocks will not appear.
