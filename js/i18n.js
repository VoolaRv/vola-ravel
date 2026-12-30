/* =========================================================
   AURELIA MUSIC — i18n (FR / EN), pure JS, no dependency.
   Add a language by adding a new top-level key below and
   wiring a button with data-lang="xx" in the header.
   ========================================================= */

const TRANSLATIONS = {
  fr: {
    meta: {
      title: "Ravel Music — Apprendre. Créer. Chanter. Performer.",
      description: "Académie musicale internationale : formations vocales, instrumentales et de production, coaching en direct et boutique de ressources musicales.",
    },
    nav: {
      academy: "Académie", coaching: "Coaching", library: "Bibliothèque",
      marketplace: "Boutique", contact: "Contact", cta: "Réserver un coach",
      pricing: "Offres", demo: "Démo gratuite",
    },
    hero: {
      eyebrow: "Une académie musicale internationale",
      title1: "Transformez votre", title2: "voix",
      title3: "Maîtrisez votre", title4: "musique",
      subtitle: "Apprenez, entraînez-vous, créez et progressez grâce à des formations vocales, instrumentales et de production dispensées par des professionnels — où que vous soyez dans le monde.",
      cta1: "Commencer à apprendre", cta2: "Explorer la musique", cta3: "Réserver un coaching vocal",
      stat1: "Formations", stat2: "Professeurs", stat3: "Coachs vocaux", stat4: "Morceaux & ressources",
    },
    academy: {
      eyebrow: "Music Academy",
      title: "Des parcours pensés pour chaque artiste",
      lead: "Trois filières complémentaires — voix, instruments, production — pour progresser à votre rythme, du débutant au niveau professionnel.",
      modules: "modules", videos: "vidéos", viewCourse: "Voir la formation",
      level: { beginner: "Débutant → Avancé", all: "Tous niveaux", intermediate: "Intermédiaire" },
      card1: { kicker: "Vocal", title: "Devenir un chanteur complet", desc: "Respiration, justesse, puissance, interprétation : dix modules pour construire une voix sûre et expressive." },
      card2: { kicker: "Instruments", title: "Piano et guitare — premiers pas", desc: "Théorie essentielle, accords, rythme et morceaux guidés pour jouer vos premiers titres en confiance." },
      card3: { kicker: "Production", title: "Beatmaking & Sound Design", desc: "MAO, composition, mixage et mastering pour produire des morceaux au son professionnel." },
    },
    coaching: {
      eyebrow: "Vocal Coaching",
      title: "Un coach, une voix, une séance",
      lead: "Réservez une session individuelle en visioconférence avec un coach vocal professionnel, en français, en anglais ou en malgache.",
      perSession: "/séance", book: "Réserver une séance",
      coach1: { role: "Technique vocale & interprétation" },
      coach2: { role: "Voix de poitrine & puissance" },
      coach3: { role: "Falsetto & harmonies" },
    },
    library: {
      eyebrow: "Music Library",
      title: "Une bibliothèque pour créer et pratiquer",
      lead: "Instrumentales, backing tracks, exercices vocaux, partitions et samples — filtrez par genre, tonalité ou BPM.",
      instrumental: "Instrumentale · R&B", vocalExercise: "Exercice vocal", loop: "Loop · Piano",
    },
    player: { nothing: "Aucun morceau sélectionné" },
    market: {
      eyebrow: "Music Store",
      title: "Achetez ce dont votre prochain morceau a besoin",
      lead: "Beats, samples, presets, partitions et packs MIDI, avec licence personnelle, commerciale ou exclusive.",
      add: "Ajouter", wav: "48 fichiers WAV", pdf: "PDF · 32 pages", midi: "20 fichiers MIDI",
      p1: { kicker: "Beat", title: "Afrobeat Sunrise" },
      p2: { kicker: "Sample Pack", title: "Analog Drums Vol. 2" },
      p3: { kicker: "Partition", title: "Standards jazz — Recueil" },
      p4: { kicker: "MIDI", title: "Chord Progressions — Soul" },
    },
    contact: {
      eyebrow: "Contact & Commandes",
      title: "Une question, une commande, une réservation ?",
      lead: "Ce formulaire couvre les demandes de contact, les commandes sur la boutique et les réservations de coaching. Les messages sont envoyés directement à notre équipe par e-mail.",
      emailLabel: "E-mail", hoursLabel: "Réponse sous",
    },
    form: {
      name: "Nom complet", email: "E-mail", type: "Type de demande", message: "Message", submit: "Envoyer",
      types: { contact: "Question générale", order: "Commande boutique", coaching: "Réservation coaching vocal" },
      sending: "Envoi en cours…",
      success: "Message envoyé ! Nous revenons vers vous sous 24–48h.",
      error: "Une erreur est survenue. Réessayez ou écrivez-nous directement par e-mail.",
      missingConfig: "Le formulaire n'est pas encore connecté à EmailJS (voir js/config.js).",
    },
    footer: {
      tagline: "Learn. Create. Sing. Perform.",
      platform: "Plateforme", company: "À propos", legal: "Légal",
      about: "Notre mission", faq: "FAQ", terms: "Conditions d'utilisation",
      privacy: "Confidentialité", licenses: "Licences", rights: "Tous droits réservés.",
    },
    pricing: {
      eyebrow: "Nos formules",
      title: "Choisissez la formule qui vous correspond",
      lead: "Commencez gratuitement, puis évoluez vers plus de formations, de coaching et de contenus exclusifs quand vous êtes prêt.",
      perMonth: "/mois", mostPopular: "Le plus choisi", cta: "Choisir cette formule",
      note: "Mentionnez la formule choisie dans le champ Message du formulaire de contact — aucun paiement en ligne n'est débité automatiquement pour l'instant.",
      free: {
        name: "Free", tagline: "Pour découvrir la plateforme",
        f1: "Accès à un nombre limité de formations", f2: "Bibliothèque musicale gratuite",
        f3: "1 exercice vocal par semaine", f4: "Support par e-mail",
      },
      student: {
        name: "Student", tagline: "Pour progresser régulièrement",
        f1: "Toutes les formations Vocal et Instruments", f2: "Bibliothèque musicale complète",
        f3: "Ressources téléchargeables", f4: "Certificats de fin de formation",
      },
      pro: {
        name: "Pro", tagline: "Pour les artistes en développement",
        f1: "Toutes les formations, y compris Production", f2: "Ressources premium de la boutique",
        f3: "Réductions sur le coaching vocal", f4: "Contenus exclusifs chaque mois",
      },
      premium: {
        name: "Premium", tagline: "Pour un accompagnement complet",
        f1: "Tout le contenu Pro inclus", f2: "2 séances de coaching vocal offertes par mois",
        f3: "Accès prioritaire aux nouveaux coachs", f4: "Avantages VIP sur la Marketplace",
      },
    },
    demo: {
      eyebrow: "Essai gratuit",
      title: "Téléchargez un extrait gratuit d'Ravel Music",
      lead: "Avant de vous engager, testez la qualité de nos contenus : une leçon vidéo complète ou un pack de sons, offerts, sans engagement.",
      includesTitle: "Ce que vous recevez",
      inc1: "Un module vidéo complet du cours « Devenir un chanteur complet »",
      inc2: "Un pack de 5 boucles piano libres de droits pour vos compositions",
      inc3: "Un e-mail récapitulatif avec vos liens de téléchargement",
      formTitle: "Recevoir mon contenu gratuit",
      choiceLabel: "Que souhaitez-vous recevoir en priorité ?",
      choiceLesson: "Leçon vidéo — Comprendre sa voix (Module 1)",
      choicePack: "Pack de sons — 5 boucles piano gratuites",
      unlockedTitle: "Merci ! Vos téléchargements sont prêts",
      downloadLesson: "Télécharger la leçon vidéo",
      downloadPack: "Télécharger le pack de sons",
      afterNote: "Un e-mail contenant ces liens vous a également été envoyé.",
    },
  },

  en: {
    meta: {
      title: "Ravel Music — Learn. Create. Sing. Perform.",
      description: "An international music academy: vocal, instrument and production training, live coaching and a marketplace of music resources.",
    },
    nav: {
      academy: "Academy", coaching: "Coaching", library: "Library",
      marketplace: "Marketplace", contact: "Contact", cta: "Book a coach",
      pricing: "Pricing", demo: "Free demo",
    },
    hero: {
      eyebrow: "An international music academy",
      title1: "Transform your", title2: "voice",
      title3: "Master your", title4: "music",
      subtitle: "Learn, practice, create and grow with professional vocal, instrument and production training — wherever you are in the world.",
      cta1: "Start learning", cta2: "Explore music", cta3: "Book vocal coaching",
      stat1: "Courses", stat2: "Teachers", stat3: "Vocal coaches", stat4: "Tracks & resources",
    },
    academy: {
      eyebrow: "Music Academy",
      title: "Learning paths built for every artist",
      lead: "Three complementary tracks — voice, instruments, production — to progress at your own pace, from beginner to professional level.",
      modules: "modules", videos: "videos", viewCourse: "View course",
      level: { beginner: "Beginner → Advanced", all: "All levels", intermediate: "Intermediate" },
      card1: { kicker: "Vocal", title: "Become a complete singer", desc: "Breathing, pitch, power and interpretation: ten modules to build a confident, expressive voice." },
      card2: { kicker: "Instruments", title: "Piano and guitar — first steps", desc: "Core theory, chords, rhythm and guided songs to play your first tracks with confidence." },
      card3: { kicker: "Production", title: "Beatmaking & Sound Design", desc: "Music production, composition, mixing and mastering to produce professional-sounding tracks." },
    },
    coaching: {
      eyebrow: "Vocal Coaching",
      title: "One coach, one voice, one session",
      lead: "Book a one-on-one video call session with a professional vocal coach, in French, English or Malagasy.",
      perSession: "/session", book: "Book a session",
      coach1: { role: "Vocal technique & interpretation" },
      coach2: { role: "Chest voice & power" },
      coach3: { role: "Falsetto & harmonies" },
    },
    library: {
      eyebrow: "Music Library",
      title: "A library built to create and practice",
      lead: "Instrumentals, backing tracks, vocal exercises, sheet music and samples — filter by genre, key or BPM.",
      instrumental: "Instrumental · R&B", vocalExercise: "Vocal exercise", loop: "Loop · Piano",
    },
    player: { nothing: "No track selected" },
    market: {
      eyebrow: "Music Store",
      title: "Get what your next track needs",
      lead: "Beats, samples, presets, sheet music and MIDI packs, with personal, commercial or exclusive licensing.",
      add: "Add", wav: "48 WAV files", pdf: "PDF · 32 pages", midi: "20 MIDI files",
      p1: { kicker: "Beat", title: "Afrobeat Sunrise" },
      p2: { kicker: "Sample Pack", title: "Analog Drums Vol. 2" },
      p3: { kicker: "Sheet Music", title: "Jazz Standards — Collection" },
      p4: { kicker: "MIDI", title: "Chord Progressions — Soul" },
    },
    contact: {
      eyebrow: "Contact & Orders",
      title: "A question, an order, a booking?",
      lead: "This form covers general contact requests, marketplace orders and coaching bookings. Messages are sent straight to our team by email.",
      emailLabel: "Email", hoursLabel: "Reply within",
    },
    form: {
      name: "Full name", email: "Email", type: "Request type", message: "Message", submit: "Send",
      types: { contact: "General question", order: "Marketplace order", coaching: "Vocal coaching booking" },
      sending: "Sending…",
      success: "Message sent! We'll get back to you within 24–48h.",
      error: "Something went wrong. Please try again or email us directly.",
      missingConfig: "This form isn't connected to EmailJS yet (see js/config.js).",
    },
    footer: {
      tagline: "Learn. Create. Sing. Perform.",
      platform: "Platform", company: "Company", legal: "Legal",
      about: "Our mission", faq: "FAQ", terms: "Terms of service",
      privacy: "Privacy", licenses: "Licenses", rights: "All rights reserved.",
    },
    pricing: {
      eyebrow: "Our plans",
      title: "Choose the plan that fits you",
      lead: "Start for free, then move up to more courses, coaching and exclusive content whenever you're ready.",
      perMonth: "/month", mostPopular: "Most chosen", cta: "Choose this plan",
      note: "Mention the plan you'd like in the Message field of the contact form — no payment is charged automatically yet.",
      free: {
        name: "Free", tagline: "To discover the platform",
        f1: "Access to a limited set of courses", f2: "Free music library",
        f3: "1 vocal exercise per week", f4: "Email support",
      },
      student: {
        name: "Student", tagline: "To practice regularly",
        f1: "All Vocal and Instrument courses", f2: "Full music library access",
        f3: "Downloadable resources", f4: "Course completion certificates",
      },
      pro: {
        name: "Pro", tagline: "For developing artists",
        f1: "All courses, including Production", f2: "Premium marketplace resources",
        f3: "Discounts on vocal coaching", f4: "New exclusive content every month",
      },
      premium: {
        name: "Premium", tagline: "For full-service support",
        f1: "Everything in Pro included", f2: "2 free vocal coaching sessions per month",
        f3: "Priority access to new coaches", f4: "VIP marketplace perks",
      },
    },
    demo: {
      eyebrow: "Free trial",
      title: "Download a free sample of Ravel Music",
      lead: "Before you commit, try the quality of our content: a full video lesson or a sound pack, free, no strings attached.",
      includesTitle: "What you get",
      inc1: "One full video module from the \"Become a Complete Singer\" course",
      inc2: "A royalty-free pack of 5 piano loops for your own compositions",
      inc3: "A summary email with your download links",
      formTitle: "Get my free content",
      choiceLabel: "What would you like to receive first?",
      choiceLesson: "Video lesson — Understanding Your Voice (Module 1)",
      choicePack: "Sound pack — 5 free piano loops",
      unlockedTitle: "Thank you! Your downloads are ready",
      downloadLesson: "Download the video lesson",
      downloadPack: "Download the sound pack",
      afterNote: "An email with these links has also been sent to you.",
    },
  },
};

const LANG_STORAGE_KEY = "ravel-lang";

function getNested(obj, path) {
  return path.split(".").reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined), obj);
}

function applyLanguage(lang) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.fr;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const value = getNested(dict, key);
    if (value !== undefined) el.textContent = value;
  });

  document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
    const [attr, key] = el.getAttribute("data-i18n-attr").split(":");
    const value = getNested(dict, key);
    if (value !== undefined) el.setAttribute(attr, value);
  });

  document.documentElement.setAttribute("lang", lang);

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
  });

  document.dispatchEvent(new CustomEvent("aurelia:langchange", { detail: { lang, dict } }));
}

function setLanguage(lang) {
  localStorage.setItem(LANG_STORAGE_KEY, lang);
  applyLanguage(lang);
}

function detectInitialLanguage() {
  const saved = localStorage.getItem(LANG_STORAGE_KEY);
  if (saved && TRANSLATIONS[saved]) return saved;
  const browserLang = (navigator.language || "fr").slice(0, 2).toLowerCase();
  return TRANSLATIONS[browserLang] ? browserLang : "fr";
}

document.addEventListener("DOMContentLoaded", () => {
  applyLanguage(detectInitialLanguage());

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => setLanguage(btn.getAttribute("data-lang")));
  });
});
