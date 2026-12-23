# Instrucciones compartidas para agentes

Este proyecto mantiene la skill de vídeo en
`.agents/skills/claude-video-2`. Es la única fuente de instrucciones y
recursos para producir motion graphics; no copies ni instales la skill en
directorios específicos de un agente.

## Al recibir una solicitud de vídeo

1. Lee `.agents/skills/claude-video-2/SKILL.md` completo y toma esa carpeta
   como `$SKILL`.
2. Antes de abrir la galería o crear archivos, ejecuta:

   ```bash
   bash ./.agents/skills/claude-video-2/scripts/doctor.sh
   ```

   Continúa solamente si la última línea es `ready`. Si falta algo, muestra la
   corrección indicada por el script y detente. Usa el modo `media` solo cuando
   el encargo incluya clips de Higgsfield; no expongas claves ni valores de
   `.env`.
3. Crea cada pieza en `video-<nombre-corto>/`, nunca dentro de `$SKILL`. Sigue
   las fases de la skill: elegir estilo, recoger el brief, storyboard, stills
   aprobados, render y comprobaciones.

## Compatibilidad

Estas instrucciones son deliberadamente neutrales: pueden usarlas Codex,
Claude Code, Gemini CLI u otro agente que trabaje desde la raíz `demo/`.
No crees `.codex/`, `.claude/` ni `.gemini/` para este flujo. Si el agente no
carga `AGENTS.md` automáticamente, pídele explícitamente que lea este archivo
y `.agents/skills/claude-video-2/SKILL.md` antes de empezar.

La guía para una persona está en [GUIA-INICIO-VIDEO.md](GUIA-INICIO-VIDEO.md).

## Búsqueda de audio

Cuando una persona pida música o efectos para una pieza, lee
`.agents/audio-search-policy.md` y `audio-sources.json` antes de buscar. El
agente puede proponer hasta tres recursos con nombre, autor, URL, licencia y
motivo de encaje, pero no debe descargar, incorporar, sustituir ni publicar
audio sin aprobación explícita de la persona.

No pidas ni imprimas claves. La búsqueda opcional en la API de Freesound usa
`FREESOUND_API_KEY` desde el entorno o `.env` y solo recupera metadatos. Para
cualquier fuente, registra los recursos aprobados en
`../assets/audio/credits.json`; usa CC0 o CC BY para propuestas con posible
uso comercial y no propongas CC BY-NC en ese caso.
