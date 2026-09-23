window.POST = {
  rubric: { en: "Postcards", ru: "Открытки" },
  slides: [
    {
      type: "postcard",
      side: "front",
      facade: 9,
      object: true,
      rot: 3,
      greet: ["See you on", "the block"],
      city: "COMING TO YOUR AREA",
      sub: "До встречи в районе. Скоро рядом с тобой.",
    },
    {
      type: "postcard",
      side: "back",
      rot: -2,
      msg: {
        en: "Dear future neighbor,\nwe're opening area\nby area. Save us a seat\non the bench.\nThe freddo is on us.\n— neighbro",
        ru: "Дорогой будущий сосед, мы открываемся районами. Займи нам место на скамейке. Фредо — за нами. — neighbro",
      },
      stamp: ["NEIGHBRO", "BY INVITATION"],
      postmark: ["YOUR BLOCK · SOON", "2026"],
      to: { en: "To: you, reading this\nbetween two floors", ru: "" },
    },
    {
      type: "steps",
      eyebrow: { en: "When we open near you", ru: "Когда откроемся рядом" },
      title: { en: "Say. Match.\nLet go.", ru: "Скажи. Совпади. Отпусти." },
      items: [
        { icon: "pen", t: { en: "One short line goes\nto people close to you", ru: "Одна короткая строка уходит людям рядом" } },
        { icon: "plus", t: { en: "Both plus each other —\na private chat opens", ru: "Взаимный плюс — открывается приватный чат" } },
        { icon: "fade", t: { en: "4 h 20 min later\nthe line is gone", ru: "Через 4 ч 20 мин строка исчезает" } },
      ],
    },
    {
      type: "cta",
      eyebrow: { en: "By invitation · soon", ru: "По приглашению · скоро" },
      title: { en: "The block\nis waiting", ru: "Район ждёт" },
      action: { en: "Request access — link in bio", ru: "Запросить доступ — ссылка в профиле" },
      chip: { en: "opening area by area", ru: "открываемся районами" },
    },
  ],
};
