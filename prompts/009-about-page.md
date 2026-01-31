<objective>
Create a static About page with bio/information about the photographer, maintaining the minimal design aesthetic.
</objective>

<context>
The About page provides context about the photographer and the photoblog. It should:
- Share who is behind the photos
- Be simple and personal
- Match the minimal design language
- Be easy to edit/update

This is a simple static page with markdown content support.
</context>

<research>
Before implementing, read:
- ./src/_includes/layouts/base.njk
- ./src/assets/css/main.css
- ./src/_data/site.json
- ./CLAUDE.md
</research>

<requirements>
1. Create about page at `./src/pages/about.md`:
   - Use base layout
   - Markdown content for easy editing
   - Permalink: /about/
   - Placeholder content that user can customize

2. Include these sections (as suggestions):
   - Brief bio/introduction
   - Photography interests/focus
   - Equipment (optional)
   - Contact information (optional, could link to form or email)

3. Create page layout at `./src/_includes/layouts/page.njk`:
   - Extends base layout
   - Centered content container
   - Optimal reading width
   - Good typography for prose

4. Add page styles to main.css:
   - Prose/article styling
   - Comfortable reading line length (60-70 characters)
   - Proper heading hierarchy
   - Link styling within prose
   - Image styling within prose (if author photo added)

5. Optional: Author photo support
   - Image float or centered
   - Reasonable max-width
   - Alt text requirements

6. Update navigation:
   - Ensure About link is active/highlighted when on page
   - Verify nav partial has About link

7. SEO considerations:
   - Page title
   - Meta description (from frontmatter)
</requirements>

<about_page_example>
```markdown
---
layout: layouts/page.njk
title: About
description: Learn more about the photographer behind this photoblog.
---

# About

Hello, I'm [Your Name], a photographer based in [Location].

## What I Shoot

I'm drawn to [your photography interests - street photography, landscapes, portraits, etc.].

## Equipment

- Camera: [Your camera]
- Favorite lens: [Your lens]

## Get in Touch

Feel free to reach out at [email or social links].
```
</about_page_example>

<output>
Create/modify these files:
- `./src/pages/about.md` - About page content
- `./src/_includes/layouts/page.njk` - Page layout for prose content
- `./src/assets/css/main.css` - Add prose/page styles
- `./src/_includes/partials/nav.njk` - Verify About link exists
</output>

<verification>
1. Run `npm run build`
2. Check _site/about/index.html exists
3. Verify page displays with correct layout
4. Check navigation highlights About when on page
5. Verify prose styling looks good
6. Test on mobile viewport
7. Commit changes with descriptive message
</verification>

<git_workflow>
- Work on appropriate feature branch (feature/oliver-*)
- Never push to remote without explicit permission
- Commit with conventional commit style
</git_workflow>
