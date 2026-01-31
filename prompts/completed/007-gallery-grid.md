<objective>
Implement a responsive CSS grid layout for displaying photo thumbnails on album and home pages, with clean spacing and consistent aspect ratios.
</objective>

<context>
The grid gallery is the primary way users browse photos. It should:
- Display photo thumbnails in a responsive grid
- Maintain consistent spacing
- Handle various photo aspect ratios gracefully
- Be performant with lazy loading
- Look good on mobile through desktop

Design: Clean, minimal grid that lets photos be the focus.
</context>

<research>
Before implementing, read:
- ./src/assets/css/main.css
- ./src/album.njk
- ./src/index.njk
- ./src/_includes/partials/photo.njk
- ./CLAUDE.md
</research>

<requirements>
1. Create gallery grid component in main.css:
   - CSS Grid layout
   - Responsive columns: 1 on mobile, 2 on tablet, 3-4 on desktop
   - Consistent gap spacing (using CSS custom properties)
   - Container max-width for readability

2. Create gallery partial at `./src/_includes/partials/gallery.njk`:
   - Accepts array of photos
   - Renders grid container
   - Each photo as grid item with thumbnail
   - Links to individual photo pages

3. Handle aspect ratios:
   - Use aspect-ratio CSS property for consistent sizing
   - Consider 1:1 square crops for thumbnails OR
   - Maintain original aspect ratio with object-fit: cover
   - Choose one approach and document the decision

4. Thumbnail sizing:
   - Grid items use smaller image sizes (400-800px width)
   - Full images on photo pages
   - Optimize for grid display performance

5. Hover states:
   - Subtle hover effect (slight zoom, shadow, or opacity)
   - Focus styles for keyboard navigation
   - Keep it minimal and tasteful

6. Update album template:
   - Use gallery partial for photo display
   - Album header above gallery

7. Update home page:
   - Use gallery partial for default album
   - Or featured photos selection

8. Mobile considerations:
   - Touch-friendly tap targets
   - Appropriate thumbnail sizes
   - No hover-dependent interactions
</requirements>

<grid_css_example>
```css
.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: var(--spacing-4);
  padding: var(--spacing-4) 0;
}

.gallery-item {
  aspect-ratio: 1;
  overflow: hidden;
}

.gallery-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.2s ease;
}

.gallery-item:hover img {
  transform: scale(1.02);
}
```
</grid_css_example>

<output>
Create/modify these files:
- `./src/assets/css/main.css` - Add gallery grid styles
- `./src/_includes/partials/gallery.njk` - Gallery grid partial
- `./src/album.njk` - Use gallery partial
- `./src/index.njk` - Use gallery partial for home
</output>

<verification>
1. Run `npm run build`
2. View album page - verify grid displays correctly
3. Resize browser - verify responsive behavior
4. Check mobile viewport - verify usability
5. Test hover states on desktop
6. Verify thumbnails link to photo pages
7. Check lazy loading works
8. Commit changes with descriptive message
</verification>

<git_workflow>
- Work on appropriate feature branch (feature/oliver-*)
- Never push to remote without explicit permission
- Commit with conventional commit style
</git_workflow>
