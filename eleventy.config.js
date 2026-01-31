import fs from "fs";
import path from "path";
import Image from "@11ty/eleventy-img";

/**
 * Eleventy configuration for the photoblog
 * @param {import("@11ty/eleventy").UserConfig} eleventyConfig
 */
export default function(eleventyConfig) {
  // ============================================
  // Image Optimization Configuration
  // ============================================

  /**
   * Default image widths for responsive images
   * These sizes cover common viewport sizes and device pixel ratios
   */
  const IMAGE_WIDTHS = [400, 800, 1200, 1600];

  /**
   * Default image quality (80-85 is good balance between size and quality)
   */
  const IMAGE_QUALITY = 85;

  /**
   * Async image shortcode for use in templates
   * Generates responsive WebP images with lazy loading
   *
   * @param {string} src - Path to the source image
   * @param {string} alt - Alt text for the image (required for accessibility)
   * @param {string} sizes - Sizes attribute for responsive images (default: "100vw")
   * @returns {Promise<string>} HTML picture element with responsive srcset
   *
   * Usage in templates:
   *   {% image "./src/photos/album/photo.jpg", "Description of the photo" %}
   *   {% image photo.path, photo.alt, "(max-width: 768px) 100vw, 50vw" %}
   */
  eleventyConfig.addAsyncShortcode("image", async function(src, alt, sizes = "100vw") {
    // Alt text is required for accessibility
    if (alt === undefined) {
      throw new Error(`Missing alt text for image: ${src}`);
    }

    // Handle missing source gracefully
    if (!src) {
      console.warn("Image shortcode called without source path");
      return "";
    }

    // Resolve the source path - handle both absolute and relative paths
    let resolvedSrc = src;
    if (!path.isAbsolute(src) && !src.startsWith("./")) {
      // If relative path without ./, assume it's relative to src/
      resolvedSrc = path.join(process.cwd(), "src", src);
    } else if (src.startsWith("./")) {
      resolvedSrc = path.join(process.cwd(), src.slice(2));
    }

    // Check if source file exists
    if (!fs.existsSync(resolvedSrc)) {
      console.warn(`Image not found: ${resolvedSrc}`);
      // Return a placeholder or empty string for missing images
      return `<!-- Image not found: ${src} -->`;
    }

    try {
      const metadata = await Image(resolvedSrc, {
        widths: IMAGE_WIDTHS,
        formats: ["webp"],
        outputDir: "./_site/img/",
        urlPath: "/img/",
        // Custom filename format: name-width.format
        filenameFormat: function(id, src, width, format) {
          const name = path.basename(src, path.extname(src));
          return `${name}-${width}.${format}`;
        },
        // Configure image quality
        sharpWebpOptions: {
          quality: IMAGE_QUALITY,
        },
        // Use cache for faster rebuilds
        cacheOptions: {
          duration: "1d",
          directory: ".cache",
          removeUrlQueryParams: false,
        },
      });

      const imageAttributes = {
        alt,
        sizes,
        loading: "lazy",
        decoding: "async",
      };

      return Image.generateHTML(metadata, imageAttributes);
    } catch (error) {
      console.error(`Error processing image ${src}:`, error.message);
      return `<!-- Error processing image: ${src} -->`;
    }
  });

  /**
   * Synchronous image metadata function for use in collections and data files
   * Returns image metadata without generating HTML
   *
   * @param {string} src - Path to the source image
   * @returns {Object|null} Image metadata or null if image not found
   *
   * Usage:
   *   In collections or data files where async is not available
   */
  eleventyConfig.addFilter("getImageMetadata", function(src) {
    if (!src) {
      return null;
    }

    // Resolve the source path
    let resolvedSrc = src;
    if (!path.isAbsolute(src) && !src.startsWith("./")) {
      resolvedSrc = path.join(process.cwd(), "src", src);
    } else if (src.startsWith("./")) {
      resolvedSrc = path.join(process.cwd(), src.slice(2));
    }

    // Check if source file exists
    if (!fs.existsSync(resolvedSrc)) {
      return null;
    }

    // Use statsSync for synchronous access
    try {
      const stats = Image.statsSync(resolvedSrc, {
        widths: IMAGE_WIDTHS,
        formats: ["webp"],
        outputDir: "./_site/img/",
        urlPath: "/img/",
        filenameFormat: function(id, src, width, format) {
          const name = path.basename(src, path.extname(src));
          return `${name}-${width}.${format}`;
        },
      });

      return stats;
    } catch (error) {
      console.warn(`Could not get image stats for ${src}:`, error.message);
      return null;
    }
  });
  // Passthrough copy for static assets
  eleventyConfig.addPassthroughCopy("src/assets");

  // Watch for changes in CSS and JS files
  eleventyConfig.addWatchTarget("src/assets/css/");
  eleventyConfig.addWatchTarget("src/assets/js/");
  eleventyConfig.addWatchTarget("src/photos/");

  // Collection for all photo albums
  // Reads album.json files from subfolders in src/photos/
  eleventyConfig.addCollection("albums", function(collectionApi) {
    const photosDir = path.join(process.cwd(), "src/photos");
    const albums = [];

    // Check if photos directory exists
    if (!fs.existsSync(photosDir)) {
      return albums;
    }

    // Read all subdirectories in src/photos/
    const entries = fs.readdirSync(photosDir, { withFileTypes: true });

    for (const entry of entries) {
      if (entry.isDirectory()) {
        const albumJsonPath = path.join(photosDir, entry.name, "album.json");

        // Check if album.json exists in this folder
        if (fs.existsSync(albumJsonPath)) {
          try {
            const albumData = JSON.parse(fs.readFileSync(albumJsonPath, "utf8"));

            // Get list of photo files in the album folder
            const albumDir = path.join(photosDir, entry.name);
            const files = fs.readdirSync(albumDir);
            const photoExtensions = [".jpg", ".jpeg", ".png", ".webp"];
            const photos = files.filter(file => {
              const ext = path.extname(file).toLowerCase();
              return photoExtensions.includes(ext);
            });

            albums.push({
              ...albumData,
              slug: albumData.slug || entry.name,
              folderName: entry.name,
              photoCount: photos.length,
              photos: photos
            });
          } catch (e) {
            console.warn(`Warning: Could not parse album.json in ${entry.name}:`, e.message);
          }
        }
      }
    }

    // Sort albums by date (newest first)
    albums.sort((a, b) => {
      const dateA = new Date(a.date || "1970-01-01");
      const dateB = new Date(b.date || "1970-01-01");
      return dateB - dateA;
    });

    return albums;
  });

  // Filter to get the default album from site config
  eleventyConfig.addFilter("getDefaultAlbum", function(albums, defaultSlug) {
    if (!defaultSlug || !albums || albums.length === 0) {
      return null;
    }
    return albums.find(album => album.slug === defaultSlug) || null;
  });

  // Filter to get an album by slug
  eleventyConfig.addFilter("getAlbumBySlug", function(albums, slug) {
    if (!slug || !albums) {
      return null;
    }
    return albums.find(album => album.slug === slug) || null;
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
