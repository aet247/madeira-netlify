const { DateTime } = require("luxon");

module.exports = function (eleventyConfig) {
  // ── Pass-through static assets ─────────────────────────────────────────────
  eleventyConfig.addPassthroughCopy("css");
  eleventyConfig.addPassthroughCopy("public");
  eleventyConfig.addPassthroughCopy("admin");

  // ── Listings collection ────────────────────────────────────────────────────
  eleventyConfig.addCollection("listings", function (collectionApi) {
    return collectionApi
      .getFilteredByGlob("src/listings/*.md")
      .sort((a, b) => {
        // Featured listings first, then alphabetical
        if (a.data.featured && !b.data.featured) return -1;
        if (!a.data.featured && b.data.featured) return 1;
        return a.data.name.localeCompare(b.data.name);
      });
  });

  // ── Category collection (unique values) ───────────────────────────────────
  eleventyConfig.addCollection("categories", function (collectionApi) {
    const listings = collectionApi.getFilteredByGlob("src/listings/*.md");
    const cats = new Set(listings.map((l) => l.data.category).filter(Boolean));
    return [...cats].sort();
  });

  // ── Filters ───────────────────────────────────────────────────────────────
  eleventyConfig.addFilter("slugify", (str) =>
    str
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
  );

  eleventyConfig.addFilter("categoryIcon", (cat) => {
    const icons = {
      "Hotel": "🏨",
      "Hotel & Spa": "🌊",
      "Restaurant": "🍽️",
      "Car Rental": "🚗",
      "Real Estate": "🏡",
      "Eco & Nature": "🌿",
      "Wellness & Spa": "🧘",
      "Accommodation": "🛎️",
      "Tours & Activities": "🏄",
      "Health & Wellbeing": "💚",
      "Health & Wellness / Botanicals": "🌵",
      "Organic & Health": "🌱",
      "Food & Wine": "🍷",
      "Transport": "🚌",
      "Wholesale & Distribution": "📦",
      "Services": "⚙️",
    };
    return icons[cat] || "📍";
  });

  eleventyConfig.addFilter("regenBadge", (level) => {
    const map = {
      high: { label: "Regen Aligned", color: "#2D7A3E" },
      medium: { label: "Eco Conscious", color: "#5A7A3E" },
      low: { label: "Local Business", color: "#7A8C7E" },
    };
    return map[level] || map.low;
  });

  // ── Global data ────────────────────────────────────────────────────────────
  eleventyConfig.addGlobalData("siteUrl", "https://madeira.services");
  eleventyConfig.addGlobalData("siteName", "Madeira Services");

  // ── Config ─────────────────────────────────────────────────────────────────
  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "../_includes",
      data: "../_data",
    },
    templateFormats: ["njk", "md", "html"],
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
};
