"use strict";

/* ---------------------------------------------------------------- settings
   Releases are read from this repository (public GitHub API). Change the line if they live elsewhere. */
const REPO = "PDF-Diploma-Checker/diploma-checker-download";
/* Repository linked in the footer (source code, issues). Same as REPO unless releases live in a separate repo. */
const SOURCE_REPO = "PDF-Diploma-Checker/app";
const CACHE_MINUTES = 10;

/* The installer is DiplomaChecker-Installer-linux or DiplomaChecker-Installer-windows.exe. It always installs the
   newest version, so it is enough to attach it to one release; the page offers the newest one it finds. */

/* ------------------------------------------------------------------- texts */
const TEXT = {
  pl: {
    title: "Pobierz DiplomaChecker",
    description: "Pobierz DiplomaChecker, aplikację desktopową do sprawdzania prac dyplomowych w formacie PDF. Windows i Linux.",
    h1: "Pobierz DiplomaChecker",
    lead: "Bezpłatna aplikacja na Windows i Linux, która sprawdza pracę dyplomową w PDF: formatowanie, język, bibliografię i rysunki. Wybierz system i pobierz instalator.",
    fact_free: "<strong>Bezpłatna i otwarta.</strong> Bez kont i opłat. Kod źródłowy jest publiczny, na <a href=\"LICENSE.txt\">licencji AGPL-3.0</a>.",
    fact_local: "<strong>Działa na Twoim komputerze.</strong> Wersja podstawowa sprawdza pracę regułami, bez AI. Wersje CPU i GPU dodają tryb dokładny z modelami AI, które też działają lokalnie: na procesorze albo na karcie graficznej NVIDIA.",
    fact_private: "<strong>Twoja praca zostaje u Ciebie.</strong> Plik PDF ani jego treść nie są nigdzie wysyłane. Z internetem aplikacja łączy się tylko po to, by sprawdzić aktualizacje, pobrać wspólny słownik i, za Twoją zgodą, modele AI.",
    fact_report: "<strong>Zgłoszenie błędu tylko za zgodą.</strong> Gdy coś pójdzie nie tak, możesz wysłać nam logi, a jeśli zechcesz, także sprawdzaną pracę. Nic nie zostanie wysłane, dopóki tego nie zaznaczysz i nie zatwierdzisz.",
    os_label: "System operacyjny",
    mode_label: "Sposób pobrania",
    mode_installer: "Instalator",
    mode_cli: "Terminal (CLI)",
    variants_title: "Warianty dostępne w instalatorze",
    base_name: "Podstawowa",
    base_desc: "Tryb szybki: analiza formalna i językowa oparta na regułach, bez modeli AI.",
    base_spec: "<span><strong>Zawiera:</strong> spaCy (pl_core_news_lg, en_core_web_lg), Morfeusz 2, Lingua (wykrywanie języka), sprawdzanie pisowni i LanguageTool.</span><span><strong>Wymaga:</strong> środowiska Java (JRE) w systemie, potrzebnego dla LanguageTool. Karta graficzna nie jest używana.</span>",
    cpu_name: "CPU",
    cpu_desc: "Zawartość wersji podstawowej oraz tryb dokładny (modele AI) liczony na procesorze.",
    cpu_spec: "<span><strong>Dodaje:</strong> llama-cpp-python z modelami Gemma 3 12B i Qwen2.5-VL 7B (kwantyzacja Q4_K_M) oraz sentence-transformers z PyTorch w wersji CPU.</span><span><strong>Wymaga:</strong> tego samego co wersja podstawowa oraz ok. 14 GB wolnego miejsca na modele, pobierane przy pierwszym użyciu trybu dokładnego. Analiza na procesorze trwa bardzo długo.</span>",
    gpu_name: "Rozszerzona (GPU, CUDA)",
    gpu_desc: "Zawartość wersji CPU, a tryb dokładny jest przyspieszany na karcie graficznej przez CUDA.",
    gpu_spec: "<span><strong>Zmienia:</strong> PyTorch z CUDA 12.8 oraz llama-cpp-python skompilowany z obsługą CUDA (warstwy modelu są przenoszone na GPU).</span><span><strong>Wymaga:</strong> karty graficznej NVIDIA z obsługą CUDA, sterownika zgodnego z CUDA 12.8 (od wersji 570) oraz zalecanych min. 8 GB VRAM. Pozostałe wymagania jak w wersji CPU. Karty AMD i Intel nie są obsługiwane.</span>",
    install_title: "Instalacja",
    win_1: "Uruchom pobrany plik <strong>DiplomaChecker-Installer-windows.exe</strong>.",
    win_2: "Jeśli Windows pokaże ekran „Windows ochronił Twój komputer”, wybierz <strong>Więcej informacji</strong>, a potem <strong>Uruchom mimo to</strong>. Aplikacja nie jest jeszcze podpisana certyfikatem wydawcy.",
    win_3: "Wybierz wariant aplikacji (instalator sam wykryje kartę NVIDIA i podpowie najlepszy) oraz folder instalacji, a następnie kliknij <strong>Zainstaluj</strong>.",
    lin_1: "Otwórz terminal w folderze z pobranym plikiem i nadaj mu uprawnienia do uruchomienia: <code>chmod +x DiplomaChecker-Installer-linux</code>",
    lin_2: "Uruchom instalator: <code>./DiplomaChecker-Installer-linux</code>",
    lin_3: "Wybierz wariant aplikacji (instalator sam wykryje kartę NVIDIA i podpowie najlepszy) oraz folder instalacji, a następnie kliknij <strong>Zainstaluj</strong>.",
    models_note: "W trybie dokładnym aplikacja zapyta o zgodę na pobranie modeli AI (Gemma i Qwen2.5-VL). Potrzebne jest wtedy połączenie z internetem.",
    req_hint: "Do dokumentu możesz dołączyć plik wymagań formalnych (JSON). Przykładowe pliki i opis pól: <a href=\"wymagania.html\">wymagania formalne</a>.",
    req_footer: "Wymagania formalne",
    shot_alt: "Okno startowe DiplomaChecker z listą dokumentów",
    repo: "Kod źródłowy",
    issues: "Zgłoś problem",
    license: "Licencja (AGPL-3.0)",
    soon: "Wkrótce",
    installer_name: "Instalator",
    installer_desc: "Sam wykrywa kartę NVIDIA i podpowiada odpowiedni wariant, pobiera najnowsze wydanie i dodaje aplikację do menu. Bez łączenia części i rozpakowywania.",
    installer_action: "Pobierz instalator",
    installer_hint_windows: "Windows może ostrzec, że plik nie ma certyfikatu wydawcy. Wybierz wtedy <strong>Więcej informacji</strong>, a potem <strong>Uruchom mimo to</strong>.",
    installer_hint_linux: "Po pobraniu pozwól na uruchomienie pliku: <code>chmod +x DiplomaChecker-Installer-linux</code>",
    unavailable: "Niedostępny",
    open_releases: "Otwórz wydania",
    release_meta: (tag, date) => `Najnowsza wersja: ${tag}, wydana ${date}.`,
    notes: "Notatki wydania",
    err_load: "Nie udało się pobrać listy wersji. Wszystkie wydania znajdziesz na stronie GitHub.",
    err_empty: "Nie opublikowano jeszcze żadnej wersji.",
    mac_note: "Wersje dla macOS nie są jeszcze dostępne.",
    loading: "Wczytywanie…",
    action_label: (action, name, os) => `${action}: ${name}, ${os}`,
    cli_title: "Wersja terminalowa (CLI)",
    cli_lead: "Ta sama analiza bez okna: sprawdzasz pracę poleceniem w terminalu albo w sesji z podpowiedziami poleceń. Wynik to PDF z uwagami i raport. Do pobrania jako archiwum, bez instalatora.",
    cli_base_name: "Podstawowa",
    cli_base_desc: "Tylko tryb szybki, bez modeli AI.",
    cli_cpu_name: "CPU",
    cli_cpu_desc: "Tryb szybki i dokładny z modelami AI na procesorze. Modele (ok. 14 GB) pobierzesz poleceniem /modele pobierz.",
    cli_gpu_name: "Rozszerzona (GPU, CUDA)",
    cli_gpu_desc: "Jak wersja CPU, a tryb dokładny liczy na karcie graficznej NVIDIA. Wymagania jak dla wersji GPU powyżej.",
    cli_download: "Pobierz",
    cli_part: (n) => `Część ${n}`,
    cli_meta: (tag) => `Wersja terminalowa z wydania ${tag}.`,
    cli_one_title: "Instalacja jednym poleceniem",
    cli_one_lead: "Bez części i ręcznego łączenia: polecenie samo znajdzie najnowsze wydanie, pobierze wszystkie części, sprawdzi sumę kontrolną i rozpakuje program. Wybierz wariant:",
    cli_one_gpu: "Z kartą NVIDIA (GPU)",
    cli_one_cpu: "Z AI na procesorze (CPU)",
    cli_one_base: "Podstawowa (bez AI)",
    cli_one_linux_note: "Wymaga <code>bash</code> i <code>curl</code>. Archiwum nie jest zapisywane na dysku, więc nie potrzeba miejsca na dodatkową kopię. Program trafia do <code>~/.local/share/DiplomaChecker-cli</code>, a polecenie <code>diplomachecker-cli</code> do <code>~/.local/bin</code>. Ten sam wiersz aktualizuje program. Skrypt: <a href=\"install-cli.sh\">install-cli.sh</a>.",
    cli_one_windows_note: "Uruchom w PowerShellu. Program trafia do <code>%LOCALAPPDATA%\\Programs\\DiplomaChecker-cli</code>. Ten sam wiersz aktualizuje program. Skrypt: <a href=\"install-cli.ps1\">install-cli.ps1</a>.",
    cli_manual_title: "Albo z archiwum, ręcznie",
    cli_1: "Rozpakuj archiwum w wybranym folderze: <code>tar -xzf DiplomaChecker-linux-cli-cpu.tar.gz</code>",
    cli_2: "Uruchom program bez argumentów, aby rozpocząć sesję: <code>./DiplomaChecker-cli/DiplomaChecker-cli</code> Wpisz albo przeciągnij ścieżkę do pliku PDF. <strong>/pomoc</strong> wyświetla listę poleceń.",
    cli_3: "Albo sprawdź jedną pracę i zakończ: <code>./DiplomaChecker-cli/DiplomaChecker-cli praca.pdf</code> PDF z uwagami zostanie zapisany obok pracy. Wszystkie opcje: <strong>--help</strong>",
    cli_parts_note: "Plik większy niż 2 GB jest podzielony na części. Pobierz wszystkie i połącz je przed rozpakowaniem: <code>cat DiplomaChecker-linux-cli-gpu.tar.gz.* &gt; DiplomaChecker-linux-cli-gpu.tar.gz</code>",
    cli_win_1: "Rozpakuj archiwum: kliknij plik prawym przyciskiem myszy i wybierz <strong>Wyodrębnij wszystkie</strong>.",
    cli_win_2: "W rozpakowanym folderze otwórz terminal (prawy przycisk myszy, <strong>Otwórz w terminalu</strong>) i uruchom program bez argumentów, aby rozpocząć sesję: <code>.\\DiplomaChecker-cli\\DiplomaChecker-cli.exe</code> Wpisz albo przeciągnij ścieżkę do pliku PDF. <strong>/pomoc</strong> wyświetla listę poleceń.",
    cli_win_3: "Albo sprawdź jedną pracę i zakończ: <code>.\\DiplomaChecker-cli\\DiplomaChecker-cli.exe praca.pdf</code> PDF z uwagami zostanie zapisany obok pracy. Wszystkie opcje: <strong>--help</strong>",
    cli_win_parts_note: "Plik większy niż 2 GB jest podzielony na części. Pobierz wszystkie i połącz je w Wierszu polecenia (cmd) przed rozpakowaniem: <code>copy /b DiplomaChecker-windows-cli-gpu.zip.001 + DiplomaChecker-windows-cli-gpu.zip.002 DiplomaChecker-windows-cli-gpu.zip</code>",
  },
  en: {
    title: "Download DiplomaChecker",
    description: "Download DiplomaChecker, a desktop app for checking diploma theses in PDF format. Windows and Linux.",
    h1: "Download DiplomaChecker",
    lead: "A free app for Windows and Linux that checks a diploma thesis in PDF: formatting, language, bibliography and figures. Choose your system and download the installer.",
    fact_free: "<strong>Free and open.</strong> No accounts, no fees. The source code is public under the <a href=\"LICENSE.txt\">AGPL-3.0 license</a>.",
    fact_local: "<strong>Runs on your computer.</strong> The basic build checks the thesis with rules, without AI. The CPU and GPU builds add a detailed mode with AI models that also run locally: on the processor or on an NVIDIA graphics card.",
    fact_private: "<strong>Your thesis stays with you.</strong> The PDF and its text are never sent anywhere. The app goes online only to check for updates, fetch the shared dictionary and, with your permission, download the AI models.",
    fact_report: "<strong>Bug reports only with your consent.</strong> If something goes wrong, you can send us the logs and, if you choose, the thesis being checked. Nothing is sent until you tick the box and confirm.",
    os_label: "Operating system",
    mode_label: "Download method",
    mode_installer: "Installer",
    mode_cli: "Terminal (CLI)",
    variants_title: "Builds available in the installer",
    base_name: "Basic",
    base_desc: "Fast mode: rule-based formatting and language analysis, no AI models.",
    base_spec: "<span><strong>Includes:</strong> spaCy (pl_core_news_lg, en_core_web_lg), Morfeusz 2, Lingua (language detection), spell checking and LanguageTool.</span><span><strong>Requires:</strong> Java runtime (JRE) installed on the system, which LanguageTool needs. The graphics card is not used.</span>",
    cpu_name: "CPU",
    cpu_desc: "Everything in the basic build, plus detailed mode (AI models) running on the processor.",
    cpu_spec: "<span><strong>Adds:</strong> llama-cpp-python with the Gemma 3 12B and Qwen2.5-VL 7B models (Q4_K_M quantization) and sentence-transformers with the CPU build of PyTorch.</span><span><strong>Requires:</strong> the same as the basic build, plus about 14 GB of free disk space for the models, downloaded the first time detailed mode is used. Analysis on the processor takes a very long time.</span>",
    gpu_name: "Extended (GPU, CUDA)",
    gpu_desc: "Everything in the CPU build, with detailed mode accelerated on the graphics card through CUDA.",
    gpu_spec: "<span><strong>Changes:</strong> PyTorch with CUDA 12.8 and llama-cpp-python compiled with CUDA support (model layers are offloaded to the GPU).</span><span><strong>Requires:</strong> an NVIDIA graphics card with CUDA support, a driver compatible with CUDA 12.8 (version 570 or newer) and, as recommended, at least 8 GB of VRAM. Other requirements as in the CPU build. AMD and Intel graphics cards are not supported.</span>",
    install_title: "Installation",
    win_1: "Run the downloaded <strong>DiplomaChecker-Installer-windows.exe</strong>.",
    win_2: "If Windows shows “Windows protected your PC”, choose <strong>More info</strong>, then <strong>Run anyway</strong>. The app is not signed with a publisher certificate yet.",
    win_3: "Choose a build (the installer detects an NVIDIA card and suggests the best fit) and an install folder, then click <strong>Install</strong>.",
    lin_1: "Open a terminal in the folder with the downloaded file and allow it to run: <code>chmod +x DiplomaChecker-Installer-linux</code>",
    lin_2: "Start the installer: <code>./DiplomaChecker-Installer-linux</code>",
    lin_3: "Choose a build (the installer detects an NVIDIA card and suggests the best fit) and an install folder, then click <strong>Install</strong>.",
    models_note: "In detailed mode the app asks for your permission to download the AI models (Gemma and Qwen2.5-VL). An internet connection is needed for that.",
    req_hint: "You can attach a file with formatting requirements (JSON) to a document. Example files and a description of the fields: <a href=\"wymagania.html\">formatting requirements</a>.",
    req_footer: "Formatting requirements",
    shot_alt: "The DiplomaChecker start window with a list of documents",
    repo: "Source code",
    issues: "Report a problem",
    license: "License (AGPL-3.0)",
    soon: "Coming soon",
    installer_name: "Installer",
    installer_desc: "Detects an NVIDIA card and suggests a build, downloads the newest release and adds the app to the menu. No parts to join, nothing to unpack.",
    installer_action: "Download the installer",
    installer_hint_windows: "Windows may warn that the file has no publisher certificate. If so, choose <strong>More info</strong>, then <strong>Run anyway</strong>.",
    installer_hint_linux: "After downloading, allow the file to run: <code>chmod +x DiplomaChecker-Installer-linux</code>",
    unavailable: "Unavailable",
    open_releases: "Open releases",
    release_meta: (tag, date) => `Latest version: ${tag}, released ${date}.`,
    notes: "Release notes",
    err_load: "Could not load the list of versions. You can find every release on GitHub.",
    err_empty: "No version has been published yet.",
    mac_note: "Versions for macOS are not available yet.",
    loading: "Loading…",
    action_label: (action, name, os) => `${action}: ${name}, ${os}`,
    cli_title: "Terminal version (CLI)",
    cli_lead: "The same analysis without a window: check a thesis with one command in a terminal, or in a session with command suggestions. The result is an annotated PDF and a report. A plain archive, no installer.",
    cli_base_name: "Basic",
    cli_base_desc: "Fast mode only, no AI models.",
    cli_cpu_name: "CPU",
    cli_cpu_desc: "Fast and detailed mode with AI models on the processor. Download the models (about 14 GB) with /models download.",
    cli_gpu_name: "Extended (GPU, CUDA)",
    cli_gpu_desc: "Like the CPU build, with detailed mode on an NVIDIA graphics card. Requirements as for the GPU build above.",
    cli_download: "Download",
    cli_part: (n) => `Part ${n}`,
    cli_meta: (tag) => `Terminal version from release ${tag}.`,
    cli_one_title: "Install with one command",
    cli_one_lead: "No parts to join by hand: the command finds the newest release, downloads every part, checks the checksum and unpacks the program. Choose a build:",
    cli_one_gpu: "With an NVIDIA card (GPU)",
    cli_one_cpu: "With AI on the processor (CPU)",
    cli_one_base: "Basic (no AI)",
    cli_one_linux_note: "Needs <code>bash</code> and <code>curl</code>. The archive is not stored on the disk, so no space is needed for an extra copy. The program goes to <code>~/.local/share/DiplomaChecker-cli</code> and the <code>diplomachecker-cli</code> command to <code>~/.local/bin</code>. The same line updates the program. Script: <a href=\"install-cli.sh\">install-cli.sh</a>.",
    cli_one_windows_note: "Run it in PowerShell. The program goes to <code>%LOCALAPPDATA%\\Programs\\DiplomaChecker-cli</code>. The same line updates the program. Script: <a href=\"install-cli.ps1\">install-cli.ps1</a>.",
    cli_manual_title: "Or from the archive, by hand",
    cli_1: "Unpack the archive in a folder of your choice: <code>tar -xzf DiplomaChecker-linux-cli-cpu.tar.gz</code>",
    cli_2: "Run it without arguments to start a session: <code>./DiplomaChecker-cli/DiplomaChecker-cli</code> Type or drop the path of a PDF file. <strong>/help</strong> lists the commands.",
    cli_3: "Or check one thesis and exit: <code>./DiplomaChecker-cli/DiplomaChecker-cli thesis.pdf</code> The annotated PDF is saved next to the thesis. All options: <strong>--help</strong>",
    cli_parts_note: "A file bigger than 2 GB is split into parts. Download all of them and join them before unpacking: <code>cat DiplomaChecker-linux-cli-gpu.tar.gz.* &gt; DiplomaChecker-linux-cli-gpu.tar.gz</code>",
    cli_win_1: "Unpack the archive: right-click the file and choose <strong>Extract All</strong>.",
    cli_win_2: "In the unpacked folder open a terminal (right-click, <strong>Open in Terminal</strong>) and run the program without arguments to start a session: <code>.\\DiplomaChecker-cli\\DiplomaChecker-cli.exe</code> Type or drop the path of a PDF file. <strong>/help</strong> lists the commands.",
    cli_win_3: "Or check one thesis and exit: <code>.\\DiplomaChecker-cli\\DiplomaChecker-cli.exe thesis.pdf</code> The annotated PDF is saved next to the thesis. All options: <strong>--help</strong>",
    cli_win_parts_note: "A file bigger than 2 GB is split into parts. Download all of them and join them in the Command Prompt (cmd) before unpacking: <code>copy /b DiplomaChecker-windows-cli-gpu.zip.001 + DiplomaChecker-windows-cli-gpu.zip.002 DiplomaChecker-windows-cli-gpu.zip</code>",
  },
};

