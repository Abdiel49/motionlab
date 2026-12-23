const setupData = {
  claude: {
    title: "Instala Claude Video 2.0",
    route: "RUTA NATIVA",
    summary: "El proyecto está diseñado para Claude Code y se instala como una skill local.",
    steps: [
      "Instala Node.js 22 o superior y FFmpeg.",
      "Clona el repositorio y copia su carpeta al directorio de skills de Claude.",
      "Abre un proyecto con Claude Code y pide: “make me a motion graphic”.",
      "Elige un estilo, responde el brief y aprueba los stills antes del render."
    ],
    note: "Para clips de IA opcionales, añade HIGGSFIELD_API_KEY a un .env del proyecto; nunca compartas esa clave en el chat.",
    commands: {
      mac: `# Dependencias\nbrew install node ffmpeg git\n\n# Instalar la skill\ngit clone https://github.com/ItsssssJack/claude-video-2.git\nmkdir -p ~/.claude/skills\ncp -R claude-video-2 ~/.claude/skills/claude-video-studio\n\n# Abrir Claude Code dentro de tu proyecto\nclaude`,
      linux: `# Debian / Ubuntu\nsudo apt update && sudo apt install -y git ffmpeg\n# Instala Node.js 22+ con tu gestor preferido\n\ngit clone https://github.com/ItsssssJack/claude-video-2.git\nmkdir -p ~/.claude/skills\ncp -R claude-video-2 ~/.claude/skills/claude-video-studio\nclaude`,
      windows: `# PowerShell (con winget)\nwinget install OpenJS.NodeJS.LTS\nwinget install Gyan.FFmpeg\nwinget install Git.Git\n\ngit clone https://github.com/ItsssssJack/claude-video-2.git\nNew-Item -ItemType Directory -Force "$HOME\\.claude\\skills"\nCopy-Item -Recurse claude-video-2 "$HOME\\.claude\\skills\\claude-video-studio"\nclaude`
    }
  },
  codex: {
    title: "Adapta el workflow a Codex",
    route: "RUTA ADAPTADA",
    summary: "Codex admite skills reutilizables; Claude Video 2.0 no se publica como integración nativa de Codex, así que revisa y adapta el workflow antes de usarlo.",
    steps: [
      "Instala Node.js 22 o superior, FFmpeg y Git.",
      "Clona el repositorio, revisa SKILL.md y scripts antes de ejecutar código de terceros.",
      "Copia el workflow a tu carpeta de skills de Codex o empaquétalo como plugin local.",
      "Pide a Codex storyboard, tres stills de aprobación y una revisión del MP4 final."
    ],
    note: "La compatibilidad es una adaptación: conserva los scripts que entiendas, ajusta rutas y valida las dependencias. No pegues claves de servicios de vídeo en un prompt.",
    commands: {
      mac: `brew install node ffmpeg git\ngit clone https://github.com/ItsssssJack/claude-video-2.git\n\n# Revisa la skill antes de instalarla\ncd claude-video-2 && less SKILL.md\n\n# Crea una copia local para adaptar\nmkdir -p ~/.codex/skills\ncp -R ../claude-video-2 ~/.codex/skills/claude-video-studio\n\n# Abre Codex en tu proyecto\ncodex`,
      linux: `sudo apt update && sudo apt install -y git ffmpeg\n# Instala Node.js 22+ con tu gestor preferido\ngit clone https://github.com/ItsssssJack/claude-video-2.git\ncd claude-video-2 && less SKILL.md\nmkdir -p ~/.codex/skills\ncp -R ../claude-video-2 ~/.codex/skills/claude-video-studio\ncodex`,
      windows: `winget install OpenJS.NodeJS.LTS\nwinget install Gyan.FFmpeg\nwinget install Git.Git\ngit clone https://github.com/ItsssssJack/claude-video-2.git\n\n# Revisa SKILL.md y adapta las rutas para Codex\nNew-Item -ItemType Directory -Force "$HOME\\.codex\\skills"\nCopy-Item -Recurse claude-video-2 "$HOME\\.codex\\skills\\claude-video-studio"\ncodex`
    }
  },
  gemini: {
    title: "Instala y revisa una skill en Gemini CLI",
    route: "RUTA ADAPTADA",
    summary: "Gemini CLI tiene gestión de Agent Skills. Usa la instalación como punto de partida y valida que el contenido y las dependencias encajen con tu entorno.",
    steps: [
      "Instala Node.js 22 o superior, FFmpeg, Git y Gemini CLI.",
      "Instala el repositorio como skill y confirma que Gemini la detecta.",
      "Lee su workflow antes de dar permiso a scripts o servicios externos.",
      "Solicita el mismo ciclo: brief → storyboard → stills → render → revisión de frames."
    ],
    note: "Gemini CLI pide consentimiento al instalar skills remotas. Si la estructura del repositorio no se detecta como skill, clónalo localmente y enlaza la carpeta que contiene SKILL.md.",
    commands: {
      mac: `brew install node ffmpeg git\nnpm install -g @google/gemini-cli\n\n# Instala con confirmación explícita\ngemini skills install https://github.com/ItsssssJack/claude-video-2.git --consent\n\n# Comprueba las skills disponibles\ngemini skills list --all\ngemini`,
      linux: `sudo apt update && sudo apt install -y git ffmpeg\n# Instala Node.js 22+ con tu gestor preferido\nnpm install -g @google/gemini-cli\ngemini skills install https://github.com/ItsssssJack/claude-video-2.git --consent\ngemini skills list --all\ngemini`,
      windows: `winget install OpenJS.NodeJS.LTS\nwinget install Gyan.FFmpeg\nwinget install Git.Git\nnpm install -g @google/gemini-cli\ngemini skills install https://github.com/ItsssssJack/claude-video-2.git --consent\ngemini skills list --all\ngemini`
    }
  }
};

