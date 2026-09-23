// neighbro.place — voice and chrome. The premium face: espresso, terrace, few words.
(function () {
  // the storefront's logo (landing/index.html, .brand .mark)
  const LOGO = `<svg viewBox="0 0 96 96"><circle cx="48" cy="48" r="46" fill="none" stroke="currentColor" stroke-width="2.5"/>
    <g transform="translate(16.3,16.8) scale(0.88)"><rect x="50" y="10" width="7" height="14" rx="2" fill="currentColor"/>
    <path d="M36 4 L64 28 V57 H32 L20 67 V57 H8 V28 Z" fill="currentColor" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/></g></svg>`;

  window.BRAND = {
    id: "neighbro",
    primary: "en",
    secondary: "ru",
    handle: "@neighbro.place",
    site: "neighbro.place",
    mark: `${LOGO}<span>neighbro</span>`,
    swipe: { en: "swipe", ru: "листай" },

    deco(s, i, n, fmt) {
      if (s.type === "avatar" || s.type === "highlight") return "";
      const crops = '<i class="crop tl"></i><i class="crop tr"></i><i class="crop bl"></i><i class="crop br"></i>';
      const plate = i === 0 && s.type === "cover" && fmt === "post"
        ? `<div class="plate">Field study <b>Nº ${s.plate || "01"}</b> · neighbro.place</div>` : "";
      return crops + plate;
    },

    avatar() {
      return LOGO.replace("<svg ", '<svg class="av-logo" ');
    },
  };
})();