/* ------------------------------------------------------------------- state */
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

const state = {
  lang: "pl",
  os: "windows",
  mode: "installer",   // "installer" (the window version) or "cli" (the terminal version)
  releases: [],       // newest first
  loaded: false,
  failed: false,
};

const OS_NAMES = { windows: "Windows", linux: "Linux" };
const tr = (key) => TEXT[state.lang][key];

function readPref(key) {
  try { return localStorage.getItem(key); } catch (e) { return null; }
}
function savePref(key, value) {
  try { localStorage.setItem(key, value); } catch (e) { /* private mode: ignore */ }
}

function detectLang() {
  const saved = readPref("dc-lang");
  if (saved === "pl" || saved === "en") return saved;
  return (navigator.language || "").toLowerCase().startsWith("pl") ? "pl" : "en";
}
function detectMode() {
  if (location.hash === "#cli") return "cli";
  const saved = readPref("dc-mode");
  return saved === "cli" ? "cli" : "installer";
}
function detectOS() {
  const saved = readPref("dc-os");
  if (saved === "windows" || saved === "linux") return saved;
  const ua = navigator.userAgent || "";
  if (/Linux/i.test(ua) && !/Android/i.test(ua)) return "linux";
  return "windows";
}

const locale = () => (state.lang === "pl" ? "pl-PL" : "en-GB");
function formatDate(iso) {
  const d = new Date(iso);
  if (isNaN(d)) return "";
  return d.toLocaleDateString(locale(), { day: "numeric", month: "long", year: "numeric" });
}
function formatSize(bytes) {
  if (!bytes) return "";
  if (bytes >= 1e9) return (bytes / 1e9).toLocaleString(locale(), { maximumFractionDigits: 1 }) + " GB";
  return Math.max(1, Math.round(bytes / 1e6)).toLocaleString(locale()) + " MB";
}