const audioData = {
  youtube: {
    mark: "YT",
    label: "MÚSICA Y SFX SEGUROS PARA YOUTUBE",
    title: "YouTube Audio Library",
    link: "https://support.google.com/youtube/answer/3376882",
    use: "En YouTube Studio abre Biblioteca de audio, filtra por estado de ánimo, duración o “atribución no requerida” y descarga la pista en MP3.",
    configure: "Para cada descarga, guarda el título, autor, URL y el tipo de licencia. Si eliges Creative Commons, copia la atribución que propone la propia biblioteca.",
    implement: "Renombra el archivo por escena y colócalo en music/ o sfx/. Declara la pista en credits.json antes de usarla en el timeline.",
    command: `video-project/\n├── assets/audio/music/intro-synth.mp3\n├── assets/audio/sfx/transition-whoosh.mp3\n└── assets/audio/credits.json\n\n// credits.json\n{\n  "intro-synth.mp3": {\n    "source": "YouTube Audio Library",\n    "license": "Attribution not required",\n    "url": "<url-de-la-pista>"\n  }\n}`,
    note: "Úsalo si el destino es YouTube. La biblioteca permite filtrar pistas sin atribución; las pistas Creative Commons sí requieren el crédito correspondiente."
  },
  mixkit: {
    mark: "MK",
    label: "MÚSICA Y SFX GRATUITOS",
    title: "Mixkit",
    link: "https://mixkit.co/license/",
    use: "Busca música por género, estado de ánimo o duración; para efectos, busca términos como whoosh, click, glitch, impact o ambience y descarga el clip elegido.",
    configure: "Lee la licencia del tipo de asset que descargaste: Mixkit mantiene licencias separadas para música y efectos. Guarda una copia de la página de licencia con tu proyecto.",
    implement: "Coloca cada efecto en sfx/ y usa nombres que describan su función. Crea un manifiesto para que el agente sepa qué recursos ya están aprobados.",
    command: `video-project/\n├── assets/audio/music/ambient-tech.mp3\n├── assets/audio/sfx/ui-click-01.wav\n└── assets/audio/credits.json\n\n// Añade al brief del agente\nASSETS DE AUDIO APROBADOS:\n- music/ambient-tech.mp3: cama musical\n- sfx/ui-click-01.wav: clic de transición\nNo descargues ni sustituyas assets sin revisar licencia.`,
    note: "Los SFX bajo la licencia gratuita de Mixkit se pueden usar en proyectos comerciales y no comerciales; no redistribuyas los archivos como una biblioteca independiente."
  },
  pixabay: {
    mark: "PX",
    label: "AUDIO ROYALTY-FREE CON REGISTRO",
    title: "Pixabay Music & SFX",
    link: "https://pixabay.com/service/license-summary/",
    use: "Busca la pista o efecto, escucha la previsualización y descarga solo desde la página oficial del recurso. Úsalo integrado en un vídeo, no como archivo de audio suelto para redistribuir.",
    configure: "Conserva URL, autor y certificado de descarga. Antes de publicar, comprueba si la pista muestra registro en Content ID y prepara la evidencia de licencia por si aparece una reclamación.",
    implement: "Guarda música y efectos como assets locales y referencia la ficha de origen en credits.json. Así puedes reemplazar una pista sin romper el montaje.",
    command: `video-project/\n├── assets/audio/music/pixabay-future-beat.mp3\n├── assets/audio/sfx/pixabay-digital-pop.mp3\n└── assets/audio/credits.json\n\n// credits.json\n{\n  "pixabay-future-beat.mp3": {\n    "source": "Pixabay",\n    "author": "<autor>",\n    "downloaded": "YYYY-MM-DD",\n    "certificate": "docs/licenses/pixabay-future-beat.pdf"\n  }\n}`,
    note: "Pixabay permite uso y adaptación gratuitos bajo su licencia, pero una pista puede activar Content ID. El certificado y la URL son tu respaldo."
  },
  freesound: {
    mark: "FS",
    label: "EFECTOS ESPECÍFICOS CON LICENCIAS CC",
    title: "Freesound",
    link: "https://freesound.org/help/faq/",
    use: "Úsalo principalmente para efectos detallados y ambientes. Filtra por CC0 o CC BY si el vídeo tendrá un uso comercial; evita CC BY-NC para piezas monetizadas, anuncios o clientes.",
    configure: "Registra la licencia de cada sonido. CC0 no requiere crédito; CC BY exige atribución. Guarda el enlace del sonido y del perfil del autor.",
    implement: "Copia los archivos a sfx/ y añade un bloque de créditos que pueda convertirse fácilmente en texto para la descripción del vídeo o sus créditos finales.",
    command: `video-project/\n├── assets/audio/sfx/room-tone-freesound.wav\n├── assets/audio/sfx/keyboard-tap-freesound.wav\n└── assets/audio/credits.md\n\n## Freesound\n- “Room tone” — <autor>\n  CC BY 4.0 · <url-del-sonido>\n- “Keyboard tap” — <autor>\n  CC0 · <url-del-sonido>`,
    note: "Freesound reúne archivos bajo CC0, CC BY y CC BY-NC. La licencia se decide por archivo, no por plataforma; revisa siempre la ficha exacta."
  },
  local: {
    mark: "LOCAL",
    label: "TUS GRABACIONES, COMPRAS Y ASSETS APROBADOS",
    title: "Biblioteca local del proyecto",
    link: "#audio",
    use: "Puedes usar audio propio, música con licencia comprada o descargas aprobadas. Mantén los originales fuera de la carpeta de exportación y usa una copia optimizada en el proyecto.",
    configure: "Crea una estructura fija: music/ para camas y temas, sfx/ para efectos, voice/ para locuciones y credits/ para licencias. No incluyas claves, archivos .env ni archivos de licencia sensibles en el render público.",
    implement: "Pasa al agente rutas relativas y su función narrativa. Para una página web, usa rutas desde dist/; para un vídeo renderizado, importa los assets desde el directorio del proyecto y valida duración, ganancia y derechos.",
    command: `video-project/\n├── assets/audio/\n│   ├── music/\n│   │   └── brand-bed.wav\n│   ├── sfx/\n│   │   └── logo-hit.wav\n│   ├── voice/\n│   │   └── narration-es.wav\n│   └── credits/\n│       └── licenses.md\n├── brief.md\n└── timeline.json\n\n// timeline.json\n{\n  "audio": [\n    { "file": "assets/audio/music/brand-bed.wav", "at": 0, "gainDb": -14 },\n    { "file": "assets/audio/sfx/logo-hit.wav", "at": 5.2, "gainDb": -6 }\n  ]\n}`,
    note: "Para previsualizar audio en esta guía estática, coloca archivos dentro de dist/assets/audio/. Para el vídeo final, usa la estructura de tu proyecto de animación y conserva el manifiesto de créditos."
  }
};

