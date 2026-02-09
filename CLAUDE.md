# CLAUDE.md - Project Conventions for Claude

## Project Overview

This is a minimalistic 11ty photoblog designed to let photos speak for themselves. The site prioritizes fast loading, accessibility, and a clean viewing experience with a neutral monochrome palette that allows photographs to provide the color.

## Tech Stack

- **Static Site Generator**: Eleventy (11ty) v3.x
- **Image Optimization**: @11ty/eleventy-img (WebP format only)
- **RSS Feed**: @11ty/eleventy-plugin-rss
- **EXIF Extraction**: exifr
- **Styling**: Vanilla CSS with CSS custom properties
- **Fonts**: System font stack (no external font loading)

## Project Structure

```
├── src/
│   ├── _data/           # Global data files (site config, etc.)
│   ├── _includes/
│   │   ├── layouts/     # Page layouts (base, photo, album)
│   │   └── partials/    # Reusable components
│   ├── assets/
│   │   └── css/         # Stylesheets
│   ├── photos/          # Album subfolders (e.g., trip-to-paris/)
│   ├── pages/           # Static pages (about, etc.)
│   └── index.njk        # Home page
├── prompts/             # Claude prompt files
├── eleventy.config.js   # 11ty configuration
├── CLAUDE.md            # This file
├── CHANGELOG.md         # Version history
└── README.md            # Project documentation
```

## Key Conventions

### CSS Approach

- Use CSS custom properties for theming (colors, spacing, typography)
- Support both light and dark modes via `prefers-color-scheme`
- Neutral monochrome palette: black, white, and grays only
- System font stack for fast loading:
  ```css
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, "Open Sans", "Helvetica Neue", sans-serif;
  ```

### File Organization

- **Photos**: Organized in album subfolders under `src/photos/`
- **Templates**: Nunjucks (.njk) as primary template language
- **Data**: JSON files in `_data/` for global configuration
- **Layouts**: Stored in `_includes/layouts/`
- **Partials**: Reusable components in `_includes/partials/`

### Image Handling

- All images processed to WebP format via eleventy-img
- Generate multiple sizes for responsive images
- Extract and display minimal EXIF data: camera, lens, aperture, shutter speed, ISO
- Original images stored in album folders, processed images go to `_site`

### EXIF Display

Show only essential photo metadata:
- Camera model
- Lens
- Aperture (f-stop)
- Shutter speed
- ISO

## Git Workflow - GitHub Flow

### Branch Strategy

1. **`main` is always deployable** - it reflects the current production state
2. **Create feature branches from `main`** for all new work
3. **Open a Pull Request** when work is ready for review
4. **Merge to `main` via PR** after review, then delete the feature branch
5. **Never push to remote** without explicit user confirmation
6. **Never force push**

### Branch Naming

Use descriptive, lowercase, hyphenated names:
- `feature/add-album-grid`
- `fix/dark-mode-contrast`
- `docs/update-readme`

### Commit Messages

Follow conventional commit style:
- `feat:` New features
- `fix:` Bug fixes
- `docs:` Documentation changes
- `style:` Formatting, CSS changes
- `refactor:` Code restructuring
- `chore:` Maintenance tasks

Examples:
```
feat: add album grid layout component
fix: correct dark mode contrast on photo pages
docs: update README with deployment instructions
```

### Before Any Git Operations

1. Always verify current branch: `git branch`
2. Never force push
3. Never push without user permission
4. Always create descriptive commit messages

## Testing Expectations

### Before Committing

1. Run `npm run build` - must complete without errors
2. Run `npm start` - verify site renders correctly
3. Check responsive layouts at multiple breakpoints
4. Verify both light and dark modes work
5. Test with actual photo content when available

### Accessibility

- All images must have alt text
- Maintain color contrast ratios (WCAG AA minimum)
- Ensure keyboard navigation works
- Use semantic HTML elements

## Common Commands

```bash
# Start development server with hot reload
npm start

# Build for production
npm run build

# Clean build output
npm run clean

# Run e2e tests (from tests/ directory)
cd tests && npm install && npm test

# Check current git branch
git branch

# Create new feature branch
git checkout -b feature/<feature-name>
```

## Configuration Files

- `eleventy.config.js` - 11ty configuration (input/output dirs, collections, plugins)
- `package.json` - Dependencies and npm scripts
- `src/_data/site.json` - Site-wide configuration (to be created)

## Notes for Claude

- Always check CHANGELOG.md before making significant changes
- Update CHANGELOG.md with all notable changes
- Consult README.md decision log for architectural context
- Prefer editing existing files over creating new ones
- Keep CSS minimal and purposeful
- Prioritize performance and accessibility
