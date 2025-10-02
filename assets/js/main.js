// Simple i18n for EN / NO (Bokmål)
const translations = {
  en: {
    nav_home: "Home",
    nav_services: "Services",
    nav_about: "About",
    nav_contact: "Contact",

    hero_title: "The Home of Homes",
    hero_sub: "Professional property management for long-term value and peace of mind.",
    hero_cta: "Book a Free Consultation",

    why_title: "Why Choose Domaheim?",
    why_pillar1: "Trust",
    why_pillar2: "Transparency",
    why_pillar3: "Growth",

    services_title: "Our Services",
    services_item1: "Property Management",
    services_item2: "Maintenance",
    services_item3: "Compliance",
    services_item4: "Cleaning Add-on",

    testimonials_title: "What Our Clients Say",
    testimonial_1: "Domaheim gave us peace of mind managing our apartment complex. Highly recommended.",

    cta_repeat: "Book a Free Consultation",

    footer_text: "© 2025 Domaheim | Powered by MOPP AS",
  // 👇 APPEND YOUR NEW KEYS HERE
    svc_pm_desc: "Full-service management for apartments and buildings: tenant handling, rent collection, reporting, and value-focused upkeep.",
    svc_maint_desc: "Reliable caretaker services and planned maintenance to prevent costly issues.",
    svc_comp_desc: "Documentation, routines, and inspections aligned with Norwegian standards.",
    svc_clean_desc: "Optional professional cleaning via MOPP AS for a one-vendor experience.",

    about_title: "About Domaheim",
    about_intro: "Domaheim delivers modern, trustworthy property management in Norway.",
    about_roots_title: "Roots & Endorsement",
    about_roots_body: "Domaheim is a division under MOPP AS...",
    about_cert_title: "Certifications",
    about_cert_1: "NS INSTA 800 Level 4 (quality & routines)",
    about_cert_2: "Documented HSE routines and risk assessments",
    about_values_title: "Our Values",

    contact_title: "Contact Us",
    contact_intro: "Tell us about your property and we’ll get back to you shortly.",
    contact_name: "Name",
    contact_email: "Email",
    contact_phone: "Phone",
    contact_property_type: "Property type",
    contact_opt_res: "Residential",
    contact_opt_com: "Commercial",
    contact_opt_mixed: "Mixed-use",
    contact_message: "Message",
    contact_send: "Send"},
  no: {
    nav_home: "Hjem",
    nav_services: "Tjenester",
    nav_about: "Om oss",
    nav_contact: "Kontakt",

    hero_title: "Hjemmenes hjem",
    hero_sub: "Profesjonell eiendomsforvaltning for langsiktig verdi og trygghet.",
    hero_cta: "Bestill en uforpliktende befaring",

    why_title: "Hvorfor velge Domaheim?",
    why_pillar1: "Tillitt",
    why_pillar2: "Åpenhet",
    why_pillar3: "Vekst",

    services_title: "Våre tjenester",
    services_item1: "Eiendomsforvaltning",
    services_item2: "Vaktmester / Vedlikehold",
    services_item3: "Compliance & Dokumentasjon",
    services_item4: "Renhold (tilleggstjeneste)",

    testimonials_title: "Hva sier kundene våre?",
    testimonial_1: "Domaheim ga oss trygghet i forvaltningen av sameiet vårt. Anbefales!",

    cta_repeat: "Bestill en uforpliktende befaring",

    footer_text: "© 2025 Domaheim | Driftet av MOPP AS",
 // ✅ Ekstra nøkler for sider
    svc_pm_desc: "Fullservice forvaltning for leiligheter og bygg: leietakere, innkreving, rapportering og verdibevarende vedlikehold.",
    svc_maint_desc: "Pålitelig vaktmester og planlagt vedlikehold som forebygger kostnader.",
    svc_comp_desc: "Dokumentasjon, rutiner og inspeksjoner i tråd med norske standarder.",
    svc_clean_desc: "Valgfritt profesjonelt renhold via MOPP AS for én leverandør.",

    about_title: "Om Domaheim",
    about_intro: "Domaheim leverer moderne og tillitsfull eiendomsforvaltning i Norge.",
    about_roots_title: "Forankring & Endorsement",
    about_roots_body: "Domaheim er en avdeling under MOPP AS.",
    about_cert_title: "Sertifiseringer",
    about_cert_1: "NS INSTA 800 Nivå 4 (kvalitet og rutiner)",
    about_cert_2: "Dokumenterte HMS-rutiner og risikovurderinger",
    about_values_title: "Våre verdier",

    contact_title: "Kontakt oss",
    contact_intro: "Fortell oss om eiendommen din, så tar vi kontakt.",
    contact_name: "Navn",
    contact_email: "E-post",
    contact_phone: "Telefon",
    contact_property_type: "Type eiendom",
    contact_opt_res: "Bolig",
    contact_opt_com: "Næring",
    contact_opt_mixed: "Kombinert",
    contact_message: "Melding",
    contact_send: "Send"
  }
};

function setLanguage(lang) {
  const dict = translations[lang] || translations.en;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });
  // Remember choice
  localStorage.setItem("lang", lang);
  // Toggle active state on buttons (if present)
  document.querySelectorAll("[data-lang-btn]").forEach(b => {
    b.classList.toggle("active", b.getAttribute("data-lang-btn") === lang);
  });
}

// Initialize on load
document.addEventListener("DOMContentLoaded", () => {
  const saved = localStorage.getItem("lang") || "en";
  setLanguage(saved);

  // Hook up header buttons if present
  document.querySelectorAll("[data-lang-btn]").forEach(btn => {
    btn.addEventListener("click", () => setLanguage(btn.getAttribute("data-lang-btn")));
  });
});
// Slow down hero video
document.addEventListener("DOMContentLoaded", function() {
  const video = document.querySelector(".hero-video video");
  if (video) {
    video.playbackRate = 0.3; // adjust speed here
  }
});
