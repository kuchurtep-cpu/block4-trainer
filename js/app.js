/* =========================================================
   БЛОК 4 — интерактивный тренажёр
   Данные, проверка, сохранение прогресса
   ========================================================= */

const SECTIONS = [
  {
    id: "tenses",
    nav: "Времена",
    title: "TENSES · РАСКРОЙ СКОБКИ",/* =========================================================
   БЛОК 4 — интерактивный тренажёр
   Данные, проверка, сохранение прогресса
   ========================================================= */

const SECTIONS = [
  {
    id: "tenses",
    nav: "Времена",
    title: "TENSES · РАСКРОЙ СКОБКИ",
    hint: "Поставь глагол в нужную форму. В некоторых предложениях два пропуска. Предложения идут в случайном порядке.",
    shuffle: true,
    items: [
      {
        type: "text",
        text: "After she {} (take) her first flight in 1920, she immediately knew she wanted to become a pilot.",
        answers: ["had taken", "took"]
      },
      {
        type: "text",
        text: "For decades, her courage and determination {} (inspire) women around the world to pursue careers in aviation and science.",
        answers: ["have inspired", "have been inspiring"]
      },
      {
        type: "text",
        text: "In 1990, J.K. Rowling {} (travel) by train from Manchester to London when the idea for Harry Potter suddenly came into her head.",
        answers: ["was travelling", "was traveling"]
      },
      {
        type: "text",
        text: "They {} (wait) for their luggage at the baggage claim when they {} (hear) a strange announcement.",
        answers: [["were waiting"], ["heard"]]
      },
      {
        type: "text",
        text: "She {} (never / see) the ocean before she {} (move) to the coastal town.",
        answers: [["had never seen"], ["moved"]]
      },
      {
        type: "text",
        text: "By the time the rescue team {} (arrive), the climbers {} (already / find) shelter from the storm.",
        answers: [["arrived"], ["had already found"]]
      },
      {
        type: "text",
        text: "I {} (just / see) a shooting star, but I didn't have time to make a wish.",
        answers: ["had just seen"]
      },
      {
        type: "text",
        text: "She {} (work) as a flight attendant for five years, and she still loves her job.",
        answers: ["has worked", "has been working"]
      },
      {
        type: "text",
        text: "While the passengers {} (board) the plane, the captain {} (speak) to the ground crew.",
        answers: [["were boarding"], ["was speaking"]]
      },
      {
        type: "text",
        text: "He {} (realize) that he {} (leave) his passport at home only when he reached the check-in desk.",
        answers: [["realized", "realised"], ["had left"]]
      },
      {
        type: "text",
        text: "While the pilot {} (check) the route, the co-pilot suddenly {} (notice) a warning light on the dashboard.",
        answers: [["was checking"], ["noticed"]]
      },
      {
        type: "text",
        text: "After the mechanic {} (repair) the engine, he {} (start) the final safety test.",
        answers: [["had repaired", "repaired"], ["started"]]
      },
      {
        type: "text",
        text: "This is the first time I {} (fly) in a business class, and the service is amazing!",
        answers: ["have flown"]
      }
    ]
  },
  {
    id: "a5-a8",
    nav: "A5–A8",
    title: "A5–A8 · ВЫБЕРИ ПРАВИЛЬНЫЙ ВАРИАНТ",
    hint: "Выбери один вариант ответа.",
    items: [
      {
        type: "radio",
        text: "Of all the candidates interviewed yesterday, Sarah spoke {} and answered every question with confidence.",
        options: ["clearlier", "more clearly", "most clearly", "the clearest", "clearer"],
        answers: ["most clearly"]
      },
      {
        type: "radio",
        text: "{} copies of his latest book have already been sold out.",
        options: ["Thousand", "A thousand", "Thousandth", "Thousand of", "Thousands"],
        answers: ["A thousand"]
      },
      {
        type: "radio",
        text: "I'm pretty sure Betty is {} cook I know.",
        options: ["most worst", "the worst", "worse", "the baddest", "worser"],
        answers: ["the worst"]
      },
      {
        type: "radio",
        text: "When babies first learn to stand they hold on to something to support {}.",
        options: ["them", "theirselves", "theiself", "themselves", "themself"],
        answers: ["themselves"]
      },
      {
        type: "radio",
        text: "When I was young people spoke {} than they are now.",
        options: ["the most polite", "more politely", "the most politest", "more polite", "polite"],
        answers: ["more politely"]
      }
    ]
  },
  {
    id: "mistakes",
    nav: "Ошибки",
    title: "НАЙДИ ОШИБКУ · 5 ПРЕДЛОЖЕНИЙ",
    hint: "В каждом предложении один из подчёркнутых фрагментов содержит ошибку. Укажи номер этого фрагмента.",
    items: [
      {
        type: "radio",
        optionPrefix: "Фрагмент ",
        html: `<span class="frag">Although Harry had spent</span><sup class="frag-num">1</sup> nearly two years studying at Hogwarts, he was still surprised to learn that the <span class="frag">school library contained more than</span><sup class="frag-num">2</sup> <span class="frag">five thousands books, many of which</span><sup class="frag-num">3</sup> <span class="frag">had been written by famous witches</span><sup class="frag-num">4</sup> and wizards centuries before his arrival.`,
        options: ["1", "2", "3", "4"],
        answers: ["3"]
      },
      {
        type: "radio",
        optionPrefix: "Фрагмент ",
        html: `<span class="frag">If you rise your voice</span><sup class="frag-num">1</sup>, the listener <span class="frag">is likely to stop</span><sup class="frag-num">2</sup> listening to <span class="frag">what</span><sup class="frag-num">3</sup> you are saying and, instead, <span class="frag">will only focus on the tone of voice</span><sup class="frag-num">4</sup>.`,
        options: ["1", "2", "3", "4"],
        answers: ["1"]
      },
      {
        type: "radio",
        optionPrefix: "Фрагмент ",
        html: `<span class="frag">Workers complain about</span><sup class="frag-num">1</sup> the conditions in <span class="frag">what</span><sup class="frag-num">2</sup> they <span class="frag">have to work</span><sup class="frag-num">3</sup> <span class="frag">twelve hours a day</span><sup class="frag-num">4</sup> without proper breaks.`,
        options: ["1", "2", "3", "4"],
        answers: ["2"]
      },
      {
        type: "radio",
        optionPrefix: "Фрагмент ",
        html: `Before you <span class="frag">hand over the cash to the taxi driver</span><sup class="frag-num">1</sup>, <span class="frag">count your money carefully</span><sup class="frag-num">2</sup> <span class="frag">to make sure they are all there</span><sup class="frag-num">3</sup>, especially <span class="frag">if you have several different notes</span><sup class="frag-num">4</sup> in your wallet.`,
        options: ["1", "2", "3", "4"],
        answers: ["3"]
      },
      {
        type: "radio",
        optionPrefix: "Фрагмент ",
        html: `<span class="frag">Before the invention of the smartphone</span><sup class="frag-num">1</sup>, <span class="frag">very few people had imagined</span><sup class="frag-num">2</sup> that they would <span class="frag">one day carry so powerful</span><sup class="frag-num">3</sup> computers <span class="frag">in their pockets</span><sup class="frag-num">4</sup>.`,
        options: ["1", "2", "3", "4"],
        answers: ["3"]
      }
    ]
  },
  {
    id: "lexis",
    nav: "Лексика",
    title: "ЛЕКСИКА · A10–A12",
    hint: "Выбери слово, подходящее по смыслу.",
    items: [
      {
        type: "radio",
        text: "Once you feel {} about your speaking skills, you can even participate in online debates, where moderators will supply you with helpful feedback.",
        options: ["confident", "eager", "capable", "satisfied", "accustomed"],
        answers: ["confident"]
      },
      {
        type: "radio",
        text: "Once you feel confident about your speaking skills, you can even participate in online debates, where moderators will {} you with helpful feedback.",
        options: ["offer", "suggest", "supply", "recommend", "deliver"],
        answers: ["supply"]
      },
      {
        type: "radio",
        text: "On set he was impressed by the huge maze, which was moved by hydraulics, and he sometimes {} whether he was safe.",
        options: ["thought", "wondered", "asked", "doubted"],
        answers: ["wondered"]
      },
      {
        type: "radio",
        text: "The dim lighting caused a lot of real {}, but the other young actors were friendly and put no pressure on him.",
        options: ["fear", "afraid", "frighten", "scary"],
        answers: ["fear"]
      },
      {
        type: "radio",
        text: "The dim lighting caused a lot of real fear, but the other young actors were friendly and put no {} on him.",
        options: ["stress", "pressure", "force", "weight"],
        answers: ["pressure"]
      }
    ]
  },
  {
    id: "a13",
    nav: "A13",
    title: "A13 · ВЫБЕРИ ОТВЕТНУЮ РЕПЛИКУ",
    hint: "Выбери реплику, подходящую по смыслу к предложенной реплике-стимулу.",
    items: [
      {
        type: "radio",
        html: `<b>Hermione:</b> “I thought you were going to help me with my homework!”<br><b>Ron:</b> “________. I completely forgot about it.”`,
        options: [
          "“It’s no wonder.”",
          "“My bad.”",
          "“You can say that again.”",
          "“It serves you right.”",
          "“I couldn’t agree more.”"
        ],
        answers: ["“My bad.”"]
      },
      {
        type: "radio",
        html: `<b>Leo:</b> “Leo must be kidding!” <span class="muted">Выбери подходящую ответную реплику.</span>`,
        options: ["Willingly!", "Yes, he is.", "Looks like that.", "Same here."],
        answers: ["Looks like that."]
      },
      {
        type: "radio",
        html: `<b>— Could you do me a favour?</b> <span class="muted">Выбери подходящую ответную реплику.</span>`,
        options: ["Suit yourself.", "By all means.", "I fully agree.", "Not in the least."],
        answers: ["By all means."]
      }
    ]
  },
  {
    id: "b4-b6",
    nav: "B4–B6",
    title: "B4–B6 · ВСТАВЬ СЛОВО",
    hint: "Впиши подходящее слово. Там, где возможны варианты, подойдёт любой грамматически верный.",
    items: [
      {
        type: "text",
        text: "The train {} left before we reached the platform.",
        answers: ["had"]
      },
      {
        type: "text",
        text: "The town {} my grandparents were born is located near a picturesque lake.",
        answers: ["where", "in which"]
      },
      {
        type: "text",
        text: "He combined real British locations, such as Gloucester Cathedral, parts of Oxford and Alnwick Castle, with huge sets {} were built at Leavesden Studios.",
        answers: ["which", "that"]
      },
      {
        type: "text",
        text: "Some of my distant relatives, {} we hadn't seen for ages, came to our wedding.",
        answers: ["whom", "who"]
      },
      {
        type: "text",
        text: "It was a meeting {} purpose was to elect the chairman.",
        answers: ["whose"]
      },
      {
        type: "text",
        text: "Little by little, I came to understand {} my efforts to make other people happy were vain.",
        answers: ["why", "that"]
      }
    ]
  },
  {
    id: "b7-b8",
    nav: "B7–B8",
    title: "B7–B8 · ОДНО СЛОВО — ДВА ПРЕДЛОЖЕНИЯ",
    hint: "Одно и то же слово подходит в оба предложения. Впиши его один раз в общее поле.",
    items: [
      {
        type: "pair",
        text: "She {} up painting during the lockdown and now sells her artwork online.",
        text2: "It {} him nearly three hours to assemble the new wardrobe yesterday.",
        answers: ["took"]
      },
      {
        type: "pair",
        text: "He {} her a compliment, but she seemed embarrassed.",
        text2: "Have you already {} for the tickets?",
        answers: ["paid"]
      },
      {
        type: "pair",
        text: "They {} a fuss when the concert was canceled.",
        text2: "He {} an attempt to climb the mountain.",
        answers: ["made"]
      },
      {
        type: "pair",
        text: "He {} pride in his work and always strives for excellence.",
        text2: "She always {} your advice to heart.",
        answers: ["takes"]
      },
      {
        type: "pair",
        text: "Stop {} a fuss, everything will be fine.",
        text2: "{} an impression is important in interviews.",
        answers: ["making"]
      }
    ]
  },
  {
    id: "paraphrase",
    nav: "Перефраз",
    title: "ПЕРЕФРАЗ · НАПИШИ СЛИТНО, БЕЗ ПРОБЕЛОВ",
    hint: "Перепиши предложение, используя слово в скобках. Впиши только пропущенную часть — слитно, без пробелов, как в ЦТ.",
    items: [
      {
        type: "transform",
        prompt: "People say that this castle is over eight hundred years old.",
        frame: "This castle {} be over eight hundred years old.",
        keyword: "SAID",
        answers: ["is said to"]
      },
      {
        type: "transform",
        prompt: "Harry started learning about magic when he arrived at Hogwarts.",
        frame: "Harry {} about magic since he arrived at Hogwarts.",
        keyword: "BEEN",
        answers: ["has been learning"]
      },
      {
        type: "transform",
        prompt: "They say the hotel is haunted.",
        frame: "The hotel {} haunted.",
        keyword: "BELIEVED",
        answers: ["is believed to be"]
      },
      {
        type: "transform",
        prompt: "The last time she saw Bruce was last week.",
        frame: "She {} last week.",
        keyword: "SINCE",
        answers: ["hasn't seen Bruce since", "has not seen Bruce since"]
      },
      {
        type: "transform",
        prompt: "They say the paintings are worth over a million pounds.",
        frame: "The paintings {} worth over a million pounds.",
        keyword: "SAID",
        answers: ["are said to be"]
      }
    ]
  },
  {
    id: "extra",
    nav: "Лишнее",
    title: "ЛИШНЕЕ СЛОВО (B9–B18)",
    hint: "В каждой строке одно лишнее слово. Найди его и выпиши. Строки — это одно целое: читай их подряд, но лишнее слово ищи в каждой строке.",
    items: [
      {
        type: "extra",
        label: "B9",
        text: `Today, the publication of Harry Potter and the Philosopher's Stone have sounds like an event`,
        answers: ["have"]
      },
      {
        type: "extra",
        label: "B10",
        text: `that must have involved in fireworks and a brass band. In reality, the launch in June 1997`,
        answers: ["in"]
      },
      {
        type: "extra",
        label: "B11",
        text: `was very quiet. Bloomsbury had been printed only 500 hardback copies and 5,150`,
        answers: ["been"]
      },
      {
        type: "extra",
        label: "B12",
        text: `paperbacks, and around 300 of the hardbacks were sent to plenty libraries. Nobody was`,
        answers: ["plenty"]
      },
      {
        type: "extra",
        label: "B13",
        text: `treating the book such as the start of a global entertainment empire. It was simply a first`,
        answers: ["such"]
      },
      {
        type: "extra",
        label: "B14",
        text: `novel by an unknown writer. The author's name caused a small problem, too. Because of`,
        answers: ["of"]
      },
      {
        type: "extra",
        label: "B15",
        text: `Bloomsbury was worried that some boys might not to want to read a book by a woman,`,
        answers: ["to"]
      },
      {
        type: "extra",
        label: "B16",
        text: `Joanne Rowling became J.K. Rowling. Even the mistakes have become famous. Lots`,
        answers: ["Lots"]
      },
      {
        type: "extra",
        label: "B17",
        text: `collectors now look for copies in which "1 wand" appears in twice on the equipment list,`,
        answers: ["in"]
      },
      {
        type: "extra",
        label: "B18",
        text: `because this error helps them to identify the very first of printing.`,
        answers: ["of"]
      }
    ]
  },
  {
    id: "word-formation",
    nav: "Word formation",
    title: "WORD FORMATION (B19, B21)",
    hint: "Образуй нужную часть речи от слова в скобках.",
    items: [
      {
        type: "text",
        text: "Furthermore, growing your own food can {} (SIGNIFICANT) lower your monthly grocery bills while encouraging healthier eating habits.",
        answers: ["significantly"]
      },
      {
        type: "text",
        text: "Columbus was already a successful {} (DIRECT) when he read the book.",
        answers: ["director"]
      }
    ]
  }
];

/* ---------- стабильные id и порядок ---------- */

SECTIONS.forEach(section => {
  section.items.forEach((item, index) => {
    item.id = section.id + "-" + index;
    if (section.shuffle) item._order = Math.random();
  });
});

const STORAGE_KEY = "block4-trainer.v1";
const OK_COLOR = "#2e7d32";
const ERR_COLOR = "#c62828";

const emptyStore = () => ({v: 1, answers: {}, scores: {}, checked: {}});

/* ---------- сохранение ---------- */

function loadStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyStore();
    const data = JSON.parse(raw);
    const scores = data && typeof data.scores === "object" && data.scores ? data.scores : {};
    const checked = data && typeof data.checked === "object" && data.checked ? data.checked : {};
    Object.keys(scores).forEach(key => {
      if (!(key in checked)) checked[key] = true;
    });
    return {
      v: 1,
      answers: data && typeof data.answers === "object" && data.answers ? data.answers : {},
      scores,
      checked
    };
  } catch (error) {
    return emptyStore();
  }
}

