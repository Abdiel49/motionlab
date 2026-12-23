# Inicio rápido: estudio de vídeo

La skill está incluida en este proyecto en
`.agents/skills/claude-video-2`; no requiere instalación en carpetas propias
de Codex, Claude Code o Gemini CLI.

## 1. Abre el proyecto

Trabaja desde esta carpeta (`demo/`). En una conversación nueva, pega esta
petición al agente que prefieras:

```text
Lee AGENTS.md y .agents/skills/claude-video-2/SKILL.md. Ejecuta primero
bash ./.agents/skills/claude-video-2/scripts/doctor.sh y continúa con una
pieza de vídeo solo si termina en `ready`.
```

## 2. Comprueba las dependencias

Ejecuta:

```bash
bash ./.agents/skills/claude-video-2/scripts/doctor.sh
```

En este equipo, una comprobación correcta da:

```text
node       ok (v24.22.1)
ffmpeg     ok
ffprobe    ok
python3    ok
ready
```

`ready` significa que el entorno está listo para continuar con vídeos de
motion graphics. Si alguna línea indica `missing` o `too old`, aplica el
comando de corrección mostrado por el propio script y vuelve a ejecutarlo.

Para un encargo que use clips de Higgsfield, valida además la configuración de
medios sin mostrar secretos:

```bash
bash ./.agents/skills/claude-video-2/scripts/doctor.sh media
```

## 3. Empieza una pieza

Pide, por ejemplo: “Crea una intro de 12 segundos para mi producto”. El agente
seguirá la skill: abrirá la galería de estilos, recogerá cinco respuestas,
presentará el storyboard y te pedirá aprobación de los stills antes del render
final. Cada pieza se crea en `video-<nombre>/`; la skill instalada permanece
intacta.
