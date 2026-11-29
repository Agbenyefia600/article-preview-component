// Article preview: toggles the share panel.
// On mobile it replaces the author footer; on desktop it appears as a tooltip.

const shareBtn = document.getElementById("shareBtn");
const sharePanel = document.getElementById("sharePanel");
const footer = shareBtn.closest(".card__footer");

function setOpen(open) {
  sharePanel.classList.toggle("is-open", open);
  shareBtn.classList.toggle("is-active", open);
  footer.classList.toggle("is-sharing", open);
  shareBtn.setAttribute("aria-expanded", String(open));
  sharePanel.setAttribute("aria-hidden", String(!open));
}

function isOpen() {
  return sharePanel.classList.contains("is-open");
}

shareBtn.addEventListener("click", (event) => {
  event.stopPropagation();
  setOpen(!isOpen());
});

// Keep clicks inside the panel from closing it
sharePanel.addEventListener("click", (event) => {
  event.stopPropagation();
});

// Close when clicking anywhere else
document.addEventListener("click", () => {
  if (isOpen()) setOpen(false);
});

// Close with Escape and return focus to the button
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && isOpen()) {
    setOpen(false);
    shareBtn.focus();
  }
});

// Placeholder share links: open real share URLs for the current page
const shareTargets = {
  "Share on Facebook": (url) => `https://www.facebook.com/sharer/sharer.php?u=${url}`,
  "Share on Twitter": (url, text) => `https://twitter.com/intent/tweet?url=${url}&text=${text}`,
  "Share on Pinterest": (url, text) => `https://pinterest.com/pin/create/button/?url=${url}&description=${text}`,
};

document.querySelectorAll(".share__link").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    const build = shareTargets[link.getAttribute("aria-label")];
    if (!build) return;
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent(document.querySelector(".card__title").textContent.trim());
    window.open(build(url, text), "_blank", "noopener,noreferrer,width=600,height=500");
  });
});
