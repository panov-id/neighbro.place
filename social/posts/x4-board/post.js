// Carousel: the block board outside the kafenio, at four moments of one timeline.
const NOTES = [
  { kind: "label", x: 84, y: 9, w: 460, rot: -2, in: 0.2, tape: true, text: { en: "The block board", ru: "Доска квартала" }, sub: false },
  { kind: "polaroid", x: 600, y: 11, w: 380, rot: 5, in: 0.6, tape: true, photo: "/social/img/tavli-komboloi.jpg", pos: "center 40%",
    text: { en: "Day 7. Still playing himself.", ru: "День 7. Всё ещё сам с собой." } },
  { kind: "sticky", x: 96, y: 19, w: 450, rot: -4, in: 1.2, out: 5.4, left: "4:12 left",
    text: { en: "Tavli at five, anyone? Coffee's on me.", ru: "Тавли в пять, кто со мной? Кофе с меня." } },
  { kind: "card", x: 560, y: 46, w: 430, rot: 3, in: 1.8, out: 6.0, left: "2:40 left",
    text: { en: "Going to the market? Grab me bread, I'll pay back.", ru: "Кто на рынок? Возьмите хлеба — верну." } },
  { kind: "paper", x: 104, y: 50, w: 410, rot: -2, in: 2.4, out: 4.8, left: "0:35 left",
    text: { en: "Music by the river at eight. Come along.", ru: "Музыка у реки в восемь. Приходите." } },
  { kind: "sticky pink", x: 330, y: 71, w: 400, rot: 4, in: 3.0, out: 6.6, left: "1:50 left",
    text: { en: "Seen a blue mug? It was on the sill.", ru: "Кто видел синюю кружку? Стояла на окне." } },
  { kind: "paper late", x: 150, y: 27, w: 780, rot: -1.5, in: 7.3, tape: true,
    text: { en: "After 4 h 20 min the wind takes the note. Nothing old piles up here.", ru: "Через 4 ч 20 мин записку уносит ветер. Старое тут не копится." } },
  { kind: "cta", x: 130, y: 58, w: 820, rot: 2.5, in: 8.4, tape: true,
    text: { en: "Pin yours.\n*neighbro.place*", ru: "Повесь свою. Запросить доступ — ссылка в профиле" } },
];

window.POST = {
  rubric: { en: "The block board", ru: "Доска квартала" },
  slides: [4.2, 5.9, 7.8, 9.9].map((t) => ({ type: "board", notes: NOTES, t })),
};
