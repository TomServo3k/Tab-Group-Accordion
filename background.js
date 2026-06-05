const STATE_KEY = "enabled";

async function isEnabled() {
  const result = await chrome.storage.local.get(STATE_KEY);
  return result[STATE_KEY] !== false;
}

async function consumeSuspendOnce() {
  const result = await chrome.storage.local.get("suspendOnce");
  if (result.suspendOnce) {
    await chrome.storage.local.set({ suspendOnce: false });
    await chrome.action.setBadgeText({ text: "" });
    return true;
  }
  return false;
}

async function collapseOthers(windowId, expandedGroupId) {
  const allGroups = await chrome.tabGroups.query({ windowId });
  for (const group of allGroups) {
    if (group.id !== expandedGroupId && !group.collapsed) {
      chrome.tabGroups.update(group.id, { collapsed: true });
    }
  }
}

chrome.tabs.onActivated.addListener(async ({ tabId, windowId }) => {
  if (!(await isEnabled())) return;
  const tab = await chrome.tabs.get(tabId);
  if (tab.groupId === -1) return;
  if (await consumeSuspendOnce()) return;
  await collapseOthers(windowId, tab.groupId);
});

chrome.tabGroups.onUpdated.addListener(async (group) => {
  if (group.collapsed) return;
  if (!(await isEnabled())) return;
  if (await consumeSuspendOnce()) return;
  await collapseOthers(group.windowId, group.id);
});
