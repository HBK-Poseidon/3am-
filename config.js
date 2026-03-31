(function () {
  const defaultConfig = {
    eyebrow: "Sterling FLW endorsed • Online registration form",
    title: "NORLAND INVESTMENT REGISTRATION PORTAL",
    lead: "Proceed to fill the form correctly to successfully register for the Norland Investment Inc.",
    heroCtaText: "Start registration",
    heroSecondaryText: "View packages",
    packagesTitle: "Package options (from the form)",
    packagesIntro:
      "Choose one package in the Google Form. Payout times stated in the form are 3 hours for Student/Worker and 5 hours for VIP.",
    packages: [
      "Student package: N10,000 → N20,000 • N20,000 → N40,000 • N30,000 → N60,000 • N40,000 → N80,000 (3 hrs)",
      "Worker package: N50,000 → N100,000 • N100,000 → N200,000 • N200,000 → N400,000 • N300,000 → N400,000 • N400,000 → N800,000 (3 hrs)",
      "VIP package: 500k → 1M • 1M → 2M • 2M → 4M • 3M → 6M • 5M → 10M (5 hrs)",
    ],
    formFields: [
      "Name, age, gender, occupation, phone",
      "State of origin (Nigeria list)",
      "Package choice (Student, Worker, VIP)",
      "Bank account name, number, bank",
      "Payment status and proof via WhatsApp",
    ],
    registerTitle: "Register via Google Form",
    registerIntro: "Click below to open the official registration form and fill in the requested details.",
    registerLink:
      "https://docs.google.com/forms/d/e/1FAIpQLSeOkeGCBT0orJMVX7n3A7byY7uIGVh9tT1N3UBaI5SANGnV2A/viewform?usp=pp_url",
    reminderTitle: "Reminder",
    reminderText: "Never share passwords. Confirm legitimacy before sending money or personal data.",
  };

  function loadConfig() {
    try {
      const saved = localStorage.getItem("portalConfig");
      return saved ? { ...defaultConfig, ...JSON.parse(saved) } : defaultConfig;
    } catch (e) {
      console.warn("Portal config load failed; using defaults", e);
      return defaultConfig;
    }
  }

  function applyConfig(cfg) {
    const setText = (id, value) => {
      const el = document.getElementById(id);
      if (el && typeof value === "string") el.textContent = value;
    };

    setText("heroEyebrow", cfg.eyebrow);
    setText("heroTitle", cfg.title);
    setText("heroLead", cfg.lead);
    setText("heroCta", cfg.heroCtaText);
    setText("heroSecondary", cfg.heroSecondaryText);
    setText("packagesTitle", cfg.packagesTitle);
    setText("packagesIntro", cfg.packagesIntro);
    setText("registerTitle", cfg.registerTitle);
    setText("registerIntro", cfg.registerIntro);
    setText("reminderTitle", cfg.reminderTitle);
    setText("reminderText", cfg.reminderText);

    const regLink = document.getElementById("registerLink");
    if (regLink && cfg.registerLink) regLink.href = cfg.registerLink;

    const formList = document.getElementById("formList");
    if (formList && Array.isArray(cfg.formFields)) {
      formList.innerHTML = cfg.formFields.map((item) => `<li>${item}</li>`).join("");
    }

    const packageList = document.getElementById("packageList");
    if (packageList && Array.isArray(cfg.packages)) {
      packageList.innerHTML = cfg.packages.map((item) => `<li>${item}</li>`).join("");
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    const cfg = loadConfig();
    applyConfig(cfg);
  });
})();