let store = loadStore();

let saveTimer = null;
let statusTimer = null;

function setStatus(text, isError) {
  const el = document.getElementById("saveState");
  if (!el) return;
  el.classList.toggle("error", !!isError);
  el.innerHTML = isError ? esc(text) : '<span class="dot"></span>' + esc(text);
  clearTimeout(statusTimer);
  if (!isError) {
    statusTimer = setTimeout(() => {
      el.classList.remove("error");
      el.innerHTML = '<span class="dot"></span>Автосохранение включено';
    }, 1800);
  }
}

function persist(showStatus) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    if (showStatus) setStatus("Сохранено");
  } catch (error) {
    setStatus("Не удалось сохранить", true);
  }
}

function queueSave() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => persist(true), 300);
}

window.addEventListener("beforeunload", () => persist(false));
window.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden") persist(false);
});

/* ---------- утилиты ---------- */

const norm = value => String(value == null ? "" : value)
  .toLowerCase()
  .replace(/[’‘`]/g, "'")
  .replace(/[–—]/g, "-")
  .replace(/\s+/g, " ")
  .trim()
  .replace(/[.,!?;:]+$/, "");

const normNoSpaces = value => norm(value)
  .replace(/[\s'’`.,!?;:()\-–—]/g, "");

const esc = value => String(value)
  .replace(/&/g, "&amp;")
  .replace(/</g, "&lt;")
  .replace(/>/g, "&gt;")
  .replace(/"/g, "&quot;");

const sectionById = id => SECTIONS.find(section => section.id === id);

const itemElement = item => document.querySelector(`.task-item[data-item-id="${item.id}"]`);

function orderedItems(section) {
  if (!section.shuffle) return section.items;
  return [...section.items].sort((a, b) => a._order - b._order);
}

function gapAnswers(item, index) {
  if (Array.isArray(item.answers[0])) return item.answers[index] || [];
  return item.answers;
}

function isCorrect(value, answers) {
  const normalized = norm(value);
  return normalized !== "" && answers.some(answer => norm(answer) === normalized);
}

function isCorrectNoSpaces(value, answers) {
  const normalized = normNoSpaces(value);
  return normalized !== "" && answers.some(answer => normNoSpaces(answer) === normalized);
}

function answerText(item) {
  if (item.type === "text") {
    if (Array.isArray(item.answers[0])) {
      return item.answers
        .map((alts, index) => (index + 1) + ") " + alts.join(" / "))
        .join("; ");
    }
    return item.answers.join(" / ");
  }
  if (item.type === "extra") return item.answers.join(", ");
  return item.answers.join(" / ");
}

/* ---------- разметка ---------- */

function inputHtml(key, label, placeholder, extraClass, noSpaces) {
  return `<input type="text" data-key="${key}" aria-label="${esc(label)}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${esc(placeholder || "...")}"${extraClass ? ` class="${extraClass}"` : ""}${noSpaces ? ' data-nospace="true"' : ""}>`;
}

function renderTextInputs(item, text) {
  const parts = text.split("{}");
  const gapCount = parts.length - 1;
  let html = "";

  parts.forEach((part, index) => {
    html += esc(part);
    if (index < gapCount) {
      const key = gapCount === 1 ? item.id : item.id + "-g" + index;
      const label = gapCount === 1 ? "Пропущенное слово" : "Пропуск " + (index + 1);
      const wide = item.type === "transform" ? "input-wide" : "";
      const placeholder = item.type === "transform" ? "без пробелов" : item.placeholder;
      html += inputHtml(key, label, placeholder, wide, item.type === "transform");
    }
  });

  return html;
}

function withGap(text) {
  return text.replace("{}", '<span class="gap">?</span>');
}

function radioHtml(item) {
  const prefix = item.optionPrefix || "";
  return `<div class="radio-group">${item.options.map(option => `
    <label><input type="radio" name="radio-${item.id}" data-key="${item.id}" value="${esc(option)}"> <span>${prefix ? esc(prefix) : ""}${esc(option)}</span></label>
  `).join("")}</div>`;
}

function renderItem(item, index) {
  const number = index + 1;
  const hint = item.hint ? ` <span class="hint-word">${esc(item.hint)}</span>` : "";
  const note = item.note ? ` <span class="hint-word">${esc(item.note)}</span>` : "";
  const feedback = '<div class="feedback" aria-live="polite"></div>';

  if (item.type === "text") {
    return `<div class="task-item" data-item-id="${item.id}">
      <div class="task-text">${number}. ${renderTextInputs(item, item.text)}${hint}${note}</div>
      ${feedback}
    </div>`;
  }

  if (item.type === "transform") {
    return `<div class="task-item" data-item-id="${item.id}">
      <div class="transform-prompt"><span class="muted">${number}. Дано:</span> ${esc(item.prompt)}</div>
      <div class="transform-frame">${renderTextInputs(item, item.frame)}</div>
      <div class="transform-key">Нужное слово: <span class="keyword">${esc(item.keyword)}</span> <span class="hint-word">без пробелов</span></div>
      ${feedback}
    </div>`;
  }

  if (item.type === "radio") {
    const textHtml = item.html ? item.html : withGap(esc(item.text));
    return `<div class="task-item" data-item-id="${item.id}">
      <div class="task-text">${number}. ${textHtml}${hint}${note}</div>
      ${radioHtml(item)}
      ${feedback}
    </div>`;
  }

  if (item.type === "pair") {
    return `<div class="task-item" data-item-id="${item.id}">
      <div class="pair">
        <div class="task-text">${number}a. ${withGap(esc(item.text))}</div>
        <div class="task-text">${number}b. ${withGap(esc(item.text2))}</div>
      </div>
      <div class="answer-line">
        <label>Общее слово ${inputHtml(item.id, "Общее слово для обоих предложений", item.placeholder || "одно слово")}</label>
      </div>
      ${feedback}
    </div>`;
  }

  if (item.type === "extra") {
    return `<div class="task-item" data-item-id="${item.id}">
      <div class="task-text"><span class="line-tag">${esc(item.label || number)}</span>${esc(item.text)}${hint}${note}</div>
      <div class="answer-line">
        <label>Лишнее слово ${inputHtml(item.id, "Лишнее слово", item.placeholder || "слово")}</label>
      </div>
      ${feedback}
    </div>`;
  }

  return "";
}

function renderAll() {
  const root = document.getElementById("sections");
  root.innerHTML = SECTIONS.map(section => {
    const items = orderedItems(section);
    return `<section class="section-block" id="sec-${section.id}" data-section="${section.id}">
      <div class="section-head">
        <h2>${esc(section.title)}</h2>
        <div class="pills">
          <span class="progress-pill" data-progress="${section.id}">0 / 0</span>
          <span class="score-pill" data-score="${section.id}">—</span>
        </div>
      </div>
      ${section.hint ? `<p class="section-hint">${esc(section.hint)}</p>` : ""}
      <div class="section-items">
        ${items.map((item, index) => renderItem(item, index)).join("")}
      </div>
      <div class="section-footer">
        <button class="btn-check btn-small" type="button" data-check="${section.id}">Проверить раздел</button>
      </div>
    </section>`;
  }).join("");

  root.querySelectorAll("[data-check]").forEach(button => {
    button.addEventListener("click", () => checkSection(button.dataset.check, false));
  });
}

function renderNav() {
  const nav = document.getElementById("sectionNav");
  nav.innerHTML = SECTIONS.map(section => `<a href="#sec-${section.id}">${esc(section.nav || section.title)}</a>`).join("");
}

/* ---------- восстановление ответов ---------- */

function restoreAnswers() {
  document.querySelectorAll("[data-key]").forEach(el => {
    const value = store.answers[el.dataset.key];
    if (value == null) return;
    if (el.type === "checkbox") {
      el.checked = Array.isArray(value) && value.includes(el.value);
    } else if (el.type === "radio") {
      el.checked = el.value === value;
    } else {
      el.value = Array.isArray(value) ? value.join(", ") : value;
    }
  });
}

/* ---------- проверка ---------- */

function checkItem(item) {
  const el = itemElement(item);
  if (!el) return false;

  if (item.type === "text") {
    const inputs = Array.from(el.querySelectorAll('input[type="text"]'));
    return inputs.length > 0
      && inputs.every((input, index) => isCorrect(input.value, gapAnswers(item, index)));
  }

  if (item.type === "transform") {
    const input = el.querySelector('input[type="text"]');
    return !!input && isCorrectNoSpaces(input.value, item.answers);
  }

  if (item.type === "pair" || item.type === "extra") {
    const input = el.querySelector('input[type="text"]');
    return !!input && isCorrect(input.value, item.answers);
  }

  if (item.type === "radio") {
    const checked = el.querySelector('input[type="radio"]:checked');
    return !!checked && isCorrect(checked.value, item.answers);
  }

  return false;
}

function clearItemMarks(el) {
  if (!el) return;
  el.classList.remove("correct", "wrong");
  const feedback = el.querySelector(".feedback");
  if (feedback) {
    feedback.className = "feedback";
    feedback.textContent = "";
  }
  el.querySelectorAll("input, select, label").forEach(control => {
    control.classList.remove("right", "wrong", "wrong-choice");
    if (control.tagName === "INPUT" || control.tagName === "SELECT") {
      control.style.borderColor = "";
      control.style.background = "";
    }
  });
}

function clearSectionMarks(sectionId) {
  const section = sectionById(sectionId);
  if (!section) return;
  section.items.forEach(item => clearItemMarks(itemElement(item)));
}

function markItem(item) {
  const el = itemElement(item);
  if (!el) return;

  clearItemMarks(el);
  const ok = checkItem(item);
  el.classList.toggle("correct", ok);
  el.classList.toggle("wrong", !ok);

  const feedback = el.querySelector(".feedback");
  if (feedback) {
    feedback.className = "feedback " + (ok ? "ok" : "err");
    feedback.textContent = ok ? "✔ Верно" : "✘ Правильно: " + answerText(item);
  }

  if (item.type === "text") {
    el.querySelectorAll('input[type="text"]').forEach((input, index) => {
      const good = isCorrect(input.value, gapAnswers(item, index));
      input.classList.toggle("right", good);
      input.classList.toggle("wrong", !good);
      input.style.borderColor = good ? OK_COLOR : ERR_COLOR;
    });
  }

  if (item.type === "transform") {
    const input = el.querySelector('input[type="text"]');
    if (input) {
      input.classList.toggle("right", ok);
      input.classList.toggle("wrong", !ok);
      input.style.borderColor = ok ? OK_COLOR : ERR_COLOR;
    }
  }

  if (item.type === "pair" || item.type === "extra") {
    const input = el.querySelector('input[type="text"]');
    if (input) {
      input.classList.toggle("right", ok);
      input.classList.toggle("wrong", !ok);
      input.style.borderColor = ok ? OK_COLOR : ERR_COLOR;
    }
  }

  if (item.type === "radio") {
    el.querySelectorAll("label").forEach(label => {
      const input = label.querySelector("input");
      const good = isCorrect(input.value, item.answers);
      label.classList.toggle("right", good);
      label.classList.toggle("wrong-choice", !ok && input.checked && !good);
    });
  }
}

function checkSection(sectionId, silent) {
  const section = sectionById(sectionId);
  if (!section) return 0;

  let score = 0;
  section.items.forEach(item => {
    if (checkItem(item)) score++;
    markItem(item);
  });

  if (!silent) {
    store.checked[sectionId] = true;
    store.scores[sectionId] = {score, max: section.items.length};
    persist(false);
    renderScore();
    setStatus(section.title + " проверен");
  }

  return score;
}

function checkAll() {
  SECTIONS.forEach(section => checkSection(section.id, false));
  setStatus("Все задания проверены");
}

/* ---------- прогресс и счёт ---------- */

function isAnswered(item) {
  const el = itemElement(item);
  if (!el) return false;

  if (item.type === "text") {
    const inputs = Array.from(el.querySelectorAll('input[type="text"]'));
    return inputs.length > 0 && inputs.every(input => input.value.trim() !== "");
  }

  if (item.type === "transform" || item.type === "pair" || item.type === "extra") {
    const input = el.querySelector('input[type="text"]');
    return !!input && input.value.trim() !== "";
  }

  if (item.type === "radio") {
    return !!el.querySelector('input[type="radio"]:checked');
  }

  return false;
}

function updateProgress() {
  let done = 0;
  let max = 0;

  SECTIONS.forEach(section => {
    const answered = section.items.filter(isAnswered).length;
    done += answered;
    max += section.items.length;
    const pill = document.querySelector(`[data-progress="${section.id}"]`);
    if (pill) pill.textContent = answered + " / " + section.items.length;
  });

  const overall = document.getElementById("overallProgress");
  if (overall) overall.textContent = "Заполнено: " + done + " / " + max;
}

function renderScore() {
  const overall = document.getElementById("overallScore");
  const display = document.getElementById("scoreDisplay");

  let totalScore = 0;
  let totalMax = 0;
  let checkedCount = 0;

  SECTIONS.forEach(section => {
    const result = store.scores[section.id];
    const pill = document.querySelector(`[data-score="${section.id}"]`);

    if (result) {
      totalScore += result.score;
      totalMax += result.max;
      checkedCount++;
      if (pill) pill.textContent = result.score + " / " + result.max;
    } else if (pill) {
      pill.textContent = "—";
    }
  });

  if (!checkedCount) {
    if (overall) overall.textContent = "Результат: —";
    if (display) display.textContent = "Проверьте ответы";
    return;
  }

  if (overall) overall.textContent = "Результат: " + totalScore + " / " + totalMax;
  if (display) {
    display.textContent = "Проверено разделов: " + checkedCount + " / " + SECTIONS.length
      + " · Итого: " + totalScore + " / " + totalMax;
  }
}

/* ---------- обработка ответов ---------- */

function handleAnswer(control, value) {
  const key = control.dataset.key;
  const sectionEl = control.closest(".section-block");
  const sectionId = sectionEl ? sectionEl.dataset.section : "";
  const hasValue = Array.isArray(value) ? value.length > 0 : String(value).trim() !== "";

  if (hasValue) {
    store.answers[key] = value;
  } else {
    delete store.answers[key];
  }

  if (sectionId && (store.checked[sectionId] || store.scores[sectionId])) {
    store.checked[sectionId] = false;
    delete store.scores[sectionId];
    clearSectionMarks(sectionId);
    renderScore();
  }

  clearItemMarks(control.closest(".task-item"));
  queueSave();
  updateProgress();
}

/* ---------- сброс ---------- */

function doReset() {
  clearTimeout(saveTimer);
  store = emptyStore();
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    /* хранилище недоступно — состояние всё равно сброшено */
  }
  renderAll();
  restoreAnswers();
  updateProgress();
  renderScore();
  setStatus("Ответы сброшены");
}

