// Collez ici l'URL /exec de votre application Web Apps Script
const API = "https://script.google.com/macros/s/AKfycbzOD4VODPAZ2RifjhuqDvZbSXi-xjfvA8hgxqnPRJtYZPFeJdFddcWWP0g-wLQkZxVi/exec";

const $ = s => document.querySelector(s);
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
async function lire(cle) {
  const r = await fetch(API + "?cle=" + cle, { cache: "no-store" });
  return r.json();
}
async function envoyer(corps) {
  // corps envoyé en texte : évite le blocage CORS avec Apps Script
  const r = await fetch(API, { method: "POST", body: JSON.stringify(corps) });
  const j = await r.json();
  if (j.erreur) throw new Error(j.erreur);
  return j;
}
function alerte(t) { const e = $("#etat"); e.textContent = t; e.hidden = !t; }
if (!API) addEventListener("load", () => alerte("Renseignez l'adresse API dans config.js."));
