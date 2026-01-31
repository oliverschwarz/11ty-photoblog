<objective>
Configure eleventy-plugin-rss to generate an RSS/Atom feed for photo updates, allowing subscribers to follow new photos.
</objective>

<context>
RSS feeds allow users to subscribe to the photoblog and receive updates when new photos are posted. The feed should:
- Include recent photos across all albums
- Provide image thumbnails in feed items
- Include basic photo metadata
- Be valid RSS/Atom format
- Auto-discoverable via link tag
</context>

<research>
Before implementing, read:
- ./eleventy.config.js
- ./src/_data/site.json
- ./src/_includes/layouts/base.njk
- ./CLAUDE.md
- eleventy-plugin-rss documentation
</research>

<requirements>
1. Configure eleventy-plugin-rss in eleventy.config.js:
   - Add plugin to config
   - Set up necessary filters (dateToRfc3339, etc.)

2. Create feed template at `./src/feed.njk`:
   - Atom format (more feature-rich than RSS 2.0)
   - Include site metadata from site.json
   - List recent photos (last 20-50)
   - Each entry includes:
     - Photo title/filename
     - Album name
     - Thumbnail image (using enclosure or content)
     - Link to photo page
     - Publication date (from EXIF or file date)

3. Add feed autodiscovery to base layout:
   - `<link rel="alternate" type="application/atom+xml">` in head
   - Points to /feed.xml

4. Create feed metadata:
   - Feed title (from site.json)
   - Feed description
   - Author information
   - Feed icon/logo (optional)

5. Handle photo dates:
   - Prefer EXIF DateTimeOriginal
   - Fall back to file modification date
   - Format correctly for Atom feed

6. Add feed link to footer:
   - RSS icon or text link
   - Points to /feed.xml

7. Update site.json if needed:
   - Ensure all required metadata exists
   - Add feed-specific fields if needed
</requirements>

<feed_template_example>
```njk
---
permalink: /feed.xml
eleventyExcludeFromCollections: true
---
<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <title>{{ site.title }}</title>
  <link href="{{ site.url }}/feed.xml" rel="self"/>
  <link href="{{ site.url }}"/>
  <updated>{{ collections.photos | getNewestCollectionItemDate | dateToRfc3339 }}</updated>
  <id>{{ site.url }}/</id>
  <author>
    <name>{{ site.author }}</name>
  </author>
  {%- for photo in collections.photos | reverse | head(20) %}
  <entry>
    <title>{{ photo.data.title or photo.fileSlug }}</title>
    <link href="{{ site.url }}{{ photo.url }}"/>
    <updated>{{ photo.date | dateToRfc3339 }}</updated>
    <id>{{ site.url }}{{ photo.url }}</id>
    <content type="html">
      <![CDATA[
        <img src="{{ site.url }}/img/{{ photo.data.thumbnail }}" alt="{{ photo.data.alt }}"/>
      ]]>
    </content>
  </entry>
  {%- endfor %}
</feed>
```
</feed_template_example>

<output>
Create/modify these files:
- `./eleventy.config.js` - Add RSS plugin configuration
- `./src/feed.njk` - Atom feed template
- `./src/_includes/layouts/base.njk` - Add feed autodiscovery link
- `./src/_data/site.json` - Ensure feed metadata exists
- `./src/assets/css/main.css` - RSS link styling (if adding visible link)
</output>

<verification>
1. Run `npm run build`
2. Check _site/feed.xml exists
3. Validate feed with an RSS validator
4. Verify feed contains recent photos
5. Check autodiscovery link in HTML head
6. Test feed in an RSS reader if possible
7. Commit changes with descriptive message
</verification>

<git_workflow>
- Work on appropriate feature branch (feature/oliver-*)
- Never push to remote without explicit permission
- Commit with conventional commit style
</git_workflow>
