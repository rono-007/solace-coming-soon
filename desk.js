// Expand the selected preview before the browser scrolls to its fragment.
function expandPreview(hash) {
  const section = document.getElementById(hash.slice(1));
  if (section instanceof HTMLDetailsElement) section.open = true;
}

document.querySelector(".finder").addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (link && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
    expandPreview(link.hash);
  }
});

window.addEventListener("hashchange", () => expandPreview(location.hash));
expandPreview(location.hash);
