// Eleventy configuration for the LSR website.
// Input:  src/        (templates + Markdown content)
// Output: _site/      (built by GitHub Actions; never commit it)
const path = require("node:path");

module.exports = function (eleventyConfig) {
  // Copy the assets folder (css, images) straight into the built site.
  eleventyConfig.addPassthroughCopy("assets");

  // `first(n)` — take the first n items of a list (Nunjucks' own "slice"
  // filter splits into columns, which is not what we want).
  eleventyConfig.addFilter("first", (arr, n) => (arr || []).slice(0, n));

  // The "quotes" collection: one Markdown file per quote in src/quotes/,
  // shown in the "In our members' words" carousel on the home page.
  // Optional `attribution` in the front matter renders as a footer line.
  eleventyConfig.addCollection("quotes", (collection) =>
    collection
      .getFilteredByGlob("src/quotes/*.md")
      .sort((a, b) => a.inputPath.localeCompare(b.inputPath))
  );
  // The "news" collection: every .md file in src/news/, newest first.
  // The home page renders these as the "Latest news" cards, and the two
  // most recent ones appear in the amber news ribbon.
  // (Skip template files whose names start with an underscore, e.g. _template.md.)
  eleventyConfig.addCollection("news", (collection) =>
    collection
      .getFilteredByGlob("src/news/*.md")
      .filter((t) => !path.basename(t.inputPath).startsWith("_"))
      .sort((a, b) => (b.data.date > a.data.date ? 1 : -1))
  );

  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
    },
    // Let .html templates use Nunjucks ({% extends %}, {% for %}, ...).
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk",
  };
};
