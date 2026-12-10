const SYMPTOMS = {
  whistle: {
    unit: "turbine",
    title: "Подшипники картриджа или задевание крыльчатки",
    text: "Свист, который растёт с оборотами, чаще всего турбина: люфт вала или крыльчатка цепляет корпус. Реже виноват треснувший патрубок. Это слышно иначе и чинится дешевле.",
    note: "Если вал ещё в допуске, часто достаточно геометрии. Картридж тогда не трогаем.",
    time: "1–2 дня",
    formNote: "Симптом: свист на разгоне. Хочу понять, картридж это или геометрия."
  },
  oil: {
    unit: "turbine",
    title: "Уплотнения картриджа, реже — вентиляция картера",
    text: "Масло во впуске или на горячем выходе значит, что маслосъёмные кольца уже не держат. От этого коксуется геометрия, а дизель может пойти в разнос.",
    note: "Сначала проверяем вентиляцию картера. Иногда турбина ни при чём, и разбирать её не нужно.",
    time: "1–3 дня",
    formNote: "Симптом: масло в патрубках турбины. Нужна дефектовка, не замена наугад."
  },
  boost: {
    unit: "turbine",
    title: "Геометрия, актуатор или утечка наддува",
    text: "Нет тяги и ошибка вроде P0299 ещё не значит, что турбина под замену. Часто клинит геометрию, отказывает актуатор или травит патрубок. Картридж при этом может быть живым.",
    note: "Актуатор и геометрию проверяем отдельно, до того как предлагать картридж.",
    time: "1–2 дня",
    formNote: "Симптом: нет тяги, ошибка наддува. Проверьте геометрию и актуатор."
  },
  play: {
    unit: "rack",
    title: "Втулка рейки, упор или шарниры",
    text: "Стук на гребенке и пустой ход руля — это износ втулки, поджима или наконечников. На диагностике отделяем рейку от тяг, чтобы не менять живое.",
    note: "Если стучат только наконечники, рейку не вскрываем. Скажем об этом до работ.",
    time: "1–2 дня",
    formNote: "Симптом: люфт и стук руля. Нужно понять, рейка это или наконечники."
  },
  leak: {
    unit: "rack",
    title: "Сальники, реже — корпус распределителя",
    text: "Мокрый пыльник или пятно под рейкой — сальники. Без жидкости гидравлика добивает насос, течь лучше не тянуть.",
    note: "Пыльники меняем вместе с сальниками. Старый рваный пыльник возвращает течь за пару тысяч километров.",
    time: "1–2 дня",
    formNote: "Симптом: течь рулевой рейки. Нужен ремонт сальников, не замена узла целиком."
  },
  eps: {
    unit: "rack",
    title: "Датчик момента, мотор или червячный редуктор",
    text: "Руль тяжелеет рывками или висит ошибка EPS. Часто виноват датчик момента, мотор или червяк, а не вся рейка. Целиком её в этом случае менять не нужно.",
    note: "Если блоку нужна адаптация после сборки, говорим об этом до начала и делаем её здесь.",
    time: "2–4 дня",
    formNote: "Симптом: тяжёлый руль, ошибка EPS. Интересует ремонт, не замена рейки."
  }
};

const navWrap = document.querySelector(".nav-wrap");
const toggle = document.querySelector(".nav-toggle");
const menu = document.querySelector(".nav-menu");
const form = document.querySelector("#request");
const year = document.querySelector("#year");

if (year) year.textContent = String(new Date().getFullYear());

function onScroll() {
  navWrap.classList.toggle("is-stuck", window.scrollY > 8);
}

window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

function setMenu(open) {
  menu.hidden = !open;
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
  document.body.classList.toggle("menu-open", open);
}

toggle.addEventListener("click", () => setMenu(menu.hidden));
menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !menu.hidden) setMenu(false);
});

const chips = document.querySelectorAll("[data-symptom]");
const panel = document.querySelector(".symptom-panel");
const symTitle = document.querySelector("#sym-title");
const symText = document.querySelector("#sym-text");
const symNote = document.querySelector("#sym-note");
const symTime = document.querySelector("#sym-time");
const symCta = document.querySelector("#sym-cta");
let currentSymptom = "whistle";

function renderSymptom(id) {
  const item = SYMPTOMS[id];
  if (!item) return;
  currentSymptom = id;
  chips.forEach((chip) => {
    chip.setAttribute("aria-pressed", String(chip.dataset.symptom === id));
  });
  symTitle.textContent = item.title;
  symText.textContent = item.text;
  symNote.textContent = item.note;
  symTime.textContent = item.time;
  symCta.dataset.unit = item.unit;
  symCta.dataset.note = item.formNote;
}

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    panel.classList.add("is-fading");
    window.setTimeout(() => {
      renderSymptom(chip.dataset.symptom);
      panel.classList.remove("is-fading");
    }, 140);
  });
});

renderSymptom("whistle");

function openForm(unit, note) {
  const unitField = document.querySelector("#unit");
  const noteField = document.querySelector("#note");
  if (unit) unitField.value = unit;
  if (note) noteField.value = note;
  setMenu(false);
  document.querySelector("#contacts").scrollIntoView({ behavior: "smooth", block: "start" });
  window.setTimeout(() => {
    if (window.matchMedia("(min-width: 861px)").matches) {
      document.querySelector("#name").focus();
    }
  }, 450);
}

document.addEventListener("click", (event) => {
  const trigger = event.target.closest("[data-unit]");
  if (!trigger || trigger.closest(".symptom-panel") && trigger !== symCta) return;
  if (!trigger.dataset.unit) return;
  if (trigger.matches("a, button")) event.preventDefault();
  openForm(trigger.dataset.unit, trigger.dataset.note || "");
});

function setInvalid(field, invalid) {
  const wrap = field.closest(".field");
  wrap.classList.toggle("is-invalid", invalid);
  const error = wrap.querySelector(".field-error");
  if (error) error.hidden = !invalid;
  field.setAttribute("aria-invalid", String(invalid));
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = form.querySelector("#name");
  const phone = form.querySelector("#phone");
  const digits = phone.value.replace(/\D/g, "");
  const nameOk = name.value.trim().length > 1;
  const phoneOk = digits.length >= 10;
  setInvalid(name, !nameOk);
  setInvalid(phone, !phoneOk);
  if (!nameOk || !phoneOk) return;

  const unitLabel = form.querySelector("#unit").selectedOptions[0].textContent;
  const car = form.querySelector("#car").value.trim();
  const note = form.querySelector("#note").value.trim();
  form.hidden = true;
  const success = document.querySelector("#form-success");
  success.hidden = false;
  const summary = success.querySelector("#success-summary");
  summary.textContent = [unitLabel, car, note].filter(Boolean).join(" · ");
});

const revealNodes = document.querySelectorAll(".reveal");
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.16 }
  );
  revealNodes.forEach((node) => observer.observe(node));
} else {
  revealNodes.forEach((node) => node.classList.add("is-in"));
}