function resetAll() {
  if (window.confirm("Сбросить все ответы и результаты?")) doReset();
}

/* ---------- события и запуск ---------- */

document.addEventListener("keydown", event => {
  const el = event.target;
  if (el && el.dataset && el.dataset.nospace === "true" && event.key === " ") {
    event.preventDefault();
  }
});

document.addEventListener("input", event => {
  const el = event.target;
  if (!el.matches || !el.matches("[data-key]")) return;
  if (el.type === "radio" || el.type === "checkbox" || el.tagName === "SELECT") return;

  if (el.dataset.nospace === "true") {
    el.value = el.value.replace(/\s+/g, "");
  }

  handleAnswer(el, el.value);
});

document.addEventListener("change", event => {
  const el = event.target;
  if (!el.matches || !el.matches("[data-key]")) return;

  if (el.type === "checkbox") {
    const item = el.closest(".task-item");
    const values = Array.from(item.querySelectorAll('input[type="checkbox"][data-key]'))
      .filter(input => input.checked)
      .map(input => input.value);
    handleAnswer(el, values);
    return;
  }

  handleAnswer(el, el.value);
});

document.getElementById("checkAll").addEventListener("click", checkAll);
document.getElementById("resetAll").addEventListener("click", resetAll);

renderNav();
renderAll();
restoreAnswers();
updateProgress();

SECTIONS.forEach(section => {
  if (store.checked[section.id] && store.scores[section.id]) {
    checkSection(section.id, true);
  }
});

renderScore();

    hint: "Поставь глагол в нужную форму. В некоторых предложениях два пропуска. Предложения идут в случайном порядке.",
    shuffle: true,/* =========================================================
   БЛОК 4 — интерактивный тренажёр
   Данные, проверка, сохранение прогресса
   ========================================================= */

