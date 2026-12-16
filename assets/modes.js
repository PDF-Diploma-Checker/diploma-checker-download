"use strict";

/* Page that explains the two analysis modes (tryby.html). Static text in two languages. */

const TEXT = {
  pl: {
    title: "Tryby analizy | DiplomaChecker",
    description: "Co sprawdza DiplomaChecker w trybie szybkim i szczegółowym.",
    back: "← Pobierz DiplomaChecker",
    back_footer: "Pobierz aplikację",
    h1: "Tryby analizy",
    pill: "Szybki czy szczegółowy",
    terms_heading: "Pojęcia z raportu",
    lead: "DiplomaChecker sprawdza pracę w jednym z dwóch trybów. Szybki działa na regułach i jest w każdej wersji aplikacji. Szczegółowy robi to samo i dodaje analizę modelami AI.",
    fast_name: "Tryb szybki",
    fast_desc: "Formatowanie, struktura, język i bibliografia, sprawdzane regułami.",
    fast_build: "Każda wersja: podstawowa, CPU i GPU",
    fast_needs: "Bez modeli AI, działa na każdym komputerze",
    fast_time: "Krótszy czas analizy",
    detailed_name: "Tryb szczegółowy",
    detailed_desc: "Wszystko z trybu szybkiego oraz ocena treści i rysunków przez modele AI.",
    detailed_build: "Wersja CPU lub GPU",
    detailed_needs: "Modele AI (ok. 14 GB), pobierane raz za Twoją zgodą",
    detailed_time: "Na karcie graficznej wielokrotnie szybciej niż na procesorze",
    caution: "<strong>Uwagi aplikacji wymagają krytycznej analizy. Aplikacja może popełniać błędy.</strong> Każdą uwagę sprawdź w pracy, zanim cokolwiek zmienisz. <a href=\"./#ograniczenia\">Znane ograniczenia</a>",
    fast_title: "Co sprawdza tryb szybki",
    fast_lead: "Każda znaleziona rzecz trafia jako komentarz do PDF-a, w miejsce, którego dotyczy.",
    fast_groups: [
      ["Formatowanie", "plik wymagań", [
        "interlinia, krój i rozmiar czcionki",
        "marginesy, także lustrzane",
        "format i orientacja strony, justowanie",
        "liczba stron w dozwolonym zakresie",
      ]],
      ["Struktura pracy", "", [
        "puste strony i numeracja stron",
        "spis treści, tabel i rysunków oraz ich numeracja",
        "czy tytuły w tekście zgadzają się ze spisami",
      ]],
      ["Typografia", "", [
        "sieroty, wdowy, szewce i bękarty",
        "dywiz, półpauza i pauza we właściwych miejscach",
        "spójne zakończenia punktów list",
      ]],
      ["Pisownia i styl", "", [
        "literówki",
        "błędy stylistyczne",
        "pisanie w pierwszej osobie",
      ]],
      ["Zdania i interpunkcja", "", [
        "brakujące i zbędne przecinki",
        "zdania bez podmiotu lub orzeczenia",
        "udział zdań czynnych, biernych i równoważników",
      ]],
      ["Liczby, skróty i nazwy", "", [
        "separator dziesiętny: przecinek po polsku, kropka po angielsku",
        "skróty bez rozwinięcia przy pierwszym użyciu",
        "akronimy, których nie ma w wykazie skrótów",
      ]],
      ["Bibliografia", "", [
        "spójny zapis autorów, dat, tytułów i separatorów",
        "kolejność wpisów, kropka na końcu, brakujące dane",
        "typ wpisu i wymagane pola BibTeX",
        "odwołania w tekście do pozycji z bibliografii",
      ]],
      ["Rysunki", "", [
        "rozdzielczość grafik rastrowych",
        "spójne czcionki na rysunkach",
        "oznaczenie grafik rastrowych",
      ]],
    ],
    detailed_title: "Co dodaje tryb szczegółowy",
    detailed_lead: "Modele AI działają na Twoim komputerze: Gemma 3 czyta tekst, Qwen2.5-VL ogląda rysunki.",
    detailed_groups: [
      ["Druga opinia o uwagach językowych", "", [
        "model czyta każdą uwagę razem ze zdaniem wokół niej",
        "odrzuca fałszywe alarmy, np. fachowe terminy wzięte za literówki",
      ]],
      ["Treść pracy", "", [
        "cel pracy, odczytany ze wstępu",
        "czy cel został zrealizowany, na podstawie zakończenia",
        "czy każdy podrozdział jest potrzebny dla celu pracy",
        "czy przegląd literatury ocenia i porównuje istniejące rozwiązania",
      ]],
      ["Rysunki i wykresy", "", [
        "czytelność rysunków",
        "czy w tekście jest odwołanie do każdego rysunku",
        "brak skali na osi i nierówne kroki osi",
        "wykres słupkowy, który nie zaczyna się od zera",
      ]],
      ["Tekst a rysunek", "", [
        "model wyciąga z akapitu, co tekst mówi o rysunku: wartość, trend, porównanie",
        "model wizyjny sprawdza to na samym rysunku",
        "zgłaszane jest tylko to, co udało się potwierdzić",
      ]],
    ],
    score_title: "Jak powstaje ocena 0–100",
    score_lead: "Ocena merytoryczna to średnia ważona trzech części:",
    score_1: "<strong>Zgodność z celem pracy.</strong> Dla każdego podrozdziału powstaje krótkie streszczenie, które jest porównywane z celem pracy. Wynik to odsetek podrozdziałów związanych z celem.",
    score_2: "<strong>Realizacja celu.</strong> Model porównuje cel ze wstępu z zakończeniem pracy: 100 za cel zrealizowany, 50 za częściowo, 0 za niezrealizowany.",
    score_3: "<strong>Przegląd literatury.</strong> Model sprawdza, czy przegląd ocenia istniejące rozwiązania, wskazuje lukę i porównuje metody: 2 z 3 dają 100, 1 daje 50.",
    score_note: "Gdy jednej części nie da się policzyć, na przykład praca nie ma numerowanych podrozdziałów, pozostałe dostają proporcjonalnie większą wagę.",
    light_note: "Na słabszym komputerze aplikacja może użyć mniejszego modelu (profil lekki). Analiza jest wtedy około dwa razy szybsza, ale bez drugiej opinii o uwagach językowych i bez oceny realizacji celu.",
    terms_title: "Słowniczek",
    terms_lead: "Błędy składu, które wytyczne prac dyplomowych zwykle zabraniają.",
    terms: [
      ["Sierota", "Jednoliterowy spójnik lub przyimek (a, i, o, u, w, z) na końcu wiersza."],
      ["Wdowa", "Bardzo krótki ostatni wiersz akapitu, na przykład jedno słowo."],
      ["Szewc", "Pierwszy wiersz akapitu sam na dole strony, gdy reszta jest na następnej."],
      ["Bękart", "Ostatni wiersz akapitu sam na górze następnej strony."],
      ["BibTeX", "Format zapisu bibliografii używany z LaTeX-em. Każdy typ wpisu, np. @article, ma swoje wymagane pola."],
      ["Plik wymagań", "Plik JSON z parametrami formatowania (czcionka, marginesy, liczba stron). Przykłady na stronie <a href=\"wymagania.html\">wymagania formalne</a>."],
    ],
    req_footer: "Wymagania formalne",
    repo: "Kod źródłowy",
    issues: "Zgłoś problem",
    license: "Licencja (AGPL-3.0)",
  },
  en: {
    title: "Analysis modes | DiplomaChecker",
    description: "What DiplomaChecker checks in fast and detailed mode.",
    back: "← Download DiplomaChecker",
    back_footer: "Download the app",
    h1: "Analysis modes",
    pill: "Fast or detailed",
    terms_heading: "Terms used in the report",
    lead: "DiplomaChecker checks a thesis in one of two modes. Fast mode works with rules and is in every build of the app. Detailed mode does the same and adds an analysis with AI models.",
    fast_name: "Fast mode",
    fast_desc: "Formatting, structure, language and bibliography, checked with rules.",
    fast_build: "Every build: basic, CPU and GPU",
    fast_needs: "No AI models, runs on any computer",
    fast_time: "The shorter analysis",
    detailed_name: "Detailed mode",
    detailed_desc: "Everything in fast mode, plus a review of the content and the figures by AI models.",
    detailed_build: "CPU or GPU build",
    detailed_needs: "AI models (about 14 GB), downloaded once with your permission",
    detailed_time: "Many times faster on a graphics card than on the processor",
    caution: "<strong>Review every finding critically. The app can make mistakes.</strong> Check each comment in the thesis before you change anything. <a href=\"./#ograniczenia\">Known limitations</a>",
    fast_title: "What fast mode checks",
    fast_lead: "Every finding is added to the PDF as a comment, at the place it refers to.",
    fast_groups: [
      ["Formatting", "requirements file", [
        "line spacing, font and font size",
        "margins, including mirror margins",
        "page format and orientation, justification",
        "page count within the allowed range",
      ]],
      ["Structure", "", [
        "blank pages and page numbering",
        "table of contents, lists of tables and figures and their numbering",
        "whether headings in the text match the lists",
      ]],
      ["Typography", "", [
        "orphans, widows, runts and hanging conjunctions",
        "hyphens, en dashes and em dashes in the right places",
        "consistent endings of list items",
      ]],
      ["Spelling and style", "", [
        "typos",
        "style errors",
        "writing in the first person",
      ]],
      ["Sentences and punctuation", "", [
        "missing and extra commas",
        "sentences without a subject or verb",
        "share of active, passive and verbless sentences",
      ]],
      ["Numbers, abbreviations and names", "", [
        "decimal separator: comma in Polish, dot in English",
        "abbreviations not spelled out at first use",
        "acronyms missing from the list of abbreviations",
      ]],
      ["Bibliography", "", [
        "consistent authors, dates, titles and separators",
        "order of entries, final dot, missing data",
        "entry type and required BibTeX fields",
        "citations in the text that point to the bibliography",
      ]],
      ["Figures", "", [
        "resolution of raster images",
        "consistent fonts in figures",
        "labelling of raster images",
      ]],
    ],
    detailed_title: "What detailed mode adds",
    detailed_lead: "The AI models run on your computer: Gemma 3 reads the text, Qwen2.5-VL looks at the figures.",
    detailed_groups: [
      ["A second opinion on language findings", "", [
        "the model reads each finding with the sentence around it",
        "it drops false alarms, such as technical terms taken for typos",
      ]],
      ["Content", "", [
        "the purpose of the thesis, read from the introduction",
        "whether the purpose was achieved, based on the conclusion",
        "whether every section is needed for the purpose",
        "whether the literature review assesses and compares existing solutions",
      ]],
      ["Figures and charts", "", [
        "legibility of figures",
        "whether the text refers to every figure",
        "a missing axis scale and uneven axis steps",
        "a bar chart that does not start at zero",
      ]],
      ["Text against figure", "", [
        "the text model picks out what a paragraph says about a figure: a value, a trend, a comparison",
        "the vision model checks it on the figure itself",
        "only what it can confirm is reported",
      ]],
    ],
    score_title: "How the 0–100 score is made",
    score_lead: "The content score is a weighted average of three parts:",
    score_1: "<strong>Fit with the purpose.</strong> Each section gets a short summary, which is compared with the purpose of the thesis. The result is the share of sections related to the purpose.",
    score_2: "<strong>Purpose achieved.</strong> The model compares the purpose from the introduction with the conclusion: 100 if achieved, 50 if partly, 0 if not.",
    score_3: "<strong>Literature review.</strong> The model checks whether the review assesses existing solutions, points out a gap and compares methods: 2 of 3 give 100, 1 gives 50.",
    score_note: "When one part cannot be computed, for example because the thesis has no numbered sections, the others get proportionally more weight.",
    light_note: "On a weaker computer the app can use a smaller model (light profile). The analysis is then about twice as fast, but without the second opinion on language findings and without the purpose check.",
    terms_title: "Glossary",
    terms_lead: "Typesetting errors that thesis guidelines usually forbid.",
    terms: [
      ["Hanging conjunction", "A one-letter conjunction or preposition (Polish a, i, o, u, w, z) at the end of a line."],
      ["Runt", "A very short last line of a paragraph, such as a single word."],
      ["Orphan", "The first line of a paragraph alone at the bottom of a page, with the rest on the next page."],
      ["Widow", "The last line of a paragraph alone at the top of the next page."],
      ["BibTeX", "A bibliography format used with LaTeX. Each entry type, such as @article, has its own required fields."],
      ["Requirements file", "A JSON file with formatting parameters (font, margins, page count). Examples on the <a href=\"wymagania.html\">formatting requirements</a> page."],
    ],
    req_footer: "Formatting requirements",
    repo: "Source code",
    issues: "Report a problem",
    license: "License (AGPL-3.0)",
  },
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
let lang = "pl";
const tr = (key) => TEXT[lang][key];

function readPref(key) {
  try { return localStorage.getItem(key); } catch (e) { return null; }
}
function savePref(key, value) {
  try { localStorage.setItem(key, value); } catch (e) { /* private mode: ignore */ }
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function renderGroups() {
  for (const box of $$("[data-groups]")) {
    box.textContent = "";
    for (const [title, tag, items] of tr(box.dataset.groups)) {
      const group = el("div", "group");
      const heading = el("h3", "", title);
      if (tag) heading.appendChild(el("span", "tag", tag));
      group.appendChild(heading);
      const list = el("ul");
      for (const item of items) list.appendChild(el("li", "", item));
      group.appendChild(list);
      box.appendChild(group);
    }
  }
  const terms = $("#terms");
  terms.textContent = "";
  for (const [term, meaning] of tr("terms")) {
    const row = el("div");
    row.appendChild(el("dt", "", term));
    const dd = el("dd");
    dd.innerHTML = meaning;   // our own constant strings
    row.appendChild(dd);
    terms.appendChild(row);
  }
}

function apply() {
  document.documentElement.lang = lang;
  document.title = tr("title");
  const description = $('meta[name="description"]');
  if (description) description.setAttribute("content", tr("description"));
  for (const node of $$("[data-i18n]")) node.textContent = tr(node.dataset.i18n);
  for (const node of $$("[data-i18n-html]")) node.innerHTML = tr(node.dataset.i18nHtml);   // our own constant strings
  for (const input of $$("#lang input")) input.checked = input.value === lang;
  renderGroups();
}

function init() {
  const saved = readPref("dc-lang");
  lang = saved === "pl" || saved === "en" ? saved
    : (navigator.language || "").toLowerCase().startsWith("pl") ? "pl" : "en";
  $("#lang").addEventListener("change", (event) => {
    lang = event.target.value;
    savePref("dc-lang", lang);
    apply();
  });
  apply();
}

init();
