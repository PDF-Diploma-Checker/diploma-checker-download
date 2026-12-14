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
    prev_title: "Poprzednie wersje",
    repo: "Kod źródłowy",
    issues: "Zgłoś problem",
    license: "Licencja (AGPL-3.0)",
    soon: "Wkrótce",
    installer_name: "Instalator",
    installer_desc: "Sam wykrywa kartę NVIDIA i podpowiada odpowiedni wariant, pobiera najnowsze wydanie i dodaje aplikację do menu. Bez łączenia części i rozpakowywania.",
    installer_action: "Pobierz instalator",
    installer_hint_windows: "Windows może ostrzec, że plik nie ma certyfikatu wydawcy. Wybierz wtedy <strong>Więcej informacji</strong>, a potem <strong>Uruchom mimo to</strong>.",
    installer_hint_linux: "Po pobraniu pozwól na uruchomienie pliku: <code>chmod +x DiplomaChecker-Installer-linux</code>",
    cli_hint: "Potrzebujesz programu bez okna, na serwer albo do skryptów? Jest też <a href=\"#cli\">wersja terminalowa</a>.",
    download: "Pobierz",
    cli_title: "Wersja terminalowa (CLI)",
    cli_lead: "Ta sama analiza bez okna: do terminala, serwera, skryptów albo komputera bez środowiska graficznego. Nie potrzebuje instalatora: rozpakuj archiwum i uruchom program. Wymaga Javy (JRE 17 lub nowszej) dla LanguageTool.",
    cli_name_cli: "Podstawowa",
    cli_desc_cli: "Tryb szybki: analiza oparta na regułach, bez modeli AI. Najmniejsze pobranie.",
    cli_name_cli_cpu: "CPU",
    cli_desc_cli_cpu: "Dodaje tryb dokładny z modelami AI liczonymi na procesorze. Modele (ok. 14 GB) pobierzesz poleceniem z opcją --download-models.",
    cli_name_cli_gpu: "GPU (CUDA)",
    cli_desc_cli_gpu: "Tryb dokładny przyspieszany na karcie NVIDIA (CUDA 12.8, sterownik od wersji 570). Modele pobierzesz tak samo jak w wersji CPU.",
    cli_from: (tag) => `Z wydania ${tag}.`,
    cli_parts: (n) => `Archiwum jest większe niż 2 GB, więc leży w ${n} częściach. Pobierz wszystkie i połącz je:`,
    cli_sum: "suma kontrolna SHA-256",
    cli_check: "Sprawdzenie sumy:",
    cli_pending: "W przygotowaniu: pliki pojawią się tu po zakończeniu budowania wydania.",
    cli_lin_1: "Rozpakuj archiwum (przy GPU najpierw połącz części, jak wyżej): <code>tar xzf DiplomaChecker-linux-cli.tar.gz</code>",
    cli_lin_2: "Uruchom program (bez nazwy pliku otwiera sesję w terminalu): <code>./DiplomaChecker-cli/DiplomaChecker-cli praca.pdf</code>",
    cli_win_1: "Rozpakuj archiwum. W Eksploratorze wybierz <strong>Wyodrębnij wszystko</strong>; przy GPU najpierw połącz części, jak wyżej.",
    cli_win_2: "W PowerShellu uruchom program (bez nazwy pliku otwiera sesję w terminalu): <code>.\\DiplomaChecker-cli\\DiplomaChecker-cli.exe praca.pdf</code>",
    cli_options: "PDF z uwagami zapisuje obok sprawdzanej pracy. Przydatne opcje: <code>-m szczegolowy</code> (tryb dokładny), <code>-l en</code> (praca po angielsku), <code>-o folder</code>, <code>--download-models</code>, <code>--accept-terms</code> (przy pierwszym uruchomieniu bez terminala), <code>--help</code>. Na Linuksie <code>--uninstall</code> usuwa program razem z pobranymi modelami.",
    unavailable: "Niedostępny",
    open_releases: "Otwórz wydania",
    release_meta: (tag, date) => `Najnowsza wersja: ${tag}, wydana ${date}.`,
    notes: "Notatki wydania",
    flag_pre: "wersja testowa",
    err_load: "Nie udało się pobrać listy wersji. Wszystkie wydania znajdziesz na stronie GitHub.",
    err_empty: "Nie opublikowano jeszcze żadnej wersji.",
    mac_note: "Wersje dla macOS nie są jeszcze dostępne.",
    loading: "Wczytywanie…",
    no_prev_versions: "Brak poprzednich wersji.",
    action_label: (action, name, os) => `${action}: ${name}, ${os}`,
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
    prev_title: "Previous versions",
    repo: "Source code",
    issues: "Report a problem",
    license: "License (AGPL-3.0)",
    soon: "Coming soon",
    installer_name: "Installer",
    installer_desc: "Detects an NVIDIA card and suggests a build, downloads the newest release and adds the app to the menu. No parts to join, nothing to unpack.",
    installer_action: "Download the installer",
    installer_hint_windows: "Windows may warn that the file has no publisher certificate. If so, choose <strong>More info</strong>, then <strong>Run anyway</strong>.",
    installer_hint_linux: "After downloading, allow the file to run: <code>chmod +x DiplomaChecker-Installer-linux</code>",
    cli_hint: "Need a program without a window, for a server or for scripts? There is also a <a href=\"#cli\">terminal version</a>.",
    download: "Download",
    cli_title: "Terminal version (CLI)",
    cli_lead: "The same analysis without a window: for a terminal, a server, scripts or a computer without a desktop. It needs no installer: unpack the archive and run the program. It needs Java (JRE 17 or newer) for LanguageTool.",
    cli_name_cli: "Basic",
    cli_desc_cli: "Fast mode: rule-based analysis, no AI models. The smallest download.",
    cli_name_cli_cpu: "CPU",
    cli_desc_cli_cpu: "Adds detailed mode with AI models running on the processor. Download the models (about 14 GB) with the --download-models option.",
    cli_name_cli_gpu: "GPU (CUDA)",
    cli_desc_cli_gpu: "Detailed mode accelerated on an NVIDIA card (CUDA 12.8, driver 570 or newer). Download the models the same way as in the CPU build.",
    cli_from: (tag) => `From release ${tag}.`,
    cli_parts: (n) => `The archive is larger than 2 GB, so it comes in ${n} parts. Download all of them and join them:`,
    cli_sum: "SHA-256 checksum",
    cli_check: "Checking the checksum:",
    cli_pending: "In preparation: the files appear here once the release has been built.",
    cli_lin_1: "Unpack the archive (for GPU, join the parts first, as above): <code>tar xzf DiplomaChecker-linux-cli.tar.gz</code>",
    cli_lin_2: "Run the program (without a file name it opens a session in the terminal): <code>./DiplomaChecker-cli/DiplomaChecker-cli thesis.pdf</code>",
    cli_win_1: "Unpack the archive. In File Explorer choose <strong>Extract All</strong>; for GPU, join the parts first, as above.",
    cli_win_2: "In PowerShell run the program (without a file name it opens a session in the terminal): <code>.\\DiplomaChecker-cli\\DiplomaChecker-cli.exe thesis.pdf</code>",
    cli_options: "The annotated PDF is written next to the checked thesis. Useful options: <code>-m szczegolowy</code> (detailed mode), <code>-l en</code> (thesis in English), <code>-o folder</code>, <code>--download-models</code>, <code>--accept-terms</code> (first run without a terminal), <code>--help</code>. On Linux <code>--uninstall</code> removes the program together with the downloaded models.",
    unavailable: "Unavailable",
    open_releases: "Open releases",
    release_meta: (tag, date) => `Latest version: ${tag}, released ${date}.`,
    notes: "Release notes",
    flag_pre: "pre-release",
    err_load: "Could not load the list of versions. You can find every release on GitHub.",
    err_empty: "No version has been published yet.",
    mac_note: "Versions for macOS are not available yet.",
    loading: "Loading…",
    no_prev_versions: "No previous versions.",
    action_label: (action, name, os) => `${action}: ${name}, ${os}`,
  },
};

