(function () {
  var STORAGE_KEY = "camready.refCode";
  var params = new URLSearchParams(window.location.search);
  var raw = params.get("code") || params.get("ref") || params.get("creator") || params.get("promo");
  if (raw) {
    var clean = raw.trim().toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 40);
    if (clean.length >= 2) {
      try { localStorage.setItem(STORAGE_KEY, clean); } catch (e) {}
    }
  }
  var saved = null;
  try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) {}

  var pageTag = document.body.getAttribute("data-ct") || "web_home";
  var ct = saved ? (pageTag + "_" + saved).slice(0, 40) : pageTag;

  document.querySelectorAll('a[href*="apps.apple.com/app/id6837192625"]').forEach(function (a) {
    try {
      var u = new URL(a.href);
      u.searchParams.set("ct", ct);
      u.searchParams.set("mt", "8");
      a.href = u.toString();
    } catch (e) {}
  });

  if (saved) {
    var banner = document.getElementById("refCodeBanner");
    if (banner) {
      banner.style.display = "flex";
      var label = banner.querySelector("[data-ref-label]");
      if (label) label.textContent = saved.toUpperCase();
      var deepLink = banner.querySelector("[data-ref-deeplink]");
      if (deepLink) deepLink.href = "camready://promo?code=" + encodeURIComponent(saved);
    }
  }
})();
