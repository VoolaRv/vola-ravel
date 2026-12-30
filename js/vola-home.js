/* =========================================================
   VOLA RAVEL — scripts de la page d'accueil et pages annexes
   Panier + paiement + formulaires EmailJS.
   Volontairement séparé de main.js : ids/classes préfixés "vr-"
   et clé de stockage propre, pour éviter tout conflit avec
   le panier de l'ancienne page (vola.html, clé "ravel-cart").
   ========================================================= */
(function () {
  "use strict";

  var CART_KEY = "volaravel-cart-v1";
  var SITE = typeof SITE_CONFIG !== "undefined" ? SITE_CONFIG : { CONTACT_EMAIL: "", PAYMENTS: [] };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  var fmt = function (n) { return Math.round(n).toLocaleString("fr-FR") + " Ar"; };

  /* ---------- Toast ---------- */
  function toast(msg) {
    var t = document.createElement("div");
    t.className = "vr-toast";
    t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(function () { t.classList.add("vr-toast--out"); }, 2600);
    setTimeout(function () { t.remove(); }, 3000);
  }

  /* ---------- Infos du site ---------- */
  $$("[data-site='email']").forEach(function (el) {
    el.textContent = SITE.CONTACT_EMAIL;
    if (el.tagName === "A") el.href = "mailto:" + SITE.CONTACT_EMAIL;
  });

  /* ---------- Menu mobile ---------- */
  var burger = $("#burgerBtn"), nav = $("#mainNav");
  if (burger && nav) {
    var closeNav = function () {
      nav.classList.remove("open"); burger.classList.remove("active");
      burger.setAttribute("aria-expanded", "false");
    };
    burger.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      burger.classList.toggle("active", open);
      burger.setAttribute("aria-expanded", String(open));
    });
    $$("a", nav).forEach(function (a) { a.addEventListener("click", closeNav); });
  }

  /* ---------- CTA qui présélectionnent l'objet du formulaire ---------- */
  $$("[data-subject]").forEach(function (el) {
    el.addEventListener("click", function () {
      var sel = $("#f-type");
      if (sel) sel.value = el.getAttribute("data-subject");
    });
  });

  /* ---------- EmailJS : envoi générique ---------- */
  function isConfigured(templateId) {
    var c = typeof EMAILJS_CONFIG !== "undefined" ? EMAILJS_CONFIG : null;
    return !!(c && window.emailjs &&
      c.PUBLIC_KEY !== "YOUR_EMAILJS_PUBLIC_KEY" &&
      c.SERVICE_ID !== "YOUR_EMAILJS_SERVICE_ID" &&
      templateId && templateId.indexOf("YOUR_EMAILJS") !== 0);
  }
  function sendMail(templateId, params) {
    var c = EMAILJS_CONFIG;
    if (!isConfigured(templateId)) {
      return Promise.reject({ notConfigured: true });
    }
    return emailjs.send(c.SERVICE_ID, templateId, params, { publicKey: c.PUBLIC_KEY });
  }
  function orderTemplate() {
    var c = EMAILJS_CONFIG;
    return c.TEMPLATE_ID_ORDER.indexOf("YOUR_EMAILJS") === 0 ? c.TEMPLATE_ID : c.TEMPLATE_ID_ORDER;
  }
  function setStatus(el, kind, text) {
    if (!el) return;
    el.textContent = text;
    el.classList.remove("success", "error");
    if (kind) el.classList.add(kind);
  }
  function failText(err) {
    if (err && err.notConfigured) return "Le service d'envoi n'est pas encore configuré (voir js/config.js).";
    return "Une erreur est survenue. Réessayez ou écrivez-nous à " + SITE.CONTACT_EMAIL + ".";
  }
  var validEmail = function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); };

  /* ---------- Formulaires « nous écrire » (contact, accès élève) ---------- */
  $$("form[data-vr-form]").forEach(function (form) {
    var status = $(".form-status", form), btn = $("button[type=submit]", form);
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.elements.user_name.value.trim();
      var email = form.elements.user_email.value.trim();
      var msgEl = form.elements.message;
      var message = msgEl ? msgEl.value.trim() : "";
      if (!name || !validEmail(email) || (msgEl && !message)) {
        return setStatus(status, "error", "Merci de remplir tous les champs avec un e-mail valide.");
      }
      var sel = form.elements.request_type;
      var subject = sel ? sel.options[sel.selectedIndex].text : (form.getAttribute("data-vr-subject") || "Message");
      btn.disabled = true;
      setStatus(status, null, "Envoi en cours…");
      sendMail(EMAILJS_CONFIG.TEMPLATE_ID, {
        user_name: name, user_email: email, request_type: subject,
        message: message || "(aucun message)", reply_to: email,
      }).then(function () {
        setStatus(status, "success", "Message envoyé ! Nous vous répondons sous 24–48h.");
        form.reset();
      }).catch(function (err) {
        console.error("EmailJS:", err);
        setStatus(status, "error", failText(err));
      }).then(function () { btn.disabled = false; });
    });
  });

  /* =========================================================
     PANIER
     ========================================================= */
  var cartBtn = $("#vrCartBtn");
  if (!cartBtn) return;               /* pages sans panier : on s'arrête ici */

  var cart = [];
  try {
    var saved = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
    cart = saved.filter(function (i) {
      return i && typeof i.id === "string" && typeof i.name === "string" && i.price > 0 && i.qty > 0;
    });
  } catch (e) { cart = []; }

  var save = function () { try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) {} };
  var total = function () { return cart.reduce(function (s, i) { return s + i.price * i.qty; }, 0); };
  var count = function () { return cart.reduce(function (s, i) { return s + i.qty; }, 0); };

  document.body.insertAdjacentHTML("beforeend",
    '<div class="vr-overlay" id="vrCartOverlay"></div>' +
    '<aside class="vr-cart" id="vrCart" aria-label="Panier" aria-hidden="true">' +
      '<div class="vr-cart__head"><h3>Mon panier</h3>' +
        '<button type="button" class="vr-x" id="vrCartClose" aria-label="Fermer">✕</button></div>' +
      '<div class="vr-cart__body" id="vrCartItems"></div>' +
      '<div class="vr-cart__foot">' +
        '<div class="vr-cart__total"><span>Total</span><strong id="vrCartTotal">0 Ar</strong></div>' +
        '<button type="button" class="btn btn-primary" id="vrCheckout">Passer au paiement</button>' +
        '<p class="vr-note">Besoin d’un devis (Coaching Pro, Studio) ou d’une question ? ' +
        '<a href="#contact" id="vrCartWrite">Écrivez-nous</a>.</p>' +
      '</div></aside>' +
    '<div class="vr-overlay vr-overlay--center" id="vrPayOverlay">' +
      '<div class="vr-modal" role="dialog" aria-modal="true" aria-labelledby="vrPayTitle">' +
        '<div class="vr-cart__head"><h3 id="vrPayTitle">Paiement</h3>' +
          '<button type="button" class="vr-x" id="vrPayClose" aria-label="Fermer">✕</button></div>' +
        '<form id="vrPayForm" class="vr-pay" novalidate>' +
          '<div class="vr-pay__sum" id="vrPaySum"></div>' +
          '<div class="form-row"><label for="vr-name">Nom complet</label><input id="vr-name" name="user_name" type="text" required autocomplete="name"></div>' +
          '<div class="form-row"><label for="vr-email">E-mail</label><input id="vr-email" name="user_email" type="email" required autocomplete="email"></div>' +
          '<div class="form-row"><label for="vr-phone">Téléphone</label><input id="vr-phone" name="user_phone" type="tel" required autocomplete="tel"></div>' +
          '<p class="vr-label">Mode de paiement (Mobile Money)</p>' +
          '<div class="vr-methods" id="vrMethods"></div>' +
          '<div class="vr-pay__how" id="vrPayHow"></div>' +
          '<div class="form-row"><label for="vr-ref">Référence de la transaction</label><input id="vr-ref" name="transaction_ref" type="text" required placeholder="Code reçu par SMS après le transfert"></div>' +
          '<label class="vr-check"><input type="checkbox" id="vr-cgv" required> J’ai lu et j’accepte les <a href="conditions.html" target="_blank" rel="noopener">Conditions Générales</a>.</label>' +
          '<button type="submit" class="btn btn-primary" id="vrPaySubmit">Confirmer ma commande</button>' +
          '<p class="form-status" id="vrPayStatus" role="status" aria-live="polite"></p>' +
        '</form>' +
        '<div class="vr-pay__done" id="vrPayDone" hidden>' +
          '<p class="vr-pay__tick">✓</p><h4>Commande envoyée !</h4>' +
          '<p>Nous vérifions votre paiement et vous confirmons l’accès par e-mail sous 24–48h.</p>' +
          '<button type="button" class="btn btn-outline" id="vrPayDoneBtn">Fermer</button></div>' +
      '</div></div>');

  var elCart = $("#vrCart"), elOverlay = $("#vrCartOverlay"), elItems = $("#vrCartItems");
  var payOverlay = $("#vrPayOverlay"), payForm = $("#vrPayForm");

  function renderBadge() {
    var n = count();
    cartBtn.querySelector(".vr-badge").textContent = n;
    cartBtn.classList.toggle("has-items", n > 0);
  }
  function render() {
    if (!cart.length) {
      elItems.innerHTML = '<p class="vr-empty">Votre panier est vide.</p>';
    } else {
      elItems.innerHTML = cart.map(function (i) {
        var stepper = i.max > 1
          ? '<div class="vr-qty"><button type="button" data-act="dec" data-id="' + esc(i.id) + '" aria-label="Moins">−</button>' +
            '<span>' + i.qty + (i.unit ? " " + esc(i.unit) : "") + '</span>' +
            '<button type="button" data-act="inc" data-id="' + esc(i.id) + '" aria-label="Plus">+</button></div>'
          : "";
        return '<div class="vr-item"><div class="vr-item__main"><p class="vr-item__name">' + esc(i.name) + '</p>' +
          '<p class="vr-item__price">' + fmt(i.price) + (i.unit ? " / " + esc(i.unit) : "") + '</p>' + stepper + '</div>' +
          '<button type="button" class="vr-x" data-act="del" data-id="' + esc(i.id) + '" aria-label="Retirer">✕</button></div>';
      }).join("");
    }
    $("#vrCartTotal").textContent = fmt(total());
    $("#vrCheckout").disabled = !cart.length;
    renderBadge();
    save();
  }
  function openCart() {
    elCart.classList.add("open"); elOverlay.classList.add("open");
    elCart.setAttribute("aria-hidden", "false"); document.body.classList.add("vr-lock");
  }
  function closeCart() {
    elCart.classList.remove("open"); elOverlay.classList.remove("open");
    elCart.setAttribute("aria-hidden", "true"); document.body.classList.remove("vr-lock");
  }

  function addItem(d) {
    var found = cart.filter(function (i) { return i.id === d.id; })[0];
    if (found) {
      if (found.qty < found.max) { found.qty++; toast("Quantité mise à jour"); }
      else toast("Déjà dans votre panier");
    } else {
      cart.push({ id: d.id, name: d.name, price: d.price, qty: 1, max: d.max, unit: d.unit });
      toast("Ajouté au panier");
    }
    render(); openCart();
  }

  $$("[data-vr-id]").forEach(function (b) {
    b.addEventListener("click", function () {
      addItem({
        id: b.getAttribute("data-vr-id"),
        name: b.getAttribute("data-vr-name"),
        price: Number(b.getAttribute("data-vr-price")),
        max: Number(b.getAttribute("data-vr-max") || 1),
        unit: b.getAttribute("data-vr-unit") || "",
      });
    });
  });
  elItems.addEventListener("click", function (e) {
    var b = e.target.closest("[data-act]"); if (!b) return;
    var it = cart.filter(function (i) { return i.id === b.getAttribute("data-id"); })[0]; if (!it) return;
    var act = b.getAttribute("data-act");
    if (act === "del") cart = cart.filter(function (i) { return i !== it; });
    if (act === "inc" && it.qty < it.max) it.qty++;
    if (act === "dec" && it.qty > 1) it.qty--;
    render();
  });
  cartBtn.addEventListener("click", openCart);
  $("#vrCartClose").addEventListener("click", closeCart);
  elOverlay.addEventListener("click", closeCart);
  $("#vrCartWrite").addEventListener("click", closeCart);

  /* ---------- Paiement ---------- */
  var methods = SITE.PAYMENTS || [], method = methods[0];
  $("#vrMethods").innerHTML = methods.map(function (m, k) {
    return '<button type="button" class="vr-method' + (k === 0 ? " active" : "") + '" data-m="' + esc(m.id) + '">' + esc(m.name) + '</button>';
  }).join("");

  function renderHow() {
    if (!method) return;
    $("#vrPayHow").innerHTML =
      '<p>Envoyez <strong>' + fmt(total()) + '</strong> par <strong>' + esc(method.name) + '</strong> au numéro :</p>' +
      '<code>' + esc(method.number) + '</code>' +
      '<ol><li>Ouvrez votre application ou menu ' + esc(method.name) + '.</li>' +
      '<li>Choisissez « Transfert d’argent » et saisissez ce numéro.</li>' +
      '<li>Envoyez le montant exact, puis recopiez ci-dessous la référence reçue par SMS.</li></ol>';
  }
  $("#vrMethods").addEventListener("click", function (e) {
    var b = e.target.closest("[data-m]"); if (!b) return;
    method = methods.filter(function (m) { return m.id === b.getAttribute("data-m"); })[0];
    $$(".vr-method").forEach(function (x) { x.classList.toggle("active", x === b); });
    renderHow();
  });

  function openPay() {
    if (!cart.length) return;
    closeCart();
    $("#vrPaySum").innerHTML = cart.map(function (i) {
      return '<div><span>' + esc(i.name) + ' × ' + i.qty + '</span><span>' + fmt(i.price * i.qty) + '</span></div>';
    }).join("") + '<div class="vr-pay__tot"><span>Total</span><span>' + fmt(total()) + '</span></div>';
    renderHow();
    payForm.hidden = false; $("#vrPayDone").hidden = true;
    setStatus($("#vrPayStatus"), null, "");
    payOverlay.classList.add("open"); document.body.classList.add("vr-lock");
  }
  function closePay() { payOverlay.classList.remove("open"); document.body.classList.remove("vr-lock"); }
  $("#vrCheckout").addEventListener("click", openPay);
  $("#vrPayClose").addEventListener("click", closePay);
  $("#vrPayDoneBtn").addEventListener("click", closePay);
  payOverlay.addEventListener("click", function (e) { if (e.target === payOverlay) closePay(); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { closePay(); closeCart(); }
  });

  payForm.addEventListener("submit", function (e) {
    e.preventDefault();
    var status = $("#vrPayStatus"), btn = $("#vrPaySubmit");
    var f = payForm.elements;
    var name = f.user_name.value.trim(), email = f.user_email.value.trim();
    var phone = f.user_phone.value.trim(), ref = f.transaction_ref.value.trim();
    if (!cart.length) return setStatus(status, "error", "Votre panier est vide.");
    if (!name || !validEmail(email) || phone.length < 6 || ref.length < 4) {
      return setStatus(status, "error", "Merci de remplir tous les champs (e-mail valide, référence de transaction).");
    }
    if (!$("#vr-cgv").checked) return setStatus(status, "error", "Veuillez accepter les Conditions Générales.");
    var lines = cart.map(function (i) {
      return "- " + i.name + " × " + i.qty + (i.unit ? " " + i.unit : "") + " = " + fmt(i.price * i.qty);
    }).join("\n");
    btn.disabled = true; setStatus(status, null, "Envoi en cours…");
    sendMail(orderTemplate(), {
      user_name: name, user_email: email, user_phone: phone, reply_to: email,
      payment_method: method ? method.name : "", transaction_ref: ref,
      order_items: lines, order_total: fmt(total()),
      request_type: "Commande (panier)",
      message: "Commande de " + name + " — " + fmt(total()) + " via " + (method ? method.name : "") + "\n" + lines,
    }).then(function () {
      cart = []; render();
      payForm.reset(); payForm.hidden = true; $("#vrPayDone").hidden = false;
    }).catch(function (err) {
      console.error("EmailJS:", err);
      setStatus(status, "error", failText(err));
    }).then(function () { btn.disabled = false; });
  });

  render();
})();
