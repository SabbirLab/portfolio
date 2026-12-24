"use strict";
const savedContent = JSON.parse(document.getElementById('portfolio-data').textContent);
if (savedContent.certificates) window.CERTIFICATES = savedContent.certificates;
function uploadedPDF(data) {
  const bytes=Uint8Array.from(atob(data.split(',')[1]),c=>c.charCodeAt(0));
  return URL.createObjectURL(new Blob([bytes],{type:'application/pdf'}));
}
if (savedContent.cv) {
  const cvURL = uploadedPDF(savedContent.cv);
  document.querySelectorAll('a[href="assets/sahmed_CV.pdf"]').forEach(a=>{
    a.href=cvURL;
    if(a.hasAttribute('download')) a.download='CV.pdf';
  });
}
const select = (selector) => document.querySelector(selector);
const nav = select("#nav"),
  menu = select("#menu"),
  theme = select("#theme");
const root = document.documentElement;
function setMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  menu.textContent = open ? "Close" : "Menu";
  nav.classList.toggle("open", open);
}
menu.hidden = false;
select(".bar").classList.add("enhanced");
menu.onclick = () => setMenu(!nav.classList.contains("open"));
document.addEventListener("click", (event) => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    setMenu(false);
    menu.focus();
  }
});
function setTheme(light) {
  root.dataset.theme = light ? "light" : "dark";
  theme.textContent = light ? "☾" : "☼";
  theme.setAttribute(
    "aria-label",
    light ? "Switch to dark theme" : "Switch to light theme",
  );
}
setTheme(root.dataset.theme === "light");
theme.hidden = false;
theme.onclick = () => {
  setTheme(root.dataset.theme !== "light");
  try {
    localStorage.setItem("sa-theme", root.dataset.theme);
  } catch {}
};
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const anchor = nav.querySelector('a[href="#' + entry.target.id + '"]');
        if (entry.isIntersecting)
          anchor.setAttribute("aria-current", "location");
        else anchor.removeAttribute("aria-current");
      }
    },
    { rootMargin: "-80px 0px -65% 0px" },
  );
  for (const link of nav.children) observer.observe(select(link.hash));
}
function element(tag, text) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  return node;
}
function filters(toolbar, items, label) {
  const categories = [
    "All",
    ...new Set(items.map((item) => item.dataset.category)),
  ];
  const result = element("output");
  result.setAttribute("aria-live", "polite");
  function filter(category) {
    const search = label === 'projects' && select('#search');
    if (search) search.oninput = () => filter(category);
    const query = search ? search.value.trim().toLowerCase() : '';
    let count = 0;
    for (const item of items) {
      item.hidden = (category !== "All" && item.dataset.category !== category) ||
        !item.textContent.toLowerCase().includes(query);
      if (!item.hidden) count++;
    }
    toolbar
      .querySelectorAll("button")
      .forEach((button) =>
        button.setAttribute(
          "aria-pressed",
          String(button.textContent === category),
        ),
      );
    result.textContent = count + " / " + items.length + " " + label;
  }
  for (const category of categories) {
    const button = element("button", category);
    button.onclick = () => filter(category);
    toolbar.append(button);
  }
  toolbar.append(result);
  toolbar.hidden = false;
  filter("All");
}
filters(
  select("#filters"),
  Array.from(document.querySelectorAll(".project")),
  "projects",
);
const dialog = select("dialog");
function preview(path, title) {
  if(path.startsWith('data:application/pdf;base64,')) {
    window.open(uploadedPDF(path),'_blank','noopener');
    return;
  }
  if (!dialog.showModal || /\.pdf$/i.test(path)) {
    window.open(path, "_blank", "noopener");
    return;
  }
  select("#preview-title").textContent = title;
  select("dialog img").src = path;
  select("dialog img").alt = title;
  select("#original").href = path;
  dialog.showModal();
}
document.querySelectorAll(".media img").forEach((image) => {
  const zoom = element("button", "⤢");
  zoom.className = "zoom";
  zoom.setAttribute("aria-label", "Enlarge " + image.alt);
  zoom.onclick = () => preview(image.getAttribute("src"), image.alt);
  const card = image.closest(".project");
  card.append(zoom);
  card.querySelector(".info small").prepend(image.nextElementSibling);
});
function credential(entry) {
  const card = element("article");
  card.className = "credential";
  card.dataset.category = entry.category || "Other";
  const description = element("div");
  description.append(
    element("small", (entry.date || "").replace(/, */, " ")),
    element("h3", entry.title),
    element("p", entry.issuer),
  );
  card.append(description);
  if (entry.upload || entry.file && !/[\\/]/.test(entry.file)) {
    const button = element("button", "Preview");
    button.className = "outline";
    button.setAttribute("aria-label", "Preview " + entry.title);
    button.onclick = () =>
      preview(
        entry.upload || "assets/certificates/" + encodeURIComponent(entry.file),
        entry.title,
      );
    card.append(button);
  }
  if (/^https:\/\//i.test(entry.link)) {
    const link = element("a", "Issuer");
    link.href = entry.link;
    link.target = "_blank";
    link.rel = "noopener";
    card.append(link);
  }
  return card;
}
if (savedContent.certificates?.length === 0) select('#credentials').textContent='No certificates listed.';
if (window.CERTIFICATES?.length) {
  const cards = window.CERTIFICATES.map(credential);
  select("#credentials").replaceChildren(...cards);
  filters(select("#cert-filters"), cards, "certificates");
}
const copyButton = select("#copy");
if (navigator.clipboard?.writeText) {
  copyButton.hidden = false;
  copyButton.onclick = async () => {
    const address = select('a[href^="mailto:"]').getAttribute("href").slice(7);
    try {
      await navigator.clipboard.writeText(address);
      select("#feedback").textContent = "Email address copied.";
    } catch {
      select("#feedback").textContent =
        "Copy this address manually: " + address;
    }
  };
}
