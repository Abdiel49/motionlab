# Motion Lab

Motion Lab es una guía interactiva en español para crear vídeos de motion graphics con Claude Code, Codex o Gemini CLI. La página ofrece instrucciones de configuración por sistema operativo, un flujo de trabajo desde el brief hasta el render, una demo de 15 segundos y una guía para elegir música y efectos.

## Ejecutar en local

Desde la raíz del repositorio, usa Python 3 para iniciar el servidor local.

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Abre [la guía](http://127.0.0.1:8000/) o [la demo por separado](http://127.0.0.1:8000/demo/). El sitio usa HTML, CSS y JavaScript y se sirve directamente desde `dist/`, sin paso de compilación.

## Demo y producción de vídeo

- La demo reproduce [final.mp4](dist/demo/video-motion-lab/out/final.mp4) en 16:9. El MP4 dura 15 segundos y no incluye audio. El reproductor sintetiza audio con Web Audio por defecto y permite elegir efectos o usar pistas propias.
- Para probar música o efectos propios, coloca los archivos en [`dist/assets/audio/`](dist/assets/audio/README.md), configura las rutas en [`dist/demo/config.js`](dist/demo/config.js) y registra la autoría, la fuente y la licencia en [`credits.json`](dist/assets/audio/credits.json).
- Para crear una pieza nueva, empieza por la [guía de producción](dist/demo/GUIA-INICIO-VIDEO.md). El flujo usa Node.js 22+, Python 3, FFmpeg, ffprobe y HyperFrames para pasar de un storyboard a una composición HTML/GSAP y exportarla como MP4. Puedes consultar el [storyboard del ejemplo](dist/demo/video-motion-lab/storyboard.md) y su [composición](dist/demo/video-motion-lab/proj/index.html).

La copia local de la skill en `dist/demo/.agents/skills/claude-video-2/` se gestiona por separado del repositorio principal. Si partes de un clon limpio y quieres producir vídeos, consulta el [repositorio de Claude Video 2.0](https://github.com/ItsssssJack/claude-video-2/). La guía web y la demo se pueden abrir directamente con los archivos versionados.

## Alojamiento

Para publicar la guía en un proveedor estático, usa `dist/` como raíz pública. La configuración de alojamiento de OpenAI que figuraba en `.openai/hosting.json` asociaba el sitio a un proyecto mediante `project_id` y apuntaba a `dist/` mediante `static.directory`.