let activeAgent = "claude";
let activeOS = "mac";
let activeAudioSource = "youtube";

const elements = {
  title: document.querySelector("#setup-title"),
  summary: document.querySelector("#setup-summary"),
  route: document.querySelector("#route-badge"),
  steps: document.querySelector("#setup-steps"),
  command: document.querySelector("#setup-command"),
  note: document.querySelector("#setup-note"),
  terminal: document.querySelector("#terminal-label"),
  toast: document.querySelector(".toast")
};

const audioElements = {
  panel: document.querySelector("#audio-panel"),
  mark: document.querySelector("#audio-source-mark"),
  label: document.querySelector("#audio-label"),
  title: document.querySelector("#audio-title"),
  link: document.querySelector("#audio-link"),
  use: document.querySelector("#audio-use"),
  configure: document.querySelector("#audio-configure"),
  implement: document.querySelector("#audio-implement"),
  command: document.querySelector("#audio-command"),
  note: document.querySelector("#audio-note")
};

function updateSetup() {
  const data = setupData[activeAgent];
  elements.title.textContent = data.title;
  elements.summary.textContent = data.summary;
  elements.route.textContent = data.route;
  elements.route.classList.toggle("adapted", activeAgent !== "claude");
  elements.steps.innerHTML = data.steps.map((step) => `<li>${step}</li>`).join("");
  elements.command.textContent = data.commands[activeOS];
  elements.note.textContent = data.note;
  elements.terminal.textContent = activeOS === "windows" ? "PowerShell" : "Terminal";
}

