// ===== APNI DETAILS YAHAN BADLEN =====
const INFO = {
  whatsapp: "923264870240",            // country code ke sath, bina + ke
  phone: "0326-4870240",
  email: "mhamzamalik82@gmail.com",
  facebook: "https://facebook.com/",
  instagram: "https://instagram.com/",
  behance: "https://behance.net/",
  linkedin: "https://linkedin.com/"
};
// ======================================

const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);

$$("[data-phone]").forEach(e => e.textContent = INFO.phone);
$$("[data-email]").forEach(e => e.textContent = INFO.email);
$$("[data-wa]").forEach(e => { e.href = "https://wa.me/" + INFO.whatsapp; e.target = "_blank"; });
$$("[data-s]").forEach(e => { e.href = INFO[e.dataset.s]; e.target = "_blank"; e.rel = "noopener"; });
$("#year").textContent = new Date().getFullYear();

$("#menu").onclick = () => $("#menu").setAttribute("aria-expanded", $("#links").classList.toggle("open"));
$$("#links a").forEach(a => a.onclick = () => $("#links").classList.remove("open"));
$("#theme").onclick = () => document.documentElement.classList.toggle("light");

// Typing effect
const words = ["Graphic Designer", "Logo Designer", "Brand Designer", "Freelancer"];
let w = 0, c = 0, del = false;
(function type() {
  c += del ? -1 : 1;
  $("#typed").textContent = words[w].slice(0, c);
  let t = del ? 50 : 100;
  if (!del && c === words[w].length) { del = true; t = 1500; }
  else if (del && c === 0) { del = false; w = (w + 1) % words.length; }
  setTimeout(type, t);
})();

// Skill bars
$$(".skill").forEach(s => {
  s.querySelector("p").insertAdjacentHTML("beforeend", `<span>${s.dataset.v}%</span>`);
  s.insertAdjacentHTML("beforeend", '<div class="bar"><i></i></div>');
});

// Scroll animation
document.documentElement.classList.add("js");
const io = new IntersectionObserver(list => list.forEach(x => {
  if (!x.isIntersecting) return;
  x.target.classList.add("show");
  x.target.querySelectorAll(".skill").forEach(s => s.querySelector("i").style.width = s.dataset.v + "%");
  io.unobserve(x.target);
}), { threshold: 0.05 });
$$("section:not(.hero)").forEach(s => io.observe(s));

// Portfolio filter + popup
$$(".filters button").forEach(b => b.onclick = () => {
  $$(".filters button").forEach(x => x.classList.toggle("on", x === b));
  $$("#grid figure").forEach(f => f.hidden = b.dataset.f !== "all" && f.dataset.c !== b.dataset.f);
});
$$("#grid figure").forEach(f => f.onclick = () => {
  $("#box img").src = f.querySelector("img").src;
  $("#box img").alt = f.querySelector("img").alt;
  $("#box").showModal();
});
$("#box button").onclick = () => $("#box").close();

// Customer order form -> WhatsApp
$("#orderForm").onsubmit = e => {
  e.preventDefault();
  const d = new FormData(e.target);
  const msg = [
    "NEW CUSTOMER ORDER",
    "Order Type: " + d.get("type"),
    "Length: " + d.get("length") + " feet",
    "Width: " + d.get("width") + " feet",
    "Customer Name: " + d.get("name"),
    "Phone Number: " + d.get("phone"),
    "Additional Details: " + (d.get("notes") || "None")
  ].join("\\n");
  window.open("https://wa.me/" + INFO.whatsapp + "?text=" + encodeURIComponent(msg), "_blank");
};

// Contact form -> WhatsApp
$("#form").onsubmit = e => {
  e.preventDefault();
  const d = new FormData(e.target);
  const msg = `Name: ${d.get("n")}\nSubject: ${d.get("s")}\n\n${d.get("m")}`;
  window.open(`https://wa.me/${INFO.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank");
};
