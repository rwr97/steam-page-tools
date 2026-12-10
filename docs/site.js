(() => {
  const top = document.querySelector(".top");
  if (top) {
    const onScroll = () => {
      top.classList.toggle("is-stuck", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  const screenshotViewer = document.querySelector(".shot-viewer");
  if (screenshotViewer) {
    const viewerImage = screenshotViewer.querySelector(".shot-viewer-image");
    const viewerTitle = screenshotViewer.querySelector(".shot-viewer-title");
    const closeButton = screenshotViewer.querySelector(".shot-viewer-close");

    document.querySelectorAll(".shot-open").forEach((button) => {
      button.addEventListener("click", () => {
        const thumbnail = button.querySelector("img");
        const caption = button.closest("figure")?.querySelector("figcaption");
        const title = caption?.querySelector("span");

        if (!thumbnail || !viewerImage) return;

        viewerImage.src = thumbnail.currentSrc || thumbnail.src;
        viewerImage.alt =
          button.dataset.imageAlt || "Full-size Steam Page Tools screenshot";
        if (viewerTitle) {
          viewerTitle.textContent = title?.textContent?.trim() || "Screenshot";
        }

        screenshotViewer.showModal();
      });
    });

    closeButton?.addEventListener("click", () => screenshotViewer.close());
    screenshotViewer.addEventListener("click", (event) => {
      if (event.target === screenshotViewer) screenshotViewer.close();
    });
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
