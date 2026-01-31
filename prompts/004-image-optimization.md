<objective>
Set up eleventy-img for automatic image optimization, generating WebP format with responsive sizes for optimal performance.
</objective>

<context>
The photoblog needs to serve optimized images for fast loading while maintaining quality for photography display. Using eleventy-img to:
- Convert source images to WebP format
- Generate multiple sizes for responsive images
- Create blur placeholders for lazy loading (optional)
</context>

<research>
Before implementing, read:
- ./eleventy.config.js
- ./src/_data/site.json
- ./CLAUDE.md
- Check eleventy-img documentation patterns
</research>

<requirements>
1. Create image shortcode in eleventy.config.js:
   - Accepts image path, alt text, optional sizes
   - Generates WebP in multiple widths: 400, 800, 1200, 1600
   - Outputs responsive <picture> element with srcset
   - Lazy loading with loading="lazy" attribute
   - Proper alt text handling
   - Outputs to _site/img/ directory

2. Create async image processing configuration:
   - Configure output directory
   - Set quality level (80-85 for good balance)
   - Configure caching for faster rebuilds
   - Handle missing images gracefully

3. Create a synchronous version for use in collections:
   - For generating image metadata without async
   - Useful for data files and collections

4. Add sample test image:
   - Add a sample image to ./src/photos/sample-album/
   - Update sample album to reference it

5. Create image display partial at `./src/_includes/partials/photo.njk`:
   - Uses the image shortcode
   - Accepts photo data object
   - Handles caption/alt text

6. Update .gitignore:
   - Ensure _site/img/ is ignored (generated)
   - Consider .cache folder for eleventy-img cache

7. Document image handling in README.md:
   - Supported formats (input)
   - Output format (WebP)
   - How responsive sizes work
</requirements>

<shortcode_example>
```javascript
eleventyConfig.addAsyncShortcode("image", async function(src, alt, sizes = "100vw") {
  const metadata = await Image(src, {
    widths: [400, 800, 1200, 1600],
    formats: ["webp"],
    outputDir: "./_site/img/",
    urlPath: "/img/",
    filenameFormat: function (id, src, width, format) {
      const name = path.basename(src, path.extname(src));
      return `${name}-${width}.${format}`;
    }
  });

  const imageAttributes = {
    alt,
    sizes,
    loading: "lazy",
    decoding: "async",
  };

  return Image.generateHTML(metadata, imageAttributes);
});
```
</shortcode_example>

<output>
Create/modify these files:
- `./eleventy.config.js` - Add image shortcode and configuration
- `./src/_includes/partials/photo.njk` - Photo display partial
- `./src/photos/sample-album/sample.jpg` - Add a sample image (or document how to add one)
- `./.gitignore` - Update with image cache patterns
- `./README.md` - Document image handling
</output>

<verification>
1. Add a test image to sample-album
2. Use the shortcode in a template
3. Run `npm run build`
4. Verify WebP images generated in _site/img/
5. Check generated HTML has proper srcset
6. Commit changes with descriptive message
</verification>

<git_workflow>
- Work on appropriate feature branch (feature/oliver-*)
- Never push to remote without explicit permission
- Commit with conventional commit style
</git_workflow>