const SECTIONS = [
  {
    id: "tenses",
    nav: "Времена",
    title: "TENSES · РАСКРОЙ СКОБКИ",
    hint: "Поставь глагол в нужную форму. В некоторых предложениях два пропуска. Предложения идут в случайном порядке.",
    shuffle: true,
    items: [
      {
        type: "text",
        text: "After she {} (take) her first flight in 1920, she immediately knew she wanted to become a pilot.",
        answers: ["had taken", "took"]
      },
      {
        type: "text",
        text: "For decades, her courage and determination {} (inspire) women around the world to pursue careers in aviation and science.",
        answers: ["have inspired", "have been inspiring"]
      },
      {
        type: "text",
        text: "In 1990, J.K. Rowling {} (travel) by train from Manchester to London when the idea for Harry Potter suddenly came into her head.",
        answers: ["was travelling", "was traveling"]
      },
      {
        type: "text",
        text: "They {} (wait) for their luggage at the baggage claim when they {} (hear) a strange announcement.",
        answers: [["were waiting"], ["heard"]]
      },
      {
        type: "text",
        text: "She {} (never / see) the ocean before she {} (move) to the coastal town.",
        answers: [["had never seen"], ["moved"]]
      },
      {
        type: "text",
        text: "By the time the rescue team {} (arrive), the climbers {} (already / find) shelter from the storm.",
        answers: [["arrived"], ["had already found"]]
      },
      {
        type: "text",
        text: "I {} (just / see) a shooting star, but I didn't have time to make a wish.",
        answers: ["had just seen"]
      },
      {
        type: "text",
        text: "She {} (work) as a flight attendant for five years, and she still loves her job.",
        answers: ["has worked", "has been working"]
      },
      {
        type: "text",
        text: "While the passengers {} (board) the plane, the captain {} (speak) to the ground crew.",
        answers: [["were boarding"], ["was speaking"]]
      },
      {
        type: "text",
        text: "He {} (realize) that he {} (leave) his passport at home only when he reached the check-in desk.",
        answers: [["realized", "realised"], ["had left"]]
      },
      {
        type: "text",
        text: "While the pilot {} (check) the route, the co-pilot suddenly {} (notice) a warning light on the dashboard.",
        answers: [["was checking"], ["noticed"]]
      },
      {
        type: "text",
        text: "After the mechanic {} (repair) the engine, he {} (start) the final safety test.",
        answers: [["had repaired", "repaired"], ["started"]]
      },
      {
        type: "text",
        text: "This is the first time I {} (fly) in a business class, and the service is amazing!",
        answers: ["have flown"]
      }
    ]
  },
  {
    id: "a5-a8",
    nav: "A5–A8",
    title: "A5–A8 · ВЫБЕРИ ПРАВИЛЬНЫЙ ВАРИАНТ",
    hint: "Выбери один вариант ответа.",
    items: [
      {
        type: "radio",
        text: "Of all the candidates interviewed yesterday, Sarah spoke {} and answered every question with confidence.",
        options: ["clearlier", "more clearly", "most clearly", "the clearest", "clearer"],
        answers: ["most clearly"]
      },
      {
        type: "radio",
        text: "{} copies of his latest book have already been sold out.",
        options: ["Thousand", "A thousand", "Thousandth", "Thousand of", "Thousands"],
        answers: ["A thousand"]
      },
      {
        type: "radio",
        text: "I'm pretty sure Betty is {} cook I know.",
        options: ["most worst", "the worst", "worse", "the baddest", "worser"],
        answers: ["the worst"]
      },
      {
        type: "radio",
        text: "When babies first learn to stand they hold on to something to support {}.",
        options: ["them", "theirselves", "theiself", "themselves", "themself"],
        answers: ["themselves"]
      },
      {
        type: "radio",
        text: "When I was young people spoke {} than they are now.",
        options: ["the most polite", "more politely", "the most politest", "more polite", "polite"],
        answers: ["more politely"]
      }
    ]
  },
  {
    id: "mistakes",
    nav: "Ошибки",
    title: "НАЙДИ ОШИБКУ · 5 ПРЕДЛОЖЕНИЙ",
    hint: "В каждом предложении один из подчёркнутых фрагментов содержит ошибку. Укажи номер этого фрагмента.",
    items: [
      {
        type: "radio",
        optionPrefix: "Фрагмент ",
        html: `<span class="frag">Although Harry had spent</span><sup class="frag-num">1</sup> nearly two years studying at Hogwarts, he was still surprised to learn that the <span class="frag">school library contained more than</span><sup class="frag-num">2</sup> <span class="frag">five thousands books, many of which</span><sup class="frag-num">3</sup> <span class="frag">had been written by famous witches</span><sup class="frag-num">4</sup> and wizards centuries before his arrival.`,
        options: ["1", "2", "3", "4"],
        answers: ["3"]
      },
      {
        type: "radio",
        optionPrefix: "Фрагмент ",
        html: `<span class="frag">If you rise your voice</span><sup class="frag-num">1</sup>, the listener <span class="frag">is likely to stop</span><sup class="frag-num">2</sup> listening to <span class="frag">what</span><sup class="frag-num">3</sup> you are saying and, instead, <span class="frag">will only focus on the tone of voice</span><sup class="frag-num">4</sup>.`,
        options: ["1", "2", "3", "4"],
        answers: ["1"]
      },
      {
        type: "radio",
        optionPrefix: "Фрагмент ",
        html: `<span class="frag">Workers complain about</span><sup class="frag-num">1</sup> the conditions in <span class="frag">what</span><sup class="frag-num">2</sup> they <span class="frag">have to work</span><sup class="frag-num">3</sup> <span class="frag">twelve hours a day</span><sup class="frag-num">4</sup> without proper breaks.`,
        options: ["1", "2", "3", "4"],
        answers: ["2"]
      },
      {
        type: "radio",
        optionPrefix: "Фрагмент ",
        html: `Before you <span class="frag">hand over the cash to the taxi driver</span><sup class="frag-num">1</sup>, <span class="frag">count your money carefully</span><sup class="frag-num">2</sup> <span class="frag">to make sure they are all there</span><sup class="frag-num">3</sup>, especially <span class="frag">if you have several different notes</span><sup class="frag-num">4</sup> in your wallet.`,
        options: ["1", "2", "3", "4"],
        answers: ["3"]
      },
      {
        type: "radio",
        optionPrefix: "Фрагмент ",
        html: `<span class="frag">Before the invention of the smartphone</span><sup class="frag-num">1</sup>, <span class="frag">very few people had imagined</span><sup class="frag-num">2</sup> that they would <span class="frag">one day carry so powerful</span><sup class="frag-num">3</sup> computers <span class="frag">in their pockets</span><sup class="frag-num">4</sup>.`,
        options: ["1", "2", "3", "4"],
        answers: ["3"]
      }
    ]
  },
  {
    id: "lexis",
    nav: "Лексика",
    title: "ЛЕКСИКА · A10–A12",
    hint: "Выбери слово, подходящее по смыслу.",
    items: [
      {
        type: "radio",
        text: "Once you feel {} about your speaking skills, you can even participate in online debates, where moderators will supply you with helpful feedback.",
        options: ["confident", "eager", "capable", "satisfied", "accustomed"],
        answers: ["confident"]
      },
      {
        type: "radio",
        text: "Once you feel confident about your speaking skills, you can even participate in online debates, where moderators will {} you with helpful feedback.",
        options: ["offer", "suggest", "supply", "recommend", "deliver"],
        answers: ["supply"]
      },
      {
        type: "radio",
        text: "On set he was impressed by the huge maze, which was moved by hydraulics, and he sometimes {} whether he was safe.",
        options: ["thought", "wondered", "asked", "doubted"],
        answers: ["wondered"]
      },
      {
        type: "radio",
        text: "The dim lighting caused a lot of real {}, but the other young actors were friendly and put no pressure on him.",
        options: ["fear", "afraid", "frighten", "scary"],
        answers: ["fear"]
      },
      {
        type: "radio",
        text: "The dim lighting caused a lot of real fear, but the other young actors were friendly and put no {} on him.",
        options: ["stress", "pressure", "force", "weight"],
        answers: ["pressure"]
      }
    ]
  },
  {
    id: "a13",
    nav: "A13",
    title: "A13 · ВЫБЕРИ ОТВЕТНУЮ РЕПЛИКУ",
    hint: "Выбери реплику, подходящую по смыслу к предложенной реплике-стимулу.",
    items: [
      {
        type: "radio",
        html: `<b>Hermione:</b> “I thought you were going to help me with my homework!”<br><b>Ron:</b> “________. I completely forgot about it.”`,
        options: [
          "“It’s no wonder.”",
          "“My bad.”",
          "“You can say that again.”",
          "“It serves you right.”",
          "“I couldn’t agree more.”"
        ],
        answers: ["“My bad.”"]
      },
      {
        type: "radio",
        html: `<b>Leo:</b> “Leo must be kidding!” <span class="muted">Выбери подходящую ответную реплику.</span>`,
        options: ["Willingly!", "Yes, he is.", "Looks like that.", "Same here."],
        answers: ["Looks like that."]
      },
      {
        type: "radio",
        html: `<b>— Could you do me a favour?</b> <span class="muted">Выбери подходящую ответную реплику.</span>`,
        options: ["Suit yourself.", "By all means.", "I fully agree.", "Not in the least."],
        answers: ["By all means."]
      }
    ]
  },
  {
    id: "b4-b6",
    nav: "B4–B6",
    title: "B4–B6 · ВСТАВЬ СЛОВО",
    hint: "Впиши подходящее слово. Там, где возможны варианты, подойдёт любой грамматически верный.",
    items: [
      {
        type: "text",
        text: "The train {} left before we reached the platform.",
        answers: ["had"]
      },
      {
        type: "text",
        text: "The town {} my grandparents were born is located near a picturesque lake.",
        answers: ["where", "in which"]
      },
      {
        type: "text",
        text: "He combined real British locations, such as Gloucester Cathedral, parts of Oxford and Alnwick Castle, with huge sets {} were built at Leavesden Studios.",
        answers: ["which", "that"]
      },
      {
        type: "text",
        text: "Some of my distant relatives, {} we hadn't seen for ages, came to our wedding.",
        answers: ["whom", "who"]
      },
      {
        type: "text",
        text: "It was a meeting {} purpose was to elect the chairman.",
        answers: ["whose"]
      },
      {
        type: "text",
        text: "Little by little, I came to understand {} my efforts to make other people happy were vain.",
        answers: ["why", "that"]
      }
    ]
  },
  {
    id: "b7-b8",
    nav: "B7–B8",
    title: "B7–B8 · ОДНО СЛОВО — ДВА ПРЕДЛОЖЕНИЯ",
    hint: "Одно и то же слово подходит в оба предложения. Впиши его один раз в общее поле.",
    items: [
      {
        type: "pair",
        text: "She {} up painting during the lockdown and now sells her artwork online.",
        text2: "It {} him nearly three hours to assemble the new wardrobe yesterday.",
        answers: ["took"]
      },
      {
        type: "pair",
        text: "He {} her a compliment, but she seemed embarrassed.",
        text2: "Have you already {} for the tickets?",
        answers: ["paid"]
      },
      {
        type: "pair",
        text: "They {} a fuss when the concert was canceled.",
        text2: "He {} an attempt to climb the mountain.",
        answers: ["made"]
      },
      {
        type: "pair",
        text: "He {} pride in his work and always strives for excellence.",
        text2: "She always {} your advice to heart.",
        answers: ["takes"]
      },
      {
        type: "pair",
        text: "Stop {} a fuss, everything will be fine.",
        text2: "{} an impression is important in interviews.",
        answers: ["making"]
      }
    ]
  },
  {
    id: "paraphrase",
    nav: "Перефраз",
    title: "ПЕРЕФРАЗ · НАПИШИ СЛИТНО, БЕЗ ПРОБЕЛОВ",
    hint: "Перепиши предложение, используя слово в скобках. Впиши только пропущенную часть — слитно, без пробелов, как в ЦТ.",
    items: [
      {
        type: "transform",
        prompt: "People say that this castle is over eight hundred years old.",
        frame: "This castle {} be over eight hundred years old.",
        keyword: "SAID",
        answers: ["is said to"]
      },
      {
        type: "transform",
        prompt: "Harry started learning about magic when he arrived at Hogwarts.",
        frame: "Harry {} about magic since he arrived at Hogwarts.",
        keyword: "BEEN",
        answers: ["has been learning"]
      },
      {
        type: "transform",
        prompt: "They say the hotel is haunted.",
        frame: "The hotel {} haunted.",
        keyword: "BELIEVED",
        answers: ["is believed to be"]
      },
      {
        type: "transform",
        prompt: "The last time she saw Bruce was last week.",
        frame: "She {} last week.",
        keyword: "SINCE",
        answers: ["hasn't seen Bruce since", "has not seen Bruce since"]
      },
      {
        type: "transform",
        prompt: "They say the paintings are worth over a million pounds.",
        frame: "The paintings {} worth over a million pounds.",
        keyword: "SAID",
        answers: ["are said to be"]
      }
    ]
  },
  {
    id: "extra",
    nav: "Лишнее",
    title: "ЛИШНЕЕ СЛОВО (B9–B18)",
    hint: "В каждой строке одно лишнее слово. Найди его и выпиши. Строки — это одно целое: читай их подряд, но лишнее слово ищи в каждой строке.",
    items: [
      {
        type: "extra",
        label: "B9",
        text: `Today, the publication of Harry Potter and the Philosopher's Stone have sounds like an event`,
        answers: ["have"]
      },
      {
        type: "extra",
        label: "B10",
        text: `that must have involved in fireworks and a brass band. In reality, the launch in June 1997`,
        answers: ["in"]
      },
      {
        type: "extra",
        label: "B11",
        text: `was very quiet. Bloomsbury had been printed only 500 hardback copies and 5,150`,
        answers: ["been"]
      },
      {
        type: "extra",
        label: "B12",
        text: `paperbacks, and around 300 of the hardbacks were sent to plenty libraries. Nobody was`,
        answers: ["plenty"]
      },
      {
        type: "extra",
        label: "B13",
        text: `treating the book such as the start of a global entertainment empire. It was simply a first`,
        answers: ["such"]
      },
      {
        type: "extra",
        label: "B14",
        text: `novel by an unknown writer. The author's name caused a small problem, too. Because of`,
        answers: ["of"]
      },
      {
        type: "extra",
        label: "B15",
        text: `Bloomsbury was worried that some boys might not to want to read a book by a woman,`,
        answers: ["to"]
      },
      {
        type: "extra",
        label: "B16",
        text: `Joanne Rowling became J.K. Rowling. Even the mistakes have become famous. Lots`,
        answers: ["Lots"]
      },
      {
        type: "extra",
        label: "B17",
        text: `collectors now look for copies in which "1 wand" appears in twice on the equipment list,`,
        answers: ["in"]
      },
      {
        type: "extra",
        label: "B18",
        text: `because this error helps them to identify the very first of printing.`,
        answers: ["of"]
      }
    ]
  },
  {
    id: "word-formation",
    nav: "Word formation",
    title: "WORD FORMATION (B19, B21)",
    hint: "Образуй нужную часть речи от слова в скобках.",
    items: [
      {
        type: "text",
        text: "Furthermore, growing your own food can {} (SIGNIFICANT) lower your monthly grocery bills while encouraging healthier eating habits.",
        answers: ["significantly"]
      },
      {
        type: "text",
        text: "Columbus was already a successful {} (DIRECT) when he read the book.",
        answers: ["director"]
      }
    ]
  }
];

/* ---------- стабильные id и порядок ---------- */

SECTIONS.forEach(section => {
  section.items.forEach((item, index) => {
    item.id = section.id + "-" + index;
    if (section.shuffle) item._order = Math.random();
  });
});

