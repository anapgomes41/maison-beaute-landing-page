// Scroll reveal
const observer = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add("visible");
      observer.unobserve(e.target);
    }
  });
}, {
  threshold: 0.1,
  rootMargin: "0px 0px -40px 0px"
});

document.querySelectorAll(".scroll-reveal").forEach((el) => {
  observer.observe(el);
});

lucide.createIcons();

// Config
const defaultConfig = {
  hero_title: "Reveal Your Beauty With Luxury Care",
  hero_subtitle: "Where confidence meets elegance. Indulge in personalized beauty treatments crafted exclusively for the modern woman.",
  cta_text: "Book Your Appointment on WhatsApp",
  services_title: "Our Signature Services",
  why_title: "Why Women Trust Us",
  business_name: "Maison Beauté",
  business_address: "123 Elegance Avenue, Beverly Hills, CA 90210",
  business_hours: "Mon–Sat: 9AM – 8PM · Sun: 10AM – 5PM",
  background_color: "#FFFFFF",
  surface_color: "#F7EFEA",
  text_color: "#4A342E",
  primary_action_color: "#C8A97E",
  secondary_action_color: "#D9B8A8",
  font_family: "Playfair Display",
  font_size: 16
};

function applyConfig(config) {
  const c = { ...defaultConfig, ...config };

  const t = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };

  t("hero-title", c.hero_title);
  t("hero-subtitle", c.hero_subtitle);
  t("hero-cta-text", c.cta_text);
  t("services-title", c.services_title);
  t("why-title", c.why_title);
  t("nav-logo", c.business_name);
  t("footer-logo", c.business_name);
  t("contact-address", c.business_address);
  t("contact-hours", c.business_hours);

  document.body.style.backgroundColor = c.background_color;
}

function lighten(hex, pct) {
  const num = parseInt(hex.replace("#", ""), 16);
  const r = Math.min(255, (num >> 16) + pct);
  const g = Math.min(255, ((num >> 8) & 0xff) + pct);
  const b = Math.min(255, (num & 0xff) + pct);

  return `#${(1 << 24 | r << 16 | g << 8 | b)
    .toString(16)
    .slice(1)}`;
}