/* -------------------------------------------------------------------- data */
function slim(r) {
  return {
    tag: r.tag_name,
    date: r.published_at || r.created_at,
    url: r.html_url,
    prerelease: !!r.prerelease,
    assets: (r.assets || []).map((a) => ({
      name: a.name, size: a.size, url: a.browser_download_url, digest: a.digest || "",
    })),
  };
}

async function loadReleases() {
  const key = "dc-releases-v2";
  try {
    const cached = JSON.parse(sessionStorage.getItem(key));
    if (cached && Date.now() - cached.t < CACHE_MINUTES * 60000) return cached.data;
  } catch (e) { /* no cache */ }

  const res = await fetch(`https://api.github.com/repos/${REPO}/releases?per_page=100`, {
    headers: { Accept: "application/vnd.github+json" },
  });
  if (!res.ok) throw new Error("GitHub API " + res.status);
  const data = (await res.json()).filter((r) => !r.draft).map(slim);
  data.sort((a, b) => new Date(b.date) - new Date(a.date));
  try { sessionStorage.setItem(key, JSON.stringify({ t: Date.now(), data })); } catch (e) { /* ignore */ }
  return data;
}

const latestRelease = () => state.releases.find((r) => !r.prerelease) || state.releases[0] || null;

/* --------------------------------------------------------------- rendering */
function setAction(link, { href, label, ariaLabel }) {
  link.textContent = label;
  link.setAttribute("aria-label", ariaLabel || label);
  if (href) {
    link.href = href;
    link.rel = "noopener";
    link.removeAttribute("aria-disabled");
  } else {
    link.removeAttribute("href");
    link.removeAttribute("rel");
    link.setAttribute("aria-disabled", "true");
  }
}

