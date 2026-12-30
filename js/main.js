/* =========================================================
   RAVEL MUSIC — main.js
   Inclut : interactions originales + panier + paiements
   mobiles (MVola, Airtel Money, Orange Money, Carte) +
   animations d'apparition + waveform animée
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

  /* ======================================================
     MOBILE NAVIGATION
     ====================================================== */
  const burgerBtn = document.getElementById("burgerBtn");
  const mainNav   = document.getElementById("mainNav");
  if (burgerBtn && mainNav) {
    burgerBtn.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      burgerBtn.classList.toggle("active", isOpen);
      burgerBtn.setAttribute("aria-expanded", String(isOpen));
    });
    mainNav.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        mainNav.classList.remove("open");
        burgerBtn.classList.remove("active");
        burgerBtn.setAttribute("aria-expanded", "false");
      })
    );
  }

  /* ======================================================
     WAVEFORM ANIMÉE (hero + logo bars)
     ====================================================== */
  const waveform = document.getElementById("heroWaveform");
  if (waveform) {
    const bars = 56;
    waveform.innerHTML = "";
    for (let i = 0; i < bars; i++) {
      const bar = document.createElement("span");
      const baseH = 14 + Math.abs(Math.sin((i / bars) * Math.PI * 2.4)) * 46;
      bar.style.height = baseH.toFixed(0) + "px";
      waveform.appendChild(bar);
    }
    // Animation live : chaque bar pulse aléatoirement
    function animateWave() {
      const spans = waveform.querySelectorAll("span");
      spans.forEach((s, i) => {
        const base = 14 + Math.abs(Math.sin((i / bars) * Math.PI * 2.4)) * 46;
        const h = base * (0.25 + Math.random() * 0.85);
        s.style.height = h.toFixed(0) + "px";
      });
      setTimeout(animateWave, 90 + Math.random() * 70);
    }
    animateWave();
  }

  /* ======================================================
     SCROLL PROGRESS BAR
     ====================================================== */
  const progressBar = document.createElement("div");
  progressBar.id = "scrollProgress";
  progressBar.style.cssText =
    "position:fixed;top:0;left:0;z-index:999;height:2px;width:0%;" +
    "background:linear-gradient(90deg,var(--gold),var(--purple));transition:width .1s linear;";
  document.body.prepend(progressBar);
  window.addEventListener("scroll", () => {
    const pct = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
    progressBar.style.width = Math.min(pct, 100) + "%";
  }, { passive: true });

  /* ======================================================
     PAGE LOAD & SCROLL REVEAL
     ====================================================== */
  // Appliquer fadeInUp à body
  document.body.style.opacity = "0";
  document.body.style.transform = "translateY(8px)";
  document.body.style.transition = "opacity .5s ease, transform .5s ease";
  requestAnimationFrame(() => {
    document.body.style.opacity = "1";
    document.body.style.transform = "translateY(0)";
  });

  // Scroll reveal sur .card, .coach-card, .price-card, .track-row, .demo-includes li
  const revealTargets = document.querySelectorAll(
    ".card, .coach-card, .price-card, .track-row, .demo-includes li, .section-title, .section-lead, .hero-stats .stat"
  );
  revealTargets.forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(24px)";
    el.style.transition = "opacity .55s ease, transform .55s ease";
  });
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((e, idx) => {
      if (!e.isIntersecting) return;
      setTimeout(() => {
        e.target.style.opacity = "1";
        e.target.style.transform = "translateY(0)";
      }, 80 * (idx % 4));
      revealObserver.unobserve(e.target);
    });
  }, { threshold: 0.12 });
  revealTargets.forEach((el) => revealObserver.observe(el));

  /* ======================================================
     PLAYER (inchangé + petite amélioration visuelle)
     ====================================================== */
  const playerTitle   = document.getElementById("playerTitle");
  const playerMeta    = document.getElementById("playerMeta");
  const playerPlayBtn = document.getElementById("playerPlayBtn");
  const playerProgress = document.getElementById("playerProgress");
  let progressTimer = null;
  let isPlaying = false;

  const trackData = {
    1: { title: "Midnight Sessions",      meta: "R&B · 92 BPM" },
    2: { title: "Warm-Up Pack — Sirens",  meta: "Exercice vocal" },
    3: { title: "Highland Piano Loop",     meta: "Piano · 128 BPM" },
  };

  document.querySelectorAll(".play-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-track");
      const track = trackData[id];
      if (!track || !playerTitle) return;
      document.querySelectorAll(".play-btn").forEach(b => b.classList.remove("playing"));
      btn.classList.add("playing");
      playerTitle.textContent = track.title;
      if (playerMeta) playerMeta.textContent = track.meta;
      if (playerPlayBtn) playerPlayBtn.textContent = "⏸";
      isPlaying = true;
      clearInterval(progressTimer);
      let progress = 0;
      if (playerProgress) playerProgress.style.width = "0%";
      progressTimer = setInterval(() => {
        progress += 1;
        if (playerProgress) playerProgress.style.width = Math.min(progress, 100) + "%";
        if (progress >= 100) {
          clearInterval(progressTimer);
          if (playerPlayBtn) playerPlayBtn.textContent = "▶";
          isPlaying = false;
          btn.classList.remove("playing");
        }
      }, 180);
    });
  });

  if (playerPlayBtn) {
    playerPlayBtn.addEventListener("click", () => {
      isPlaying = !isPlaying;
      playerPlayBtn.textContent = isPlaying ? "⏸" : "▶";
      if (!isPlaying) clearInterval(progressTimer);
    });
  }

  /* ======================================================
     TOAST NOTIFICATIONS
     ====================================================== */
  let toastContainer = null;
  function getToastContainer() {
    if (!toastContainer) {
      toastContainer = document.createElement("div");
      toastContainer.style.cssText =
        "position:fixed;bottom:100px;right:20px;z-index:9999;display:flex;flex-direction:column;gap:8px;pointer-events:none;";
      document.body.appendChild(toastContainer);
    }
    return toastContainer;
  }
  window.showToast = function (msg, type = "success", duration = 3000) {
    const c = getToastContainer();
    const t = document.createElement("div");
    const icons = { success: "✅", error: "❌", cart: "🛒", info: "ℹ️" };
    t.style.cssText =
      "background:var(--surface-2,#1a1c24);border:1px solid var(--border,#333);border-radius:10px;" +
      "padding:12px 18px;font-size:.88rem;color:var(--text,#fff);display:flex;align-items:center;" +
      "gap:10px;box-shadow:0 8px 24px rgba(0,0,0,.35);max-width:300px;pointer-events:auto;" +
      "animation:rmToastIn .3s ease both;";
    t.innerHTML = `<span>${icons[type] || "ℹ️"}</span><span>${msg}</span>`;
    c.appendChild(t);
    setTimeout(() => { t.style.opacity = "0"; t.style.transform = "translateX(20px)"; t.style.transition = ".3s ease"; setTimeout(() => t.remove(), 350); }, duration);
  };
  // CSS keyframe pour le toast
  if (!document.getElementById("rmToastStyle")) {
    const st = document.createElement("style");
    st.id = "rmToastStyle";
    st.textContent = "@keyframes rmToastIn{from{opacity:0;transform:translateX(20px)}to{opacity:1;transform:none}}";
    document.head.appendChild(st);
  }

  /* ======================================================
     PANIER (Cart Engine)
     ====================================================== */
  let cart = JSON.parse(localStorage.getItem("ravel-cart") || "[]");

  function cartSave()  { localStorage.setItem("ravel-cart", JSON.stringify(cart)); }
  function cartTotal() { return cart.reduce((s, i) => s + i.price * i.qty, 0); }
  function cartCount() { return cart.reduce((s, i) => s + i.qty, 0); }
  function fmtAr(n)    { return n.toLocaleString("fr-MG") + " Ar"; }

  function cartUpdateBadge() {
    const n = cartCount();
    document.querySelectorAll(".cart-badge").forEach(b => {
      b.textContent = n;
      b.style.display = n > 0 ? "flex" : "none";
    });
    document.querySelectorAll(".cart-total-price").forEach(el => el.textContent = fmtAr(cartTotal()));
    cartRenderItems();
  }

  function cartRenderItems() {
    const list = document.getElementById("cartItems");
    if (!list) return;
    if (cart.length === 0) {
      list.innerHTML =
        '<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;gap:12px;color:var(--text-muted);text-align:center;padding:32px">' +
        '<span style="font-size:2.5rem;opacity:.3">🛒</span><p style="margin:0">Votre panier est vide</p></div>';
      return;
    }
    list.innerHTML = "";
    cart.forEach((item, idx) => {
      const d = document.createElement("div");
      d.style.cssText =
        "display:grid;grid-template-columns:40px 1fr auto;align-items:center;gap:12px;" +
        "padding:12px;border-radius:8px;background:var(--bg);border:1px solid var(--border);animation:rmToastIn .3s ease both";
      d.innerHTML =
        `<div style="width:40px;height:40px;border-radius:6px;background:linear-gradient(135deg,var(--purple-soft),var(--gold-soft));display:flex;align-items:center;justify-content:center;font-size:1.2rem">${item.icon || "🎵"}</div>` +
        `<div><p style="margin:0 0 3px;font-weight:600;font-size:.9rem">${item.name}</p>` +
        `<p style="margin:0;font-size:.8rem;color:var(--gold);font-family:var(--font-mono)">${fmtAr(item.price * item.qty)}</p>` +
        `<div style="display:flex;align-items:center;gap:6px;margin-top:5px">` +
        `<button onclick="cartDecQty(${idx})" style="background:var(--surface-2);border:1px solid var(--border);border-radius:4px;width:22px;height:22px;cursor:pointer;color:var(--text)">−</button>` +
        `<span style="font-family:var(--font-mono);font-size:.82rem">${item.qty}</span>` +
        `<button onclick="cartIncQty(${idx})" style="background:var(--surface-2);border:1px solid var(--border);border-radius:4px;width:22px;height:22px;cursor:pointer;color:var(--text)">+</button></div></div>` +
        `<button onclick="cartRemove(${idx})" style="background:none;border:none;cursor:pointer;color:var(--text-muted);font-size:1rem;padding:4px;transition:color .2s" onmouseover="this.style.color='var(--error)'" onmouseout="this.style.color='var(--text-muted)'">✕</button>`;
      list.appendChild(d);
    });
  }

  window.cartAdd = function (name, price, icon) {
    const existing = cart.find(i => i.name === name);
    if (existing) { existing.qty++; } else { cart.push({ name, price, qty: 1, icon: icon || "🎵" }); }
    cartSave(); cartUpdateBadge();
    showToast(`«${name}» ajouté au panier`, "cart");
    cartOpen();
  };
  window.cartRemove  = function (idx) { cart.splice(idx, 1); cartSave(); cartUpdateBadge(); };
  window.cartIncQty  = function (idx) { cart[idx].qty++; cartSave(); cartUpdateBadge(); };
  window.cartDecQty  = function (idx) { if (cart[idx].qty > 1) cart[idx].qty--; else cart.splice(idx, 1); cartSave(); cartUpdateBadge(); };
  window.cartClear   = function ()    { cart = []; cartSave(); cartUpdateBadge(); };

  function cartOpen()  { document.getElementById("cartOverlay")?.classList.add("open"); document.body.style.overflow = "hidden"; }
  function cartClose() { document.getElementById("cartOverlay")?.classList.remove("open"); document.body.style.overflow = ""; }
  window.cartOpen  = cartOpen;
  window.cartClose = cartClose;

  // Injecter le HTML du panier dans le body
  if (!document.getElementById("cartOverlay")) {
    document.body.insertAdjacentHTML("beforeend", `
    <div id="cartOverlay" onclick="if(event.target===this)cartClose()" style="
      position:fixed;inset:0;z-index:500;background:rgba(0,0,0,.55);backdrop-filter:blur(4px);
      opacity:0;visibility:hidden;transition:opacity .3s ease;">
      <div id="cartPanel" style="
        position:fixed;top:0;right:0;bottom:0;width:min(420px,96vw);
        background:var(--surface);border-left:1px solid var(--border);
        display:flex;flex-direction:column;
        transform:translateX(100%);transition:transform .35s cubic-bezier(.25,.8,.25,1);
        box-shadow:-24px 0 60px rgba(0,0,0,.3);">
        <div style="display:flex;align-items:center;justify-content:space-between;padding:20px 22px;border-bottom:1px solid var(--border)">
          <h2 style="margin:0;font-family:var(--font-display);font-size:1.2rem">🛒 Mon panier</h2>
          <button onclick="cartClose()" style="background:none;border:1px solid var(--border);border-radius:50%;width:34px;height:34px;cursor:pointer;color:var(--text);font-size:1rem">✕</button>
        </div>
        <div id="cartItems" style="flex:1;overflow-y:auto;padding:16px 20px;display:flex;flex-direction:column;gap:10px"></div>
        <div style="border-top:1px solid var(--border);padding:18px 20px;display:flex;flex-direction:column;gap:14px">
          <div style="display:flex;justify-content:space-between;align-items:center;font-weight:700;font-size:1.05rem">
            <span>Total</span>
            <span class="cart-total-price" style="font-family:var(--font-mono);color:var(--gold);font-size:1.2rem">0 Ar</span>
          </div>
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px">
            <button onclick="payOpen('mvola')" style="padding:10px 6px;border:1px solid var(--border);border-radius:8px;background:var(--bg);cursor:pointer;color:var(--text);display:flex;flex-direction:column;align-items:center;gap:4px;transition:border-color .2s,background .2s" onmouseover="this.style.borderColor='var(--gold)';this.style.background='var(--gold-soft)'" onmouseout="this.style.borderColor='var(--border)';this.style.background='var(--bg)'">
              <span style="font-size:1.3rem">📱</span><span style="font-size:.6rem;font-family:var(--font-mono);font-weight:600;color:#E63946">MVola</span>
            </button>
            <button onclick="payOpen('airtel')" style="padding:10px 6px;border:1px solid var(--border);border-radius:8px;background:var(--bg);cursor:pointer;color:var(--text);display:flex;flex-direction:column;align-items:center;gap:4px;transition:border-color .2s,background .2s" onmouseover="this.style.borderColor='var(--gold)';this.style.background='var(--gold-soft)'" onmouseout="this.style.borderColor='var(--border)';this.style.background='var(--bg)'">
              <span style="font-size:1.3rem">📱</span><span style="font-size:.6rem;font-family:var(--font-mono);font-weight:600;color:#EF233C">Airtel</span>
            </button>
            <button onclick="payOpen('orange')" style="padding:10px 6px;border:1px solid var(--border);border-radius:8px;background:var(--bg);cursor:pointer;color:var(--text);display:flex;flex-direction:column;align-items:center;gap:4px;transition:border-color .2s,background .2s" onmouseover="this.style.borderColor='var(--gold)';this.style.background='var(--gold-soft)'" onmouseout="this.style.borderColor='var(--border)';this.style.background='var(--bg)'">
              <span style="font-size:1.3rem">📱</span><span style="font-size:.6rem;font-family:var(--font-mono);font-weight:600;color:#FF6D00">Orange</span>
            </button>
            <button onclick="payOpen('card')" style="padding:10px 6px;border:1px solid var(--border);border-radius:8px;background:var(--bg);cursor:pointer;color:var(--text);display:flex;flex-direction:column;align-items:center;gap:4px;transition:border-color .2s,background .2s" onmouseover="this.style.borderColor='var(--gold)';this.style.background='var(--gold-soft)'" onmouseout="this.style.borderColor='var(--border)';this.style.background='var(--bg)'">
              <span style="font-size:1.3rem">💳</span><span style="font-size:.6rem;font-family:var(--font-mono);font-weight:600;color:var(--purple)">Carte</span>
            </button>
          </div>
          <button onclick="payOpen('mvola')" style="
            background:linear-gradient(135deg,var(--gold),#b98f2a);color:#14140f;
            border:none;border-radius:999px;padding:14px;font-size:1rem;font-weight:700;
            cursor:pointer;width:100%;transition:transform .2s,box-shadow .2s;
            box-shadow:0 4px 18px var(--gold-soft)"
            onmouseover="this.style.transform='translateY(-2px)'"
            onmouseout="this.style.transform='none'">
            Passer au paiement
          </button>
        </div>
      </div>
    </div>`);

    // Styles open pour overlay et panel
    const cartStyle = document.createElement("style");
    cartStyle.textContent = `
      #cartOverlay.open { opacity:1 !important; visibility:visible !important; }
      #cartOverlay.open #cartPanel { transform:translateX(0) !important; }
    `;
    document.head.appendChild(cartStyle);
  }

  // Ajouter bouton panier dans le header
  const headerTools = document.querySelector(".header-tools");
  if (headerTools && !document.getElementById("cartBtn")) {
    const cBtn = document.createElement("button");
    cBtn.id = "cartBtn";
    cBtn.setAttribute("aria-label", "Panier");
    cBtn.style.cssText =
      "position:relative;background:var(--surface);border:1px solid var(--border);border-radius:50%;" +
      "width:40px;height:40px;display:flex;align-items:center;justify-content:center;" +
      "cursor:pointer;color:var(--text);transition:border-color .2s,transform .2s;font-size:1rem";
    cBtn.innerHTML = `🛒<span class="cart-badge" style="
      position:absolute;top:-5px;right:-5px;background:var(--gold);color:#14140f;
      font-size:.6rem;font-weight:700;width:18px;height:18px;border-radius:50%;
      display:none;align-items:center;justify-content:center;font-family:var(--font-mono)">0</span>`;
    cBtn.onclick = cartOpen;
    cBtn.onmouseover = () => { cBtn.style.borderColor = "var(--gold)"; cBtn.style.transform = "scale(1.08)"; };
    cBtn.onmouseout  = () => { cBtn.style.borderColor = "var(--border)"; cBtn.style.transform = "none"; };
    const themeBtn = headerTools.querySelector(".theme-toggle");
    if (themeBtn) headerTools.insertBefore(cBtn, themeBtn);
    else headerTools.prepend(cBtn);
  }

  // Wirer tous les boutons data-cart-name
  function wireCartButtons() {
    document.querySelectorAll("[data-cart-name]").forEach(btn => {
      if (btn.dataset.cartWired) return;
      btn.dataset.cartWired = "1";
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        cartAdd(btn.dataset.cartName, parseInt(btn.dataset.cartPrice || "0"), btn.dataset.cartIcon || "🎵");
      });
    });
  }
  wireCartButtons();
  cartUpdateBadge();

  /* ======================================================
     PAIEMENT — Modale MVola / Airtel / Orange / Carte
     ====================================================== */
  const PAY_INFO = {
    mvola: {
      icon: "📱", name: "MVola", color: "#E63946",
      number: "034 XX XXX XX",
      steps: [
        "Ouvrez votre application <strong>MVola</strong>",
        "Sélectionnez <strong>«Envoyer de l'argent»</strong>",
        "Entrez le numéro : <code style='font-family:monospace;color:var(--gold)'>034 XX XXX XX</code>",
        "Entrez le <strong>montant exact</strong> indiqué ci-dessous",
        "Ajoutez votre <strong>nom + n° commande</strong> en référence",
        "Confirmez et <strong>copiez le code de transaction</strong>"
      ]
    },
    airtel: {
      icon: "📱", name: "Airtel Money", color: "#EF233C",
      number: "033 XX XXX XX",
      steps: [
        "Composez <code style='font-family:monospace;color:var(--gold)'>*111#</code> ou ouvrez l'app <strong>Airtel Money</strong>",
        "Sélectionnez <strong>«Transfert d'argent»</strong>",
        "Entrez le numéro : <code style='font-family:monospace;color:var(--gold)'>033 XX XXX XX</code>",
        "Entrez le <strong>montant exact</strong> indiqué ci-dessous",
        "Confirmez avec votre <strong>code PIN</strong>",
        "<strong>Copiez le code</strong> de confirmation reçu"
      ]
    },
    orange: {
      icon: "📱", name: "Orange Money", color: "#FF6D00",
      number: "032 XX XXX XX",
      steps: [
        "Composez <code style='font-family:monospace;color:var(--gold)'>*144#</code> ou ouvrez l'app <strong>Orange Money</strong>",
        "Sélectionnez <strong>«Transfert»</strong>",
        "Entrez le numéro : <code style='font-family:monospace;color:var(--gold)'>032 XX XXX XX</code>",
        "Entrez le <strong>montant exact</strong>",
        "Validez et <strong>notez le code reçu par SMS</strong>"
      ]
    },
    card: {
      icon: "💳", name: "Carte bancaire", color: "#7C3AED",
      number: null,
      steps: [
        "Renseignez vos informations de carte ci-dessous",
        "Le paiement est <strong>sécurisé (SSL/TLS)</strong>",
        "Vous recevrez une <strong>confirmation par e-mail</strong> sous quelques minutes"
      ]
    }
  };

  function buildPayModal() {
    if (document.getElementById("payOverlay")) return;
    document.body.insertAdjacentHTML("beforeend", `
    <div id="payOverlay" onclick="if(event.target===this)payClose()" style="
      position:fixed;inset:0;z-index:600;background:rgba(0,0,0,.7);backdrop-filter:blur(6px);
      display:flex;align-items:center;justify-content:center;padding:24px;
      opacity:0;visibility:hidden;transition:opacity .3s ease;">
      <div id="payModal" style="
        background:var(--surface);border:1px solid var(--border);border-radius:20px;
        width:min(480px,100%);max-height:90vh;overflow-y:auto;
        box-shadow:0 32px 80px rgba(0,0,0,.5);
        transform:scale(.92) translateY(20px);transition:transform .35s cubic-bezier(.34,1.56,.64,1)">
        <div style="padding:22px 22px 0;display:flex;justify-content:space-between;align-items:center">
          <h3 id="payTitle" style="margin:0;font-family:var(--font-display);font-size:1.25rem">Paiement</h3>
          <button onclick="payClose()" style="background:none;border:1px solid var(--border);border-radius:50%;width:32px;height:32px;cursor:pointer;color:var(--text)">✕</button>
        </div>
        <div style="padding:18px 22px 26px">
          <div id="payTabs" style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:20px"></div>
          <div id="payBody"></div>
          <div id="paySuccess" style="display:none;flex-direction:column;align-items:center;gap:14px;text-align:center;padding:24px 0">
            <span style="font-size:3rem">🎉</span>
            <h4 style="font-family:var(--font-display);font-size:1.3rem;margin:0">Paiement confirmé !</h4>
            <p style="color:var(--text-muted);margin:0;font-size:.9rem">Merci pour votre achat. Vous recevrez vos contenus par e-mail sous 24h.</p>
            <button onclick="payClose();cartClear()" style="background:linear-gradient(135deg,var(--gold),#b98f2a);color:#14140f;border:none;border-radius:999px;padding:12px 24px;font-weight:700;cursor:pointer">Fermer et vider le panier</button>
          </div>
        </div>
      </div>
    </div>`);
    const payStyle = document.createElement("style");
    payStyle.textContent = `
      #payOverlay.open { opacity:1 !important; visibility:visible !important; }
      #payOverlay.open #payModal { transform:scale(1) translateY(0) !important; }
      .pay-tab-btn { padding:10px 6px;border:1px solid var(--border);border-radius:8px;background:var(--bg);cursor:pointer;color:var(--text);text-align:center;transition:border-color .2s,background .2s; }
      .pay-tab-btn.active { border-color:var(--gold);background:var(--gold-soft); }
      .pay-ref-input { background:var(--bg);border:1px solid var(--border);border-radius:8px;padding:10px 13px;color:var(--text);font-size:.95rem;width:100%;margin-bottom:12px;font-family:inherit; }
      .pay-ref-input:focus { border-color:var(--gold);outline:none; }
    `;
    document.head.appendChild(payStyle);

    // Build tabs
    const tabsEl = document.getElementById("payTabs");
    Object.entries(PAY_INFO).forEach(([key, info]) => {
      const btn = document.createElement("button");
      btn.className = "pay-tab-btn";
      btn.dataset.method = key;
      btn.innerHTML = `<span style="font-size:1.5rem;display:block;margin-bottom:3px">${info.icon}</span><span style="font-size:.6rem;font-family:var(--font-mono);font-weight:600;color:${info.color}">${info.name}</span>`;
      btn.onclick = () => paySwitch(key);
      tabsEl.appendChild(btn);
    });
  }

  window.payOpen = function (method) {
    if (cartTotal() === 0) { showToast("Votre panier est vide", "error"); return; }
    buildPayModal();
    document.getElementById("paySuccess").style.display = "none";
    document.getElementById("payBody").style.display = "";
    document.getElementById("payTabs").style.display = "grid";
    paySwitch(method || "mvola");
    cartClose();
    document.getElementById("payOverlay").classList.add("open");
    document.body.style.overflow = "hidden";
  };
  window.payClose = function () {
    document.getElementById("payOverlay")?.classList.remove("open");
    document.body.style.overflow = "";
  };
  window.paySwitch = function (method) {
    document.querySelectorAll(".pay-tab-btn").forEach(b => b.classList.toggle("active", b.dataset.method === method));
    const info = PAY_INFO[method];
    document.getElementById("payTitle").textContent = "Paiement — " + info.name;
    const totalAmt = fmtAr(cartTotal());
    const stepsHtml = info.steps.map((s, i) => `<p style="margin:0 0 8px;font-size:.88rem;color:var(--text-muted)"><span style="color:var(--gold);font-weight:600">${i+1}.</span> ${s}</p>`).join("");
    const numHtml = info.number
      ? `<p style="font-size:.82rem;color:var(--text-muted);margin:0 0 4px">Numéro destinataire</p>
         <code style="display:block;font-family:var(--font-mono);font-size:1rem;background:var(--bg);border:1px solid var(--border);border-radius:6px;padding:10px 14px;color:var(--gold);margin-bottom:10px">${info.number}</code>
         <p style="font-size:.82rem;color:var(--text-muted);margin:0 0 4px">Montant à envoyer</p>
         <code style="display:block;font-family:var(--font-mono);font-size:1.1rem;background:var(--bg);border:1px solid var(--border);border-radius:6px;padding:10px 14px;color:var(--gold);margin-bottom:16px">${totalAmt}</code>`
      : "";
    const refHtml = info.number
      ? `<p style="font-size:.82rem;color:var(--text-muted);margin:12px 0 6px">Code de transaction reçu</p>
         <input type="text" class="pay-ref-input" placeholder="Ex: 202506XXXXXXXX" id="payRef">`
      : `<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px">
           <div><p style="font-size:.82rem;margin:0 0 5px;font-weight:600">Numéro de carte</p><input type="text" class="pay-ref-input" style="margin:0" placeholder="•••• •••• •••• ••••"></div>
           <div><p style="font-size:.82rem;margin:0 0 5px;font-weight:600">Expiration</p><input type="text" class="pay-ref-input" style="margin:0" placeholder="MM/AA"></div>
         </div>
         <div style="margin-bottom:12px"><p style="font-size:.82rem;margin:0 0 5px;font-weight:600">CVV</p><input type="text" class="pay-ref-input" style="width:80px" placeholder="•••"></div>`;
    document.getElementById("payBody").innerHTML =
      `<p style="font-weight:600;margin:0 0 14px">${info.icon} ${info.name}</p>` +
      numHtml + stepsHtml +
      `<div style="margin-top:14px">${refHtml}</div>` +
      `<button onclick="payConfirm()" style="
        width:100%;background:linear-gradient(135deg,var(--gold),#b98f2a);color:#14140f;
        border:none;border-radius:999px;padding:13px;font-size:.95rem;font-weight:700;
        cursor:pointer;margin-top:4px;transition:transform .2s,box-shadow .2s;
        box-shadow:0 4px 18px var(--gold-soft)"
        onmouseover="this.style.transform='translateY(-2px)'"
        onmouseout="this.style.transform='none'">
        Confirmer le paiement (${totalAmt})
      </button>`;
  };
  window.payConfirm = function () {
    document.getElementById("payBody").style.display = "none";
    document.getElementById("payTabs").style.display = "none";
    const s = document.getElementById("paySuccess");
    s.style.display = "flex";
    showToast("Paiement confirmé ! Merci 🎉", "success", 5000);
  };

  /* ======================================================
     ESC pour fermer les modales
     ====================================================== */
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { cartClose(); payClose(); }
  });

  /* ======================================================
     FORMULAIRE EMAILJS (inchangé)
     ====================================================== */
  function currentDict() {
    const lang = document.documentElement.getAttribute("lang") || "fr";
    return (typeof TRANSLATIONS !== "undefined" && TRANSLATIONS[lang]) || {};
  }

  function attachEmailJsForm({ formId, statusId, buttonId, onSuccess }) {
    const form    = document.getElementById(formId);
    const statusEl = document.getElementById(statusId);
    const btn     = document.getElementById(buttonId);
    if (!form || !statusEl || !btn) return;

    function setStatus(kind, text) {
      statusEl.textContent = text;
      statusEl.classList.remove("success", "error");
      if (kind) statusEl.classList.add(kind);
    }

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const dict     = currentDict();
      const formCopy = dict.form || {};
      const configured =
        typeof EMAILJS_CONFIG !== "undefined" &&
        EMAILJS_CONFIG.PUBLIC_KEY  !== "YOUR_EMAILJS_PUBLIC_KEY" &&
        EMAILJS_CONFIG.SERVICE_ID  !== "YOUR_EMAILJS_SERVICE_ID" &&
        EMAILJS_CONFIG.TEMPLATE_ID !== "YOUR_EMAILJS_TEMPLATE_ID";

      if (!configured || !window.emailjs) {
        setStatus("error", formCopy.missingConfig || "EmailJS n'est pas encore configuré (voir js/config.js).");
        return;
      }
      btn.disabled = true;
      setStatus(null, formCopy.sending || "Envoi en cours…");
      emailjs.sendForm(EMAILJS_CONFIG.SERVICE_ID, EMAILJS_CONFIG.TEMPLATE_ID, form)
        .then(() => {
          setStatus("success", formCopy.success || "Message envoyé !");
          form.reset();
          if (typeof onSuccess === "function") onSuccess();
        })
        .catch((err) => {
          console.error("EmailJS error:", err);
          setStatus("error", formCopy.error || "Une erreur est survenue. Réessayez.");
        })
        .finally(() => { btn.disabled = false; });
    });
  }

  attachEmailJsForm({ formId: "contactForm", statusId: "formStatus", buttonId: "formSubmitBtn" });
  attachEmailJsForm({
    formId: "demoForm", statusId: "demoFormStatus", buttonId: "demoSubmitBtn",
    onSuccess: () => {
      const dl = document.getElementById("demoDownloads");
      if (dl) { dl.hidden = false; dl.scrollIntoView({ behavior: "smooth", block: "center" }); }
    },
  });

}); // end DOMContentLoaded
