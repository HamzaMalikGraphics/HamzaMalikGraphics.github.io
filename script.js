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

// Payment screenshot preview (static GitHub Pages cannot attach files directly to WhatsApp)\nconst paymentProof = $("#paymentProof");\npaymentProof.addEventListener("change", () => {\n  const file = paymentProof.files[0];\n  const preview = $("#paymentPreview");\n  if (!file) { preview.hidden = true; return; }\n  $("#paymentPreviewImage").src = URL.createObjectURL(file);\n  $("#paymentPreviewName").textContent = file.name;\n  preview.hidden = false;\n});\n\n// Customer order pricing and WhatsApp order form
const ORDER_RATES = {
  "China Flex": { kind: "area", rate: 28, label: "Rs 28 per square foot" },
  "Star Flex": { kind: "area", rate: 55, label: "Rs 55 per square foot" },
  "One Vision": { kind: "area", rate: 95, label: "Rs 95 per square foot" },
  "Vinyl Sticker": { kind: "area", rate: 95, label: "Rs 95 per square foot" },
  "Stickers": { kind: "fixed", label: "Rs 1,500 per 1,000 pieces (visiting-card size)" },
  "Wedding Cards": { kind: "quote", label: "Rate with sample — share a sample to receive a quotation" },
  "Visiting Card": { kind: "options", label: "Shine Visiting Card: Rs 1,500 / 1,000 pcs; UV Cone Gool Visiting Card: Rs 2,500 / 1,000 pcs" },
  "Bill Book": { kind: "fixed", label: "Rs 2,500 per 10 books" },
  "Letter Pad": { kind: "fixed", label: "Rs 2,500 per 5 books (A4 size)" },
  "Single Colour Brochure": { kind: "fixed", label: "Rs 2,500 per 1,000 pcs" }
};
const orderType = $("#orderType");
const orderRate = $("#orderRate");
const orderLength = $("#orderLength");
const orderWidth = $("#orderWidth");
function updateOrderRate() {
  const info = ORDER_RATES[orderType.value];
  const isArea = info?.kind === "area";
  orderLength.required = isArea;
  orderWidth.required = isArea;
  if (!info) {
    orderRate.innerHTML = "<strong>Order Bill / Price Estimate</strong><p>Select an order type to calculate its bill.</p>";
    return;
  }
  if (isArea) {
    const length = Number(orderLength.value);
    const width = Number(orderWidth.value);
    let rows = `<div class="bill-row"><span>Item</span><b>${orderType.value}</b></div>
      <div class="bill-row"><span>Rate</span><b>Rs ${info.rate.toLocaleString("en-PK")} / sq. ft.</b></div>`;
    if (length > 0 && width > 0) {
      const area = length * width;
      const total = area * info.rate;
      rows += `<div class="bill-row"><span>Length</span><b>${length} ft</b></div>
        <div class="bill-row"><span>Width</span><b>${width} ft</b></div>
        <div class="bill-row"><span>Total Area</span><b>${area.toFixed(2)} sq. ft.</b></div>
        <div class="bill-total"><span>Estimated Bill</span><strong>Rs ${total.toLocaleString("en-PK", {maximumFractionDigits:2})}</strong></div>`;
    } else {
      rows += '<p class="bill-hint">Enter length and width above to calculate square feet and your total bill.</p>';
    }
    orderRate.innerHTML = '<strong>YOUR FLEX BILL</strong>' + rows;
  } else {
    orderRate.innerHTML = '<strong>Rate Information</strong><p>' + info.label + '</p>';
  }
}
orderType.addEventListener("change", updateOrderRate);
orderLength.addEventListener("input", updateOrderRate);
orderWidth.addEventListener("input", updateOrderRate);

$("#orderForm").onsubmit = e => {
  e.preventDefault();
  const d = new FormData(e.target);
  const type = d.get("type");
  const info = ORDER_RATES[type];
  const length = Number(d.get("length"));
  const width = Number(d.get("width"));
  if (info?.kind === "area" && (!(length > 0) || !(width > 0))) {
    orderLength.reportValidity();
    orderWidth.reportValidity();
    return;
  }
  const details = [
    "NEW CUSTOMER ORDER",
    "Order Type: " + type,
    "Rate: " + (info?.label || "Please confirm rate"),
    "Length: " + (d.get("length") || "Not specified") + " feet",
    "Width: " + (d.get("width") || "Not specified") + " feet",
    "Total Square Feet: " + (info?.kind === "area" ? (length * width).toFixed(2) + " sq. ft." : "Not applicable"),
    "Estimated Bill: " + (info?.kind === "area" ? "Rs " + (length * width * info.rate).toLocaleString("en-PK") : "As per listed rate / quotation"),
    "Payment Preference: " + d.get("payment"),
    "Upaisa Account / Wallet: 0332-6967635",
    "Customer Name: " + d.get("name"),
    "Phone Number: " + d.get("phone"),
    "Payment Screenshot: " + (paymentProof.files.length ? paymentProof.files[0].name + " selected — PLEASE ATTACH THIS IMAGE IN WHATSAPP BEFORE SENDING" : "Not uploaded"),\n    "Additional Details: " + (d.get("notes") || "None")
  ];
  window.open("https://wa.me/" + INFO.whatsapp + "?text=" + encodeURIComponent(details.join("\n")), "_blank");
};

// Contact form -> WhatsApp
$("#form").onsubmit = e => {
  e.preventDefault();
  const d = new FormData(e.target);
  const msg = `Name: ${d.get("n")}\nSubject: ${d.get("s")}\n\n${d.get("m")}`;
  window.open(`https://wa.me/${INFO.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank");
};
