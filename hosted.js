// Positions are center x, center y and width, as percentages of the map.
const works = [
  {
    title: "Everything, Anywhere, Before",
    file: "../temporal/temporal-covers/E-E-B-cover.png",
    position: [43, 68, 14],
    gallery: "everything-anywhere-before",
  },
  {
    title: "Digital Tarot",
    date: "2024",
    file: "web-cover/digital-tarot-cover.png",
    link: "",
    position: [11, 40, 11],
    description:
      "The Chariot pairs a rider on a white horse with a short reading about momentum and the fear of falling behind.",
  },
  {
    title: "Memory, In Flux",
    date :"2026",
    file: "web-cover/memory-cover.png",
    link: "",
    position: [29, 19, 18],
    description:
      "Dated photographs form a scrolling journal. A portrait, a handwritten message and a tangle of color become markers of time.",
  },
  {
    title: "The Untraceble Archive",
    date : "2023",
    file: "Untraceble_Archive.jpg",
    position: [25, 66, 16],
    description:
      "Every visitor leaves a trace. Mouse movements, clicks and time spent looking at a photograph alter the image the next person sees.",
  },
  {
    title: "Can the Machine Love Us Back?",
    date: "2026",
    file: "web-cover/machine-desire-cover.png",
    link: "",
    position: [49, 39, 20],
    description:
      "A Body without Organs brings fragments of anatomy and digital interfaces together to ask what it would mean for a machine to return our affection.",
  },
  {
    title: "Imaginations of Gynotechnics",
    date: "2026",
    file: "web-cover/gyno-technics-coverf.png",
    link: "https://annekefr.github.io/gynotechnics/",
    position: [70, 17, 20],
    description:
      "A Series of three speculative objects designed for the future of women's healthcare. Situated in current experimental research, the project includes two physical artifacts and one 3D model.",
  },
  {
    title: "Machine (Untitled)",
    date:"2025",
    file: "machine.png",
    position: [66, 65, 17],
    description:
      "A speaker sits behind a grid of red, blue and yellow squares. Three red buttons rise through the transparent enclosure.",
  },
  {
    title: "Data Visualization",
    file: "web-cover/data-vis-cover.png",
    date: "2026",
    link: "",
    position: [89, 39, 14],
    description:
      "Overlapping radar charts compare artworks by auction house, estimated and selling prices, and dates of creation and purchase.",
  },
  {
    title: "Arduino in Progress",
    date:"2025",
    file: "arduinoProgres.jpeg",
    position: [85, 69, 10],
    description:
      "A work-in-progress photograph from the prototyping stage of an Arduino project.",
  },
];

const viewer = document.querySelector("#viewer");
const projectLink = document.createElement("a");
projectLink.textContent = "Visit project ↗";
projectLink.target = "_blank";
projectLink.rel = "noopener noreferrer";
projectLink.style.marginTop = "1em";
viewer.append(projectLink);

function showWork(work) {
  if (work.gallery) {
    const gallery = document.getElementById(work.gallery);
    gallery.showModal();
    gallery.scrollTop = 0;
    return;
  }

  viewer.querySelector("h2").textContent = work.title;
  viewer.querySelector("img").src = "images/hosted/" + work.file;
  viewer.querySelector("p").textContent = work.description;
  const url = work.link?.trim();
  if (url) {
    projectLink.href = url;
    projectLink.style.display = "inline-block";
  } else {
    projectLink.removeAttribute("href");
    projectLink.style.display = "none";
  }

  viewer.showModal();
}

for (const work of works) {
  const button = document.createElement("button");
  button.type = "button";
  button.setAttribute("aria-haspopup", "dialog");
  const [x, y, width] = work.position;
  button.style.cssText = `--x:${x}%; --y:${y}%; --width:${width}%`;
  const photo = new Image();
  photo.src = "images/hosted/" + work.file;
  photo.alt = "";
  const caption = document.createElement("span");
  caption.textContent = work.title;
  button.append(photo, caption);
  button.addEventListener("click", () => showWork(work));
  document.querySelector("#works").append(button);
}

viewer.addEventListener("click", (event) => {
  if (event.target !== viewer) return;
  const bounds = viewer.getBoundingClientRect();
  if (
    event.clientX < bounds.left ||
    event.clientX > bounds.right ||
    event.clientY < bounds.top ||
    event.clientY > bounds.bottom
  ) viewer.close();
});
function openLinkedWork() {
  const work = works.find((item) => item.gallery && location.hash === "#" + item.gallery);
  if (work) return showWork(work);

  if (location.hash === "#the-unreliable-archive")
    showWork(works.find((work) => work.file === "Untraceble_Archive.jpg"));
}
window.addEventListener("hashchange", openLinkedWork);
openLinkedWork();

const installation = document.getElementById("everything-anywhere-before");
installation.addEventListener("close", () => {
  if (location.hash === "#" + installation.id) {
    history.replaceState(null, "", location.pathname + location.search);
  }
});