function findInstaller() {
  const name = `DiplomaChecker-Installer-${state.os}${state.os === "windows" ? ".exe" : ""}`;
  for (const release of state.releases) {
    const asset = release.prerelease ? null : release.assets.find((a) => a.name === name);
    if (asset) return asset;
  }
  return null;
}

function renderInstaller() {
  const box = $("#installer");
  const link = $("#installer-link");
  const size = $("[data-size]", box);
  const name = tr("installer_name");
  const full = (action) => TEXT[state.lang].action_label(action, name, OS_NAMES[state.os]);
  $("#installer-hint").innerHTML = tr("installer_hint_" + state.os);   // our own constant strings

  if (state.failed) {
    size.textContent = "";
    setAction(link, {
      href: `https://github.com/${REPO}/releases`,
      label: tr("open_releases"),
      ariaLabel: full(tr("open_releases")),
    });
    return;
  }
  if (!state.loaded) {
    size.textContent = "";
    setAction(link, { label: tr("installer_action"), ariaLabel: tr("loading") });
    return;
  }
  const asset = findInstaller();
  if (asset) {
    size.textContent = formatSize(asset.size);
    setAction(link, {
      href: asset.url,
      label: tr("installer_action"),
      ariaLabel: full(tr("installer_action")),
    });
  } else {
    size.textContent = "";
    const label = !state.releases.length ? tr("soon") : tr("unavailable");
    setAction(link, { label, ariaLabel: full(label) });
  }
}