const STORAGE_KEY = "block4-trainer.v1";
const OK_COLOR = "#2e7d32";
const ERR_COLOR = "#c62828";

const emptyStore = () => ({v: 1, answers: {}, scores: {}, checked: {}});

/* ---------- сохранение ---------- */

function loadStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyStore();
    const data = JSON.parse(raw);
    const scores = data && typeof data.scores === "object" && data.scores ? data.scores : {};
    const checked = data && typeof data.checked === "object" && data.checked ? data.checked : {};
    Object.keys(scores).forEach(key => {
      if (!(key in checked)) checked[key] = true;
    });
    return {
      v: 1,
      answers: data && typeof data.answers === "object" && data.answers ? data.answers : {},
      scores,
      checked
    };
  } catch (error) {
    return emptyStore();
  }
}

let store = loadStore();

let saveTimer = null;
let statusTimer = null;

function setStatus(text, isError) {
  const el = document.getElementById("saveState");
  if (!el) return;
  el.classList.toggle("error", !!isError);
  el.innerHTML = isError ? esc(text) : '<span class="dot"></span>' + esc(text);
  clearTimeout(statusTimer);
  if (!isError) {
    statusTimer = setTimeout(() => {
      el.classList.remove("error");
      el.innerHTML = '<span class="dot"></span>Автосохранение включено';
    }, 1800);
  }
}

function persist(showStatus) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    if (showStatus) setStatus("Сохранено");
  } catch (error) {
    setStatus("Не удалось сохранить", true);
  }
}

function queueSave() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => persist(true), 300);
}

window.addEventListener("beforeunload", () => persist(false));
window.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden") persist(false);
});

/* ---------- утилиты ---------- */

const norm = value => String(value == null ? "" : value)
  .toLowerCase()
  .replace(/[’‘`]/g, "'")
  .replace(/[–—]/g, "-")
  .replace(/\s+/g, " ")
  .trim()
  .replace(/[.,!?;:]+$/, "");

const normNoSpaces = value => norm(value)
  .replace(/[\s'’`.,!?;:()\-–—]/g, "");

const esc = value => String(value)
  .replace(/&/g, "&amp;")
  .replace(/</g, "&lt;")
  .replace(/>/g, "&gt;")
  .replace(/"/g, "&quot;");

const sectionById = id => SECTIONS.find(section => section.id === id);

const itemElement = item => document.querySelector(`.task-item[data-item-id="${item.id}"]`);

function orderedItems(section) {
  if (!section.shuffle) return section.items;
  return [...section.items].sort((a, b) => a._order - b._order);
}

function gapAnswers(item, index) {
  if (Array.isArray(item.answers[0])) return item.answers[index] || [];
  return item.answers;
}

function isCorrect(value, answers) {
  const normalized = norm(value);
  return normalized !== "" && answers.some(answer => norm(answer) === normalized);
}

function isCorrectNoSpaces(value, answers) {
  const normalized = normNoSpaces(value);
  return normalized !== "" && answers.some(answer => normNoSpaces(answer) === normalized);
}

function answerText(item) {
  if (item.type === "text") {
    if (Array.isArray(item.answers[0])) {
      return item.answers
        .map((alts, index) => (index + 1) + ") " + alts.join(" / "))
        .join("; ");
    }
    return item.answers.join(" / ");
  }
  if (item.type === "extra") return item.answers.join(", ");
  return item.answers.join(" / ");
}

/* ---------- разметка ---------- */

function inputHtml(key, label, placeholder, extraClass, noSpaces) {
  return `<input type="text" data-key="${key}" aria-label="${esc(label)}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${esc(placeholder || "...")}"${extraClass ? ` class="${extraClass}"` : ""}${noSpaces ? ' data-nospace="true"' : ""}>`;
}

function renderTextInputs(item, text) {
  const parts = text.split("{}");
  const gapCount = parts.length - 1;
  let html = "";

  parts.forEach((part, index) => {
    html += esc(part);
    if (index < gapCount) {
      const key = gapCount === 1 ? item.id : item.id + "-g" + index;
      const label = gapCount === 1 ? "Пропущенное слово" : "Пропуск " + (index + 1);
      const wide = item.type === "transform" ? "input-wide" : "";
      const placeholder = item.type === "transform" ? "без пробелов" : item.placeholder;
      html += inputHtml(key, label, placeholder, wide, item.type === "transform");
    }
  });

  return html;
}

function withGap(text) {
  return text.replace("{}", '<span class="gap">?</span>');
}

function radioHtml(item) {
  const prefix = item.optionPrefix || "";
  return `<div class="radio-group">${item.options.map(option => `
    <label><input type="radio" name="radio-${item.id}" data-key="${item.id}" value="${esc(option)}"> <span>${prefix ? esc(prefix) : ""}${esc(option)}</span></label>
  `).join("")}</div>`;
}

function renderItem(item, index) {
  const number = index + 1;
  const hint = item.hint ? ` <span class="hint-word">${esc(item.hint)}</span>` : "";
  const note = item.note ? ` <span class="hint-word">${esc(item.note)}</span>` : "";
  const feedback = '<div class="feedback" aria-live="polite"></div>';

  if (item.type === "text") {
    return `<div class="task-item" data-item-id="${item.id}">
      <div class="task-text">${number}. ${renderTextInputs(item, item.text)}${hint}${note}</div>
      ${feedback}
    </div>`;
  }

  if (item.type === "transform") {
    return `<div class="task-item" data-item-id="${item.id}">
      <div class="transform-prompt"><span class="muted">${number}. Дано:</span> ${esc(item.prompt)}</div>
      <div class="transform-frame">${renderTextInputs(item, item.frame)}</div>
      <div class="transform-key">Нужное слово: <span class="keyword">${esc(item.keyword)}</span> <span class="hint-word">без пробелов</span></div>
      ${feedback}
    </div>`;
  }

  if (item.type === "radio") {
    const textHtml = item.html ? item.html : withGap(esc(item.text));
    return `<div class="task-item" data-item-id="${item.id}">
      <div class="task-text">${number}. ${textHtml}${hint}${note}</div>
      ${radioHtml(item)}
      ${feedback}
    </div>`;
  }

  if (item.type === "pair") {
    return `<div class="task-item" data-item-id="${item.id}">
      <div class="pair">
        <div class="task-text">${number}a. ${withGap(esc(item.text))}</div>
        <div class="task-text">${number}b. ${withGap(esc(item.text2))}</div>
      </div>
      <div class="answer-line">
        <label>Общее слово ${inputHtml(item.id, "Общее слово для обоих предложений", item.placeholder || "одно слово")}</label>
      </div>
      ${feedback}
    </div>`;
  }

  if (item.type === "extra") {
    return `<div class="task-item" data-item-id="${item.id}">
      <div class="task-text"><span class="line-tag">${esc(item.label || number)}</span>${esc(item.text)}${hint}${note}</div>
      <div class="answer-line">
        <label>Лишнее слово ${inputHtml(item.id, "Лишнее слово", item.placeholder || "слово")}</label>
      </div>
      ${feedback}
    </div>`;
  }

  return "";
}

function renderAll() {
  const root = document.getElementById("sections");
  root.innerHTML = SECTIONS.map(section => {
    const items = orderedItems(section);
    return `<section class="section-block" id="sec-${section.id}" data-section="${section.id}">
      <div class="section-head">
        <h2>${esc(section.title)}</h2>
        <div class="pills">
          <span class="progress-pill" data-progress="${section.id}">0 / 0</span>
          <span class="score-pill" data-score="${section.id}">—</span>
        </div>
      </div>
      ${section.hint ? `<p class="section-hint">${esc(section.hint)}</p>` : ""}
      <div class="section-items">
        ${items.map((item, index) => renderItem(item, index)).join("")}
      </div>
      <div class="section-footer">
        <button class="btn-check btn-small" type="button" data-check="${section.id}">Проверить раздел</button>
      </div>
    </section>`;
  }).join("");

  root.querySelectorAll("[data-check]").forEach(button => {
    button.addEventListener("click", () => checkSection(button.dataset.check, false));
  });
}

function renderNav() {
  const nav = document.getElementById("sectionNav");
  nav.innerHTML = SECTIONS.map(section => `<a href="#sec-${section.id}">${esc(section.nav || section.title)}</a>`).join("");
}

/* ---------- восстановление ответов ---------- */

function restoreAnswers() {
  document.querySelectorAll("[data-key]").forEach(el => {
    const value = store.answers[el.dataset.key];
    if (value == null) return;
    if (el.type === "checkbox") {
      el.checked = Array.isArray(value) && value.includes(el.value);
    } else if (el.type === "radio") {
      el.checked = el.value === value;
    } else {
      el.value = Array.isArray(value) ? value.join(", ") : value;
    }
  });
}

/* ---------- проверка ---------- */

function checkItem(item) {
  const el = itemElement(item);
  if (!el) return false;

  if (item.type === "text") {
    const inputs = Array.from(el.querySelectorAll('input[type="text"]'));
    return inputs.length > 0
      && inputs.every((input, index) => isCorrect(input.value, gapAnswers(item, index)));
  }

  if (item.type === "transform") {
    const input = el.querySelector('input[type="text"]');
    return !!input && isCorrectNoSpaces(input.value, item.answers);
  }

  if (item.type === "pair" || item.type === "extra") {
    const input = el.querySelector('input[type="text"]');
    return !!input && isCorrect(input.value, item.answers);
  }

  if (item.type === "radio") {
    const checked = el.querySelector('input[type="radio"]:checked');
    return !!checked && isCorrect(checked.value, item.answers);
  }

  return false;
}

function clearItemMarks(el) {
  if (!el) return;
  el.classList.remove("correct", "wrong");
  const feedback = el.querySelector(".feedback");
  if (feedback) {
    feedback.className = "feedback";
    feedback.textContent = "";
  }
  el.querySelectorAll("input, select, label").forEach(control => {
    control.classList.remove("right", "wrong", "wrong-choice");
    if (control.tagName === "INPUT" || control.tagName === "SELECT") {
      control.style.borderColor = "";
      control.style.background = "";
    }
  });
}

function clearSectionMarks(sectionId) {
  const section = sectionById(sectionId);
  if (!section) return;
  section.items.forEach(item => clearItemMarks(itemElement(item)));
}

function markItem(item) {
  const el = itemElement(item);
  if (!el) return;

  clearItemMarks(el);
  const ok = checkItem(item);
  el.classList.toggle("correct", ok);
  el.classList.toggle("wrong", !ok);

  const feedback = el.querySelector(".feedback");
  if (feedback) {
    feedback.className = "feedback " + (ok ? "ok" : "err");
    feedback.textContent = ok ? "✔ Верно" : "✘ Правильно: " + answerText(item);
  }

  if (item.type === "text") {
    el.querySelectorAll('input[type="text"]').forEach((input, index) => {
      const good = isCorrect(input.value, gapAnswers(item, index));
      input.classList.toggle("right", good);
      input.classList.toggle("wrong", !good);
      input.style.borderColor = good ? OK_COLOR : ERR_COLOR;
    });
  }

  if (item.type === "transform") {
    const input = el.querySelector('input[type="text"]');
    if (input) {
      input.classList.toggle("right", ok);
      input.classList.toggle("wrong", !ok);
      input.style.borderColor = ok ? OK_COLOR : ERR_COLOR;
    }
  }

  if (item.type === "pair" || item.type === "extra") {
    const input = el.querySelector('input[type="text"]');
    if (input) {
      input.classList.toggle("right", ok);
      input.classList.toggle("wrong", !ok);
      input.style.borderColor = ok ? OK_COLOR : ERR_COLOR;
    }
  }

  if (item.type === "radio") {
    el.querySelectorAll("label").forEach(label => {
      const input = label.querySelector("input");
      const good = isCorrect(input.value, item.answers);
      label.classList.toggle("right", good);
      label.classList.toggle("wrong-choice", !ok && input.checked && !good);
    });
  }
}

function checkSection(sectionId, silent) {
  const section = sectionById(sectionId);
  if (!section) return 0;

  let score = 0;
  section.items.forEach(item => {
    if (checkItem(item)) score++;
    markItem(item);
  });

  if (!silent) {
    store.checked[sectionId] = true;
    store.scores[sectionId] = {score, max: section.items.length};
    persist(false);
    renderScore();
    setStatus(section.title + " проверен");
  }

  return score;
}

function checkAll() {
  SECTIONS.forEach(section => checkSection(section.id, false));
  setStatus("Все задания проверены");
}

/* ---------- прогресс и счёт ---------- */

function isAnswered(item) {
  const el = itemElement(item);
  if (!el) return false;

  if (item.type === "text") {
    const inputs = Array.from(el.querySelectorAll('input[type="text"]'));
    return inputs.length > 0 && inputs.every(input => input.value.trim() !== "");
  }

  if (item.type === "transform" || item.type === "pair" || item.type === "extra") {
    const input = el.querySelector('input[type="text"]');
    return !!input && input.value.trim() !== "";
  }

  if (item.type === "radio") {
    return !!el.querySelector('input[type="radio"]:checked');
  }

  return false;
}

function updateProgress() {
  let done = 0;
  let max = 0;

  SECTIONS.forEach(section => {
    const answered = section.items.filter(isAnswered).length;
    done += answered;
    max += section.items.length;
    const pill = document.querySelector(`[data-progress="${section.id}"]`);
    if (pill) pill.textContent = answered + " / " + section.items.length;
  });

  const overall = document.getElementById("overallProgress");
  if (overall) overall.textContent = "Заполнено: " + done + " / " + max;
}

function renderScore() {
  const overall = document.getElementById("overallScore");
  const display = document.getElementById("scoreDisplay");

  let totalScore = 0;
  let totalMax = 0;
  let checkedCount = 0;

  SECTIONS.forEach(section => {
    const result = store.scores[section.id];
    const pill = document.querySelector(`[data-score="${section.id}"]`);

    if (result) {
      totalScore += result.score;
      totalMax += result.max;
      checkedCount++;
      if (pill) pill.textContent = result.score + " / " + result.max;
    } else if (pill) {
      pill.textContent = "—";
    }
  });

  if (!checkedCount) {
    if (overall) overall.textContent = "Результат: —";
    if (display) display.textContent = "Проверьте ответы";
    return;
  }

  if (overall) overall.textContent = "Результат: " + totalScore + " / " + totalMax;
  if (display) {
    display.textContent = "Проверено разделов: " + checkedCount + " / " + SECTIONS.length
      + " · Итого: " + totalScore + " / " + totalMax;
  }
}

/* ---------- обработка ответов ---------- */

function handleAnswer(control, value) {
  const key = control.dataset.key;
  const sectionEl = control.closest(".section-block");
  const sectionId = sectionEl ? sectionEl.dataset.section : "";
  const hasValue = Array.isArray(value) ? value.length > 0 : String(value).trim() !== "";

  if (hasValue) {
    store.answers[key] = value;
  } else {
    delete store.answers[key];
  }

  if (sectionId && (store.checked[sectionId] || store.scores[sectionId])) {
    store.checked[sectionId] = false;
    delete store.scores[sectionId];
    clearSectionMarks(sectionId);
    renderScore();
  }

  clearItemMarks(control.closest(".task-item"));
  queueSave();
  updateProgress();
}

/* ---------- сброс ---------- */

function doReset() {
  clearTimeout(saveTimer);
  store = emptyStore();
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    /* хранилище недоступно — состояние всё равно сброшено */
  }
  renderAll();
  restoreAnswers();
  updateProgress();
  renderScore();
  setStatus("Ответы сброшены");
}

