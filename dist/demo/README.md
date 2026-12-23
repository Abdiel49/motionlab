# Demo local

## Vídeo con agentes

La skill compartida de motion graphics vive en
`.agents/skills/claude-video-2` y se puede usar desde Codex, Claude Code,
Gemini CLI u otro agente sin crear carpetas de configuración por agente. Lee
[GUIA-INICIO-VIDEO.md](GUIA-INICIO-VIDEO.md) para el prompt de inicio y la
comprobación de dependencias.

Abre `demo/index.html` desde un servidor local junto con la carpeta `dist/`.
El reproductor muestra una pieza de 15 segundos, con el prompt y las rutas de
instalación para Claude Code, Codex, Gemini CLI y otros agentes. Funciona sin
archivos externos: el modo predeterminado crea un boceto original de rock-tech
con Web Audio API cuando el usuario presiona **Reproducir demo**.

## Usar tus propios recursos

1. Coloca música en `../assets/audio/music/` y efectos en
   `../assets/audio/sfx/`.
2. Edita `demo/config.js` con sus rutas relativas.
3. Registra origen, autor y licencia en `../assets/audio/credits.json`.

Ejemplo:

```js
window.MOTION_DEMO_AUDIO = {
  music: "../assets/audio/music/mi-pista.mp3",
  sfx: "../assets/audio/sfx/logo-hit.wav"
};
```

No añadas archivos de audio sin haber guardado la licencia correspondiente.
El modo local solo usa `music` y `sfx` cuando esas rutas se configuran; de lo
contrario mantiene el boceto de audio generado.

## Encontrar música y SFX con un agente

Las fuentes compatibles y sus límites están en [audio-sources.json](audio-sources.json),
y el protocolo obligatorio para los agentes en
[.agents/audio-search-policy.md](.agents/audio-search-policy.md). El agente
puede investigar y comparar recursos, pero tú apruebas y descargas el audio.

Para una búsqueda, entrégale [audio-search-brief.example.json](audio-search-brief.example.json)
completado con ánimo, duración, BPM aproximado, plataforma de publicación y
tipo de licencia. La API de Freesound es opcional y solo devuelve metadatos;
nunca guardes su clave en el repositorio.
