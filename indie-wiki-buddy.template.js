// ==UserScript==
// @name         Indie Wiki Buddy
// @namespace    https://getindie.wiki/
// @version      1.0.0
// @description  Redirects you from corporate wiki farms to independent wikis
/* MATCH_PATTERNS_PLACEHOLDER */
// @grant        GM.setValue
// @grant        GM.getValue
// @run-at       document-start
// @noframes
// ==/UserScript==

(function () {
  "use strict";

  /* SITES_DATA_PLACEHOLDER */

  // Utility functions
  function log(message, ...args) {
    console.log("[Indie Wiki Buddy]", message, ...args);
  }

  function findMatchingSite(currentUrl) {
    const url = new URL(currentUrl);
    let hostname = url.hostname.replace(/^www\./, "");
    const pathname = url.pathname;

    // Check if we have data for this base domain
    if (!SITES_DATA[hostname]) {
      return null;
    }

    const domainData = SITES_DATA[hostname];
    const base = domainData.base;
    let siteData = null;

    // First, try to match variants (language-specific paths)
    for (const [variantPath, data] of Object.entries(domainData.variants)) {
      if (pathname.startsWith(variantPath)) {
        siteData = data;
        break;
      }
    }

    // Fall back to default if available
    if (!siteData && domainData.default) {
      siteData = domainData.default;
    }

    if (!siteData) {
      return null;
    }

    // Merge with base data, with variant data taking precedence
    return {
      destination_base_url: siteData.destination_base_url,
      destination_platform:
        siteData.destination_platform || base.destination_platform,
      destination_main_page: siteData.destination_main_page,
      destination_search_path:
        siteData.destination_search_path || base.destination_search_path,
      destination_content_path:
        siteData.destination_content_path || base.destination_content_path,
      origin_content_path:
        siteData.origin_content_path || base.origin_content_path,
      origin_main_page: siteData.origin_main_page,
    };
  }

  function getArticleFromUrl(url, siteData) {
    const urlObj = new URL(url);
    const path = urlObj.pathname;

    // Extract article name from path
    const contentPath = siteData.origin_content_path;
    if (path.startsWith(contentPath)) {
      let article = path.substring(contentPath.length);

      // Handle Fextralife plus signs
      if (url.includes("fextralife.com")) {
        article = article.replace(/(?<!\+)\+/g, " ");
      }

      return article;
    }

    return "";
  }

  function buildDestinationUrl(siteData, article, originalUrl) {
    const baseUrl = siteData.destination_base_url;
    const platform = siteData.destination_platform;

    // If no article or it's the main page, redirect to main page
    if (
      !article ||
      decodeURIComponent(article).toLowerCase() ===
        siteData.origin_main_page.toLowerCase()
    ) {
      const mainPage = encodeURIComponent(siteData.destination_main_page);
      return `https://${baseUrl}${siteData.destination_content_path}${mainPage}`;
    }

    // Build destination article name (replace underscores with spaces for better search)
    const destinationArticle = article.replaceAll("_", " ");
    const encodedArticle = encodeURIComponent(destinationArticle);

    // Build search URL based on platform
    let searchParams = "";
    switch (platform) {
      case "mediawiki":
        searchParams = `?title=Special:Search&search=${encodedArticle}`;
        break;
      case "dokuwiki":
        searchParams = `?do=search&q=${encodedArticle}`;
        break;
      case "moinmoin":
        searchParams = `?action=fullsearch&context=180&value="${encodedArticle}"&fullsearch=Text`;
        break;
      default:
        searchParams = encodedArticle;
        break;
    }

    let newUrl = `https://${baseUrl}${siteData.destination_search_path}${searchParams}`;

    // Preserve query parameters from original URL
    const originalUrlObj = new URL(originalUrl);
    if (originalUrlObj.search) {
      newUrl +=
        (newUrl.includes("?") ? "&" : "?") + originalUrlObj.search.substring(1);
    }

    return newUrl;
  }

  async function handleRedirect() {
    const currentUrl = window.location.href;
    const siteData = findMatchingSite(currentUrl);

    if (!siteData) {
      return;
    }

    log("Found redirect data for:", currentUrl);

    const article = getArticleFromUrl(currentUrl, siteData);
    const destinationUrl = buildDestinationUrl(siteData, article, currentUrl);

    log("Redirecting to:", destinationUrl);

    // Track redirect count
    const redirectCount = await GM.getValue("redirectCount", 0);
    await GM.setValue("redirectCount", redirectCount + 1);

    // Perform redirect
    window.location.href = destinationUrl;
  }

  // Main execution
  function init() {
    // Don't run on prefetch requests
    if (document.visibilityState === "prerender") {
      return;
    }

    // Run immediately since we're using document-start
    handleRedirect();
  }

  // Initialize
  init();

  // Debug utilities available in console
  window.indieWikiBuddy = {
    checkSite: () => findMatchingSite(window.location.href),
    forceRedirect: handleRedirect,
    getStats: async () => {
      const redirectCount = await GM.getValue("redirectCount", 0);
      return { redirectCount };
    },
  };
})();
