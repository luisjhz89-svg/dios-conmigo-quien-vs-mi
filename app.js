/* Dios conmigo, ¿quién vs mí? — lógica del MVP (sin backend real).
 *
 * MEMBRESÍA (demo local):
 * - La primera vez que se abre la app empieza una prueba gratis de 7 días.
 * - El estado vive en localStorage de este navegador (claves "dcm_*").
 * - Al terminar la prueba, el contenido se bloquea y aparece la pantalla de pago.
 * - "Activar suscripción (demo)" SIMULA la aprobación de PayPal. NO cobra nada.
 *   Es solo para probar el flujo. El cobro real requiere el backend descrito
 *   en paypal-setup.md.
 *
 * PAYPAL — CONFIGURACIÓN PENDIENTE (no hay credenciales reales aquí):
 * - Los valores de PAYPAL_CONFIG son marcadores. No inventar client-id ni
 *   plan-id: Luis debe crearlos en su cuenta PayPal Business (ver paypal-setup.md)
 *   y pegarlos aquí. Mientras estén vacíos, la app muestra el aviso de
 *   "Configuración pendiente" en lugar de los botones reales de PayPal.
 */
const TRIAL_DAYS = 7;

const PAYPAL_CONFIG = {
  // TODO (Luis): pegar aquí el Client ID de la app de PayPal (sandbox primero).
  // Se crea en https://developer.paypal.com/ > My Apps & Credentials.
  // NO escribir aquí contraseñas ni secrets.
  clientId: "",            // ejemplo de formato real: "AeA1... (no inventar uno)"
  // TODO (Luis): pegar aquí los Plan ID de cada suscripción, creados en
  // PayPal Business > Recurring Payments / Subscriptions, en modo sandbox
  // primero y luego en producción. Un plan por precio.
  planIds: {
    usuarioMensual: "",   // $1 USD/mes — plan de suscripción de usuario
    usuarioAnual: "",     // $10 USD/año — opcional
    iglesia100: "",       // $9.99 USD/mes — iglesia hasta 100 personas
    iglesia350: "",       // $19.99 USD/mes — iglesia 101-350 personas
  },
  environment: "sandbox", // "sandbox" para pruebas, "live" solo en producción
};

const $ = (id) => document.getElementById(id);
const today = () => new Date().toISOString().slice(0, 10);

function getTrialStart() {
  let start = localStorage.getItem("dcm_trial_start");
  if (!start) {
    start = today();
    localStorage.setItem("dcm_trial_start", start);
  }
  return start;
}
function trialDaysLeft() {
  const start = new Date(getTrialStart() + "T00:00:00");
  const end = new Date(start);
  end.setDate(end.getDate() + TRIAL_DAYS);
  return Math.ceil((end - new Date()) / 86400000);
}
function isSubscribed() {
  return localStorage.getItem("dcm_subscribed") === "1";
}
function hasAccess() {
  return isSubscribed() || trialDaysLeft() > 0;
}
function saveHistory(entry) {
  const h = JSON.parse(localStorage.getItem("dcm_history") || "[]");
  h.unshift(entry);
  localStorage.setItem("dcm_history", JSON.stringify(h.slice(0, 50)));
}
function loadHistory() {
  return JSON.parse(localStorage.getItem("dcm_history") || "[]");
}

let selectedEmotion = null;

function renderStatus() {
  const el = $("trial-status");
  if (isSubscribed()) {
    el.innerHTML = '<span class="badge active">Suscripción activa</span><p class="muted">Gracias por tu suscripción. Tienes acceso completo.</p>';
  } else {
    const left = trialDaysLeft();
    if (left > 0) {
      el.innerHTML = `<span class="badge">Prueba gratis: quedan ${left} de ${TRIAL_DAYS} días</span>
        <p class="muted">Tu prueba empezó el ${getTrialStart()}. Después del día ${TRIAL_DAYS}, necesitarás una suscripción para seguir recibiendo versículos.</p>`;
    } else {
      el.innerHTML = `<span class="badge expired">Prueba gratis terminada</span>
        <p class="muted">Tu prueba de ${TRIAL_DAYS} días terminó. Activa una suscripción para seguir.</p>`;
    }
  }
  // Botón de demostración para probar el bloqueo (solo MVP, quitar en producción).
  $("demo-expire").classList.toggle("hidden", isSubscribed() || trialDaysLeft() <= 0);
}

function renderEmotions() {
  const box = $("emotions");
  box.innerHTML = "";
  for (const [key, data] of Object.entries(VERSES)) {
    const b = document.createElement("button");
    b.className = "emotion" + (selectedEmotion === key ? " selected" : "");
    b.textContent = data.label;
    b.onclick = () => { selectedEmotion = key; renderEmotions(); };
    box.appendChild(b);
  }
}