function updateAudio(source) {
  const data = audioData[source];
  audioElements.mark.textContent = data.mark;
  audioElements.label.textContent = data.label;
  audioElements.title.textContent = data.title;
  audioElements.link.href = data.link;
  audioElements.use.textContent = data.use;
  audioElements.configure.textContent = data.configure;
  audioElements.implement.textContent = data.implement;
  audioElements.command.textContent = data.command;
  audioElements.note.textContent = data.note;

  document.querySelectorAll(".audio-tab").forEach((tab) => {
    const selected = tab.dataset.audioSource === source;
    tab.classList.toggle("active", selected);
    tab.setAttribute("aria-selected", String(selected));
    tab.setAttribute("tabindex", selected ? "0" : "-1");
    if (selected) audioElements.panel.setAttribute("aria-labelledby", tab.id);
  });
}

function selectAudio(source) {
  if (activeAudioSource === source) return;
  activeAudioSource = source;
  updateAudio(source);
  window.trackMotionLabEvent?.(`select-audio-source-${source}`);
}

function selectChoice(group, value) {
  document.querySelectorAll(`${group} .choice`).forEach((button) => {
    const selected = button.dataset.agent === value || button.dataset.os === value;
    button.classList.toggle("active", selected);
    button.setAttribute("aria-checked", String(selected));
  });
}

document.querySelectorAll("#agent-options .choice").forEach((button) => {
  button.addEventListener("click", () => {
    if (activeAgent === button.dataset.agent) return;
    activeAgent = button.dataset.agent;
    selectChoice("#agent-options", activeAgent);
    updateSetup();
    window.trackMotionLabEvent?.(`select-agent-${activeAgent}`);
  });
});

document.querySelectorAll("#os-options .choice").forEach((button) => {
  button.addEventListener("click", () => {
    if (activeOS === button.dataset.os) return;
    activeOS = button.dataset.os;
    selectChoice("#os-options", activeOS);
    updateSetup();
    window.trackMotionLabEvent?.(`select-os-${activeOS}`);
  });
});

document.querySelectorAll(".audio-tab").forEach((tab, index, tabs) => {
  tab.addEventListener("click", () => selectAudio(tab.dataset.audioSource));
  tab.addEventListener("keydown", (event) => {
    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const nextIndex = event.key === "Home" ? 0 : event.key === "End" ? tabs.length - 1 : (index + (event.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
    tabs[nextIndex].focus();
    selectAudio(tabs[nextIndex].dataset.audioSource);
  });
});

function showToast(message) {
  elements.toast.textContent = message;
  elements.toast.classList.add("show");
  window.setTimeout(() => elements.toast.classList.remove("show"), 1800);
}

document.querySelectorAll(".copy-button").forEach((button) => {
  button.addEventListener("click", async () => {
    const target = document.getElementById(button.dataset.copyTarget);
    const text = target.textContent.trim();
    try {
      await navigator.clipboard.writeText(text);
      showToast("Copiado al portapapeles");
      window.trackMotionLabEvent?.(`copy-${target.id}`);
    } catch {
      showToast("Selecciona y copia el texto manualmente");
    }
  });
});

updateSetup();
updateAudio("youtube");

const demoFrame = document.querySelector(".demo-embed");
let demoResizeObserver;

function fitDemoFrame() {
  demoResizeObserver?.disconnect();
  const demo = demoFrame.contentDocument?.querySelector(".demo-shell");
  if (!demo) return;
  const resize = () => {
    demoFrame.style.height = `${Math.ceil(demo.getBoundingClientRect().height)}px`;
  };
  demoResizeObserver = new ResizeObserver(resize);
  demoResizeObserver.observe(demo);
  resize();
}

demoFrame.addEventListener("load", fitDemoFrame);
fitDemoFrame();
