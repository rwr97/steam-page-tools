(() => {
  const top = document.querySelector(".top");
  if (top) {
    const onScroll = () => {
      top.classList.toggle("is-stuck", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  const releaseLabel = document.getElementById("release-label");
  const linkChrome = document.getElementById("link-chrome");
  const linkFirefox = document.getElementById("link-firefox");
  const metaChrome = document.getElementById("meta-chrome");
  const metaFirefox = document.getElementById("meta-firefox");

  const fallback = "https://github.com/rwr97/steam-page-tools/releases/latest";

  fetch("https://api.github.com/repos/rwr97/steam-page-tools/releases/latest")
    .then((response) => {
      if (!response.ok) throw new Error("release lookup failed");
      return response.json();
    })
    .then((release) => {
      const assets = Array.isArray(release.assets) ? release.assets : [];
      const chrome = assets.find(
        (asset) => /chrome/i.test(asset.name) && /\.zip$/i.test(asset.name)
      );
      const firefox = assets.find(
        (asset) => /firefox/i.test(asset.name) && /\.zip$/i.test(asset.name)
      );

      if (releaseLabel) {
        releaseLabel.textContent = release.tag_name
          ? `Latest release · ${release.tag_name}`
          : "Latest release";
      }

      if (chrome && linkChrome) {
        linkChrome.href = chrome.browser_download_url;
        if (metaChrome) metaChrome.textContent = chrome.name;
      } else if (linkChrome) {
        linkChrome.href = release.html_url || fallback;
      }

      if (firefox && linkFirefox) {
        linkFirefox.href = firefox.browser_download_url;
        if (metaFirefox) metaFirefox.textContent = firefox.name;
      } else if (linkFirefox) {
        linkFirefox.href = release.html_url || fallback;
      }
    })
    .catch(() => {
      if (linkChrome) linkChrome.href = fallback;
      if (linkFirefox) linkFirefox.href = fallback;
    });
})();
