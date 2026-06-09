(function () {
  const STORAGE_KEY = "subvoc-last-page-v1";

  function safeParse(raw) {
    try {
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function getLastPage() {
    return safeParse(localStorage.getItem(STORAGE_KEY));
  }

  function saveLastPage(payload) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // ignore storage failures
    }
  }

  function installLastPageRecorder() {
    if (window.__subvocLastPageRecorderInstalled) return;
    window.__subvocLastPageRecorderInstalled = true;
    window.addEventListener("beforeunload", () => {
      saveLastPage({
        href: location.href,
        title: document.title,
        ts: Date.now(),
      });
    });
  }

  function wireResumeCard(cardId, metaId) {
    const card = document.getElementById(cardId);
    const meta = metaId ? document.getElementById(metaId) : null;
    if (!card) return;
    const last = getLastPage();
    if (last && typeof last.href === "string" && last.href !== location.href) {
      const href = last.href.includes("/") ? last.href.split("/").pop() : last.href;
      card.href = href;
      if (meta) meta.textContent = last.title || href;
      card.classList.remove("hidden");
    }
  }

  window.SubvocCommon = {
    getLastPage,
    saveLastPage,
    installLastPageRecorder,
    wireResumeCard,
  };

  installLastPageRecorder();
})();
