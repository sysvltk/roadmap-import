<p align="center">
  <img src="assets/banner.png" alt="Roadmap import: un paso = una sesión Teach" width="100%">
</p>

<p align="center">
  <b>v0.7.0</b> · MIT · LearnHarness 0.9.2+
  <br>
  <a href="README.md">English</a> · <a href="README.ru.md">Русский</a> · <a href="README.pt.md">Português</a> · <b>Español</b> · <a href="README.de.md">Deutsch</a> · <a href="README.fr.md">Français</a>
</p>

Roadmap import es un plugin para [LearnHarness](https://github.com/amosblomqvist/learnharness).
Divide un roadmap grande en pasos pequeños que se pueden comprobar. Cada nueva sesión Teach
empieza por el objetivo del siguiente paso, y el profesor marca el paso como hecho cuando ha
comprobado que lo has alcanzado.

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

| Función | Qué hace |
|---|---|
| Importación desde muchas fuentes | Acepta un enlace de roadmap.sh, listas y títulos pegados, tablas (Markdown, Excel, CSV), el índice de un libro o un PDF. Cualquier otro texto o imagen pasa por la IA. |
| Sección o subtema | Tú decides qué cuenta como paso. roadmap.sh/linux da 16 secciones u 87 subtemas. |
| Revisar con IA | Reorganiza el roadmap para que cada paso quepa en una sesión Teach. Los objetivos pasan a ser comprobables, los pasos siguen el orden de los requisitos previos, y los pasos demasiado largos o cortos se dividen o se unen según la duración de tu sesión. No se pierde ningún paso original, y tú aceptas o rechazas la propuesta. |
| Una sesión por paso | Cuando empiezas un paso y abres una sesión Teach, el objetivo del paso, sus temas y los pasos ya completados van delante de tu primer mensaje. En modo automático, cada nueva sesión toma el siguiente paso. |
| Herramientas del profesor | El profesor puede empezar el siguiente paso. Después de comprobarte, marca el paso como hecho con un resumen de una línea. |
| Los puntos débiles pasan al siguiente paso | Al completar un paso, el profesor anota lo que todavía costó. Los pasos siguientes empiezan con un calentamiento breve sobre esos puntos, y el profesor los quita cuando ya los dominas. |
| Materiales del paso | Los pasos importados de roadmap.sh reciben la descripción del tema y enlaces a cursos, artículos y vídeos. El profesor recomienda uno o dos. |
| El progreso sobrevive a las actualizaciones | Puedes importar una versión nueva en el mismo roadmap. Los pasos que coinciden conservan su estado y sus sesiones. |
| Exportación | Copia el roadmap como Markdown o descárgalo como .md o .json. El archivo JSON se puede volver a importar sin pérdidas. |
| Seis idiomas | La interfaz, los prompts de los pasos y el análisis de la importación funcionan en seis idiomas, y cada roadmap tiene su propio idioma de las clases. |

## Inicio rápido

1. Instala el plugin (más abajo), actívalo y reinicia LearnHarness.
2. En la barra lateral, elige **Abrir Roadmap**, pega `roadmap.sh/linux` en **Enlace**, pulsa **Cargar desde enlace** y después **Guardar roadmap**.
3. Pulsa **Empezar** en el paso 1, abre una nueva sesión **Teach** y envía cualquier mensaje.

La sesión toma el nombre del paso (`01 · Navigation Basics…`), así que una carpeta de
sesiones se lee como el propio roadmap.

## Instalación

Desde la app: abre Settings → Community plugins → Browse. Funciona cuando el plugin ya
esté en el catálogo.

A mano: descarga `roadmap-import-<versión>.zip` de
[Releases](https://github.com/sysvltk/roadmap-import/releases) y extráelo en
`<carpeta de plugins>/roadmap-import/dist/`. Settings → Community plugins muestra dónde está
la carpeta de plugins. Pulsa Refresh, activa **Roadmap import** y reinicia LearnHarness.

Para actualizar a mano, sustituye solo `dist/`. Tus roadmaps se guardan al lado, en `data/`.

## Formatos de importación

| Origen | Qué se convierte en paso |
|---|---|
| `roadmap.sh/<nombre>` | Cada tema del camino principal. Sus subtemas pasan a ser temas, o pasos si eliges el nivel de subtema. |
| Lista numerada, elementos `- `, títulos `##` | Cada elemento de primer nivel. `Título — objetivo` separa el objetivo, `Objetivo: …` lo fija, y `a; b; c` o `Temas: …` añaden temas. |
| Tabla (Markdown, celdas copiadas de Excel o Sheets, CSV/TSV) | Cada fila. Encabezados como Paso, Objetivo y Temas se reconocen en los seis idiomas. |
| Índice de un libro | Cada capítulo, con sus secciones como temas. Prólogo, índice alfabético y números de página se descartan. |
| Enlace a un archivo de GitHub, otra página web | La página se carga como texto y se analiza como arriba. |
| PDF, .md, .txt, .csv, .tsv, .json | El archivo se lee en tu ordenador y se analiza como arriba. |
| Cualquier otra cosa, o una imagen | **Analizar con IA**: un modelo extrae la estructura. Las imágenes van al slot Vision. |

## Proyectos

Al importar desde roadmap.sh también puedes añadir los proyectos prácticos del roadmap.
Cada uno se convierte en un paso y se coloca después de los temas en los que se apoya. El
paso de proyecto lleva los requisitos originales de roadmap.sh, y el profesor ayuda con
pistas y preguntas, pero no escribe la solución por ti.

Cuando dices que has terminado un proyecto, el profesor comprueba tu repositorio público de
GitHub con la API pública de GitHub, sin token. La comprobación mira cuatro cosas: que el
repositorio sea público, que tenga README, que el README enlace a la página del proyecto y
que los commits no lleven correos personales. Si algún commit usa una dirección que no es
noreply de GitHub, la comprobación dice cuántos commits lo hacen, pero nunca muestra la
dirección. Para evitarlo, configura una dirección noreply antes del primer commit.

La entrega en roadmap.sh la haces tú. El plugin no inicia sesión allí ni envía nada en tu
nombre.

## Idiomas

El idioma de la interfaz se cambia con el selector de la parte de arriba de la pantalla
Roadmap. La elección se guarda, y mientras no elijas, el plugin usa el idioma del sistema.

Las clases tienen su propio idioma, que se fija para cada roadmap. El prompt del paso se
escribe en ese idioma e incluye una línea que le dice al profesor en qué idioma enseñar:
`Idioma de la clase (Lesson language): …`. Si el roadmap está en otro idioma,
**Revisar con IA** traduce los pasos.

## Privacidad

Tus roadmaps se quedan en tu ordenador, en la carpeta `data/` del plugin.

El plugin solo se conecta a internet en estos casos:

- Cuando pulsas **Cargar desde enlace**, pide esa dirección y nada más.
- En las importaciones de roadmap.sh con los materiales activados, carga los materiales de cada paso desde api.roadmap.sh.
- Con los proyectos activados, carga roadmap.sh/<slug>/projects durante la importación y después, en segundo plano, roadmap.sh/projects/<id> para obtener los requisitos de cada proyecto.
- Cuando el profesor ejecuta la comprobación del repositorio, consulta api.github.com y raw.githubusercontent.com. Solo lee datos públicos y no envía ningún token.

Las funciones de IA usan los modelos que eliges en Settings → Agent → Models. El plugin no
trae modelos ni claves de API propios.

## Limitaciones

- La API de plugins no puede crear una sesión ni escribir en el cuadro de mensaje, así que
  la sesión Teach la abres tú. Se ha pedido una API para ello en
  [learnharness#1588](https://github.com/amosblomqvist/learnharness/issues/1588).
- Solo el agente profesor conoce los pasos. Los agentes de evaluación y de práctica no los ven.
- Importar una imagen requiere un modelo Vision que acepte imágenes en los resultados de
  herramientas. Si el modelo la rechaza, ves el error y puedes pegar el texto.

## Desarrollo

El plugin está escrito en JavaScript puro y no tiene paso de compilación. `dist/main.js`
contiene la pantalla, los analizadores, la fusión y la exportación. `dist/backend.cjs`
contiene el almacenamiento, el conversor de roadmap.sh, la carga por enlace, los workers de
IA y las herramientas del profesor. Edita los archivos de `dist/` directamente y reinicia
LearnHarness para cargar los cambios. Las pruebas están en `test/` y se ejecutan con
`node test/<nombre>.test.mjs`.

Los informes de errores y las ideas son bienvenidos en [Issues](https://github.com/sysvltk/roadmap-import/issues).

## Licencia

MIT, consulta [LICENSE](LICENSE).
