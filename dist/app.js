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

let activeAgent = "claude";
let activeOS = "mac";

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

function selectChoice(group, value) {
  document.querySelectorAll(`${group} .choice`).forEach((button) => {
    const selected = button.dataset.agent === value || button.dataset.os === value;
    button.classList.toggle("active", selected);
    button.setAttribute("aria-checked", String(selected));
  });
}

document.querySelectorAll("#agent-options .choice").forEach((button) => {
  button.addEventListener("click", () => {
    activeAgent = button.dataset.agent;
    selectChoice("#agent-options", activeAgent);
    updateSetup();
  });
});

document.querySelectorAll("#os-options .choice").forEach((button) => {
  button.addEventListener("click", () => {
    activeOS = button.dataset.os;
    selectChoice("#os-options", activeOS);
    updateSetup();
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
    } catch {
      showToast("Selecciona y copia el texto manualmente");
    }
  });
});

updateSetup();
