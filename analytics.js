// Optional same-origin endpoint accepting JSON POSTs. Leave empty for local counters only.
const analyticsEndpoint = "";
function countEvent(event) {
  const page = location.pathname.split("/").pop().replace(/\.html$/, "") || "index";
  const key = "portfolio:" + page + ":" + event;
  try {
    localStorage.setItem(key, String(1 + Number(localStorage.getItem(key) || 0)));
  } catch {}
  if (analyticsEndpoint && navigator.doNotTrack !== "1" && !navigator.globalPrivacyControl)
    navigator.sendBeacon(analyticsEndpoint, new Blob([JSON.stringify({page,event})],{type:"application/json"}));
}
countEvent("view");
document.addEventListener("click", e => {
  const a = e.target.closest("a");
  if (!a) return;
  if (a.hasAttribute("download")) countEvent("resume");
  else if (a.protocol === "mailto:" || a.hostname === "mail.google.com") countEvent("email");
  else if (a.closest("#work")) countEvent("project");
});
