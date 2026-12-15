const spreads = Array.from(document.querySelectorAll(".spread"));
const links = Array.from(document.querySelectorAll(".chapters a"));

function showSpread(id) {
  const active = spreads.find((spread) => "#" + spread.id === id) || spreads[0];
  for (const spread of spreads) spread.hidden = spread !== active;
  for (const link of links) {
    link.setAttribute("aria-current", String(link.hash === "#" + active.id));
  }
}

for (const link of links) {
  link.setAttribute("aria-controls", link.hash.slice(1));
  link.addEventListener("click", (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (location.hash !== link.hash) history.pushState(null, "", link.hash);
    showSpread(link.hash);
  });
}
window.addEventListener("popstate", () => showSpread(location.hash));
window.addEventListener("hashchange", () => showSpread(location.hash));
showSpread(location.hash);