/* The terminal version: DiplomaChecker-<os>-<variant>.tar.gz (.zip on Windows), or the same name with .001, .002, ...
   when it is bigger than GitHub's 2 GiB per file. Releases that only update the code of the window version do not
   carry it, so the newest release that has the file is used. */
const CLI_VARIANTS = ["cli", "cli-cpu", "cli-gpu"];

function findCli(variant) {
  const release = latestRelease();           // only the current version is offered
  if (!release) return null;
  const name = `DiplomaChecker-${state.os}-${variant}.${state.os === "windows" ? "zip" : "tar.gz"}`;
  const partName = new RegExp("^" + name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\.(\\d{3})$");
  const whole = release.assets.find((a) => a.name === name);
  if (whole) return { release, files: [whole], size: whole.size };
  const parts = release.assets
    .map((a) => ({ asset: a, match: partName.exec(a.name) }))
    .filter((p) => p.match)
    .sort((x, y) => Number(x.match[1]) - Number(y.match[1]))
    .map((p) => p.asset);
  // the checksum is uploaded after the last part: without it the parts are not all there yet
  const complete = release.assets.some((a) => a.name === name + ".sha256");
  if (parts.length && complete) return { release, files: parts, size: parts.reduce((sum, a) => sum + (a.size || 0), 0) };
  return null;
}

function cliButton(href, label, ariaLabel) {
  const link = document.createElement("a");
  link.className = "btn btn-secondary";
  setAction(link, { href, label, ariaLabel });
  return link;
}

function renderCli() {
  const tags = new Set();
  for (const row of $$("[data-cli]")) {
    const variant = row.dataset.cli;
    const name = tr(variant === "cli" ? "cli_base_name" : variant.replace("-", "_") + "_name");
    const full = (action) => TEXT[state.lang].action_label(action, `${tr("cli_title")}: ${name}`, OS_NAMES[state.os]);
    const size = $("[data-size]", row);
    const actions = $("[data-actions]", row);
    actions.textContent = "";
    size.textContent = "";

    if (state.failed) {
      actions.appendChild(cliButton(`https://github.com/${REPO}/releases`, tr("open_releases"), full(tr("open_releases"))));
      continue;
    }
    const found = state.loaded ? findCli(variant) : null;
    if (!found) {
      const label = !state.loaded ? tr("cli_download") : tr("soon");
      actions.appendChild(cliButton(null, label, state.loaded ? full(label) : tr("loading")));
      continue;
    }
    tags.add(found.release.tag);
    size.textContent = formatSize(found.size);
    if (found.files.length === 1) {
      actions.appendChild(cliButton(found.files[0].url, tr("cli_download"), full(tr("cli_download"))));
    } else {
      found.files.forEach((file, index) => {
        const label = TEXT[state.lang].cli_part(index + 1);
        actions.appendChild(cliButton(file.url, label, full(label)));
      });
    }
  }

  for (const el of $$("[data-cli-os]")) el.hidden = el.dataset.cliOs !== state.os;

  const meta = $("#cli-meta");
  meta.textContent = tags.size ? [...tags].map((tag) => TEXT[state.lang].cli_meta(tag)).join(" ") : "";
}

function renderNotice() {
  const notice = $("#notice");
  let message = "";
  if (state.failed) message = tr("err_load");
  else if (state.loaded && !state.releases.length) message = tr("err_empty");
  else if (/Macintosh/.test(navigator.userAgent || "")) message = tr("mac_note");
  notice.textContent = message;
  notice.hidden = !message;
}

function renderMeta() {
  const meta = $("#release-meta");
  meta.textContent = "";
  const release = latestRelease();
  if (!release) return;
  meta.append(TEXT[state.lang].release_meta(release.tag, formatDate(release.date)) + " ");
  const notes = document.createElement("a");
  notes.href = release.url;
  notes.rel = "noopener";
  notes.textContent = tr("notes");
  meta.appendChild(notes);
}

function renderMode() {
  for (const input of $$("#mode input")) input.checked = input.value === state.mode;
  for (const el of $$("[data-mode]")) el.hidden = el.dataset.mode !== state.mode;
}

function renderOs() {
  for (const input of $$('#os input')) input.checked = input.value === state.os;
  for (const steps of $$("[data-os-steps]")) steps.hidden = steps.dataset.osSteps !== state.os;
}

function render() {
  renderMode();
  renderOs();
  renderInstaller();
  renderCli();
  renderNotice();
  renderMeta();
}

function applyLang() {
  document.documentElement.lang = state.lang;
  document.title = tr("title");
  const description = $('meta[name="description"]');
  if (description) description.setAttribute("content", tr("description"));
  for (const el of $$("[data-i18n]")) el.textContent = tr(el.dataset.i18n);
  for (const el of $$("[data-i18n-html]")) el.innerHTML = tr(el.dataset.i18nHtml);   // our own constant strings
  for (const el of $$("[data-i18n-aria]")) el.setAttribute("aria-label", tr(el.dataset.i18nAria));
  const shot = $("#shot");
  shot.src = `assets/img/app-${state.lang}.webp`;
  shot.alt = tr("shot_alt");
  for (const input of $$("#lang input")) input.checked = input.value === state.lang;
  render();
}

/* -------------------------------------------------------------------- boot */
function init() {
  state.lang = detectLang();
  state.os = detectOS();
  state.mode = detectMode();

  $("#link-repo").href = `https://github.com/${SOURCE_REPO}`;
  $("#link-issues").href = `https://github.com/${SOURCE_REPO}/issues`;

  $("#lang").addEventListener("change", (event) => {
    state.lang = event.target.value;
    savePref("dc-lang", state.lang);
    applyLang();
  });
  $("#mode").addEventListener("change", (event) => {
    state.mode = event.target.value;
    savePref("dc-mode", state.mode);
    history.replaceState(null, "", state.mode === "cli" ? "#cli" : location.pathname + location.search);
    render();
  });
  $("#os").addEventListener("change", (event) => {
    state.os = event.target.value;
    savePref("dc-os", state.os);
    render();
  });

  applyLang();

  loadReleases()
    .catch(() => { state.failed = true; return []; })
    .then((releases) => {
      state.releases = releases;
      state.loaded = true;
      render();
    });
}

init();
