const viewer = document.querySelector("#viewer");
const atlas = document.querySelector("#machine-intimacy");
const images = [];
let current = 0;
const number = (value) => String(value).padStart(2, "0");

function renderSide(side, files) {
  const grid = document.querySelector("#" + side + " .works");
  files.forEach((path, i) => {
    const index = images.length;
    const button = document.createElement("button");
    const image = new Image();
    const label = side + " / " + number(i + 1);
    image.alt = label;
    image.decoding = "async";
    image.src =
      "images/static/" + path.split("/").map(encodeURIComponent).join("/");
    images.push(image);
    button.append(image);
    button.setAttribute("aria-haspopup", "dialog");
    button.addEventListener("click", () => display(index));
    grid.append(button);
  });
}

function display(index) {
  current = (index + images.length) % images.length;
  const image = images[current];
  const large = viewer.querySelector("img");
  large.alt = image.alt;
  large.src = image.src;
  document.querySelector("#caption").textContent = image.alt;
  if (!viewer.open) viewer.showModal();
}

renderSide("digital", digital);
renderSide("physical", physical);
document.querySelector("#total").textContent =
  number(digital.length) +
  " digital  /  " +
  number(physical.length) +
  " physical";

document.querySelector("#previous").onclick = () => display(current - 1);
document.querySelector("#next").onclick = () => display(current + 1);
viewer.onkeydown = (event) => {
  if (event.key === "ArrowLeft") display(current - 1);
  if (event.key === "ArrowRight") display(current + 1);
};

document.querySelector("#atlas").onclick = () => atlas.showModal();
if (location.hash === "#machine-intimacy") atlas.showModal();
window.addEventListener("hashchange", () => {
  if (location.hash === "#machine-intimacy" && !atlas.open) atlas.showModal();
});