function resetAll() {
  if (window.confirm("Сбросить все ответы и результаты?")) doReset();
}

/* ---------- события и запуск ---------- */

document.addEventListener("keydown", event => {
  const el = event.target;
  if (el && el.dataset && el.dataset.nospace === "true" && event.key === " ") {
    event.preventDefault();
  }
});

document.addEventListener("input", event => {
  const el = event.target;
  if (!el.matches || !el.matches("[data-key]")) return;
  if (el.type === "radio" || el.type === "checkbox" || el.tagName === "SELECT") return;

  if (el.dataset.nospace === "true") {
    el.value = el.value.replace(/\s+/g, "");
  }

  handleAnswer(el, el.value);
});

document.addEventListener("change", event => {
  const el = event.target;
  if (!el.matches || !el.matches("[data-key]")) return;

  if (el.type === "checkbox") {
    const item = el.closest(".task-item");
    const values = Array.from(item.querySelectorAll('input[type="checkbox"][data-key]'))
      .filter(input => input.checked)
      .map(input => input.value);
    handleAnswer(el, values);
    return;
  }

  handleAnswer(el, el.value);
});

document.getElementById("checkAll").addEventListener("click", checkAll);
document.getElementById("resetAll").addEventListener("click", resetAll);

renderNav();
renderAll();
restoreAnswers();
updateProgress();

SECTIONS.forEach(section => {
  if (store.checked[section.id] && store.scores[section.id]) {
    checkSection(section.id, true);
  }
});

renderScore();

    items: [
      {
        type: "text",
        text: "After she {} (take) her first flight in 1920, she immediately knew she wanted to become a pilot.",
        answers: ["had taken", "took"]
      },
      {
        type: "text",
        text: "For decades, her courage and determination {} (inspire) women around the world to pursue careers in aviation and science.",
        answers: ["have inspired", "have been inspiring"]
      },
      {
        type: "text",
        text: "In 1990, J.K. Rowling {} (travel) by train from Manchester to London when the idea for Harry Potter suddenly came into her head.",
        answers: ["was travelling", "was traveling"]
      },
      {
        type: "text",
        text: "They {} (wait) for their luggage at the baggage claim when they {} (hear) a strange announcement.",
        answers: [["were waiting"], ["heard"]]
      },
      {
        type: "text",
        text: "She {} (never / see) the ocean before she {} (move) to the coastal town.",
        answers: [["had never seen"], ["moved"]]
      },
      {
        type: "text",
        text: "By the time the rescue team {} (arrive), the climbers {} (already / find) shelter from the storm.",
        answers: [["arrived"], ["had already found"]]
      },
      {
        type: "text",
        text: "I {} (just / see) a shooting star, but I didn't have time to make a wish.",
        answers: ["had just seen"]
      },
      {
        type: "text",
        text: "She {} (work) as a flight attendant for five years, and she still loves her job.",
        answers: ["has worked", "has been working"]
      },
      {
        type: "text",
        text: "While the passengers {} (board) the plane, the captain {} (speak) to the ground crew.",
        answers: [["were boarding"], ["was speaking"]]
      },
      {
        type: "text",
        text: "He {} (realize) that he {} (leave) his passport at home only when he reached the check-in desk.",
        answers: [["realized", "realised"], ["had left"]]
      },
      {
        type: "text",
        text: "While the pilot {} (check) the route, the co-pilot suddenly {} (notice) a warning light on the dashboard.",
        answers: [["was checking"], ["noticed"]]
      },
      {
        type: "text",
        text: "After the mechanic {} (repair) the engine, he {} (start) the final safety test.",
        answers: [["had repaired", "repaired"], ["started"]]
      },
      {
        type: "text",
        text: "This is the first time I {} (fly) in a business class, and the service is amazing!",
        answers: ["have flown"]
      }
    ]
  },
  {
    id: "a5-a8",
    nav: "A5–A8",
    title: "A5–A8 · ВЫБЕРИ ПРАВИЛЬНЫЙ ВАРИАНТ",
    hint: "Выбери один вариант ответа.",
    items: [
      {
        type: "radio",
        text: "Of all the candidates interviewed yesterday, Sarah spoke {} and answered every question with confidence.",
        options: ["clearlier", "more clearly", "most clearly", "the clearest", "clearer"],
        answers: ["most clearly"]
      },
      {
        type: "radio",
        text: "{} copies of his latest book have already been sold out.",
        options: ["Thousand", "A thousand", "Thousandth", "Thousand of", "Thousands"],
        answers: ["A thousand"]
      },
      {
        type: "radio",
        text: "I'm pretty sure Betty is {} cook I know.",
        options: ["most worst", "the worst", "worse", "the baddest", "worser"],
        answers: ["the worst"]
      },
      {
        type: "radio",
        text: "When babies first learn to stand they hold on to something to support {}.",
        options: ["them", "theirselves", "theiself", "themselves", "themself"],
        answers: ["themselves"]
      },
      {
        type: "radio",
        text: "When I was young people spoke {} than they are now.",
        options: ["the most polite", "more politely", "the most politest", "more polite", "polite"],
        answers: ["more politely"]
      }
    ]
  },
  {
    id: "mistakes",
    nav: "Ошибки",
    title: "НАЙДИ ОШИБКУ · 5 ПРЕДЛОЖЕНИЙ",
    hint: "В каждом предложении один из подчёркнутых фрагментов содержит ошибку. Укажи номер этого фрагмента.",
    items: [
      {
        type: "radio",
        optionPrefix: "Фрагмент ",
        html: `<span class="frag">Although Harry had spent</span><sup class="frag-num">1</sup> nearly two years studying at Hogwarts, he was still surprised to learn that the <span class="frag">school library contained more than</span><sup class="frag-num">2</sup> <span class="frag">five thousands books, many of which</span><sup class="frag-num">3</sup> <span class="frag">had been written by famous witches</span><sup class="frag-num">4</sup> and wizards centuries before his arrival.`,
        options: ["1", "2", "3", "4"],
        answers: ["3"]
      },
      {
        type: "radio",
        optionPrefix: "Фрагмент ",
        html: `<span class="frag">If you rise your voice</span><sup class="frag-num">1</sup>, the listener <span class="frag">is likely to stop</span><sup class="frag-num">2</sup> listening to <span class="frag">what</span><sup class="frag-num">3</sup> you are saying and, instead, <span class="frag">will only focus on the tone of voice</span><sup class="frag-num">4</sup>.`,
        options: ["1", "2", "3", "4"],
        answers: ["1"]
      },
      {
        type: "radio",
        optionPrefix: "Фрагмент ",
        html: `<span class="frag">Workers complain about</span><sup class="frag-num">1</sup> the conditions in <span class="frag">what</span><sup class="frag-num">2</sup> they <span class="frag">have to work</span><sup class="frag-num">3</sup> <span class="frag">twelve hours a day</span><sup class="frag-num">4</sup> without proper breaks.`,
        options: ["1", "2", "3", "4"],
        answers: ["2"]
      },
      {
        type: "radio",
        optionPrefix: "Фрагмент ",
        html: `Before you <span class="frag">hand over the cash to the taxi driver</span><sup class="frag-num">1</sup>, <span class="frag">count your money carefully</span><sup class="frag-num">2</sup> <span class="frag">to make sure they are all there</span><sup class="frag-num">3</sup>, especially <span class="frag">if you have several different notes</span><sup class="frag-num">4</sup> in your wallet.`,
        options: ["1", "2", "3", "4"],
        answers: ["3"]
      },
      {
        type: "radio",
        optionPrefix: "Фрагмент ",
        html: `<span class="frag">Before the invention of the smartphone</span><sup class="frag-num">1</sup>, <span class="frag">very few people had imagined</span><sup class="frag-num">2</sup> that they would <span class="frag">one day carry so powerful</span><sup class="frag-num">3</sup> computers <span class="frag">in their pockets</span><sup class="frag-num">4</sup>.`,
        options: ["1", "2", "3", "4"],
        answers: ["3"]
      }
    ]
  },
  {
    id: "lexis",
    nav: "Лексика",
    title: "ЛЕКСИКА · A10–A12",
    hint: "Выбери слово, подходящее по смыслу.",
    items: [
      {
        type: "radio",
        text: "Once you feel {} about your speaking skills, you can even participate in online debates, where moderators will supply you with helpful feedback.",
        options: ["confident", "eager", "capable", "satisfied", "accustomed"],
        answers: ["confident"]
      },
      {
        type: "radio",
        text: "Once you feel confident about your speaking skills, you can even participate in online debates, where moderators will {} you with helpful feedback.",
        options: ["offer", "suggest", "supply", "recommend", "deliver"],
        answers: ["supply"]
      },
      {
        type: "radio",
        text: "On set he was impressed by the huge maze, which was moved by hydraulics, and he sometimes {} whether he was safe.",
        options: ["thought", "wondered", "asked", "doubted"],
        answers: ["wondered"]
      },
      {
        type: "radio",
        text: "The dim lighting caused a lot of real {}, but the other young actors were friendly and put no pressure on him.",
        options: ["fear", "afraid", "frighten", "scary"],
        answers: ["fear"]
      },
      {
        type: "radio",
        text: "The dim lighting caused a lot of real fear, but the other young actors were friendly and put no {} on him.",
        options: ["stress", "pressure", "force", "weight"],
        answers: ["pressure"]
      }
    ]
  },
  {
    id: "a13",
    nav: "A13",
    title: "A13 · ВЫБЕРИ ОТВЕТНУЮ РЕПЛИКУ",
    hint: "Выбери реплику, подходящую по смыслу к предложенной реплике-стимулу.",
    items: [
      {
        type: "radio",
        html: `<b>Hermione:</b> “I thought you were going to help me with my homework!”<br><b>Ron:</b> “________. I completely forgot about it.”`,
        options: [
          "“It’s no wonder.”",
          "“My bad.”",
          "“You can say that again.”",
          "“It serves you right.”",
          "“I couldn’t agree more.”"
        ],
        answers: ["“My bad.”"]
      },
      {
        type: "radio",
        html: `<b>Leo:</b> “Leo must be kidding!” <span class="muted">Выбери подходящую ответную реплику.</span>`,
        options: ["Willingly!", "Yes, he is.", "Looks like that.", "Same here."],
        answers: ["Looks like that."]
      },
      {
        type: "radio",
        html: `<b>— Could you do me a favour?</b> <span class="muted">Выбери подходящую ответную реплику.</span>`,
        options: ["Suit yourself.", "By all means.", "I fully agree.", "Not in the least."],
        answers: ["By all means."]
      }
    ]
  },
  {
    id: "b4-b6",
    nav: "B4–B6",
    title: "B4–B6 · ВСТАВЬ СЛОВО",
    hint: "Впиши подходящее слово. Там, где возможны варианты, подойдёт любой грамматически верный.",
    items: [
      {
        type: "text",
        text: "The train {} left before we reached the platform.",
        answers: ["had"]
      },
      {
        type: "text",
        text: "The town {} my grandparents were born is located near a picturesque lake.",
        answers: ["where", "in which"]
      },
      {
        type: "text",
        text: "He combined real British locations, such as Gloucester Cathedral, parts of Oxford and Alnwick Castle, with huge sets {} were built at Leavesden Studios.",
        answers: ["which", "that"]
      },
      {
        type: "text",
        text: "Some of my distant relatives, {} we hadn't seen for ages, came to our wedding.",
        answers: ["whom", "who"]
      },
      {
        type: "text",
        text: "It was a meeting {} purpose was to elect the chairman.",
        answers: ["whose"]
      },
      {
        type: "text",
        text: "Little by little, I came to understand {} my efforts to make other people happy were vain.",
        answers: ["why", "that"]
      }
    ]
  },
  {
    id: "b7-b8",
    nav: "B7–B8",
    title: "B7–B8 · ОДНО СЛОВО — ДВА ПРЕДЛОЖЕНИЯ",
    hint: "Одно и то же слово подходит в оба предложения. Впиши его один раз в общее поле.",
    items: [
      {
        type: "pair",
        text: "She {} up painting during the lockdown and now sells her artwork online.",
        text2: "It {} him nearly three hours to assemble the new wardrobe yesterday.",
        answers: ["took"]
      },
      {
        type: "pair",
        text: "He {} her a compliment, but she seemed embarrassed.",
        text2: "Have you already {} for the tickets?",
        answers: ["paid"]
      },
      {
        type: "pair",
        text: "They {} a fuss when the concert was canceled.",
        text2: "He {} an attempt to climb the mountain.",
        answers: ["made"]
      },
      {
        type: "pair",
        text: "He {} pride in his work and always strives for excellence.",
        text2: "She always {} your advice to heart.",
        answers: ["takes"]
      },
      {
        type: "pair",
        text: "Stop {} a fuss, everything will be fine.",
        text2: "{} an impression is important in interviews.",
        answers: ["making"]
      }
    ]
  },
  {
    id: "paraphrase",
    nav: "Перефраз",
    title: "ПЕРЕФРАЗ · НАПИШИ СЛИТНО, БЕЗ ПРОБЕЛОВ",
    hint: "Перепиши предложение, используя слово в скобках. Впиши только пропущенную часть — слитно, без пробелов, как в ЦТ.",
    items: [
      {
        type: "transform",
        prompt: "People say that this castle is over eight hundred years old.",
        frame: "This castle {} be over eight hundred years old.",
        keyword: "SAID",
        answers: ["is said to"]
      },
      {
        type: "transform",
        prompt: "Harry started learning about magic when he arrived at Hogwarts.",
        frame: "Harry {} about magic since he arrived at Hogwarts.",
        keyword: "BEEN",
        answers: ["has been learning"]
      },
      {
        type: "transform",
        prompt: "They say the hotel is haunted.",
        frame: "The hotel {} haunted.",
        keyword: "BELIEVED",
        answers: ["is believed to be"]
      },
      {
        type: "transform",
        prompt: "The last time she saw Bruce was last week.",
        frame: "She {} last week.",
        keyword: "SINCE",
        answers: ["hasn't seen Bruce since", "has not seen Bruce since"]
      },
      {
        type: "transform",
        prompt: "They say the paintings are worth over a million pounds.",
        frame: "The paintings {} worth over a million pounds.",
        keyword: "SAID",
        answers: ["are said to be"]
      }
    ]
  },
  {
    id: "extra",
    nav: "Лишнее",
    title: "ЛИШНЕЕ СЛОВО (B9–B18)",
    hint: "В каждой строке одно лишнее слово. Найди его и выпиши. Строки — это одно целое: читай их подряд, но лишнее слово ищи в каждой строке.",
    items: [
      {
        type: "extra",
        label: "B9",
        text: `Today, the publication of Harry Potter and the Philosopher's Stone have sounds like an event`,
        answers: ["have"]
      },
      {
        type: "extra",
        label: "B10",
        text: `that must have involved in fireworks and a brass band. In reality, the launch in June 1997`,
        answers: ["in"]
      },
      {
        type: "extra",
        label: "B11",
        text: `was very quiet. Bloomsbury had been printed only 500 hardback copies and 5,150`,
        answers: ["been"]
      },
      {
        type: "extra",
        label: "B12",
        text: `paperbacks, and around 300 of the hardbacks were sent to plenty libraries. Nobody was`,
        answers: ["plenty"]
      },
      {
        type: "extra",
        label: "B13",
        text: `treating the book such as the start of a global entertainment empire. It was simply a first`,
        answers: ["such"]
      },
      {
        type: "extra",
        label: "B14",
        text: `novel by an unknown writer. The author's name caused a small problem, too. Because of`,
        answers: ["of"]
      },
      {
        type: "extra",
        label: "B15",
        text: `Bloomsbury was worried that some boys might not to want to read a book by a woman,`,
        answers: ["to"]
      },
      {
        type: "extra",
        label: "B16",
        text: `Joanne Rowling became J.K. Rowling. Even the mistakes have become famous. Lots`,
        answers: ["Lots"]
      },
      {
        type: "extra",
        label: "B17",
        text: `collectors now look for copies in which "1 wand" appears in twice on the equipment list,`,
        answers: ["in"]
      },
      {
        type: "extra",
        label: "B18",
        text: `because this error helps them to identify the very first of printing.`,
        answers: ["of"]
      }
    ]
  },
  {
    id: "word-formation",
    nav: "Word formation",
    title: "WORD FORMATION (B19, B21)",
    hint: "Образуй нужную часть речи от слова в скобках.",
    items: [
      {
        type: "text",
        text: "Furthermore, growing your own food can {} (SIGNIFICANT) lower your monthly grocery bills while encouraging healthier eating habits.",
        answers: ["significantly"]
      },
      {
        type: "text",
        text: "Columbus was already a successful {} (DIRECT) when he read the book.",
        answers: ["director"]
      }
    ]
  }
];

