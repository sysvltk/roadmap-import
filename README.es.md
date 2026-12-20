<p align="center">
  <img src="assets/banner.png" alt="Roadmap import: un paso = una sesión Teach" width="100%">
</p>

<p align="center">
  <b>v0.7.0</b> · MIT · LearnHarness 0.9.2+
  <br>
  <a href="README.md">English</a> · <a href="README.ru.md">Русский</a> · <a href="README.pt.md">Português</a> · <b>Español</b> · <a href="README.de.md">Deutsch</a> · <a href="README.fr.md">Français</a>
</p>

Un plugin para [LearnHarness](https://github.com/amosblomqvist/learnharness) que convierte
un roadmap grande en una cola de pasos pequeños con objetivos comprobables. Cada nueva
sesión Teach empieza por el objetivo del siguiente paso, y el profesor marca el paso como
hecho cuando lo alcanzas.

```mermaid
flowchart LR
  A["enlace de roadmap.sh<br>lista · tabla · PDF<br>índice · imagen"] --> B["Analizar<br>(o Analizar con IA)"]
  B --> C["Revisar los pasos<br>(+ Revisar con IA)"]
  C --> D["Cola<br>01 · 02 · 03 …"]
  D -->|Empezar| E["Nueva sesión Teach<br>recibe el objetivo del paso"]
  E -->|el profesor comprueba| F["Paso ✓<br>el siguiente está listo"]
  F --> D
```

## Funciones

| | |
|---|---|
| **Importa desde cualquier sitio** | Un enlace de roadmap.sh, listas y títulos pegados, tablas (Markdown, Excel, CSV), el índice de un libro, un PDF, o cualquier texto o imagen mediante IA |
| **Sección o subtema** | Eliges qué es un paso: roadmap.sh/linux da 16 secciones u 87 subtemas |
| **Revisar con IA** | Ajusta el roadmap a una sesión Teach por paso: objetivos comprobables, orden de requisitos previos, divide o une según la duración de la sesión. No se pierde ningún paso original, y aceptas o rechazas la propuesta |
| **Una sesión por paso** | Pulsa Empezar y abre una sesión Teach: el objetivo, los temas y los pasos completados van delante de tu primer mensaje. En modo automático, cada nueva sesión toma el siguiente paso |
| **Herramientas del profesor** | El profesor puede empezar el siguiente paso y, tras comprobarte, lo marca como hecho con un resumen de una línea |
| **Los puntos débiles pasan al siguiente paso** | Al completar un paso, el profesor anota lo que costó. Los pasos siguientes empiezan con un breve calentamiento sobre esos puntos, y el profesor los quita cuando ya los dominas |
| **Materiales del paso** | En las importaciones de roadmap.sh, cada paso recibe la descripción del tema y enlaces a cursos, artículos y vídeos; el profesor recomienda uno o dos |
| **El progreso sobrevive a las actualizaciones** | Importa una versión nueva en el mismo roadmap: los pasos que coinciden conservan su estado y sus sesiones |
| **Exportación** | Copiar como Markdown, o descargar .md y .json (el JSON se puede volver a importar) |
| **Seis idiomas** | Interfaz, prompts de los pasos y análisis de la importación, además de un idioma de las clases por roadmap |

## Inicio rápido

1. Instala el plugin (abajo), actívalo y reinicia LearnHarness.
2. Barra lateral → **Abrir Roadmap** → pega `roadmap.sh/linux` en **Enlace** → **Cargar desde enlace** → **Guardar roadmap**.
3. Pulsa **Empezar** en el paso 1, abre una nueva sesión **Teach** y envía cualquier mensaje.

La sesión toma el nombre del paso (`01 · Navigation Basics…`), así que la lista de
sesiones se lee como el propio roadmap.

## Instalación

- **Desde la app**: Settings → Community plugins → Browse, cuando el plugin esté en el catálogo.
- **A mano**: descarga `roadmap-import-<versión>.zip` de
  [Releases](https://github.com/sysvltk/roadmap-import/releases) y extráelo en
  `<carpeta de plugins>/roadmap-import/dist/` (Settings → Community plugins muestra la carpeta).
  Pulsa Refresh, activa **Roadmap import** y reinicia LearnHarness.
- **Actualizar a mano**: sustituye solo `dist/`. Tus roadmaps están al lado, en la carpeta `data/`.

## Formatos de importación

| Origen | Qué se convierte en paso |
|---|---|
| `roadmap.sh/<nombre>` | Cada tema del camino principal; sus subtemas pasan a ser temas, o pasos en el nivel de subtema |
| Lista numerada, elementos `- `, títulos `##` | Cada elemento de primer nivel. `Título — objetivo` separa el objetivo; `Objetivo: …` lo fija; `a; b; c` y `Temas: …` añaden temas |
| Tabla (Markdown, celdas de Excel o Sheets, CSV/TSV) | Cada fila. Encabezados como Paso/Objetivo/Temas se reconocen en los seis idiomas |
| Índice de un libro | Cada capítulo; sus secciones pasan a ser temas. Prólogo, índice alfabético y números de página se descartan |
| Enlace a un archivo de GitHub, otra página web | Se carga como texto y se analiza como arriba |
| PDF, .md, .txt, .csv, .tsv, .json | Se leen en tu ordenador y se analizan como arriba |
| Cualquier otra cosa, o una imagen | **Analizar con IA**: un modelo extrae la estructura (las imágenes usan el slot Vision) |

## Proyectos

Al importar desde roadmap.sh puedes añadir los proyectos prácticos del roadmap como pasos, colocados después de los temas a los que siguen. Cada paso de proyecto lleva los requisitos originales, y el profesor lo guía con pistas y preguntas, nunca con la solución. Cuando dices que has terminado, el profesor comprueba tu repositorio público de GitHub con la API pública, sin token: que sea público, que tenga README, que enlace a la página del proyecto y que no haya correos personales en los commits. La comprobación nunca muestra un correo que no sea noreply, solo cuántos commits lo tienen; por eso configura una dirección noreply de GitHub antes del primer commit. La entrega en roadmap.sh sigue siendo manual: el plugin nunca inicia sesión ni envía nada por ti.

## Idiomas

- **Interfaz**: el selector está arriba en la pantalla Roadmap y la elección se guarda.
  Por defecto se usa el idioma del sistema.
- **Clases**: cada roadmap tiene su idioma de las clases. El prompt del paso se escribe en
  él, y la línea de idioma (`Idioma de la clase (Lesson language): …`) le dice al profesor
  en qué idioma enseñar. Si el roadmap está en otro idioma, **Revisar con IA** traduce los pasos.

## Privacidad

- Tus roadmaps se quedan en tu ordenador, en la carpeta `data/` del plugin.
- Solo sale una petición a internet cuando pulsas **Cargar desde enlace**, y solo a ese sitio. En las importaciones de roadmap.sh con materiales activados, el plugin carga después los materiales de cada paso desde api.roadmap.sh. Con los proyectos activados, también carga roadmap.sh/<slug>/projects al importar y, en segundo plano, roadmap.sh/projects/<id> para los requisitos de cada proyecto. api.github.com y raw.githubusercontent.com solo se consultan cuando el profesor ejecuta la comprobación del repositorio (datos públicos, sin token).
- Las funciones de IA usan los modelos de Settings → Agent → Models. El plugin no trae
  modelos ni claves propios.

## Limitaciones

- La API de plugins no puede crear una sesión ni rellenar el cuadro de mensaje, así que la
  sesión Teach la abres tú. Se ha pedido una API para ello en
  [learnharness#1588](https://github.com/amosblomqvist/learnharness/issues/1588).
- Solo el agente profesor conoce los pasos (no el evaluador ni la práctica).
- Importar una imagen requiere un modelo Vision que acepte imágenes en los resultados de
  herramientas. Si falla, se muestra el error y puedes pegar el texto.

## Desarrollo

JavaScript puro, sin compilación. `dist/main.js` contiene la pantalla, los analizadores, la
fusión y la exportación; `dist/backend.cjs` contiene el almacenamiento, el conversor de
roadmap.sh, la carga por enlace, los workers de IA y las herramientas del profesor. Edita
`dist/` en su sitio y reinicia LearnHarness.

Los informes de errores y las ideas son bienvenidos en [Issues](https://github.com/sysvltk/roadmap-import/issues).

## Licencia

MIT, consulta [LICENSE](LICENSE).
