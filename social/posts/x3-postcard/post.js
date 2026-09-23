// Carousel: a postcard from the block. Front, back, the back after 4 h 20 min, the way in.
const CARD = {
  photo: "/social/img/lane-bench.jpg", photoPos: "40% 55%",
  fill: "/social/img/tavli-komboloi.jpg", fillY: "40%",
  hi: { en: "Greetings from", ru: "Привет из" },
  place: { en: "Kakopetria", ru: "Какопетрии" },
  foot: { en: "Cyprus · the lane by the river", ru: "Кипр · переулок у реки" },
  msg: {
    en: "Neighbours!\nTavli at five,\nunder the plane tree.\nI'll bring coffee.\n— second floor",
    ru: "Соседи!\nТавли в пять,\nпод платаном.\nКофе с меня.\n— со второго",
  },
  to: { en: "Everyone nearby\nthe lane by the river\nKakopetria", ru: "Всем, кто рядом\nпереулок у реки\nКакопетрия" },
  head: { en: "Postcard · Открытка", ru: "Открытка · Postcard" },
  stampImg: "/social/img/tavli-coffee.jpg",
  stamp: false,
  town: { en: "Kakopetria", ru: "Какопетрия" },
};

window.POST = {
  rubric: { en: "Postcards", ru: "Открытки" },
  slides: [
    { ...CARD, type: "pcfront",
      caption: { en: "A postcard came. From downstairs.", ru: "Пришла открытка. От соседа снизу." } },
    { ...CARD, type: "pcback",
      caption: { en: "Everyone nearby will see it…", ru: "Её увидят все, кто рядом…" } },
    { ...CARD, type: "pcback", faded: true, tilt: -1.5, gone: { en: "4:20 · gone", ru: "4:20 · всё" },
      caption: { en: "…for 4 h 20 min only.", ru: "…и только 4 ч 20 мин." } },
    { ...CARD, type: "pcback", tilt: 1,
      msg: { en: "One line\nto the people nearby.\nGone after\n4 h 20 min.\n— neighbro.place", ru: "Одна строка —\nлюдям рядом.\nЧерез 4 ч 20 мин\nеё нет.\n— neighbro.place" },
      to: { en: "You\nrequest access —\nlink in bio", ru: "Тебе\nзапросить доступ —\nссылка в профиле" },
      caption: { en: "Pull up a chair.", ru: "Присаживайся." } },
  ],
};
