<objective>
Set up the foundation for a minimalistic 11ty photoblog with proper project structure, dependencies, and documentation files.

This is the first step in building a clean, simple photoblog focused on letting photos speak for themselves. The end goal is a fast, accessible site with album organization, image optimization, and EXIF data display.
</objective>

<context>
This is a greenfield 11ty project for a personal photoblog.

Tech stack:
- 11ty (Eleventy) as static site generator
- eleventy-img for image optimization (WebP format only)
- eleventy-plugin-rss for RSS feed
- exifr for EXIF data extraction
- Vanilla CSS with CSS custom properties for theming
- System fonts for fast loading

Design direction:
- Neutral monochrome palette (black, white, grays) - photos provide the color
- System font stack (-apple-system, BlinkMacSystemFont, etc.)
- Light and dark mode support via CSS custom properties
- Grid gallery layout for photo display
- Each photo gets its own page with full-size view and EXIF details

Photo organization:
- Album subfolders structure (e.g., src/photos/trip-to-paris/)
- Config-based default album selection
- Minimal EXIF display (camera, lens, aperture, shutter, ISO)

Site structure:
- Home page (shows default album)
- Albums listing page
- Individual album pages
- Individual photo pages
- About page

Deployment: Generic static hosting (Netlify, Vercel, GitHub Pages compatible)
</context>

<git_workflow>
CRITICAL: Follow these git conventions throughout development:

1. **Feature branches**: All work happens on feature branches prefixed with `feature/oliver-`
   - Example: `feature/oliver-initial-setup`, `feature/oliver-image-optimization`

2. **Never push to remote** without explicit user confirmation

3. **Merge via Pull Requests only**: When feature is complete and tested, ask user before merging to main

4. **Commit messages**: Clear, descriptive commits following conventional style
</git_workflow>

<requirements>
1. Initialize the 11ty project with proper package.json
2. Install dependencies:
   - @11ty/eleventy
   - @11ty/eleventy-img
   - @11ty/eleventy-plugin-rss
   - exifr

3. Create directory structure:
   ```
   ├── src/
   │   ├── _data/           # Global data files
   │   ├── _includes/       # Layouts and partials
   │   │   ├── layouts/
   │   │   └── partials/
   │   ├── assets/
   │   │   └── css/
   │   ├── photos/          # Album subfolders go here
   │   ├── pages/           # Static pages (about, etc.)
   │   └── index.njk        # Home page
   ├── prompts/             # Keep this folder
   ├── .eleventy.js         # 11ty config
   ├── CLAUDE.md            # Project conventions for Claude
   ├── CHANGELOG.md         # Semantic versioning changelog
   └── README.md            # Project documentation
   ```

4. Create CLAUDE.md with:
   - Project overview and purpose
   - Tech stack summary
   - Key conventions (CSS approach, file organization)
   - Git workflow rules (feature branches, PR merges, no remote push without permission)
   - Testing expectations
   - Common commands

5. Create CHANGELOG.md following https://keepachangelog.com/en/1.1.0/:
   - Use semantic versioning
   - Start with [Unreleased] section
   - Categories: Added, Changed, Deprecated, Removed, Fixed, Security

6. Create README.md with:
   - Project description
   - Setup instructions (npm install, npm start, npm build)
   - How to add photos and albums
   - Configuration options
   - Decision log section (document architectural choices as we make them)

7. Create basic .eleventy.js config:
   - Set input to "src" and output to "_site"
   - Configure passthrough for assets
   - Set up basic collection for photos/albums
</requirements>

<implementation>
Start by creating a feature branch:
```bash
git checkout -b feature/oliver-initial-setup
```

Use npm init to create package.json, then install dependencies.

For CLAUDE.md, include these sections:
- Overview
- Tech Stack
- Project Structure
- Conventions
- Git Workflow (emphasize feature branches and PR merges)
- Commands

For the changelog, begin at version 0.1.0 for initial setup.

Keep all files minimal - this is about setting up structure, not implementing features yet.
</implementation>

<output>
Create these files with relative paths:
- `./package.json` - Dependencies and scripts
- `./src/_data/.gitkeep` - Placeholder for data directory
- `./src/_includes/layouts/.gitkeep` - Placeholder for layouts
- `./src/_includes/partials/.gitkeep` - Placeholder for partials
- `./src/assets/css/.gitkeep` - Placeholder for CSS
- `./src/photos/.gitkeep` - Placeholder for photo albums
- `./src/pages/.gitkeep` - Placeholder for static pages
- `./src/index.njk` - Basic home page placeholder
- `./.eleventy.js` - 11ty configuration
- `./CLAUDE.md` - Project conventions
- `./CHANGELOG.md` - Changelog starting at 0.1.0
- `./README.md` - Documentation with decision log
- `./.gitignore` - Ignore node_modules, _site, .DS_Store
</output>

<verification>
Before completing:
1. Run `npm install` to verify dependencies install correctly
2. Run `npm start` (or equivalent) to verify 11ty builds without errors
3. Verify all required files exist with proper content
4. Commit changes to the feature branch with a descriptive message
</verification>

<success_criteria>
- All dependencies installed without errors
- 11ty builds successfully (even if output is minimal)
- CLAUDE.md contains comprehensive project conventions including git workflow
- CHANGELOG.md follows keepachangelog format with initial 0.1.0 entry
- README.md includes setup instructions and empty decision log section
- All work is on feature/oliver-initial-setup branch
- No pushes to remote have been made
</success_criteria>
