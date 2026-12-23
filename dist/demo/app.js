const video = document.querySelector("#demo-video");
const playButton = document.querySelector("#play-button");
const playLabel = document.querySelector(".play-label");
const playSymbol = document.querySelector(".play-symbol");
const timeline = document.querySelector("#timeline");
const currentTime = document.querySelector("#current-time");
const totalTime = document.querySelector("#total-time");
const playbackError = document.querySelector("#playback-error");
const soundButton = document.querySelector("#sound-button");
const audioStyle = document.querySelector("#audio-style");
const audioStatus = document.querySelector("#audio-status");
const copyPrompt = document.querySelector("#copy-prompt");
const promptText = document.querySelector("#demo-prompt");
const agentSelect = document.querySelector("#agent-select");
const installCommand = document.querySelector("#install-command");
const installNote = document.querySelector("#install-note");

const installOptions = {
  claude: {
    command: `brew install node ffmpeg git\ngit clone https://github.com/ItsssssJack/claude-video-2.git\nmkdir -p ~/.claude/skills\ncp -R claude-video-2 ~/.claude/skills/claude-video-studio\nclaude`,
    note: "Claude Video 2.0 se publicó para Claude Code. Abre un proyecto y pide “make me a motion graphic”."
  },
  codex: {
    command: `git clone https://github.com/ItsssssJack/claude-video-2.git\ncd claude-video-2 && less SKILL.md\nmkdir -p ~/.codex/skills\ncp -R ../claude-video-2 ~/.codex/skills/claude-video-studio\ncodex`,
    note: "Revisa la skill y sus scripts antes de usarla. Esta ruta es una adaptación local, no una integración publicada por el proyecto original."
  },
  gemini: {
    command: `npm install -g @google/gemini-cli\ngemini skills install https://github.com/ItsssssJack/claude-video-2.git --consent\ngemini skills list --all\ngemini`,
    note: "Gemini CLI puede instalar skills remotas. Confirma que detecte la estructura del repositorio y revisa sus dependencias antes de ejecutar scripts."
  },
  other: {
    command: `git clone https://github.com/ItsssssJack/claude-video-2.git\ncd claude-video-2\n# Lee SKILL.md, questions.md y scripts/\n# Adapta el workflow a las instrucciones de tu agente`,
    note: "Usa el prompt de esta demo como brief independiente: storyboard, stills de aprobación, render y revisión de frames."
  }
};

let isMuted = false;
let audioActive = false;
let audioContext = null;
let synthOutput = null;
let synthTimer = null;
let musicElement = null;
let sfxElement = null;

function formatTime(value) {
  return `00:${String(Math.floor(value)).padStart(2, "0")}`;
}

function paintProgress() {
  const duration = Number.isFinite(video.duration) ? video.duration : 0;
  const time = video.currentTime;
  timeline.value = time;
  currentTime.textContent = formatTime(time);
  timeline.style.setProperty("--progress", `${duration ? (time / duration) * 100 : 0}%`);
}

function getAudioConfig() {
  return window.MOTION_DEMO_AUDIO ?? { music: null, sfx: null };
}

function getContext() {
  if (!audioContext) {
    audioContext = new AudioContext();
    synthOutput = audioContext.createGain();
    synthOutput.connect(audioContext.destination);
  }
  return audioContext;
}

function tone(frequency, start, length, type = "sine", gain = 0.035, endFrequency = null) {
  if (isMuted) return;
  const context = getContext();
  const oscillator = context.createOscillator();
  const volume = context.createGain();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, start);
  if (endFrequency) oscillator.frequency.exponentialRampToValueAtTime(endFrequency, start + length);
  volume.gain.setValueAtTime(0.0001, start);
  volume.gain.exponentialRampToValueAtTime(gain, start + 0.009);
  volume.gain.exponentialRampToValueAtTime(0.0001, start + length);
  oscillator.connect(volume).connect(synthOutput);
  oscillator.start(start);
  oscillator.stop(start + length + 0.02);
}

