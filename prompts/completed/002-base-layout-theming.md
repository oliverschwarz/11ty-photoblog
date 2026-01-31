<objective>
Create the base layout template with proper light/dark mode theming, navigation structure, and CSS foundation using vanilla CSS with custom properties.
</objective>

<context>
Building on the initial 11ty photoblog setup. The site needs a consistent layout with:
- System font stack for fast loading
- Neutral monochrome palette (black, white, grays)
- Light/dark mode toggle respecting system preference
- Minimal, clean navigation

Current state: Basic project structure exists with placeholder index.njk.
Branch: Continue on feature/oliver-initial-setup or create new feature branch as appropriate.
</context>

<research>
Before implementing, read these files to understand current state:
- ./eleventy.config.js
- ./src/index.njk
- ./CLAUDE.md
</research>

<requirements>
1. Create base layout at `./src/_includes/layouts/base.njk`:
   - HTML5 doctype with lang attribute
   - Meta viewport and charset
   - CSS link to main stylesheet
   - Header with site title and navigation
   - Main content area with block
   - Footer with minimal info
   - Dark mode toggle button (JS-based with localStorage persistence)

2. Create main CSS at `./src/assets/css/main.css`:
   - CSS custom properties for theming:
     - --color-bg, --color-text, --color-accent
     - --color-border, --color-muted
     - --font-family (system stack)
     - --spacing-* scale
   - Light theme as default (prefers-color-scheme: light)
   - Dark theme via prefers-color-scheme: dark AND .dark-mode class
   - Base reset/normalize styles
   - Typography styles using system fonts
   - Layout utilities (container, grid helpers)
   - Navigation styles
   - Footer styles

3. Create dark mode toggle script at `./src/assets/js/theme.js`:
   - Check localStorage for saved preference
   - Fall back to system preference
   - Toggle .dark-mode class on documentElement
   - Persist choice to localStorage
   - Accessible button with aria-label

4. Update `./src/index.njk` to use base layout

5. Create navigation partial at `./src/_includes/partials/nav.njk`:
   - Home link
   - Albums link
   - About link
   - Dark mode toggle button

6. Update eleventy.config.js:
   - Add passthrough copy for JS files
</requirements>

<css_specifications>
System font stack:
```css
--font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif;
```

Light theme colors:
- Background: #ffffff
- Text: #1a1a1a
- Muted: #666666
- Border: #e5e5e5
- Accent: #333333

Dark theme colors:
- Background: #1a1a1a
- Text: #f5f5f5
- Muted: #999999
- Border: #333333
- Accent: #cccccc
</css_specifications>

<output>
Create/modify these files:
- `./src/_includes/layouts/base.njk` - Base HTML layout
- `./src/_includes/partials/nav.njk` - Navigation partial
- `./src/assets/css/main.css` - Main stylesheet with theming
- `./src/assets/js/theme.js` - Dark mode toggle script
- `./src/index.njk` - Update to use base layout
- `./eleventy.config.js` - Add JS passthrough
</output>

<verification>
1. Run `npm run build` - should complete without errors
2. Open _site/index.html in browser
3. Verify light mode displays correctly
4. Verify dark mode toggle works and persists on refresh
5. Verify system preference is respected on first load
6. Check navigation links are present
7. Commit changes with descriptive message
</verification>

<git_workflow>
- Work on appropriate feature branch (feature/oliver-*)
- Never push to remote without explicit permission
- Commit with conventional commit style
</git_workflow>
