// main.js — first load: the router only. It keeps the shell on screen and
// loads the views (and, through them, the data, charts and states modules)
// lazily with a literal dynamic import, so the first load stays small.

const app = document.getElementById("app");
const navLinks = Array.from(document.querySelectorAll("nav a"));

function route() {
  const hash = window.location.hash || "#/";
  const path = hash.slice(1) || "/";
  return path.startsWith("/") ? path : "/";
}

async function show() {
  const path = route();
  navLinks.forEach((a) => {
    const href = a.getAttribute("href") || "";
    a.classList.toggle("active", href === "#" + path);
    if (href === "#" + path) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  const views = await import("./views.js");
  app.innerHTML = views.render(path);
  views.bind(path);
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", show);
show();
