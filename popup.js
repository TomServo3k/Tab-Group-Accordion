const toggle = document.getElementById("enabledToggle");
const suspendBtn = document.getElementById("suspendBtn");
const suspendHint = document.getElementById("suspendHint");

function renderSuspend(active) {
  suspendBtn.classList.toggle("active", active);
  suspendBtn.textContent = active ? "Cancel skip" : "Skip next collapse";
  suspendHint.textContent = active ? "Next expand won't collapse others." : "";
}

chrome.storage.local.get(["enabled", "suspendOnce"], (result) => {
  toggle.checked = result.enabled !== false;
  renderSuspend(result.suspendOnce === true);
});

toggle.addEventListener("change", () => {
  chrome.storage.local.set({ enabled: toggle.checked });
});

// About panel
const aboutBtn = document.getElementById("aboutBtn");
const aboutPanel = document.getElementById("aboutPanel");
document.getElementById("aboutVersion").textContent = `v${chrome.runtime.getManifest().version}`;
const GITHUB_URL = "https://github.com/YOUR_USERNAME/TabGroupAccordion"; // update after creating repo
document.getElementById("githubLink").href = GITHUB_URL;
document.getElementById("githubLink").textContent = "GitHub Repository";
document.getElementById("licenseLink").href = GITHUB_URL + "/blob/main/LICENSE";

aboutBtn.addEventListener("click", () => {
  const hidden = aboutPanel.classList.toggle("hidden");
  aboutBtn.textContent = hidden ? "About" : "Hide About";
});

const groupOtherBtn = document.getElementById("groupOtherBtn");
const groupOtherHint = document.getElementById("groupOtherHint");

groupOtherBtn.addEventListener("click", async () => {
  const [currentWindow] = await chrome.windows.getAll({ populate: false }).then(
    () => chrome.windows.getCurrent()
  ).then(w => [w]);

  // Find all ungrouped tabs in the current window
  const ungrouped = await chrome.tabs.query({ windowId: currentWindow.id, groupId: -1 });
  if (ungrouped.length === 0) {
    groupOtherHint.textContent = "No ungrouped tabs found.";
    return;
  }

  // Check if an "Other" group already exists in this window
  const allGroups = await chrome.tabGroups.query({ windowId: currentWindow.id, title: "Other" });
  const existingGroup = allGroups[0];

  const tabIds = ungrouped.map(t => t.id);
  const groupId = await chrome.tabs.group({
    tabIds,
    ...(existingGroup ? { groupId: existingGroup.id } : {})
  });

  await chrome.tabGroups.update(groupId, { title: "Other", color: "grey", collapsed: true });
  await chrome.tabGroups.move(groupId, { index: -1 });
  groupOtherHint.textContent = `${ungrouped.length} tab${ungrouped.length > 1 ? "s" : ""} grouped.`;
});

suspendBtn.addEventListener("click", () => {
  const nowActive = !suspendBtn.classList.contains("active");
  chrome.storage.local.set({ suspendOnce: nowActive });
  chrome.action.setBadgeText({ text: nowActive ? "OFF" : "" });
  chrome.action.setBadgeBackgroundColor({ color: "#f38ba8" });
  renderSuspend(nowActive);
});
