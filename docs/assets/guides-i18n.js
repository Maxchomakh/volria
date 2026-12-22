(function () {
  var body = document.body;
  window.VOLRIA_I18N = {
    en: {
      title: body.getAttribute("data-title-en") || document.title,
      description: body.getAttribute("data-desc-en") || "",
      skip: "Skip to content",
      brand_sub: "Business introducer",
      nav_home: "Home",
      nav_guides: "Guides",
      nav_contact: "Contact",
      lang_label: "Language",
      foot_copy: "Volria Online · International business introducer",
      foot_guides: "Guides",
      foot_archive: "VOLRIA Blockchain Archive",
      foot_legal: "Legal notice"
    },
    fr: {
      title: body.getAttribute("data-title-fr") || document.title,
      description: body.getAttribute("data-desc-fr") || "",
      skip: "Aller au contenu",
      brand_sub: "Apporteur d’affaires",
      nav_home: "Accueil",
      nav_guides: "Guides",
      nav_contact: "Contact",
      lang_label: "Langue",
      foot_copy: "Volria Online · Apporteur d’affaires international",
      foot_guides: "Guides",
      foot_archive: "VOLRIA Blockchain Archive",
      foot_legal: "Mentions légales"
    }
  };
})();