function noise(start, length = 0.08, gain = 0.025) {
  if (isMuted) return;
  const context = getContext();
  const buffer = context.createBuffer(1, Math.floor(context.sampleRate * length), context.sampleRate);
  const channel = buffer.getChannelData(0);
  for (let i = 0; i < channel.length; i += 1) channel[i] = (Math.random() * 2 - 1) * (1 - i / channel.length);
  const source = context.createBufferSource();
  const volume = context.createGain();
  source.buffer = buffer;
  volume.gain.setValueAtTime(gain, start);
  volume.gain.exponentialRampToValueAtTime(0.0001, start + length);
  source.connect(volume).connect(synthOutput);
  source.start(start);
}

function playRockSketch() {
  const context = getContext();
  const now = context.currentTime;
  const step = Math.floor((video.currentTime / 0.19) % 8);
  const chord = step < 4 ? [110, 164.81] : [130.81, 196];
  if (step % 2 === 0) chord.forEach((frequency) => tone(frequency, now, 0.13, "sawtooth", 0.017));
  if (step === 0 || step === 4) tone(105, now, 0.12, "sine", 0.065, 42);
  if (step === 2 || step === 6) noise(now, 0.07, 0.03);
  if (step % 2 === 1) tone(220, now, 0.035, "square", 0.009);
}

function playEffectsSketch() {
  const now = getContext().currentTime;
  const step = Math.floor((video.currentTime / 0.32) % 4);
  tone([392, 523.25, 659.25, 783.99][step], now, 0.07, "square", 0.025);
  if (step === 0) tone(120, now, 0.1, "sine", 0.045, 55);
}

function playGeneratedStep() {
  if (audioContext?.state !== "running" || video.paused || video.seeking || isMuted) return;
  if (audioStyle.value === "sfx") playEffectsSketch();
  else playRockSketch();
}

function setAudioStatus() {
  const config = getAudioConfig();
  if (audioStyle.value === "local") {
    audioStatus.textContent = config.music ? "pista local configurada" : "sin pista local: usando boceto rock original";
  } else if (audioStyle.value === "sfx") {
    audioStatus.textContent = "golpes y efectos originales generados localmente";
  } else {
    audioStatus.textContent = "rock tech original sintetizado localmente";
  }
}

function startGeneratedAudio() {
  if (!audioContext || synthTimer !== null) return;
  synthOutput.gain.value = isMuted ? 0 : 1;
  playGeneratedStep();
  synthTimer = window.setInterval(playGeneratedStep, audioStyle.value === "sfx" ? 320 : 190);
}

function alignAudio(track) {
  if (Number.isFinite(track.duration) && track.duration > 0) {
    track.currentTime = track.loop
      ? video.currentTime % track.duration
      : Math.min(video.currentTime, track.duration);
  }
}

function startAudio() {
  if (audioActive || video.paused || video.ended || video.seeking) return;
  audioActive = true;
  const { music, sfx } = getAudioConfig();
  const useLocalAudio = audioStyle.value === "local";

  if (useLocalAudio && music) {
    if (!musicElement) {
      musicElement = new Audio(music);
      musicElement.loop = true;
      musicElement.addEventListener("loadedmetadata", () => alignAudio(musicElement));
    }
    musicElement.volume = isMuted ? 0 : 0.35;
    alignAudio(musicElement);
    musicElement.play().catch((error) => {
      if (error.name !== "AbortError" && !video.paused && !video.seeking && audioStyle.value === "local") {
        audioStatus.textContent = "no se pudo reproducir la pista local: usando boceto rock original";
        startGeneratedAudio();
      }
    });
  } else {
    startGeneratedAudio();
  }

  if (useLocalAudio && sfx) {
    if (!sfxElement) {
      sfxElement = new Audio(sfx);
      sfxElement.addEventListener("loadedmetadata", () => alignAudio(sfxElement));
    }
    sfxElement.volume = isMuted ? 0 : 0.55;
    alignAudio(sfxElement);
    if (!Number.isFinite(sfxElement.duration) || video.currentTime < sfxElement.duration) {
      sfxElement.play().catch(() => {});
    }
  }
}

