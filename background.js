let intervalId = null;

// ✅ Only these sites will auto-reload
const ALLOWED_SITES = [
  "delightcoders.com",
  "hpanel.hostinger.com"
];

function isAllowed(url) {
  return ALLOWED_SITES.some(site => url.includes(site));
}

function startAutoReload() {
  if (intervalId) return;

  intervalId = setInterval(() => {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      const tab = tabs[0];
      if (!tab?.id || !tab.url) return;

      // ✅ Reload only allowed websites
      if (isAllowed(tab.url)) {
        chrome.tabs.reload(tab.id);
      } else {
        // ❌ Stop if user switches to a non-allowed site
        stopAutoReload();
      }
    });
  }, 15000);
}

function stopAutoReload() {
  if (intervalId) {
    clearInterval(intervalId);
    intervalId = null;
  }
}

// 🔁 Handle messages from popup toggle
chrome.runtime.onMessage.addListener((msg) => {
  if (msg.action === "start") {
    chrome.storage.local.set({ enabled: true });
    startAutoReload();
  }

  if (msg.action === "stop") {
    chrome.storage.local.set({ enabled: false });
    stopAutoReload();
  }
});

// 🔄 Restore state when Chrome restarts
chrome.runtime.onStartup.addListener(() => {
  chrome.storage.local.get("enabled", (data) => {
    if (data.enabled) {
      startAutoReload();
    }
  });
});
