const toggle = document.getElementById("toggle");
const status = document.getElementById("status");

function updateUI(isOn) {
  status.textContent = isOn ? "ON" : "OFF";
  status.style.color = isOn ? "#4caf50" : "#f44336";
  toggle.checked = isOn;
}

// Load state
chrome.storage.local.get("enabled", (data) => {
  updateUI(!!data.enabled);
});

// Toggle change
toggle.addEventListener("change", () => {
  const enabled = toggle.checked;
  chrome.storage.local.set({ enabled });
  chrome.runtime.sendMessage({ action: enabled ? "start" : "stop" });
  updateUI(enabled);
});
