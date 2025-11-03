// Auto-request permission when extension loads
chrome.runtime.onInstalled.addListener(() => {
  chrome.permissions.request({
    origins: ['*://*.youtube.com/*']
  });
});