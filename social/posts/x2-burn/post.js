// Carousel: one burn slide parked at four moments (t, s) of its timeline.
const BASE = {
    type: "burn",
    photo: "/social/img/tavli-coffee.jpg",
    photoPos: "center 55%",
    zone: { en: "Block", ru: "Квартал" },
    clock: "17:00",
    phrase: { en: "Tavli at five, anyone? Coffee's on me.", ru: "Тавли в пять, кто со мной? Кофе с меня." },
    left: { en: "left", ru: "осталось" },
    gone: { en: "It's gone.", ru: "Её больше нет." },
    why: { en: "It was for the people nearby.", ru: "Она была для тех, кто рядом." },
    action: { en: "Request access — link in bio", ru: "Запросить доступ — ссылка в профиле" },
  };

window.POST = {
  rubric: { en: "Field notes", ru: "Полевые заметки" },
  slides: [2.9, 5.6, 7.3, 9.9].map((t) => ({ ...BASE, t })),
};
