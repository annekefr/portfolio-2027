const projects = document.querySelectorAll(".track button");
const coding = document.querySelector("#code");

function openProject(button) {
  const popup = document.getElementById(button.getAttribute("aria-controls"));
  const player = popup.querySelector("[data-src]");
  if (player) player.src = player.dataset.src;
  popup.showModal();
  popup.scrollTop = 0;
}

for (const button of projects) {
  button.addEventListener("click", () => openProject(button));
}

for (const popup of document.querySelectorAll("dialog")) {
  const player = popup.querySelector("[data-src]");
  const local = popup.querySelector("video");
  if (local)
    local.onerror = () => {
      if (popup.open) popup.querySelector(".missing").hidden = false;
    };
  popup.addEventListener("close", () => {
    if (player) player.removeAttribute("src");
    if (local) {
      local.load();
      popup.querySelector(".missing").hidden = true;
    }
    if (location.hash === "#" + popup.id)
      history.replaceState(null, "", location.pathname);
  });
  popup.addEventListener("click", (event) => {
    if (event.target === popup && !popup.matches(":hover")) popup.close();
  });
}

// Open work linked from the homepage.
function followLink() {
  const id = location.hash.slice(1);
  if (!id) return;
  const button = Array.from(projects).find(
    (item) => item.getAttribute("aria-controls") === id,
  );
  if (button) {
    button.scrollIntoView({ block: "nearest", inline: "center" });
    button.focus();
    openProject(button);
  } else if (coding && (id === "code" || coding.contains(document.getElementById(id)))) {
    coding.open = true;
    document.getElementById(id).scrollIntoView();
  }
}
window.addEventListener("hashchange", followLink);
followLink();

// Mirror only the cover artwork. Keep titles and video players upright.
for (const cover of document.querySelectorAll(
  '[aria-label="Temporal timeline"] .frame img:only-child',
)) {
  const reflection = cover.cloneNode(false);
  reflection.alt = "";
  reflection.setAttribute("aria-hidden", "true");
  cover.after(reflection);
}
