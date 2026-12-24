/**
 * ==========================================================================
 * Cloudy Reader ☁️ Background Service Worker (Context Menus & Audio Lease)
 * ==========================================================================
 */

let activeAudioTabId = null;

chrome.contextMenus.removeAll(() => {
  chrome.contextMenus.create({
    id: "cloudy-tts-read",
    title: "Read Text Aloud",
    contexts: ["selection"],
  });
});

function safeSendMessage(tabId, payload) {
  if (typeof tabId !== "number") return;
  chrome.tabs.sendMessage(tabId, payload, () => {
    void chrome.runtime.lastError;
  });
}

function stopAudioOnOtherTabs(keepTabId) {
  chrome.tabs.query({}, (tabs) => {
    if (!Array.isArray(tabs)) return;
    tabs.forEach((t) => {
      if (t && typeof t.id === "number" && t.id !== keepTabId) {
        safeSendMessage(t.id, { action: "stop-audio" });
      }
    });
  });
}

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (
    info.menuItemId !== "cloudy-tts-read" ||
    !tab ||
    typeof tab.id !== "number"
  ) {
    return;
  }
  safeSendMessage(tab.id, {
    action: "execute-tts",
    text: info.selectionText || "",
  });
});

chrome.tabs.onActivated.addListener(({ tabId }) => {
  activeAudioTabId = tabId;
  stopAudioOnOtherTabs(tabId);
  chrome.storage.local.get(["CloudyReader_ActiveManifest"], (res) => {
    if (res && res.CloudyReader_ActiveManifest) {
      safeSendMessage(tabId, {
        action: "applyState",
        state: res.CloudyReader_ActiveManifest,
      });
    }
  });
});

chrome.runtime.onMessage.addListener((payload, sender, sendResponse) => {
  if (!sender || sender.id !== chrome.runtime.id) return false;
  if (
    payload &&
    payload.action === "claim-audio-lease" &&
    sender.tab &&
    typeof sender.tab.id === "number"
  ) {
    activeAudioTabId = sender.tab.id;
    stopAudioOnOtherTabs(sender.tab.id);
    if (sendResponse) sendResponse({ allowed: true });
    return false;
  }
  if (
    payload &&
    payload.action === "query-audio-lease" &&
    sender.tab &&
    typeof sender.tab.id === "number"
  ) {
    const allowed =
      activeAudioTabId === null || activeAudioTabId === sender.tab.id;
    if (sendResponse) sendResponse({ allowed });
    return false;
  }
  return false;
});