function renderHistory() {
  const box = $("history-list");
  const h = loadHistory();
  if (!h.length) {
    box.innerHTML = '<p class="muted">Aún no hay versículos guardados. Escribe cómo te sientes y recibe el primero.</p>';
    return;
  }
  box.innerHTML = h.map((e) => `
    <div class="history-item">
      <div class="verse">“${e.text}”</div>
      <div class="verse-ref">${e.ref}</div>
      <small>${e.date} · ${e.emotion} · Tú escribiste: “${e.feeling}”</small>
    </div>`).join("");
}

function showVerse(verse, emotionKey, feeling) {
  $("verse-result").classList.remove("hidden");
  $("verse-text").textContent = "“" + verse.text + "”";
  $("verse-ref").textContent = verse.ref;
  $("verse-emotion").textContent = "Para tu momento de " + VERSES[emotionKey].label.toLowerCase();
  saveHistory({ text: verse.text, ref: verse.ref, emotion: VERSES[emotionKey].label, feeling, date: today() });
  renderHistory();
}

function onAsk() {
  if (!hasAccess()) { showTab("membresia"); return; }
  const feeling = $("feeling").value.trim();
  if (feeling.length < 3) {
    $("verse-result").classList.remove("hidden");
    $("verse-text").textContent = "Cuéntame un poco más cómo te sientes, con una frase, para poder acompañarte con un versículo.";
    $("verse-ref").textContent = "";
    $("verse-emotion").textContent = "";
    return;
  }
  const key = selectedEmotion || detectEmotion(feeling);
  if (!key) {
    $("verse-result").classList.remove("hidden");
    $("verse-text").textContent = "No detecté una emoción clara en lo que escribiste. Elige una de las emociones de arriba y vuelve a intentarlo.";
    $("verse-ref").textContent = "";
    $("verse-emotion").textContent = "";
    return;
  }
  const list = VERSES[key].verses;
  // Rota los versículos según el historial, para no repetir siempre el mismo.
  const used = loadHistory().filter((e) => e.emotion === VERSES[key].label).length;
  showVerse(list[used % list.length], key, feeling);
}

function showTab(name) {
  document.querySelectorAll("nav.tabs button").forEach((b) =>
    b.classList.toggle("active", b.dataset.tab === name));
  $("tab-inicio").classList.toggle("hidden", name !== "inicio");
  $("tab-membresia").classList.toggle("hidden", name !== "membresia");
  if (name === "membresia") renderPaypalBox();
}

function renderPaypalBox() {
  const box = $("paypal-box");
  const configured = PAYPAL_CONFIG.clientId && PAYPAL_CONFIG.planIds.usuarioMensual;
  if (configured) {
    // Con credenciales reales, aquí se cargaría el SDK de PayPal y se
    // renderizarían los botones de suscripción con paypal.Buttons().
    // Ver paypal-setup.md para el flujo completo.
    box.innerHTML = `<p><strong>PayPal configurado (${PAYPAL_CONFIG.environment}).</strong></p>
      <p class="muted">Los botones de suscripción de PayPal se cargan aquí con el Client ID configurado. El cobro real y la verificación de la suscripción deben hacerse en el backend (ver paypal-setup.md).</p>
      <div id="paypal-button-container"></div>`;
  } else {
    box.innerHTML = `<p><strong>Configuración de PayPal pendiente.</strong></p>
      <p class="muted">Todavía no hay Client ID ni Plan ID de PayPal en este MVP. Para cobrar de verdad, Luis debe crear su cuenta PayPal Business, crear los planes de suscripción y pegar las claves en <code>app.js</code> (PAYPAL_CONFIG). Instrucciones en <code>paypal-setup.md</code>.</p>
      <p class="muted">Mientras tanto puedes probar el flujo con el botón de demostración de abajo. No cobra nada.</p>`;
  }
}

// --- Acciones (demo) ---
$("ask-btn").onclick = onAsk;
$("demo-expire").onclick = () => {
  // Simula el fin de la prueba: mueve el inicio 8 días atrás.
  const d = new Date();
  d.setDate(d.getDate() - (TRIAL_DAYS + 1));
  localStorage.setItem("dcm_trial_start", d.toISOString().slice(0, 10));
  renderStatus();
  showTab("membresia");
};
$("demo-subscribe").onclick = () => {
  // DEMO: simula que PayPal aprobó la suscripción. NO cobra nada.
  localStorage.setItem("dcm_subscribed", "1");
  renderStatus();
  showTab("inicio");
  alert("Suscripción de demostración activada. En la versión real, este paso lo confirma PayPal y el backend.");
};
$("demo-reset").onclick = () => {
  localStorage.removeItem("dcm_subscribed");
  localStorage.removeItem("dcm_trial_start");
  localStorage.removeItem("dcm_history");
  selectedEmotion = null;
  renderStatus(); renderEmotions(); renderHistory();
  $("verse-result").classList.add("hidden");
  $("feeling").value = "";
};

document.querySelectorAll("nav.tabs button").forEach((b) =>
  b.addEventListener("click", () => showTab(b.dataset.tab)));

renderStatus();
renderEmotions();
renderHistory();
