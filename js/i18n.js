/*
 * UI strings (pt-MZ default, en optional). Pure data + tiny helpers, no DOM.
 * Works in the browser (window.I18N) and in Node (require) so it can be tested.
 * Only the interface is translated. The printed worksheet / answer key (template)
 * and the question bank stay in English on purpose.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.I18N = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  var DEFAULT_LANG = "pt";
  var LANGS = ["pt", "en"];
  var HTML_LANG = { pt: "pt-MZ", en: "en" };
  var STORAGE_KEY = "fichas-willow-lang";

  function plural(n, one, many) { return n === 1 ? one : many; }

  var STRINGS = {
    pt: {
      "page.title": "Gerador de Fichas Willow – Computação, 7.º–9.º ano",
      "page.description": "Crie fichas de trabalho de Computação em A4, prontas a imprimir, com chave de respostas separada, para as turmas do ensino secundário (7.º, 8.º e 9.º anos) da Willow International.",
      "brand.title": "Gerador de Fichas Willow",
      "brand.sub": "Computação · Ensino secundário · 7.º–9.º ano",
      "lang.label": "Idioma da interface",
      "controls.title": "Criar uma ficha",
      "grade.legend": "Ano",
      "grade.7": "7.º ano", "grade.8": "8.º ano", "grade.9": "9.º ano",
      "topic.label": "Tema",
      "topic.all": "Todos os temas (revisão mista)",
      "topic.hardware-software": "Hardware e Software",
      "topic.networks-safety": "Redes e Segurança na Internet",
      "topic.algorithms-flowcharts": "Algoritmos e Fluxogramas",
      "topic.programming": "Noções de Programação (Python e Scratch)",
      "topic.spreadsheets": "Folhas de Cálculo",
      "topic.data-representation": "Representação de Dados (Binário)",
      "diff.legend": "Dificuldade",
      "diff.mixed": "Mista", "diff.easy": "Fácil", "diff.medium": "Média", "diff.hard": "Difícil",
      "questions.legend": "Perguntas",
      "questions.hint": "(quantas de cada tipo)",
      "type.mcq": "Escolha múltipla",
      "type.tf": "Verdadeiro / Falso",
      "type.fill": "Preencher espaços",
      "type.short": "Resposta curta",
      "type.match": "Associação",
      "count.aria": function (v) { return v.label + " – número de perguntas"; },
      "avail": function (v) { return v.n + (v.n === 1 ? " disponível" : " disponíveis") + (v.total != null ? " (" + v.total + " no banco)" : ""); },
      "total.some": function (v) { return v.q + " " + plural(v.q, "pergunta", "perguntas") + " · cerca de " + v.m + " " + plural(v.m, "ponto", "pontos"); },
      "total.none": "Escolha pelo menos uma pergunta.",
      "details.legend": "Dados da ficha",
      "school.label": "Nome da escola",
      "title.label": "Título",
      "title.hint": "(vazio = automático)",
      "title.placeholder": "ex.: Teste da Unidade 1",
      "opt.marks": "Mostrar os pontos de cada pergunta",
      "opt.wordbank": "Banco de palavras para preencher espaços",
      "opt.seed": "Imprimir a semente na ficha",
      "seed.label": "Semente",
      "seed.hint": "(mesma semente + mesmas opções = mesma ficha)",
      "seed.new": "Nova semente",
      "seed.new.title": "Gerar uma nova semente aleatória",
      "generate": "Gerar ficha",
      "preview.title": "Pré-visualização da ficha",
      "preview.aria": "Pré-visualização",
      "tab.sheet": "Ficha",
      "tab.key": "Chave de respostas",
      "print": "Imprimir / Guardar como PDF",
      "print.both": "Imprimir ambas",
      "print.both.title": "A ficha seguida da chave de respostas",
      "link": "Copiar ligação",
      "link.title": "Copiar uma ligação que reconstrói exactamente esta ficha",
      "empty.1": "Escolha o ano e o tema e carregue em «Gerar ficha».",
      "empty.2": "A ficha e uma chave de respostas separada aparecem aqui, prontas a imprimir em A4. Na janela de impressão escolha «Guardar como PDF» para ficar com uma cópia digital.",
      "empty.nothing": "Não há perguntas para mostrar. Defina pelo menos um tipo de pergunta com 1 ou mais.",
      "built": function (v) { return "Criadas " + v.q + " " + plural(v.q, "pergunta", "perguntas") + " (" + v.m + " " + plural(v.m, "ponto", "pontos") + "). A semente " + v.seed + " reconstrói esta ficha."; },
      "link.copied": "Ligação copiada. Quem a abrir obtém a mesma ficha.",
      "link.prompt": "Copie esta ligação:",
      "error.load": function (v) {
        return "Não foi possível carregar o banco de perguntas (" + v.err + ")." +
          (v.isFile ? " Os navegadores bloqueiam o carregamento de JSON numa página file://. Execute um pequeno servidor local (por exemplo: python3 -m http.server) e abra http://localhost:8000, ou use o site publicado." : "");
      },
      "note.none": function (v) { return "Não há perguntas de " + v.type + " disponíveis para esta selecção."; },
      "note.topup": function (v) {
        return "Só existem " + v.exact + " " + plural(v.exact, "pergunta", "perguntas") + " de " + v.type + " de nível " + v.diff +
          "; as restantes são do nível de dificuldade mais próximo.";
      },
      "note.short": function (v) { return "Só existem " + v.have + " " + plural(v.have, "pergunta", "perguntas") + " de " + v.type + " (pedidas: " + v.want + ")."; },
      "foot.a": "Willow International · Gerador de fichas de Computação · O banco de perguntas está na pasta",
      "foot.b": ".",
      "noscript": "Esta ferramenta precisa de JavaScript para criar fichas."
    },
    en: {
      "page.title": "Willow Worksheet Generator – Computing Grades 7–9",
      "page.description": "Build printable A4 Computing worksheets and answer keys for Willow International lower secondary classes (Grades 7, 8 and 9).",
      "brand.title": "Willow Worksheet Generator",
      "brand.sub": "Computing · Lower Secondary · Grades 7–9",
      "lang.label": "Interface language",
      "controls.title": "Build a worksheet",
      "grade.legend": "Grade",
      "grade.7": "Grade 7", "grade.8": "Grade 8", "grade.9": "Grade 9",
      "topic.label": "Topic",
      "topic.all": "All topics (mixed review)",
      "topic.hardware-software": "Hardware & Software",
      "topic.networks-safety": "Networks & Internet Safety",
      "topic.algorithms-flowcharts": "Algorithms & Flowcharts",
      "topic.programming": "Programming Basics (Python & Scratch)",
      "topic.spreadsheets": "Spreadsheets",
      "topic.data-representation": "Data Representation (Binary)",
      "diff.legend": "Difficulty",
      "diff.mixed": "Mixed", "diff.easy": "Easy", "diff.medium": "Medium", "diff.hard": "Hard",
      "questions.legend": "Questions",
      "questions.hint": "(how many of each type)",
      "type.mcq": "Multiple choice",
      "type.tf": "True / False",
      "type.fill": "Fill in the blank",
      "type.short": "Short answer",
      "type.match": "Matching",
      "count.aria": function (v) { return v.label + " – number of questions"; },
      "avail": function (v) { return v.n + " available" + (v.total != null ? " (" + v.total + " in bank)" : ""); },
      "total.some": function (v) { return v.q + " " + plural(v.q, "question", "questions") + " · about " + v.m + " marks"; },
      "total.none": "Choose at least one question.",
      "details.legend": "Worksheet details",
      "school.label": "School name",
      "title.label": "Title",
      "title.hint": "(blank = automatic)",
      "title.placeholder": "e.g. Unit 1 quiz",
      "opt.marks": "Show marks for each question",
      "opt.wordbank": "Word bank for fill-in-the-blank",
      "opt.seed": "Print the seed on the worksheet",
      "seed.label": "Seed",
      "seed.hint": "(same seed + same settings = same worksheet)",
      "seed.new": "New seed",
      "seed.new.title": "New random seed",
      "generate": "Generate worksheet",
      "preview.title": "Worksheet preview",
      "preview.aria": "Preview",
      "tab.sheet": "Worksheet",
      "tab.key": "Answer key",
      "print": "Print / Save as PDF",
      "print.both": "Print both",
      "print.both.title": "Worksheet followed by the answer key",
      "link": "Copy link",
      "link.title": "Copy a link that rebuilds this exact worksheet",
      "empty.1": "Pick a grade and topic, then press “Generate worksheet”.",
      "empty.2": "Your worksheet and a separate answer key appear here, ready to print on A4. In the print window choose “Save as PDF” to keep a digital copy.",
      "empty.nothing": "No questions to show. Set at least one question type to 1 or more.",
      "built": function (v) { return "Built " + v.q + " questions (" + v.m + " marks). Seed " + v.seed + " rebuilds this worksheet."; },
      "link.copied": "Link copied. Anyone opening it gets the same worksheet.",
      "link.prompt": "Copy this link:",
      "error.load": function (v) {
        return "Could not load the question bank (" + v.err + ")." +
          (v.isFile ? " Browsers block loading JSON from a file:// page. Run a tiny local server (for example: python3 -m http.server) and open http://localhost:8000, or use the published site." : "");
      },
      "note.none": function (v) { return "No " + v.type + " questions available for this selection."; },
      "note.topup": function (v) {
        return "Only " + v.exact + " " + v.diff + " " + v.type + " question" + (v.exact === 1 ? "" : "s") + " available; the rest are from the nearest difficulty.";
      },
      "note.short": function (v) { return "Only " + v.have + " " + v.type + " question" + (v.have === 1 ? "" : "s") + " available (asked for " + v.want + ")."; },
      "foot.a": "Willow International · Computing worksheet generator · Question bank is stored in the",
      "foot.b": "folder.",
      "noscript": "This tool needs JavaScript to build worksheets."
    }
  };

  /** Look up a string. Falls back to pt, then to the key itself. */
  function t(lang, key, vars) {
    var table = STRINGS[lang] || STRINGS[DEFAULT_LANG];
    var v = table[key];
    if (v === undefined) v = STRINGS[DEFAULT_LANG][key];
    if (v === undefined) return key;
    return typeof v === "function" ? v(vars || {}) : v;
  }
  /** Turn a stored value into a supported language code (default: pt). */
  function resolveLang(value) { return LANGS.indexOf(value) >= 0 ? value : DEFAULT_LANG; }

  return { DEFAULT_LANG: DEFAULT_LANG, LANGS: LANGS, HTML_LANG: HTML_LANG, STORAGE_KEY: STORAGE_KEY, STRINGS: STRINGS, t: t, resolveLang: resolveLang };
});
