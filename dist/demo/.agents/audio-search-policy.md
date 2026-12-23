# Política de búsqueda de audio

Lee `audio-sources.json` y el brief de audio antes de investigar. La búsqueda
es de descubrimiento: no descargues, copies, sincronices ni uses un recurso
hasta que la persona apruebe uno de forma explícita.

## Flujo

1. Convierte el brief en 2–4 consultas breves, en inglés si mejora el catálogo.
2. Devuelve como máximo tres candidatos. Para cada uno incluye título, autor,
   duración, licencia exacta, URL de la ficha y una frase sobre su encaje con
   el ritmo y los cortes.
3. Explica qué necesita verificación humana: atribución, permiso comercial,
   Content ID, condiciones del proveedor o restricciones de plataforma.
4. Cuando la persona apruebe y coloque el archivo localmente, añade su entrada
   a `../assets/audio/credits.json` sin alterar la fuente ni su licencia.

## Proveedores

- **YouTube Audio Library, Pixabay y Mixkit:** solo enlaces y revisión humana.
  No afirmes que una pista es segura sin abrir su ficha y revisar su licencia.
- **Freesound:** se permite búsqueda de metadatos mediante API solo si
  `FREESOUND_API_KEY` ya existe en el entorno o `.env`; no pidas ni muestres la
  clave. No automatices descargas. Para uso comercial, la API gratuita requiere
  una consulta/licencia adicional con Freesound; ofrece la búsqueda web manual
  como alternativa.

## Licencias y salida

Para piezas comerciales, prioriza CC0 o CC BY y evita CC BY-NC. Toda propuesta
debe mantener autor, URL y licencia, incluso si el proveedor no exige crédito.
No mezcles la licencia del sitio con la licencia individual de una pista.