/* ---------- стабильные id и порядок ---------- */

SECTIONS.forEach(section => {
  section.items.forEach((item, index) => {
    item.id = section.id + "-" + index;
    if (section.shuffle) item._order = Math.random();
  });
});

const STORAGE_KEY = "block4-trainer.v1";
const OK_COLOR = "#2e7d32";
const ERR_COLOR = "#c62828";

const emptyStore = () => ({v: 1, answers: {}, scores: {}, checked: {}});

/* ---------- сохранение ---------- */

function loadStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyStore();
    const data = JSON.parse(raw);
    const scores = data && typeof data.scores === "object" && data.scores ? data.scores : {};
    const checked = data && typeof data.checked === "object" && data.checked ? data.checked : {};
    Object.keys(scores).forEach(key => {
      if (!(key in checked)) checked[key] = true;
    });
    return {
      v: 1,
      answers: data && typeof data.answers === "object" && data.answers ? data.answers : {},
      scores,
      checked
    };
  } catch (error) {
    return emptyStore();
  }
}

let store = loadStore();

let saveTimer = null;
let statusTimer = null;

function setStatus(text, isError) {
  const el = document.getElementById("saveState");
  if (!el) return;
  el.classList.toggle("error", !!isError);
  el.innerHTML = isError ? esc(text) : '<span class="dot"></span>' + esc(text);
  clearTimeout(statusTimer);
  if (!isError) {
    statusTimer = setTimeout(() => {
      el.classList.remove("error");
      el.innerHTML = '<span class="dot"></span>Автосохранение включено';
    }, 1800);
  }
}

function persist(showStatus) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    if (showStatus) setStatus("Сохранено");
  } catch (error) {
    setStatus("Не удалось сохранить", true);
  }
}

function queueSave() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => persist(true), 300);
}

window.addEventListener("beforeunload", () => persist(false));
window.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden") persist(false);
});

/* ---------- утилиты ---------- */

const norm = value => String(value == null ? "" : value)
  .toLowerCase()
  .replace(/[’‘`]/g, "'")
  .replace(/[–—]/g, "-")
  .replace(/\s+/g, " ")
  .trim()
  .replace(/[.,!?;:]+$/, "");

const normNoSpaces = value => norm(value)
  .replace(/[\s'’`.,!?;:()\-–—]/g, "");