function stopAudio() {
  audioActive = false;
  window.clearInterval(synthTimer);
  synthTimer = null;
  if (synthOutput) synthOutput.gain.value = 0;
  if (musicElement) musicElement.pause();
  if (sfxElement) sfxElement.pause();
}

function updatePlaybackButton() {
  const playing = !video.paused && !video.ended;
  playButton.setAttribute("aria-pressed", String(playing));
  const idleLabel = video.currentTime > 0 && !video.ended ? "Reanudar demo" : "Reproducir demo";
  playLabel.textContent = playing ? "Pausar demo" : idleLabel;
  playSymbol.textContent = playing ? "Ⅱ" : "▶";
}

function showPlaybackError() {
  video.pause();
  stopAudio();
  updatePlaybackButton();
  playbackError.textContent = "No se pudo reproducir el vídeo de la demo.";
  playbackError.hidden = false;
}

function updateInstallGuide() {
  const selection = installOptions[agentSelect.value];
  installCommand.textContent = selection.command;
  installNote.textContent = selection.note;
}

playButton.addEventListener("click", () => {
  if (!video.paused && !video.ended) {
    video.pause();
    return;
  }
  playbackError.hidden = true;
  if (typeof AudioContext === "function") getContext().resume().catch(() => {});
  video.play().catch((error) => {
    if (error.name !== "AbortError") showPlaybackError();
  });
});
function updateDuration() {
  timeline.max = video.duration;
  timeline.disabled = false;
  totalTime.textContent = formatTime(video.duration);
  paintProgress();
}

video.addEventListener("loadedmetadata", updateDuration);
video.addEventListener("timeupdate", paintProgress);
video.addEventListener("play", updatePlaybackButton);
video.addEventListener("playing", startAudio);
video.addEventListener("playing", () => {
  window.trackMotionLabEvent?.("demo-play");
}, { once: true });
video.addEventListener("waiting", stopAudio);
video.addEventListener("seeking", stopAudio);
video.addEventListener("seeked", () => {
  paintProgress();
  updatePlaybackButton();
  if (video.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) startAudio();
});
video.addEventListener("pause", () => {
  stopAudio();
  updatePlaybackButton();
});
video.addEventListener("ended", () => {
  stopAudio();
  updatePlaybackButton();
});
video.addEventListener("error", showPlaybackError);
timeline.addEventListener("input", () => {
  video.currentTime = Number(timeline.value);
  paintProgress();
});
soundButton.addEventListener("click", () => {
  isMuted = !isMuted;
  soundButton.setAttribute("aria-pressed", String(!isMuted));
  soundButton.setAttribute("aria-label", isMuted ? "Activar audio" : "Silenciar audio");
  if (synthTimer !== null) synthOutput.gain.value = isMuted ? 0 : 1;
  if (musicElement) musicElement.volume = isMuted ? 0 : 0.35;
  if (sfxElement) sfxElement.volume = isMuted ? 0 : 0.55;
});
audioStyle.addEventListener("change", () => {
  stopAudio();
  setAudioStatus();
  if (!video.paused && !video.seeking && video.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) startAudio();
  window.trackMotionLabEvent?.(`demo-audio-${audioStyle.value}`);
});
agentSelect.addEventListener("change", () => {
  updateInstallGuide();
  window.trackMotionLabEvent?.(`demo-agent-${agentSelect.value}`);
});
copyPrompt.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(promptText.textContent.trim());
    copyPrompt.textContent = "Prompt copiado";
    window.trackMotionLabEvent?.("demo-copy-prompt");
  } catch {
    copyPrompt.textContent = "Copia manualmente el prompt";
  }
  window.setTimeout(() => { copyPrompt.textContent = "Copiar prompt"; }, 1800);
});

paintProgress();
if (video.readyState >= HTMLMediaElement.HAVE_METADATA) updateDuration();
if (video.error) showPlaybackError();
setAudioStatus();
updateInstallGuide();
