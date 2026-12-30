/* =========================================================
   VOLA RAVEL — Configuration (EmailJS + infos du site)
   ---------------------------------------------------------
   EmailJS : https://www.emailjs.com
   1. Email Service (Gmail…)  -> copier le "Service ID"
   2. Template « Contact »    -> copier son "Template ID"
      Variables : {{user_name}} {{user_email}} {{request_type}} {{message}}
   3. Template « Commande »   -> copier son "Template ID"
      Variables : {{user_name}} {{user_email}} {{user_phone}}
                  {{payment_method}} {{transaction_ref}}
                  {{order_items}} {{order_total}} {{message}}
      (Si vous n'en créez qu'un seul, laissez TEMPLATE_ID_ORDER tel quel :
       le template Contact sera utilisé pour les commandes aussi.)
   4. Account > General > "Public Key"
   Ne collez JAMAIS la clé privée ici (uniquement la clé publique).
   ========================================================= */

const EMAILJS_CONFIG = {
  PUBLIC_KEY: "x1ZZuUyTW9smMnHTX",
  SERVICE_ID: "service_zgzxyhm",
  TEMPLATE_ID: "template_iy6b592",
  TEMPLATE_ID_ORDER: "template_wlsyc7k",
};

if (window.emailjs && EMAILJS_CONFIG.PUBLIC_KEY !== "YOUR_EMAILJS_PUBLIC_KEY") {
  emailjs.init({ publicKey: EMAILJS_CONFIG.PUBLIC_KEY });
}

/* Infos du site Vola Ravel — à vérifier / adapter */
const SITE_CONFIG = {
  CONTACT_EMAIL: "volaravelcompany@gmail.com",
  /* Numéros de réception des paiements Mobile Money (à remplacer) */
  PAYMENTS: [
    { id: "mvola",  name: "MVola",        number: "038 94 337 25" },
    { id: "orange", name: "Orange Money", number: "032 47 859 04" },
    { id: "airtel", name: "Airtel Money", number: "035 11 163 69" },
  ],
};
