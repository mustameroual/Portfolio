

## Plan: Enhance Tech Stack Icons and Add Project Image Placeholders

### 1. Tech Stack — Add SVG Icons from Simple Icons CDN

Replace the colored dots in `TechStack.tsx` with actual SVG icons loaded from the [Simple Icons CDN](https://cdn.simpleicons.org). Each tech will display its recognizable logo in both the marquee and the grid.

- Add a `slug` field to each tech entry mapping to the Simple Icons name (e.g., `html5`, `css3`, `javascript`, `react`, `python`, `php`, `mysql`, `mongodb`, `laravel`, `nodedotjs`)
- Replace the colored `div` circles with `<img>` tags pointing to `https://cdn.simpleicons.org/{slug}/{color}`
- Apply sizing (~32px in marquee, ~40px in grid) with hover scale effects

### 2. Projects Section — Add Image Placeholders

Replace the icon-based card headers in `ProjectsSection.tsx` with placeholder image areas that can later hold real screenshots.

- Replace the current gradient+icon header with a styled placeholder container (~200px tall)
- Include the project icon centered with a "Screenshot coming soon" label
- Use a subtle gradient background matching each project's theme
- Structure it so swapping in real images later is trivial (just replace with an `<img>` tag)

### Files Modified
- `src/components/TechStack.tsx` — SVG icons from CDN
- `src/components/ProjectsSection.tsx` — image placeholder areas

