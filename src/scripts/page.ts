// Page behaviour: «зараз» marker, format picker, school-day switcher, mobile action bar, menu.
// Everything here is progressive: without JS the page shows the default state and all text.

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- 1. «Зараз» за Києвом ---------- */
function kyivNow(): { day: number; h: number; m: number } {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Kyiv", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  return { day, h: Number(get("hour")), m: Number(get("minute")) };
}
const now = kyivNow();
const nowH = now.h + now.m / 60;
const isSchoolTime = now.day >= 1 && now.day <= 5 && nowH >= 8 && nowH < 21;
const pad = (n: number) => String(n).padStart(2, "0");
const nowLabel = `Зараз ${pad(now.h)}:${pad(now.m)}`;

if (isSchoolTime) {
  document.querySelectorAll<HTMLElement>("[data-now-scope]").forEach((el) => {
    el.style.setProperty("--now", String(nowH));
    el.classList.add("has-now");
  });
  document.querySelectorAll<HTMLElement>("[data-now-text]").forEach((el) => { el.textContent = nowLabel; });
  document.querySelectorAll<HTMLElement>("[data-now-fallback]").forEach((el) => {
    el.textContent = `${nowLabel} за Києвом — червона позначка на шкалі. Заняття у форматі «Повний день» починаються о 09:00.`;
  });
}

/* ---------- 2. Підбір формату ---------- */
type Result = { format: string; name: string; price: string; unit: string; time: string; extra: string };
const DOC = "+ Документ про освіту — 4 900 ₴ за клас, додається до будь-якого формату.";

function pick(sit: string, g: number): Result {
  const cls = `${g} клас`;
  switch (sit) {
    case "school":
      return { format: "second", name: "Друга зміна", price: "4 500 ₴", unit: "за 40 уроків",
        time: `Уроки 15:00–17:00 або 17:00–20:00, ${cls}`,
        extra: g <= 10 ? "Або «Вільне відвідування» — 2 200 ₴ за 4 тижні, 14:00–16:00." : DOC };
    case "abroad":
      if (g <= 10) {
        return { format: "free", name: "Вільне відвідування", price: "2 200 ₴", unit: "за 4 тижні · 16–32 уроки",
          time: `Уроки 14:00–16:00, ${cls}`, extra: "Допоможемо з документами, якщо ви за кордоном. " + DOC };
      }
      return { format: "second", name: "Друга зміна", price: "4 500 ₴", unit: "за 40 уроків",
        time: `Уроки 15:00–17:00 або 17:00–20:00, ${cls}`, extra: "«Вільне відвідування» — для 1–10 класів. " + DOC };
    case "doc":
      return { format: "", name: "Документ про освіту", price: "4 900 ₴", unit: "за клас · екстернат",
        time: `1 контрольна на рік, 100% онлайн; зарахування онлайн + пошта, ${cls}`,
        extra: "Для самопідготовки — «Без вчителя» у зручний час; вартість уточніть у Telegram." };
    case "nmt":
      return { format: "", name: "Репетитор / НМТ", price: "1 680 ₴", unit: "за 8 уроків · 210 ₴ за урок",
        time: `Мінігрупи до 5 учнів, ${cls}. Розклад занять уточніть у Telegram.`,
        extra: g >= 9 ? "Предмети: українська мова, математика, англійська, історія України." : "Предмети: українська мова, математика, англійська." };
    default: {
      const low = g <= 5;
      const lessons = g <= 4 ? "64 уроки" : g === 5 ? "68 уроків" : g === 6 ? "80 уроків" : "100 уроків";
      return { format: "full", name: "Повний день", price: low ? "6 800 ₴" : "7 960 ₴", unit: `за 4 тижні · ${lessons}`,
        time: `Уроки 09:00–15:00, ${cls}`, extra: DOC };
    }
  }
}

const picker = document.querySelector<HTMLElement>("[data-picker]");
const card = document.querySelector<HTMLElement>("[data-result]");
if (picker && card) {
  const update = () => {
    const sit = picker.querySelector<HTMLInputElement>('input[name="situation"]:checked')?.value ?? "online";
    const g = Number(picker.querySelector<HTMLInputElement>('input[name="grade"]:checked')?.value ?? 1);
    const r = pick(sit, g);
    const apply = () => {
      (Object.keys(r) as (keyof Result)[]).forEach((k) => {
        const slot = card.querySelector<HTMLElement>(`[data-slot="${k}"]`);
        if (slot) slot.textContent = r[k];
      });
      card.dataset.format = r.format;
      card.querySelectorAll<HTMLElement>("[data-row]").forEach((row) => row.classList.toggle("is-on", row.dataset.row === r.format));
    };
    if (reduce) { apply(); return; }
    card.classList.add("is-changing");
    window.setTimeout(() => { apply(); card.classList.remove("is-changing"); }, 110);
  };
  picker.addEventListener("change", update);
  card.querySelectorAll<HTMLElement>("[data-row]").forEach((row) => row.classList.toggle("is-on", row.dataset.row === "full"));
}

/* ---------- 3. День навчання ---------- */
const dayBox = document.querySelector<HTMLElement>("[data-day]");
if (dayBox) {
  const ids = ["mon", "tue", "wed", "thu", "fri"];
  const show = (id: string, animate: boolean) => {
    dayBox.querySelectorAll<HTMLButtonElement>("[data-day-btn]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.dayBtn === id)));
    dayBox.querySelectorAll<HTMLOListElement>("[data-day-list]").forEach((ol) => {
      const on = ol.dataset.dayList === id;
      ol.hidden = !on;
      if (on && animate && !reduce) {
        ol.classList.remove("is-in");
        void ol.offsetWidth;
        ol.classList.add("is-in");
      }
    });
  };
  dayBox.addEventListener("click", (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>("[data-day-btn]");
    if (b?.dataset.dayBtn) show(b.dataset.dayBtn, true);
  });
  // «Зараз» row in today's list
  if (isSchoolTime) {
    const today = ids[now.day - 1];
    const ol = dayBox.querySelector<HTMLOListElement>(`[data-day-list="${today}"]`);
    if (ol) {
      const li = document.createElement("li");
      li.className = "lesson lesson--now";
      li.setAttribute("aria-hidden", "true");
      li.innerHTML = `<span class="lesson__t num">${pad(now.h)}:${pad(now.m)}</span><span class="lesson__s">зараз</span>`;
      const next = Array.from(ol.querySelectorAll<HTMLElement>("li[data-t]")).find((x) => {
        const [h, m] = (x.dataset.t ?? "0:0").split(":").map(Number);
        return h + m / 60 > nowH;
      });
      ol.insertBefore(li, next ?? null);
      ol.querySelectorAll<HTMLElement>("li").forEach((x, j) => x.style.setProperty("--j", String(j)));
      show(today, false);
    }
  }
}

/* ---------- 4. Нижня панель дій (телефон) ---------- */
const bar = document.querySelector<HTMLElement>("[data-actionbar]");
const heroCta = document.querySelector<HTMLElement>("[data-hero-cta]");
if (bar && heroCta && "IntersectionObserver" in window) {
  new IntersectionObserver(([e]) => {
    bar.classList.toggle("is-shown", !e.isIntersecting && e.boundingClientRect.top < 0);
  }).observe(heroCta);
}

/* ---------- 5. Меню: закрити після вибору якоря ---------- */
const menu = document.querySelector<HTMLDetailsElement>("details.menu");
menu?.addEventListener("click", (e) => {
  if ((e.target as HTMLElement).closest("a")) menu.open = false;
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu?.open) { menu.open = false; menu.querySelector("summary")?.focus(); }
});
