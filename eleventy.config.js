/**
 * Eleventy configuration for the photoblog
 * @param {import("@11ty/eleventy").UserConfig} eleventyConfig
 */
export default function(eleventyConfig) {
  // Passthrough copy for static assets
  eleventyConfig.addPassthroughCopy("src/assets");

  // Watch for changes in CSS and JS files
  eleventyConfig.addWatchTarget("src/assets/css/");
  eleventyConfig.addWatchTarget("src/assets/js/");

  // Collection for all photo albums
  eleventyConfig.addCollection("albums", function(collectionApi) {
    // Albums will be defined by subfolders in src/photos/
    // This is a placeholder - full implementation will come later
    return [];
  });

  return {
    // Set directories
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
      layouts: "_includes/layouts",
      data: "_data"
    },

    // Use Nunjucks as the default template engine
    templateFormats: ["njk", "md", "html"],
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk"
  };
}