const esc = value => String(value)
  .replace(/&/g, "&amp;")
  .replace(/</g, "&lt;")
  .replace(/>/g, "&gt;")
  .replace(/"/g, "&quot;");

const sectionById = id => SECTIONS.find(section => section.id === id);

const itemElement = item => document.querySelector(`.task-item[data-item-id="${item.id}"]`);

function orderedItems(section) {
  if (!section.shuffle) return section.items;
  return [...section.items].sort((a, b) => a._order - b._order);
}

function gapAnswers(item, index) {
  if (Array.isArray(item.answers[0])) return item.answers[index] || [];
  return item.answers;
}

function isCorrect(value, answers) {
  const normalized = norm(value);
  return normalized !== "" && answers.some(answer => norm(answer) === normalized);
}

function isCorrectNoSpaces(value, answers) {
  const normalized = normNoSpaces(value);
  return normalized !== "" && answers.some(answer => normNoSpaces(answer) === normalized);
}

function answerText(item) {
  if (item.type === "text") {
    if (Array.isArray(item.answers[0])) {
      return item.answers
        .map((alts, index) => (index + 1) + ") " + alts.join(" / "))
        .join("; ");
    }
    return item.answers.join(" / ");
  }
  if (item.type === "extra") return item.answers.join(", ");
  return item.answers.join(" / ");
}

/* ---------- разметка ---------- */

function inputHtml(key, label, placeholder, extraClass, noSpaces) {
  return `<input type="text" data-key="${key}" aria-label="${esc(label)}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${esc(placeholder || "...")}"${extraClass ? ` class="${extraClass}"` : ""}${noSpaces ? ' data-nospace="true"' : ""}>`;
}

function renderTextInputs(item, text) {
  const parts = text.split("{}");
  const gapCount = parts.length - 1;
  let html = "";

  parts.forEach((part, index) => {
    html += esc(part);
    if (index < gapCount) {
      const key = gapCount === 1 ? item.id : item.id + "-g" + index;
      const label = gapCount === 1 ? "Пропущенное слово" : "Пропуск " + (index + 1);
      const wide = item.type === "transform" ? "input-wide" : "";
      const placeholder = item.type === "transform" ? "без пробелов" : item.placeholder;
      html += inputHtml(key, label, placeholder, wide, item.type === "transform");
    }
  });

  return html;
}

function withGap(text) {
  return text.replace("{}", '<span class="gap">?</span>');
}

function radioHtml(item) {
  const prefix = item.optionPrefix || "";
  return `<div class="radio-group">${item.options.map(option => `
    <label><input type="radio" name="radio-${item.id}" data-key="${item.id}" value="${esc(option)}"> <span>${prefix ? esc(prefix) : ""}${esc(option)}</span></label>
  `).join("")}</div>`;
}

function renderItem(item, index) {
  const number = index + 1;
  const hint = item.hint ? ` <span class="hint-word">${esc(item.hint)}</span>` : "";
  const note = item.note ? ` <span class="hint-word">${esc(item.note)}</span>` : "";
  const feedback = '<div class="feedback" aria-live="polite"></div>';

  if (item.type === "text") {
    return `<div class="task-item" data-item-id="${item.id}">
      <div class="task-text">${number}. ${renderTextInputs(item, item.text)}${hint}${note}</div>
      ${feedback}
    </div>`;
  }

  if (item.type === "transform") {
    return `<div class="task-item" data-item-id="${item.id}">
      <div class="transform-prompt"><span class="muted">${number}. Дано:</span> ${esc(item.prompt)}</div>
      <div class="transform-frame">${renderTextInputs(item, item.frame)}</div>
      <div class="transform-key">Нужное слово: <span class="keyword">${esc(item.keyword)}</span> <span class="hint-word">без пробелов</span></div>
      ${feedback}
    </div>`;
  }

  if (item.type === "radio") {
    const textHtml = item.html ? item.html : withGap(esc(item.text));
    return `<div class="task-item" data-item-id="${item.id}">
      <div class="task-text">${number}. ${textHtml}${hint}${note}</div>
      ${radioHtml(item)}
      ${feedback}
    </div>`;
  }

  if (item.type === "pair") {
    return `<div class="task-item" data-item-id="${item.id}">
      <div class="pair">
        <div class="task-text">${number}a. ${withGap(esc(item.text))}</div>
        <div class="task-text">${number}b. ${withGap(esc(item.text2))}</div>
      </div>
      <div class="answer-line">
        <label>Общее слово ${inputHtml(item.id, "Общее слово для обоих предложений", item.placeholder || "одно слово")}</label>
      </div>
      ${feedback}
    </div>`;
  }

  if (item.type === "extra") {
    return `<div class="task-item" data-item-id="${item.id}">
      <div class="task-text"><span class="line-tag">${esc(item.label || number)}</span>${esc(item.text)}${hint}${note}</div>
      <div class="answer-line">
        <label>Лишнее слово ${inputHtml(item.id, "Лишнее слово", item.placeholder || "слово")}</label>
      </div>
      ${feedback}
    </div>`;
  }

  return "";
}

function renderAll() {
  const root = document.getElementById("sections");
  root.innerHTML = SECTIONS.map(section => {
    const items = orderedItems(section);
    return `<section class="section-block" id="sec-${section.id}" data-section="${section.id}">
      <div class="section-head">
        <h2>${esc(section.title)}</h2>
        <div class="pills">
          <span class="progress-pill" data-progress="${section.id}">0 / 0</span>
          <span class="score-pill" data-score="${section.id}">—</span>
        </div>
      </div>
      ${section.hint ? `<p class="section-hint">${esc(section.hint)}</p>` : ""}
      <div class="section-items">
        ${items.map((item, index) => renderItem(item, index)).join("")}
      </div>
      <div class="section-footer">
        <button class="btn-check btn-small" type="button" data-check="${section.id}">Проверить раздел</button>
      </div>
    </section>`;
  }).join("");

  root.querySelectorAll("[data-check]").forEach(button => {
    button.addEventListener("click", () => checkSection(button.dataset.check, false));
  });
}

function renderNav() {
  const nav = document.getElementById("sectionNav");
  nav.innerHTML = SECTIONS.map(section => `<a href="#sec-${section.id}">${esc(section.nav || section.title)}</a>`).join("");
}

/* ---------- восстановление ответов ---------- */

function restoreAnswers() {
  document.querySelectorAll("[data-key]").forEach(el => {
    const value = store.answers[el.dataset.key];
    if (value == null) return;
    if (el.type === "checkbox") {
      el.checked = Array.isArray(value) && value.includes(el.value);
    } else if (el.type === "radio") {
      el.checked = el.value === value;
    } else {
      el.value = Array.isArray(value) ? value.join(", ") : value;
    }
  });
}

/* ---------- проверка ---------- */

function checkItem(item) {
  const el = itemElement(item);
  if (!el) return false;

  if (item.type === "text") {
    const inputs = Array.from(el.querySelectorAll('input[type="text"]'));
    return inputs.length > 0
      && inputs.every((input, index) => isCorrect(input.value, gapAnswers(item, index)));
  }

  if (item.type === "transform") {
    const input = el.querySelector('input[type="text"]');
    return !!input && isCorrectNoSpaces(input.value, item.answers);
  }

  if (item.type === "pair" || item.type === "extra") {
    const input = el.querySelector('input[type="text"]');
    return !!input && isCorrect(input.value, item.answers);
  }

  if (item.type === "radio") {
    const checked = el.querySelector('input[type="radio"]:checked');
    return !!checked && isCorrect(checked.value, item.answers);
  }

  return false;
}

function clearItemMarks(el) {
  if (!el) return;
  el.classList.remove("correct", "wrong");
  const feedback = el.querySelector(".feedback");
  if (feedback) {
    feedback.className = "feedback";
    feedback.textContent = "";
  }
  el.querySelectorAll("input, select, label").forEach(control => {
    control.classList.remove("right", "wrong", "wrong-choice");
    if (control.tagName === "INPUT" || control.tagName === "SELECT") {
      control.style.borderColor = "";
      control.style.background = "";
    }
  });
}

function clearSectionMarks(sectionId) {
  const section = sectionById(sectionId);
  if (!section) return;
  section.items.forEach(item => clearItemMarks(itemElement(item)));
}

function markItem(item) {
  const el = itemElement(item);
  if (!el) return;

  clearItemMarks(el);
  const ok = checkItem(item);
  el.classList.toggle("correct", ok);
  el.classList.toggle("wrong", !ok);

  const feedback = el.querySelector(".feedback");
  if (feedback) {
    feedback.className = "feedback " + (ok ? "ok" : "err");
    feedback.textContent = ok ? "✔ Верно" : "✘ Правильно: " + answerText(item);
  }

  if (item.type === "text") {
    el.querySelectorAll('input[type="text"]').forEach((input, index) => {
      const good = isCorrect(input.value, gapAnswers(item, index));
      input.classList.toggle("right", good);
      input.classList.toggle("wrong", !good);
      input.style.borderColor = good ? OK_COLOR : ERR_COLOR;
    });
  }

  if (item.type === "transform") {
    const input = el.querySelector('input[type="text"]');
    if (input) {
      input.classList.toggle("right", ok);
      input.classList.toggle("wrong", !ok);
      input.style.borderColor = ok ? OK_COLOR : ERR_COLOR;
    }
  }

  if (item.type === "pair" || item.type === "extra") {
    const input = el.querySelector('input[type="text"]');
    if (input) {
      input.classList.toggle("right", ok);
      input.classList.toggle("wrong", !ok);
      input.style.borderColor = ok ? OK_COLOR : ERR_COLOR;
    }
  }

  if (item.type === "radio") {
    el.querySelectorAll("label").forEach(label => {
      const input = label.querySelector("input");
      const good = isCorrect(input.value, item.answers);
      label.classList.toggle("right", good);
      label.classList.toggle("wrong-choice", !ok && input.checked && !good);
    });
  }
}

function checkSection(sectionId, silent) {
  const section = sectionById(sectionId);
  if (!section) return 0;

  let score = 0;
  section.items.forEach(item => {
    if (checkItem(item)) score++;
    markItem(item);
  });

  if (!silent) {
    store.checked[sectionId] = true;
    store.scores[sectionId] = {score, max: section.items.length};
    persist(false);
    renderScore();
    setStatus(section.title + " проверен");
  }

  return score;
}

function checkAll() {
  SECTIONS.forEach(section => checkSection(section.id, false));
  setStatus("Все задания проверены");
}

/* ---------- прогресс и счёт ---------- */

function isAnswered(item) {
  const el = itemElement(item);
  if (!el) return false;

  if (item.type === "text") {
    const inputs = Array.from(el.querySelectorAll('input[type="text"]'));
    return inputs.length > 0 && inputs.every(input => input.value.trim() !== "");
  }

  if (item.type === "transform" || item.type === "pair" || item.type === "extra") {
    const input = el.querySelector('input[type="text"]');
    return !!input && input.value.trim() !== "";
  }

  if (item.type === "radio") {
    return !!el.querySelector('input[type="radio"]:checked');
  }

  return false;
}

function updateProgress() {
  let done = 0;
  let max = 0;

  SECTIONS.forEach(section => {
    const answered = section.items.filter(isAnswered).length;
    done += answered;
    max += section.items.length;
    const pill = document.querySelector(`[data-progress="${section.id}"]`);
    if (pill) pill.textContent = answered + " / " + section.items.length;
  });

  const overall = document.getElementById("overallProgress");
  if (overall) overall.textContent = "Заполнено: " + done + " / " + max;
}

function renderScore() {
  const overall = document.getElementById("overallScore");
  const display = document.getElementById("scoreDisplay");

  let totalScore = 0;
  let totalMax = 0;
  let checkedCount = 0;

  SECTIONS.forEach(section => {
    const result = store.scores[section.id];
    const pill = document.querySelector(`[data-score="${section.id}"]`);

    if (result) {
      totalScore += result.score;
      totalMax += result.max;
      checkedCount++;
      if (pill) pill.textContent = result.score + " / " + result.max;
    } else if (pill) {
      pill.textContent = "—";
    }
  });

  if (!checkedCount) {
    if (overall) overall.textContent = "Результат: —";
    if (display) display.textContent = "Проверьте ответы";
    return;
  }

  if (overall) overall.textContent = "Результат: " + totalScore + " / " + totalMax;
  if (display) {
    display.textContent = "Проверено разделов: " + checkedCount + " / " + SECTIONS.length
      + " · Итого: " + totalScore + " / " + totalMax;
  }
}

/* ---------- обработка ответов ---------- */

function handleAnswer(control, value) {
  const key = control.dataset.key;
  const sectionEl = control.closest(".section-block");
  const sectionId = sectionEl ? sectionEl.dataset.section : "";
  const hasValue = Array.isArray(value) ? value.length > 0 : String(value).trim() !== "";

  if (hasValue) {
    store.answers[key] = value;
  } else {
    delete store.answers[key];
  }

  if (sectionId && (store.checked[sectionId] || store.scores[sectionId])) {
    store.checked[sectionId] = false;
    delete store.scores[sectionId];
    clearSectionMarks(sectionId);
    renderScore();
  }

  clearItemMarks(control.closest(".task-item"));
  queueSave();
  updateProgress();
}

/* ---------- сброс ---------- */

function doReset() {
  clearTimeout(saveTimer);
  store = emptyStore();
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    /* хранилище недоступно — состояние всё равно сброшено */
  }
  renderAll();
  restoreAnswers();
  updateProgress();
  renderScore();
  setStatus("Ответы сброшены");
}

function resetAll() {
  if (window.confirm("Сбросить все ответы и результаты?")) doReset();
}

/* ---------- события и запуск ---------- */

document.addEventListener("keydown", event => {
  const el = event.target;
  if (el && el.dataset && el.dataset.nospace === "true" && event.key === " ") {
    event.preventDefault();
  }
});

document.addEventListener("input", event => {
  const el = event.target;
  if (!el.matches || !el.matches("[data-key]")) return;
  if (el.type === "radio" || el.type === "checkbox" || el.tagName === "SELECT") return;

  if (el.dataset.nospace === "true") {
    el.value = el.value.replace(/\s+/g, "");
  }

  handleAnswer(el, el.value);
});

document.addEventListener("change", event => {
  const el = event.target;
  if (!el.matches || !el.matches("[data-key]")) return;

  if (el.type === "checkbox") {
    const item = el.closest(".task-item");
    const values = Array.from(item.querySelectorAll('input[type="checkbox"][data-key]'))
      .filter(input => input.checked)
      .map(input => input.value);
    handleAnswer(el, values);
    return;
  }

  handleAnswer(el, el.value);
});

document.getElementById("checkAll").addEventListener("click", checkAll);
document.getElementById("resetAll").addEventListener("click", resetAll);

renderNav();
renderAll();
restoreAnswers();
updateProgress();

SECTIONS.forEach(section => {
  if (store.checked[section.id] && store.scores[section.id]) {
    checkSection(section.id, true);
  }
});

renderScore();