/* ------------------------------------------------------------------- state */
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

const state = {
  lang: "pl",
  os: "windows",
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

/* ---- terminal version: only the files of the current release; while they are being built the row says so */
const CLI_VARIANTS = ["cli", "cli-cpu", "cli-gpu"];

function findCli(variant) {
  const release = latestRelease();
  if (!release) return null;
  const archive = `DiplomaChecker-${state.os}-${variant}.${state.os === "windows" ? "zip" : "tar.gz"}`;
  const files = release.assets
    .filter((a) => a.name === archive || (a.name.startsWith(archive + ".") && !a.name.endsWith(".sha256")))
    .sort((a, b) => (a.name < b.name ? -1 : 1));
  if (!files.length) return { pending: true };       // the files are added when the build of the release ends
  const sum = release.assets.find((a) => a.name === archive + ".sha256") || null;
  const split = files.length > 1 || files[0].name !== archive;
  if (split && !sum) return { pending: true };       // the checksum is uploaded last: the parts are not all there yet
  return { release, archive, files, sum, split };
}

function codeLine(text) {
  const code = document.createElement("code");
  code.textContent = text;
  const wrap = document.createElement("p");
  wrap.className = "cmd";
  wrap.appendChild(code);
  return wrap;
}

function joinCommands(found) {
  const base = found.archive;
  if (state.os === "windows") {
    return [`copy /b ${base}.0* ${base}`, `certutil -hashfile ${base} SHA256`];
  }
  return [`cat ${base}.0* > ${base}`, `sha256sum -c ${base}.sha256`];
}

function renderCli() {
  const list = $("#cli-list");
  list.textContent = "";
  if (state.failed) { $("#cli").hidden = true; return; }
  $("#cli").hidden = false;
  for (const variant of CLI_VARIANTS) {
    const key = variant.replace("-", "_");
    const found = findCli(variant);
    const row = document.createElement("li");
    row.className = "row" + (found && found.split ? " cli-split" : "");

    const info = document.createElement("div");
    info.className = "info";
    const name = document.createElement("p");
    name.className = "name";
    name.textContent = tr("cli_name_" + key);
    const desc = document.createElement("p");
    desc.className = "desc";
    desc.textContent = tr("cli_desc_" + key);
    info.append(name, desc);

    const size = document.createElement("span");
    size.className = "size";
    row.append(info, size);

    if (!state.loaded || !found || found.pending) {
      const state_ = document.createElement("p");
      state_.className = "spec";
      state_.textContent = !state.loaded ? tr("loading") : (found ? tr("cli_pending") : tr("unavailable"));
      info.appendChild(state_);
    } else {
      size.textContent = formatSize(found.files.reduce((sum, f) => sum + f.size, 0));
      const spec = document.createElement("p");
      spec.className = "spec";
      spec.textContent = tr("cli_from")(found.release.tag) + " ";
      if (found.sum) {
        const sum = document.createElement("a");
        sum.href = found.sum.url;
        sum.rel = "noopener";
        sum.textContent = tr("cli_sum");
        spec.appendChild(sum);
      }
      info.appendChild(spec);

      if (!found.split) {
        const link = document.createElement("a");
        link.className = "btn btn-primary";
        setAction(link, {
          href: found.files[0].url,
          label: tr("download"),
          ariaLabel: `${tr("download")}: CLI ${tr("cli_name_" + key)}, ${OS_NAMES[state.os]}`,
        });
        row.appendChild(link);
      } else {
        const parts = document.createElement("div");
        parts.className = "parts";
        const intro = document.createElement("p");
        intro.textContent = tr("cli_parts")(found.files.length);
        const links = document.createElement("p");
        links.className = "part-links";
        for (const file of found.files) {
          const link = document.createElement("a");
          link.href = file.url;
          link.rel = "noopener";
          link.textContent = file.name.slice(found.archive.length + 1);   // 001, 002, ...
          link.title = `${file.name}, ${formatSize(file.size)}`;
          links.appendChild(link);
        }
        parts.append(intro, links);
        for (const line of joinCommands(found)) parts.appendChild(codeLine(line));
        info.appendChild(parts);
      }
    }
    list.appendChild(row);
  }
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

function renderPreviousVersions() {
  const list = $("#all-versions");
  const count = $("#versions-count");
  list.textContent = "";
  const latest = latestRelease();
  const previous = latest ? state.releases.filter((r) => r.tag !== latest.tag) : [];

  count.hidden = !previous.length;
  count.textContent = previous.length ? String(previous.length) : "";

  if (!previous.length) {
    const empty = document.createElement("li");
    empty.className = "v-empty";
    empty.textContent = state.failed ? tr("err_load") : (state.loaded ? tr("no_prev_versions") : tr("loading"));
    list.appendChild(empty);
    return;
  }

  for (const release of previous) {
    const row = document.createElement("li");
    row.className = "row";

    const title = document.createElement("div");
    title.className = "v-title";
    const tag = document.createElement("span");
    tag.className = "v-tag";
    tag.textContent = release.tag;
    const date = document.createElement("span");
    date.className = "v-date";
    date.textContent = formatDate(release.date);
    title.append(tag, date);
    if (release.prerelease) {
      const badge = document.createElement("span");
      badge.className = "v-flag";
      badge.textContent = tr("flag_pre");
      title.appendChild(badge);
    }

    const links = document.createElement("div");
    links.className = "v-links";
    const notes = document.createElement("a");
    notes.href = release.url;
    notes.rel = "noopener";
    notes.textContent = tr("notes");
    links.append(notes);

    row.append(title, links);
    list.appendChild(row);
  }
}

function renderOs() {
  for (const input of $$('#os input')) input.checked = input.value === state.os;
  for (const steps of $$("[data-os-steps]")) steps.hidden = steps.dataset.osSteps !== state.os;
}

function render() {
  renderOs();
  renderInstaller();
  renderCli();
  renderNotice();
  renderMeta();
  renderPreviousVersions();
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

  $("#link-repo").href = `https://github.com/${SOURCE_REPO}`;
  $("#link-issues").href = `https://github.com/${SOURCE_REPO}/issues`;

  $("#lang").addEventListener("change", (event) => {
    state.lang = event.target.value;
    savePref("dc-lang", state.lang);
    applyLang();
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
