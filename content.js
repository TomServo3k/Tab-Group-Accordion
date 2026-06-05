// Tracks Shift key state so the background worker can read it from storage.
document.addEventListener("keydown", (e) => {
  if (e.key === "Shift") chrome.storage.local.set({ shiftHeld: true });
});
document.addEventListener("keyup", (e) => {
  if (e.key === "Shift") chrome.storage.local.set({ shiftHeld: false });
});
// Clear on focus loss so a missed keyup doesn't leave shift stuck.
window.addEventListener("blur", () => {
  chrome.storage.local.set({ shiftHeld: false });
});
