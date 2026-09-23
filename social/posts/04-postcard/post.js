window.POST = {
  rubric: { en: "Postcards", ru: "Открытки" },
  slides: [
    {
      type: "postcard",
      side: "front",
      facade: 4,
      object: true,
      rot: -4,
      greet: ["Greetings from", "the block"],
      city: "LIMASSOL · OCTOBER",
      sub: "Привет из района. Лимассол, октябрь.",
    },
    {
      type: "postcard",
      side: "back",
      rot: 2,
      msg: {
        en: "Dear 2B,\nthe sea is still warm,\nthe figs are gone,\nthe cat is yours now (sorry).\nCoffee, finally?\n— 3A",
        ru: "Дорогая 2Б, море ещё тёплое, инжира больше нет, кот теперь ваш (простите). Может, наконец кофе? — 3А",
      },
      stamp: ["CYPRUS", "OCT 2026"],
      postmark: ["LIMASSOL · 14 OCT", "2026"],
      to: { en: "To: whoever lives\nabove the bakery", ru: "" },
    },
    {
      type: "statement",
      eyebrow: { en: "Honestly though", ru: "Если честно" },
      text: { en: "A postcard takes\na week. A line on\nneighbro takes\na *moment*.", ru: "Открытка идёт неделю. Строка в neighbro — мгновение." },
      size: "m",
      note: { en: "And it's gone in 4 h 20 min. Like the figs.", ru: "И исчезает через 4 ч 20 мин. Как инжир." },
    },
    {
      type: "cta",
      eyebrow: { en: "Opening area by area", ru: "Открываемся районами" },
      title: { en: "Which block\nis next?", ru: "Какой район следующий?" },
      action: { en: "Request access — link in bio", ru: "Запросить доступ — ссылка в профиле" },
      chip: { en: "by invitation · soon", ru: "по приглашению · скоро" },
    },
  ],
};
