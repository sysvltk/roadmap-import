// Roadmap import — frontend.
// View: import → preview/edit → queue. The plugin API cannot create a native
// session, so "Start" arms a step; the opening message of the next teaching
// session gets the step's brief in front of it (submission interceptor).

// UI strings: ru and en are complete; pt/es/de/fr fall back to en for any missing key.
export const DICT = {};
DICT.ru = {
	uiLang: "Язык интерфейса",
	matToggle: "Взять материалы к шагам с roadmap.sh (описание темы и ссылки на курсы, статьи, видео)", matStatus: (d, n) => `Материалы roadmap.sh: ${d} из ${n}`, matRetry: "Повторить загрузку", matCount: (n) => `материалы: ${n}`, weak: "Слабые места", weakClear: "Снять",
	projToggle: (n) => `Добавить проекты roadmap.sh (${n})`, projectsError: (m) => `Проекты не загрузились: ${m}`, projectBadge: (d) => d ? `Проект · ${d}` : "Проект",
	projRepo: (u) => `Репозиторий: ${u}`, projCheck: (ok, n, t) => ok === n ? `✓ Проверка пройдена: ${ok} из ${n}${t ? ` · ${t}` : ""}` : `✗ Проверка не пройдена: ${ok} из ${n}, не выполнено ${n - ok}${t ? ` · ${t}` : ""}`, projStatus: (d, n) => `Требования проектов roadmap.sh: ${d} из ${n}`,
	view: "Roadmap", open: "Открыть Roadmap", attach: "Roadmap: взять следующий шаг",
	importTitle: "Новый roadmap", name: "Название", namePh: "Например: Cloud Computing",
	text: "Roadmap: нумерованный список, пункты «- » или заголовки ##",
	textPh: "1. Шаг — цель шага\n   - тема; тема; тема\n2. Следующий шаг — цель",
	parse: "Разобрать", example: "Вставить пример (Cloud Computing)", file: "Загрузить файл или картинку",
	formatHelp: "Понимает: списки и заголовки любой вложенности, таблицы (Markdown, Excel, CSV), оглавления книг, экспорт этого плагина. Строка шага: «Название — цель»; «Цель: …» задаёт цель; «a; b; c» — темы. Для всего остального — «Разобрать с ИИ».",
	url: "Ссылка", urlPh: "roadmap.sh/linux, страница курса, GitHub .md", urlGo: "Загрузить по ссылке", urlNote: "Запрос уйдёт на указанный сайт только по нажатию.",
	target: "Куда", targetNew: "Новый roadmap", targetUpdate: (n) => `Обновить «${n}» (прогресс сохранится)`,
	aiParse: "Разобрать с ИИ", aiParsing: "Модель разбирает материал… обычно 20–60 секунд.", aiParseFailed: (m) => `Разбор не удался: ${m}`,
	noStepsAi: "Обычный разбор не нашёл шагов. Нажмите «Разобрать с ИИ»: модель выделит шаги из любого текста или картинки.",
	aiEmpty: "Модель не нашла в материале учебного плана.",
	levelLabel: "Что считать шагом", levelSections: (n) => `Раздел (${n})`, levelSub: (n) => `Подтема (${n})`,
	mergeNote: (k, n, d, p) => `Обновление: прогресс сохранён у ${k} шагов, новых шагов ${n}, уйдут ${d} шагов без прогресса${p ? `; ${p} шагов с прогрессом оставлены, хотя их нет в новой версии` : ""}.`,
	matchBadge: { "kept-progress": "прогресс сохранён", kept: "уже был", new: "новый", preserved: "из старой версии" },
	export: "Экспорт", exportCopy: "Копировать как Markdown", exportMd: "Скачать .md", exportJson: "Скачать .json", exported: "Скопировано в буфер обмена.",
	imageTooBig: "Картинка больше 8 МБ.",
	lessonLang: "Язык обучения", langHint: "На этом языке будут промты шагов и уроки. По умолчанию — язык самого roadmap.",
	translate: (l) => `Roadmap написан на другом языке: «Проверить с ИИ» переведёт шаги на ${l}.`,
	langs: { ru: "Русский", en: "English", pt: "Português (BR)", es: "Español", de: "Deutsch", fr: "Français" },
	ai: "Проверить с ИИ", aiHelp: "Модель подгонит roadmap под LearnHarness: один шаг = одна Teach-сессия, проверяемые цели, порядок по предпосылкам. Ничего не сохранится без вашего «Принять».",
	wishes: "Пожелания", wishesPh: "Например: теория с нуля, без практики на сервере, цели на русском", minutes: "Минут на сессию", model: "Модель",
	aiRunning: "Модель проверяет roadmap… обычно 30–90 секунд. Можно уйти с экрана, результат дождётся.", aiCancel: "Остановить",
	aiFailed: (m) => `Проверка не удалась: ${m}`, proposal: (n, m) => `Предложение ИИ: ${n} шагов (было ${m})`, why: "Что изменено и почему",
	accept: "Принять", reject: "Отклонить", fromN: (l) => `из ${l}`,
	changes: { kept: "без изменений", edited: "цель уточнена", split: "разделён", merged: "объединён", moved: "перенесён", added: "добавлен" },
	slots: { strong: "Strong", cheap: "Cheap" },
	preview: "Проверьте шаги", stepTitle: "Шаг", goal: "Цель шага", topics: "Темы (через ;)",
	up: "Выше", down: "Ниже", remove: "Удалить", add: "Добавить шаг", save: "Сохранить roadmap", cancel: "Отмена",
	noSteps: "Не нашёл ни одного шага. Нужен нумерованный список, пункты «- » или заголовки ##.",
	copy: "Копировать промт", copied: "Скопировано ✓", copyTitle: "Промт шага", copyManual: "Не удалось записать в буфер обмена. Выделите текст и скопируйте вручную:",
	start: "Начать", startAgain: "Новая сессия", openSession: "Открыть сессию", done: "Пройден", undo: "Вернуть", skip: "Пропустить",
	edit: "Изменить шаги", del: "Удалить roadmap", newRoadmap: "Новый roadmap", roadmap: "Roadmap",
	progress: (d, n) => `Пройдено ${d} из ${n}`,
	auto: "Каждая новая Teach-сессия автоматически берёт следующий шаг",
	armed: (n, t) => `Шаг ${n} «${t}» ждёт: откройте новую Teach-сессию и отправьте любое сообщение. Цель шага добавится в начало.`,
	armedHere: (n, t) => `Шаг ${n} «${t}» привяжется к этой сессии: ваше следующее сообщение начнётся с цели шага.`,
	disarm: "Отменить", confirmDel: "Удалить этот roadmap? Сессии останутся, пропадёт только список шагов.",
	empty: "Roadmap пока нет. Вставьте список шагов ниже.", allDone: "Все шаги пройдены.",
	attachTitle: "Шаг привязан", alreadyLinked: "Эта сессия уже привязана к шагу roadmap.", noRoadmap: "Сначала импортируйте roadmap.",
	sessions: (n) => `сессий: ${n}`,
	limits: "Ограничение API плагинов: плагин не может сам создать сессию. «Начать» готовит шаг, а сессию вы открываете сами.",
};
DICT.en = {
	uiLang: "Interface language",
	matToggle: "Get step materials from roadmap.sh (topic description and links to courses, articles, videos)", matStatus: (d, n) => `roadmap.sh materials: ${d} of ${n}`, matRetry: "Retry loading", matCount: (n) => `materials: ${n}`, weak: "Weak spots", weakClear: "Clear",
	projToggle: (n) => `Add roadmap.sh projects (${n})`, projectsError: (m) => `Projects could not be loaded: ${m}`, projectBadge: (d) => d ? `Project · ${d}` : "Project",
	projRepo: (u) => `Repository: ${u}`, projCheck: (ok, n, t) => ok === n ? `✓ Check passed: ${ok} of ${n}${t ? ` · ${t}` : ""}` : `✗ Check failed: ${ok} of ${n} passed, ${n - ok} to fix${t ? ` · ${t}` : ""}`, projStatus: (d, n) => `roadmap.sh project requirements: ${d} of ${n}`,
	view: "Roadmap", open: "Open Roadmap", attach: "Roadmap: take next step",
	importTitle: "New roadmap", name: "Name", namePh: "e.g. Cloud Computing",
	text: "Roadmap: a numbered list, \"- \" items or ## headings",
	textPh: "1. Step — step goal\n   - topic; topic; topic\n2. Next step — goal",
	parse: "Parse", example: "Insert example (Cloud Computing)", file: "Load a file or picture",
	formatHelp: "Understands lists and headings at any depth, tables (Markdown, Excel, CSV), book contents pages, this plugin's export. Step line: \"Title — goal\"; \"Goal: …\" sets the goal; \"a; b; c\" are topics. For anything else: \"Parse with AI\".",
	url: "Link", urlPh: "roadmap.sh/linux, a course page, a GitHub .md", urlGo: "Load from link", urlNote: "The request goes to that site only when you click.",
	target: "Into", targetNew: "New roadmap", targetUpdate: (n) => `Update "${n}" (progress is kept)`,
	aiParse: "Parse with AI", aiParsing: "The model is reading the material… usually 20–60 seconds.", aiParseFailed: (m) => `Parsing failed: ${m}`,
	noStepsAi: "The plain parser found no steps. Press \"Parse with AI\": the model finds steps in any text or picture.",
	aiEmpty: "The model found no learning path in the material.",
	levelLabel: "What is a step", levelSections: (n) => `Section (${n})`, levelSub: (n) => `Subtopic (${n})`,
	mergeNote: (k, n, d, p) => `Update: progress kept on ${k} steps, ${n} new steps, ${d} steps without progress go away${p ? `; ${p} steps with progress stay although the new version lacks them` : ""}.`,
	matchBadge: { "kept-progress": "progress kept", kept: "existing", new: "new", preserved: "from old version" },
	export: "Export", exportCopy: "Copy as Markdown", exportMd: "Download .md", exportJson: "Download .json", exported: "Copied to the clipboard.",
	imageTooBig: "The picture is larger than 8 MB.",
	lessonLang: "Lesson language", langHint: "Step prompts and lessons use this language. Default: the roadmap's own language.",
	translate: (l) => `The roadmap is written in another language: "Review with AI" will translate the steps into ${l}.`,
	langs: { ru: "Русский", en: "English", pt: "Português (BR)", es: "Español", de: "Deutsch", fr: "Français" },
	ai: "Review with AI", aiHelp: "The model adapts the roadmap to LearnHarness: one step = one Teach session, checkable goals, prerequisite order. Nothing is saved until you press Accept.",
	wishes: "Wishes", wishesPh: "e.g. theory from zero, no server practice", minutes: "Minutes per session", model: "Model",
	aiRunning: "The model is reviewing the roadmap… usually 30–90 seconds. You can leave this screen; the result will wait.", aiCancel: "Stop",
	aiFailed: (m) => `The review failed: ${m}`, proposal: (n, m) => `AI proposal: ${n} steps (was ${m})`, why: "What changed and why",
	accept: "Accept", reject: "Reject", fromN: (l) => `from ${l}`,
	changes: { kept: "unchanged", edited: "goal sharpened", split: "split", merged: "merged", moved: "moved", added: "added" },
	slots: { strong: "Strong", cheap: "Cheap" },
	preview: "Check the steps", stepTitle: "Step", goal: "Step goal", topics: "Topics (split by ;)",
	up: "Up", down: "Down", remove: "Remove", add: "Add step", save: "Save roadmap", cancel: "Cancel",
	noSteps: "No steps found. Use a numbered list, \"- \" items or ## headings.",
	copy: "Copy prompt", copied: "Copied ✓", copyTitle: "Step prompt", copyManual: "Could not write to the clipboard. Select the text and copy it by hand:",
	start: "Start", startAgain: "New session", openSession: "Open session", done: "Done", undo: "Undo", skip: "Skip",
	edit: "Edit steps", del: "Delete roadmap", newRoadmap: "New roadmap", roadmap: "Roadmap",
	progress: (d, n) => `${d} of ${n} done`,
	auto: "Every new Teach session takes the next step automatically",
	armed: (n, t) => `Step ${n} "${t}" is ready: open a new Teach session and send any message. The step goal goes in front of it.`,
	armedHere: (n, t) => `Step ${n} "${t}" will be linked to this session: your next message starts with the step goal.`,
	disarm: "Cancel", confirmDel: "Delete this roadmap? Sessions stay; only the step list goes.",
	empty: "No roadmap yet. Paste a list of steps below.", allDone: "Every step is done.",
	attachTitle: "Step attached", alreadyLinked: "This session is already linked to a roadmap step.", noRoadmap: "Import a roadmap first.",
	sessions: (n) => `sessions: ${n}`,
	limits: "Plugin API limit: a plugin cannot create a session itself. \"Start\" prepares the step; you open the session.",
};
DICT.pt = { ...DICT.en,
	open: "Abrir Roadmap", attach: "Roadmap: pegar o próximo passo",
	importTitle: "Novo roadmap", name: "Nome", namePh: "ex.: Cloud Computing",
	text: "Roadmap: lista numerada, itens \"- \" ou títulos ##",
	textPh: "1. Passo — objetivo do passo\n   - tema; tema; tema\n2. Próximo passo — objetivo",
	parse: "Analisar", example: "Inserir exemplo (Cloud Computing)", file: "Carregar arquivo ou imagem",
	formatHelp: "Entende listas e títulos em qualquer nível, tabelas (Markdown, Excel, CSV), sumários de livros e a exportação deste plugin. Linha de passo: \"Título — objetivo\"; \"Objetivo: …\" define o objetivo; \"a; b; c\" são temas. Para o resto: \"Analisar com IA\".",
	url: "Link", urlPh: "roadmap.sh/linux, página de curso, .md do GitHub", urlGo: "Carregar pelo link", urlNote: "A requisição vai para esse site só quando você clica.",
	target: "Destino", targetNew: "Novo roadmap", targetUpdate: (n) => `Atualizar "${n}" (o progresso é mantido)`,
	aiParse: "Analisar com IA", aiParsing: "O modelo está lendo o material… geralmente 20–60 segundos.", aiParseFailed: (m) => `A análise falhou: ${m}`,
	noStepsAi: "A análise comum não encontrou passos. Clique em \"Analisar com IA\": o modelo encontra passos em qualquer texto ou imagem.",
	aiEmpty: "O modelo não encontrou um plano de estudo no material.",
	levelLabel: "O que é um passo", levelSections: (n) => `Seção (${n})`, levelSub: (n) => `Subtema (${n})`,
	mergeNote: (k, n, d, p) => `Atualização: progresso mantido em ${k} passos, ${n} passos novos, ${d} passos sem progresso saem${p ? `; ${p} passos com progresso ficam, embora a nova versão não os tenha` : ""}.`,
	matchBadge: { "kept-progress": "progresso mantido", kept: "já existia", new: "novo", preserved: "da versão antiga" },
	export: "Exportar", exportCopy: "Copiar como Markdown", exportMd: "Baixar .md", exportJson: "Baixar .json", exported: "Copiado para a área de transferência.",
	imageTooBig: "A imagem tem mais de 8 MB.",
	uiLang: "Idioma da interface",
	matToggle: "Trazer materiais dos passos do roadmap.sh (descrição do tema e links para cursos, artigos, vídeos)", matStatus: (d, n) => `Materiais do roadmap.sh: ${d} de ${n}`, matRetry: "Tentar de novo", matCount: (n) => `materiais: ${n}`, weak: "Pontos fracos", weakClear: "Limpar",
	projToggle: (n) => `Adicionar projetos do roadmap.sh (${n})`, projectsError: (m) => `Os projetos não foram carregados: ${m}`, projectBadge: (d) => d ? `Projeto · ${d}` : "Projeto",
	projRepo: (u) => `Repositório: ${u}`, projCheck: (ok, n, t) => ok === n ? `✓ Verificação aprovada: ${ok} de ${n}${t ? ` · ${t}` : ""}` : `✗ Verificação reprovada: ${ok} de ${n}, ${n - ok} a corrigir${t ? ` · ${t}` : ""}`, projStatus: (d, n) => `Requisitos dos projetos do roadmap.sh: ${d} de ${n}`,
	lessonLang: "Idioma das aulas", langHint: "Os prompts dos passos e as aulas usam este idioma. Padrão: o idioma do próprio roadmap.",
	translate: (l) => `O roadmap está em outro idioma: "Revisar com IA" vai traduzir os passos para o idioma: ${l}.`,
	langs: { ru: "Russo", en: "Inglês", pt: "Português (BR)", es: "Espanhol", de: "Alemão", fr: "Francês" },
	ai: "Revisar com IA", aiHelp: "O modelo adapta o roadmap ao LearnHarness: um passo = uma sessão Teach, objetivos verificáveis, ordem de pré-requisitos. Nada é salvo até você clicar em Aceitar.",
	wishes: "Pedidos", wishesPh: "ex.: teoria do zero, sem prática em servidor", minutes: "Minutos por sessão", model: "Modelo",
	aiRunning: "O modelo está revisando o roadmap… geralmente 30–90 segundos. Você pode sair desta tela; o resultado espera.", aiCancel: "Parar",
	aiFailed: (m) => `A revisão falhou: ${m}`, proposal: (n, m) => `Proposta da IA: ${n} passos (eram ${m})`, why: "O que mudou e por quê",
	accept: "Aceitar", reject: "Rejeitar", fromN: (l) => `de ${l}`,
	changes: { kept: "sem mudança", edited: "objetivo afinado", split: "dividido", merged: "unido", moved: "movido", added: "adicionado" },
	slots: { strong: "Forte", cheap: "Barato" },
	preview: "Confira os passos", stepTitle: "Passo", goal: "Objetivo do passo", topics: "Temas (separados por ;)",
	up: "Subir", down: "Descer", remove: "Remover", add: "Adicionar passo", save: "Salvar roadmap", cancel: "Cancelar",
	noSteps: "Nenhum passo encontrado. Use uma lista numerada, itens \"- \" ou títulos ##.",
	copy: "Copiar prompt", copied: "Copiado ✓", copyTitle: "Prompt do passo", copyManual: "Não foi possível gravar na área de transferência. Selecione o texto e copie manualmente:",
	start: "Começar", startAgain: "Nova sessão", openSession: "Abrir sessão", done: "Feito", undo: "Desfazer", skip: "Pular",
	edit: "Editar passos", del: "Excluir roadmap", newRoadmap: "Novo roadmap",
	progress: (d, n) => `${d} de ${n} feitos`,
	auto: "Cada nova sessão Teach pega o próximo passo automaticamente",
	armed: (n, t) => `O passo ${n} "${t}" está pronto: abra uma nova sessão Teach e envie qualquer mensagem. O objetivo do passo vai na frente.`,
	armedHere: (n, t) => `O passo ${n} "${t}" será ligado a esta sessão: sua próxima mensagem começa com o objetivo do passo.`,
	disarm: "Cancelar", confirmDel: "Excluir este roadmap? As sessões ficam; só a lista de passos sai.",
	empty: "Ainda não há roadmap. Cole uma lista de passos abaixo.", allDone: "Todos os passos foram feitos.",
	attachTitle: "Passo ligado", alreadyLinked: "Esta sessão já está ligada a um passo do roadmap.", noRoadmap: "Importe um roadmap primeiro.",
	sessions: (n) => `sessões: ${n}`,
	limits: "Limite da API de plugins: um plugin não pode criar uma sessão sozinho. \"Começar\" prepara o passo; você abre a sessão.",
};
DICT.es = { ...DICT.en,
	open: "Abrir Roadmap", attach: "Roadmap: tomar el siguiente paso",
	importTitle: "Nuevo roadmap", name: "Nombre", namePh: "p. ej.: Cloud Computing",
	text: "Roadmap: lista numerada, elementos \"- \" o títulos ##",
	textPh: "1. Paso — objetivo del paso\n   - tema; tema; tema\n2. Siguiente paso — objetivo",
	parse: "Analizar", example: "Insertar ejemplo (Cloud Computing)", file: "Cargar archivo o imagen",
	formatHelp: "Entiende listas y títulos a cualquier nivel, tablas (Markdown, Excel, CSV), índices de libros y la exportación de este plugin. Línea de paso: \"Título — objetivo\"; \"Objetivo: …\" fija el objetivo; \"a; b; c\" son temas. Para todo lo demás: \"Analizar con IA\".",
	url: "Enlace", urlPh: "roadmap.sh/linux, página de un curso, .md de GitHub", urlGo: "Cargar desde enlace", urlNote: "La petición va a ese sitio solo cuando haces clic.",
	target: "Destino", targetNew: "Nuevo roadmap", targetUpdate: (n) => `Actualizar "${n}" (se conserva el progreso)`,
	aiParse: "Analizar con IA", aiParsing: "El modelo está leyendo el material… normalmente 20–60 segundos.", aiParseFailed: (m) => `El análisis falló: ${m}`,
	noStepsAi: "El análisis normal no encontró pasos. Pulsa \"Analizar con IA\": el modelo encuentra pasos en cualquier texto o imagen.",
	aiEmpty: "El modelo no encontró un plan de estudio en el material.",
	levelLabel: "Qué es un paso", levelSections: (n) => `Sección (${n})`, levelSub: (n) => `Subtema (${n})`,
	mergeNote: (k, n, d, p) => `Actualización: progreso conservado en ${k} pasos, ${n} pasos nuevos, se van ${d} pasos sin progreso${p ? `; ${p} pasos con progreso se quedan aunque la nueva versión no los tenga` : ""}.`,
	matchBadge: { "kept-progress": "progreso conservado", kept: "ya existía", new: "nuevo", preserved: "de la versión anterior" },
	export: "Exportar", exportCopy: "Copiar como Markdown", exportMd: "Descargar .md", exportJson: "Descargar .json", exported: "Copiado al portapapeles.",
	imageTooBig: "La imagen supera los 8 MB.",
	uiLang: "Idioma de la interfaz",
	matToggle: "Traer materiales de los pasos desde roadmap.sh (descripción del tema y enlaces a cursos, artículos, vídeos)", matStatus: (d, n) => `Materiales de roadmap.sh: ${d} de ${n}`, matRetry: "Reintentar", matCount: (n) => `materiales: ${n}`, weak: "Puntos débiles", weakClear: "Quitar",
	projToggle: (n) => `Añadir proyectos de roadmap.sh (${n})`, projectsError: (m) => `Los proyectos no se cargaron: ${m}`, projectBadge: (d) => d ? `Proyecto · ${d}` : "Proyecto",
	projRepo: (u) => `Repositorio: ${u}`, projCheck: (ok, n, t) => ok === n ? `✓ Comprobación superada: ${ok} de ${n}${t ? ` · ${t}` : ""}` : `✗ Comprobación no superada: ${ok} de ${n}, ${n - ok} por corregir${t ? ` · ${t}` : ""}`, projStatus: (d, n) => `Requisitos de los proyectos de roadmap.sh: ${d} de ${n}`,
	lessonLang: "Idioma de las clases", langHint: "Los prompts de los pasos y las clases usan este idioma. Por defecto: el idioma del propio roadmap.",
	translate: (l) => `El roadmap está en otro idioma: "Revisar con IA" traducirá los pasos al idioma: ${l}.`,
	langs: { ru: "Ruso", en: "Inglés", pt: "Portugués (BR)", es: "Español", de: "Alemán", fr: "Francés" },
	ai: "Revisar con IA", aiHelp: "El modelo adapta el roadmap a LearnHarness: un paso = una sesión Teach, objetivos comprobables, orden de requisitos previos. No se guarda nada hasta que pulses Aceptar.",
	wishes: "Deseos", wishesPh: "p. ej.: teoría desde cero, sin práctica en servidor", minutes: "Minutos por sesión", model: "Modelo",
	aiRunning: "El modelo está revisando el roadmap… normalmente 30–90 segundos. Puedes salir de esta pantalla; el resultado esperará.", aiCancel: "Detener",
	aiFailed: (m) => `La revisión falló: ${m}`, proposal: (n, m) => `Propuesta de la IA: ${n} pasos (antes ${m})`, why: "Qué cambió y por qué",
	accept: "Aceptar", reject: "Rechazar", fromN: (l) => `de ${l}`,
	changes: { kept: "sin cambios", edited: "objetivo afinado", split: "dividido", merged: "fusionado", moved: "movido", added: "añadido" },
	slots: { strong: "Potente", cheap: "Económico" },
	preview: "Revisa los pasos", stepTitle: "Paso", goal: "Objetivo del paso", topics: "Temas (separados por ;)",
	up: "Subir", down: "Bajar", remove: "Quitar", add: "Añadir paso", save: "Guardar roadmap", cancel: "Cancelar",
	noSteps: "No se encontraron pasos. Usa una lista numerada, elementos \"- \" o títulos ##.",
	copy: "Copiar prompt", copied: "Copiado ✓", copyTitle: "Prompt del paso", copyManual: "No se pudo escribir en el portapapeles. Selecciona el texto y cópialo a mano:",
	start: "Empezar", startAgain: "Nueva sesión", openSession: "Abrir sesión", done: "Hecho", undo: "Deshacer", skip: "Saltar",
	edit: "Editar pasos", del: "Eliminar roadmap", newRoadmap: "Nuevo roadmap",
	progress: (d, n) => `${d} de ${n} hechos`,
	auto: "Cada nueva sesión Teach toma el siguiente paso automáticamente",
	armed: (n, t) => `El paso ${n} "${t}" está listo: abre una nueva sesión Teach y envía cualquier mensaje. El objetivo del paso irá delante.`,
	armedHere: (n, t) => `El paso ${n} "${t}" se vinculará a esta sesión: tu próximo mensaje empieza con el objetivo del paso.`,
	disarm: "Cancelar", confirmDel: "¿Eliminar este roadmap? Las sesiones se quedan; solo se va la lista de pasos.",
	empty: "Aún no hay roadmap. Pega abajo una lista de pasos.", allDone: "Todos los pasos están hechos.",
	attachTitle: "Paso vinculado", alreadyLinked: "Esta sesión ya está vinculada a un paso del roadmap.", noRoadmap: "Importa primero un roadmap.",
	sessions: (n) => `sesiones: ${n}`,
	limits: "Límite de la API de plugins: un plugin no puede crear una sesión por sí mismo. \"Empezar\" prepara el paso; tú abres la sesión.",
};
DICT.de = { ...DICT.en,
	open: "Roadmap öffnen", attach: "Roadmap: nächsten Schritt nehmen",
	importTitle: "Neue Roadmap", name: "Name", namePh: "z. B. Cloud Computing",
	text: "Roadmap: nummerierte Liste, \"- \"-Punkte oder ##-Überschriften",
	textPh: "1. Schritt — Ziel des Schritts\n   - Thema; Thema; Thema\n2. Nächster Schritt — Ziel",
	parse: "Einlesen", example: "Beispiel einfügen (Cloud Computing)", file: "Datei oder Bild laden",
	formatHelp: "Versteht Listen und Überschriften jeder Tiefe, Tabellen (Markdown, Excel, CSV), Inhaltsverzeichnisse von Büchern und den Export dieses Plugins. Schrittzeile: \"Titel — Ziel\"; \"Ziel: …\" setzt das Ziel; \"a; b; c\" sind Themen. Für alles andere: \"Mit KI einlesen\".",
	url: "Link", urlPh: "roadmap.sh/linux, eine Kursseite, eine .md auf GitHub", urlGo: "Über Link laden", urlNote: "Die Anfrage geht erst beim Klick an diese Website.",
	target: "Ziel-Roadmap", targetNew: "Neue Roadmap", targetUpdate: (n) => `"${n}" aktualisieren (Fortschritt bleibt)`,
	aiParse: "Mit KI einlesen", aiParsing: "Das Modell liest das Material… meist 20–60 Sekunden.", aiParseFailed: (m) => `Einlesen fehlgeschlagen: ${m}`,
	noStepsAi: "Der normale Parser hat keine Schritte gefunden. Drücke \"Mit KI einlesen\": das Modell findet Schritte in jedem Text oder Bild.",
	aiEmpty: "Das Modell hat im Material keinen Lernpfad gefunden.",
	levelLabel: "Was ist ein Schritt", levelSections: (n) => `Abschnitt (${n})`, levelSub: (n) => `Unterthema (${n})`,
	mergeNote: (k, n, d, p) => `Aktualisierung: Fortschritt bei ${k} Schritten erhalten, ${n} neue Schritte, ${d} Schritte ohne Fortschritt entfallen${p ? `; ${p} Schritte mit Fortschritt bleiben, obwohl die neue Version sie nicht hat` : ""}.`,
	matchBadge: { "kept-progress": "Fortschritt erhalten", kept: "vorhanden", new: "neu", preserved: "aus alter Version" },
	export: "Exportieren", exportCopy: "Als Markdown kopieren", exportMd: ".md herunterladen", exportJson: ".json herunterladen", exported: "In die Zwischenablage kopiert.",
	imageTooBig: "Das Bild ist größer als 8 MB.",
	uiLang: "Sprache der Oberfläche",
	matToggle: "Materialien zu den Schritten von roadmap.sh holen (Themenbeschreibung und Links zu Kursen, Artikeln, Videos)", matStatus: (d, n) => `roadmap.sh-Materialien: ${d} von ${n}`, matRetry: "Erneut laden", matCount: (n) => `Materialien: ${n}`, weak: "Schwachstellen", weakClear: "Entfernen",
	projToggle: (n) => `roadmap.sh-Projekte hinzufügen (${n})`, projectsError: (m) => `Die Projekte konnten nicht geladen werden: ${m}`, projectBadge: (d) => d ? `Projekt · ${d}` : "Projekt",
	projRepo: (u) => `Repository: ${u}`, projCheck: (ok, n, t) => ok === n ? `✓ Prüfung bestanden: ${ok} von ${n}${t ? ` · ${t}` : ""}` : `✗ Prüfung nicht bestanden: ${ok} von ${n}, ${n - ok} zu beheben${t ? ` · ${t}` : ""}`, projStatus: (d, n) => `Anforderungen der roadmap.sh-Projekte: ${d} von ${n}`,
	lessonLang: "Unterrichtssprache", langHint: "Schritt-Prompts und Lektionen nutzen diese Sprache. Standard: die Sprache der Roadmap selbst.",
	translate: (l) => `Die Roadmap ist in einer anderen Sprache: "Mit KI prüfen" übersetzt die Schritte in die Sprache: ${l}.`,
	langs: { ru: "Russisch", en: "Englisch", pt: "Portugiesisch (BR)", es: "Spanisch", de: "Deutsch", fr: "Französisch" },
	ai: "Mit KI prüfen", aiHelp: "Das Modell passt die Roadmap an LearnHarness an: ein Schritt = eine Teach-Sitzung, überprüfbare Ziele, Reihenfolge nach Voraussetzungen. Nichts wird gespeichert, bis du Übernehmen drückst.",
	wishes: "Wünsche", wishesPh: "z. B. Theorie von null, keine Serverpraxis", minutes: "Minuten pro Sitzung", model: "Modell",
	aiRunning: "Das Modell prüft die Roadmap… meist 30–90 Sekunden. Du kannst diese Ansicht verlassen; das Ergebnis wartet.", aiCancel: "Stopp",
	aiFailed: (m) => `Die Prüfung ist fehlgeschlagen: ${m}`, proposal: (n, m) => `KI-Vorschlag: ${n} Schritte (vorher ${m})`, why: "Was sich geändert hat und warum",
	accept: "Übernehmen", reject: "Verwerfen", fromN: (l) => `aus ${l}`,
	changes: { kept: "unverändert", edited: "Ziel geschärft", split: "geteilt", merged: "zusammengelegt", moved: "verschoben", added: "hinzugefügt" },
	slots: { strong: "Stark", cheap: "Günstig" },
	preview: "Schritte prüfen", stepTitle: "Schritt", goal: "Ziel des Schritts", topics: "Themen (mit ; getrennt)",
	up: "Hoch", down: "Runter", remove: "Entfernen", add: "Schritt hinzufügen", save: "Roadmap speichern", cancel: "Abbrechen",
	noSteps: "Keine Schritte gefunden. Nutze eine nummerierte Liste, \"- \"-Punkte oder ##-Überschriften.",
	copy: "Prompt kopieren", copied: "Kopiert ✓", copyTitle: "Schritt-Prompt", copyManual: "Die Zwischenablage ist nicht erreichbar. Markiere den Text und kopiere ihn von Hand:",
	start: "Starten", startAgain: "Neue Sitzung", openSession: "Sitzung öffnen", done: "Erledigt", undo: "Rückgängig", skip: "Überspringen",
	edit: "Schritte bearbeiten", del: "Roadmap löschen", newRoadmap: "Neue Roadmap",
	progress: (d, n) => `${d} von ${n} erledigt`,
	auto: "Jede neue Teach-Sitzung nimmt automatisch den nächsten Schritt",
	armed: (n, t) => `Schritt ${n} "${t}" ist bereit: öffne eine neue Teach-Sitzung und sende eine beliebige Nachricht. Das Ziel des Schritts kommt davor.`,
	armedHere: (n, t) => `Schritt ${n} "${t}" wird mit dieser Sitzung verknüpft: deine nächste Nachricht beginnt mit dem Ziel des Schritts.`,
	disarm: "Abbrechen", confirmDel: "Diese Roadmap löschen? Die Sitzungen bleiben; nur die Schrittliste wird entfernt.",
	empty: "Noch keine Roadmap. Füge unten eine Liste von Schritten ein.", allDone: "Alle Schritte sind erledigt.",
	attachTitle: "Schritt verknüpft", alreadyLinked: "Diese Sitzung ist bereits mit einem Roadmap-Schritt verknüpft.", noRoadmap: "Importiere zuerst eine Roadmap.",
	sessions: (n) => `Sitzungen: ${n}`,
	limits: "Grenze der Plugin-API: ein Plugin kann keine Sitzung selbst anlegen. \"Starten\" bereitet den Schritt vor; die Sitzung öffnest du.",
};
DICT.fr = { ...DICT.en,
	open: "Ouvrir la Roadmap", attach: "Roadmap : prendre l'étape suivante",
	importTitle: "Nouvelle roadmap", name: "Nom", namePh: "p. ex. Cloud Computing",
	text: "Roadmap : liste numérotée, éléments \"- \" ou titres ##",
	textPh: "1. Étape — objectif de l'étape\n   - thème ; thème ; thème\n2. Étape suivante — objectif",
	parse: "Analyser", example: "Insérer un exemple (Cloud Computing)", file: "Charger un fichier ou une image",
	formatHelp: "Comprend les listes et titres à tout niveau, les tableaux (Markdown, Excel, CSV), les tables des matières de livres et l'export de ce plugin. Ligne d'étape : \"Titre — objectif\" ; \"Objectif : …\" fixe l'objectif ; \"a; b; c\" sont des thèmes. Pour le reste : \"Analyser avec l'IA\".",
	url: "Lien", urlPh: "roadmap.sh/linux, une page de cours, un .md sur GitHub", urlGo: "Charger depuis le lien", urlNote: "La requête part vers ce site seulement quand vous cliquez.",
	target: "Destination", targetNew: "Nouvelle roadmap", targetUpdate: (n) => `Mettre à jour « ${n} » (la progression est conservée)`,
	aiParse: "Analyser avec l'IA", aiParsing: "Le modèle lit le contenu… en général 20 à 60 secondes.", aiParseFailed: (m) => `L'analyse a échoué : ${m}`,
	noStepsAi: "L'analyse simple n'a trouvé aucune étape. Cliquez sur « Analyser avec l'IA » : le modèle trouve des étapes dans n'importe quel texte ou image.",
	aiEmpty: "Le modèle n'a trouvé aucun parcours d'apprentissage dans le contenu.",
	levelLabel: "Qu'est-ce qu'une étape", levelSections: (n) => `Section (${n})`, levelSub: (n) => `Sous-thème (${n})`,
	mergeNote: (k, n, d, p) => `Mise à jour : progression conservée sur ${k} étapes, ${n} nouvelles étapes, ${d} étapes sans progression disparaissent${p ? ` ; ${p} étapes avec progression restent bien que la nouvelle version ne les ait pas` : ""}.`,
	matchBadge: { "kept-progress": "progression conservée", kept: "existante", new: "nouvelle", preserved: "de l'ancienne version" },
	export: "Exporter", exportCopy: "Copier en Markdown", exportMd: "Télécharger .md", exportJson: "Télécharger .json", exported: "Copié dans le presse-papiers.",
	imageTooBig: "L'image dépasse 8 Mo.",
	uiLang: "Langue de l'interface",
	matToggle: "Récupérer les ressources des étapes sur roadmap.sh (description du thème et liens vers cours, articles, vidéos)", matStatus: (d, n) => `Ressources roadmap.sh : ${d} sur ${n}`, matRetry: "Réessayer", matCount: (n) => `ressources : ${n}`, weak: "Points faibles", weakClear: "Retirer",
	projToggle: (n) => `Ajouter les projets de roadmap.sh (${n})`, projectsError: (m) => `Les projets n'ont pas pu être chargés : ${m}`, projectBadge: (d) => d ? `Projet · ${d}` : "Projet",
	projRepo: (u) => `Dépôt : ${u}`, projCheck: (ok, n, t) => ok === n ? `✓ Vérification réussie : ${ok} sur ${n}${t ? ` · ${t}` : ""}` : `✗ Vérification échouée : ${ok} sur ${n}, ${n - ok} à corriger${t ? ` · ${t}` : ""}`, projStatus: (d, n) => `Exigences des projets roadmap.sh : ${d} sur ${n}`,
	lessonLang: "Langue des cours", langHint: "Les prompts des étapes et les cours utilisent cette langue. Par défaut : la langue de la roadmap elle-même.",
	translate: (l) => `La roadmap est dans une autre langue : « Revoir avec l'IA » traduira les étapes dans la langue : ${l}.`,
	langs: { ru: "Russe", en: "Anglais", pt: "Portugais (BR)", es: "Espagnol", de: "Allemand", fr: "Français" },
	ai: "Revoir avec l'IA", aiHelp: "Le modèle adapte la roadmap à LearnHarness : une étape = une session Teach, des objectifs vérifiables, l'ordre des prérequis. Rien n'est enregistré avant que vous cliquiez sur Accepter.",
	wishes: "Souhaits", wishesPh: "p. ex. théorie depuis zéro, sans pratique sur serveur", minutes: "Minutes par session", model: "Modèle",
	aiRunning: "Le modèle revoit la roadmap… en général 30 à 90 secondes. Vous pouvez quitter cet écran ; le résultat attendra.", aiCancel: "Arrêter",
	aiFailed: (m) => `La revue a échoué : ${m}`, proposal: (n, m) => `Proposition de l'IA : ${n} étapes (avant ${m})`, why: "Ce qui a changé et pourquoi",
	accept: "Accepter", reject: "Refuser", fromN: (l) => `de ${l}`,
	changes: { kept: "inchangée", edited: "objectif précisé", split: "divisée", merged: "fusionnée", moved: "déplacée", added: "ajoutée" },
	slots: { strong: "Puissant", cheap: "Économique" },
	preview: "Vérifiez les étapes", stepTitle: "Étape", goal: "Objectif de l'étape", topics: "Thèmes (séparés par ;)",
	up: "Monter", down: "Descendre", remove: "Retirer", add: "Ajouter une étape", save: "Enregistrer la roadmap", cancel: "Annuler",
	noSteps: "Aucune étape trouvée. Utilisez une liste numérotée, des éléments \"- \" ou des titres ##.",
	copy: "Copier le prompt", copied: "Copié ✓", copyTitle: "Prompt de l'étape", copyManual: "Impossible d'écrire dans le presse-papiers. Sélectionnez le texte et copiez-le à la main :",
	start: "Commencer", startAgain: "Nouvelle session", openSession: "Ouvrir la session", done: "Fait", undo: "Annuler", skip: "Passer",
	edit: "Modifier les étapes", del: "Supprimer la roadmap", newRoadmap: "Nouvelle roadmap",
	progress: (d, n) => `${d} sur ${n} faites`,
	auto: "Chaque nouvelle session Teach prend automatiquement l'étape suivante",
	armed: (n, t) => `L'étape ${n} « ${t} » est prête : ouvrez une nouvelle session Teach et envoyez n'importe quel message. L'objectif de l'étape sera placé devant.`,
	armedHere: (n, t) => `L'étape ${n} « ${t} » sera liée à cette session : votre prochain message commence par l'objectif de l'étape.`,
	disarm: "Annuler", confirmDel: "Supprimer cette roadmap ? Les sessions restent ; seule la liste d'étapes disparaît.",
	empty: "Pas encore de roadmap. Collez une liste d'étapes ci-dessous.", allDone: "Toutes les étapes sont faites.",
	attachTitle: "Étape liée", alreadyLinked: "Cette session est déjà liée à une étape de la roadmap.", noRoadmap: "Importez d'abord une roadmap.",
	sessions: (n) => `sessions : ${n}`,
	limits: "Limite de l'API des plugins : un plugin ne peut pas créer une session lui-même. « Commencer » prépare l'étape ; c'est vous qui ouvrez la session.",
};
const UI_LANGS = ["ru", "en", "pt", "es", "de", "fr"];
const UI_NAMES = { ru: "Русский", en: "English", pt: "Português (BR)", es: "Español", de: "Deutsch", fr: "Français" };
const systemUiLang = () => { const code = (navigator.language || "en").slice(0, 2).toLowerCase(); return UI_LANGS.includes(code) ? code : "en"; };
let uiLang = systemUiLang();
let T = DICT[uiLang];
// Switch the UI language: null → follow the system language.
function setUi(code) { uiLang = UI_LANGS.includes(code) ? code : systemUiLang(); T = DICT[uiLang]; }

const EXAMPLE = `# Cloud Computing (roadmap.sh/cloud-computing)
1. Prerequisites check — Find what I already know of Linux, Bash, Git and networking; fill the gaps
   - Python; Linux; Shell / Bash; Version control; Networking basics; Cybersecurity basics
2. Basic terminology — Explain region/AZ, elasticity vs scalability, latency and SLA with everyday examples
   - Distributed systems; Cloud vs on-premises; Region, availability zone; Instance; Cluster; Workload; Multi-tenancy; Elasticity; Scalability; Provisioning; Latency & throughput; Endpoint; SLA
3. Cloud models — Pick IaaS/PaaS/SaaS/FaaS and a deployment model for a scenario and justify it
   - SaaS; PaaS; IaaS; FaaS; DaaS; Public, private, hybrid, multi-cloud; Hyperscalers vs regional clouds; Provider lock-in
4. Infra: data centers & VMs — Describe what physically happens when a VM starts
   - Network topology; Racks, pods & aisles; Power & cooling; Lights-out operations; Hypervisors; Live migration
5. Infra: containers, scaling — Choose VM vs container vs bare metal, and on-demand vs spot/reserved
   - Docker; VMs vs containers; Managed relational DBs; NoSQL; Bare metal cloud; Auto scaling; Spot & reserved instances
6. Networking: VPC — Sketch a VPC with public and private subnets and NAT
   - Virtual private cloud; Subnets & routing; NAT & IP management; VLANs & VXLAN; SDN; VPN & Direct Connect
7. Networking: traffic — Trace a request through DNS, CDN and load balancer to the app
   - DNS in the cloud; Load balancers; Firewalls & security groups; CDN & edge caching
8. Storage — Pick object, block or file storage for three cases
   - Object storage; Block storage; File storage; NAS and SAN; Storage classes & tiering; Archiving; Retention & compliance
9. Cloud-native — Compare serverless and microservices for a small app
   - Stateless functions; Event-driven architecture; Serverless trade-offs; Microservices communication; Service mesh; Edge computing
10. DevOps & automation — Describe the path from commit to production
   - Infrastructure as code; Terraform; Configuration management; CI/CD pipelines; Kubernetes; GitOps; Deployment strategies
11. Security & identity — Explain the shared responsibility model for IaaS vs SaaS
   - IAM; RBAC; Shared responsibility model; Zero trust; Encryption; Secrets management; Privacy & compliance
12. Cost management — Estimate a small monthly bill and cut it
   - Pricing models; FinOps; Resource optimization; Cost monitoring and budgets
`;

// ---- parsing ---------------------------------------------------------------------
// Every input becomes a tree: { title, goal, topics[], children[] }. flatten() then
// turns it into steps at the level the learner picks: a section per step, or a
// subtopic per step.
const cleanInline = (s) => s.replace(/\*\*|__|`/g, "").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/\s+/g, " ").trim();
// Same rule as the backend: Cyrillic letters → ru, otherwise en.
export function detectLanguage(steps) {
	const text = steps.map((s) => `${s.title} ${s.goal || ""} ${(s.topics || []).join(" ")}`).join(" ");
	const cyr = (text.match(/[а-яё]/gi) || []).length;
	const lat = (text.match(/[a-z]/gi) || []).length;
	return cyr > lat * 0.3 ? "ru" : "en";
}
const splitTopics = (s) => cleanInline(s).split(/\s*;\s*/).map((x) => x.trim()).filter(Boolean);
const node = (title, goal = "", topics = []) => ({ title, goal, topics, children: [] });

function titled(text) {
	const clean = cleanInline(text);
	// Only dashes surrounded by spaces split title from goal: "Infra: VMs" keeps its colon.
	const m = clean.match(/^(.+?)\s+[—–-]\s+(.+)$/);
	return m ? node(m[1].trim(), m[2].trim()) : node(clean);
}

function markerOf(line) {
	let m;
	if ((m = line.match(/^(#{1,6})\s+(.+)/))) return { kind: "heading", level: m[1].length, rest: m[2] };
	if ((m = line.match(/^(?:step|шаг)\s*\d+\s*[.:)\-—]?\s+(.+)/i))) return { kind: "step", rest: m[1] };
	if ((m = line.match(/^\d+(?:\.\d+)*[.)]?\s+(.+)/)) && /^\d+(?:\.\d+)*[.)]\s|^\d+\.\d/.test(line)) return { kind: "number", rest: m[1] };
	if ((m = line.match(/^[-*+•]\s+(?:\[[ xX]\]\s+)?(.+)/))) return { kind: "bullet", rest: m[1] };
	return null;
}

// Markdown outline: headings, numbered/bulleted lists at any depth.
function parseOutline(text) {
	let name = "";
	const roots = [];
	const stack = []; // { node, kind, indent, level }
	const top = () => stack[stack.length - 1];
	const attach = (n) => { if (stack.length) top().node.children.push(n); else roots.push(n); };
	for (const raw of text.replace(/\r/g, "").split("\n")) {
		if (!raw.trim()) continue;
		const indent = raw.match(/^[ \t]*/)[0].replace(/\t/g, "    ").length;
		const line = raw.trim();
		const marker = markerOf(line);
		let m;
		if (marker && marker.kind === "heading") {
			if (marker.level === 1 && !roots.length && !name) { name = cleanInline(marker.rest); continue; }
			while (stack.length && (top().kind !== "heading" || top().level >= marker.level)) stack.pop();
			const n = titled(marker.rest);
			attach(n);
			stack.push({ node: n, kind: "heading", level: marker.level, indent });
			continue;
		}
		const body = marker ? marker.rest : line;
		// Goal/topics lines and "a; b; c" lists describe the item above, they are not items.
		if (stack.length && (m = body.match(/^(?:goal|objective|цель|objetivo|meta|ziel|lernziel|objectif|but)\s*[:—–-]\s*(.+)/i))) { top().node.goal = cleanInline(m[1]); continue; }
		if (stack.length && (m = body.match(/^(?:topics|covers|темы|temas|tópicos|themen|inhalte|thèmes|sujets)\s*[:—–-]\s*(.+)/i))) { top().node.topics.push(...splitTopics(m[1])); continue; }
		if (marker) {
			if (stack.length && body.includes(";") && !/\s[—–-]\s/.test(body)) {
				// Topic list of the nearest item that is less indented.
				while (stack.length > 1 && top().kind !== "heading" && top().indent >= indent && top().kind === marker.kind) stack.pop();
				top().node.topics.push(...splitTopics(body));
				continue;
			}
			// Pop siblings and deeper items. A different marker kind at the same indent
			// ("1. Step" then "- detail") nests instead of starting a sibling.
			while (stack.length && top().kind !== "heading" && (top().indent > indent || (top().indent === indent && top().kind === marker.kind))) stack.pop();
			const n = titled(marker.rest);
			attach(n);
			stack.push({ node: n, kind: marker.kind, indent });
			continue;
		}
		if (!stack.length) { if (!name && !roots.length) name = cleanInline(line); continue; }
		const n = top().node;
		if (!n.goal) n.goal = cleanInline(line);
		else if (indent >= 2) n.topics.push(...splitTopics(line));
		else n.goal = `${n.goal} ${cleanInline(line)}`;
	}
	return { name, roots };
}

// Tables: markdown pipes, TSV (pasted from a spreadsheet) or CSV with a header.
function splitCsv(line, sep) {
	const out = []; let cur = ""; let q = false;
	for (let i = 0; i < line.length; i++) {
		const c = line[i];
		if (q) { if (c === "\"" && line[i + 1] === "\"") { cur += "\""; i++; } else if (c === "\"") q = false; else cur += c; }
		else if (c === "\"" && !cur.trim()) q = true;
		else if (c === sep) { out.push(cur); cur = ""; }
		else cur += c;
	}
	out.push(cur);
	return out.map((x) => x.trim());
}
const H_TITLE = /^(title|name|step|session|lesson|module|topic|unit|шаг|название|тема|урок|модуль|сессия|раздел|título|titulo|nome|nombre|passo|paso|aula|lección|leccion|lição|licao|módulo|tema|titel|schritt|lektion|thema|einheit|titre|nom|étape|etape|leçon|lecon|thème|theme)$/i;
const H_GOAL = /^(goal|goals|objective|objectives|outcome|outcomes|session goal|step goal|цель|цели|цель шага|результат|objetivo|objetivos|meta|metas|ziel|ziele|lernziel|lernziele|objectif|objectifs|but)$/i;
const H_TOPICS = /^(topics|subtopics|covers|content|contents|details|темы|подтемы|содержание|temas|subtemas|tópicos|conteúdo|contenido|themen|unterthemen|inhalt|inhalte|thèmes|sous-thèmes|contenu)$/i;
const H_NUM = /^(#|№|n|no\.?|nr\.?|n\.?º|núm\.?|номер|step #|order|ordem|orden|ordre)$/i;
function tableRows(text) {
	const lines = text.replace(/\r/g, "").split("\n").map((l) => l.trim()).filter(Boolean);
	if (lines.length >= 2 && lines.filter((l) => l.startsWith("|")).length >= lines.length * 0.8) {
		return lines.filter((l) => l.startsWith("|") && !/^\|[\s:|-]+\|?$/.test(l)).map((l) => l.replace(/^\||\|$/g, "").split("|").map((c) => cleanInline(c)));
	}
	if (lines.length >= 2 && lines.every((l) => l.includes("\t"))) return lines.map((l) => l.split("\t").map((c) => cleanInline(c)));
	const sep = lines[0] && (lines[0].split(";").length > lines[0].split(",").length ? ";" : ",");
	if (lines.length >= 2 && sep) {
		const head = splitCsv(lines[0], sep);
		if (head.length >= 2 && head.some((h) => H_TITLE.test(h)) && lines.slice(1).every((l) => splitCsv(l, sep).length >= 2)) return lines.map((l) => splitCsv(l, sep));
	}
	return null;
}
function parseTable(rows) {
	let head = rows[0];
	let col = { title: head.findIndex((h) => H_TITLE.test(h)), goal: head.findIndex((h) => H_GOAL.test(h)), topics: head.findIndex((h) => H_TOPICS.test(h)) };
	let body = rows.slice(1);
	if (col.title < 0) {
		// No recognised header: guess. Skip numeric columns; then title, goal, topics.
		const hasHeader = head.every((h) => !/^\d+$/.test(h)) && body.some((r) => r.some((c) => /^\d+$/.test(c)));
		if (!hasHeader) body = rows;
		const width = Math.max(...body.map((r) => r.length));
		const text = [...Array(width).keys()].filter((i) => !body.every((r) => !r[i] || /^\d+[.)]?$/.test(r[i])) && !(hasHeader && H_NUM.test(head[i] || "")));
		col = { title: text[0] ?? 0, goal: text[1] ?? -1, topics: text[2] ?? -1 };
	}
	const roots = body.filter((r) => r[col.title]).map((r) => node(
		cleanInline(r[col.title]).replace(/^\d+\s*[.)·]\s*/, ""),
		col.goal >= 0 ? cleanInline(r[col.goal] || "") : "",
		col.topics >= 0 ? splitTopics((r[col.topics] || "").replace(/\s*[,·]\s*/g, "; ")) : [],
	));
	return { name: "", roots };
}

// A book's table of contents: "Chapter 3. Processes ........ 45", "3.1 Fork  47".
const TOC_LINE = /^(.*?\S)\s*(?:\.{2,}|…+|·{2,}|\s{2,}|\t)\s*[\divxlcIVXLC]{1,6}\s*$/;
const FRONT = /^(preface|foreword|contents|table of contents|index|bibliography|references|acknowledg|about the author|copyright|предисловие|введение от|оглавление|содержание|указатель|библиография|список литературы|об авторе|prefácio|prólogo|prologo|sumário|sumario|índice|indice|bibliografia|bibliografía|referências|referencias|agradecimentos|agradecimientos|sobre o autor|sobre el autor|vorwort|inhaltsverzeichnis|inhalt|literaturverzeichnis|danksagung|register|über den autor|préface|avant-propos|table des matières|sommaire|bibliographie|remerciements|à propos de l)/i;
function looksLikeToc(text) {
	const lines = text.split("\n").map((l) => l.trim()).filter(Boolean);
	// Numbered entries that end in a page number ("1.2 First steps 7") count too: PDF
	// extraction often leaves one space before the page.
	const hits = lines.filter((l) => TOC_LINE.test(l) || /^(chapter|глава|part|часть|capítulo|capitulo|parte|kapitel|teil|chapitre|partie)\s+[\dIVXLC]+/i.test(l) || /^\d+(\.\d+)+\.?\s+.*\D\s+\d{1,4}$/.test(l)).length;
	return lines.length >= 3 && hits >= Math.max(3, lines.length * 0.5);
}
function parseToc(text) {
	const roots = [];
	let chapter = null;
	for (const raw of text.replace(/\r/g, "").split("\n")) {
		let line = raw.trim();
		if (!line) continue;
		const m = line.match(TOC_LINE);
		if (m) line = m[1].replace(/[.…·\s]+$/, "");
		// Inside a contents page a lone trailing number is the page: "Глава 1. Введение 1".
		else line = line.replace(/^(.*\S)\s+\d{1,4}$/, "$1");
		let level = 0;
		let title = line;
		let k;
		if ((k = line.match(/^(?:chapter|глава|part|часть|раздел|section|lesson|урок|capítulo|capitulo|parte|seção|sección|aula|lección|kapitel|teil|abschnitt|lektion|chapitre|partie|leçon)\s+([\dIVXLC]+)[.:)\-—]?\s*(.*)$/i))) title = k[2] || line;
		else if ((k = line.match(/^(\d+(?:\.\d+)+)\.?\s+(.+)$/))) { level = k[1].split(".").length - 1; title = k[2]; }
		else if ((k = line.match(/^(\d+)[.)]?\s+(.+)$/))) title = k[2];
		title = cleanInline(title);
		if (!title || FRONT.test(title)) continue;
		if (level === 0 || !chapter) { chapter = node(title); roots.push(chapter); }
		else if (level === 1) chapter.children.push(node(title));
		else (chapter.children[chapter.children.length - 1] || chapter).topics.push(title);
	}
	return { name: "", roots };
}

// The plugin's own JSON export, or a bare array of steps.
function parseJson(text) {
	let data;
	try { data = JSON.parse(text); } catch { return null; }
	const steps = Array.isArray(data) ? data : data && Array.isArray(data.steps) ? data.steps : null;
	if (!steps) return null;
	const leaf = (s) => Object.assign(node(s.title, s.goal || "", Array.isArray(s.topics) ? s.topics.filter((t) => typeof t === "string") : []), stepRefs(s).length ? { refs: stepRefs(s) } : {}, projectOf(s));
	const source = data && typeof data.source === "string" ? data.source : "";
	const valid = steps.filter((s) => s && typeof s.title === "string");
	// Steps carrying "section" (exported at subtopic level) regroup under their sections.
	if (valid.some((s) => typeof s.section === "string" && s.section)) {
		const roots = [];
		for (const s of valid) {
			if (!s.section) { roots.push(leaf(s)); continue; }
			const last = roots[roots.length - 1];
			if (last && last._section === s.section) last.children.push(leaf(s));
			else { const r = node(s.section, "", []); r._section = s.section; r.children.push(leaf(s)); roots.push(r); }
		}
		return { name: (data && data.name) || "", language: data && data.language, roots, level: "subtopics", source };
	}
	return { name: (data && data.name) || "", language: data && data.language, roots: valid.map(leaf), source };
}

export function parseInput(text) {
	const trimmed = text.trim();
	if (!trimmed) return { kind: "empty", name: "", roots: [] };
	if (/^[[{]/.test(trimmed)) { const j = parseJson(trimmed); if (j) return { kind: "json", ...j }; }
	const rows = tableRows(trimmed);
	if (rows) return { kind: "table", ...parseTable(rows) };
	if (looksLikeToc(trimmed)) return { kind: "toc", ...parseToc(trimmed) };
	return { kind: "outline", ...parseOutline(trimmed) };
}

// Depth of the tree: 1 = flat list, 2+ = sections with subtopics that could be steps.
export const treeDepth = (roots) => roots.length ? 1 + Math.max(0, ...roots.map((r) => (r.children.length ? treeDepth(r.children) : 0))) : 0;
const allTitles = (n) => n.children.flatMap((c) => [c.title, ...c.topics, ...allTitles(c)]);

export function flatten(roots, level = "sections") {
	const asStep = (n) => ({ title: n.title, goal: n.goal || "", topics: [...n.topics, ...allTitles(n)], ...(stepRefs(n).length ? { refs: stepRefs(n) } : {}), ...projectOf(n) });
	if (level !== "subtopics") return roots.map(asStep);
	return roots.flatMap((r) => (r.children.length ? r.children.map((c) => {
		// The parent section stays visible next to the step (and in the brief).
		return { ...asStep(c), section: r.title };
	}) : [asStep(r)]));
}

// Legacy entry point (tests, older callers): sections as steps.
export function parseRoadmap(text) {
	const p = parseInput(text);
	return { name: p.name, steps: flatten(p.roots, "sections") };
}

// ---- updating an existing roadmap ---------------------------------------------------
const norm = (s) => s.toLowerCase().replace(/^\d+\s*[.)·]\s*/, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
function dice(a, b) {
	if (a === b) return 1;
	const grams = (s) => { const g = new Map(); for (let i = 0; i < s.length - 1; i++) { const k = s.slice(i, i + 2); g.set(k, (g.get(k) || 0) + 1); } return g; };
	const A = grams(a), B = grams(b); let hit = 0;
	for (const [k, n] of A) hit += Math.min(n, B.get(k) || 0);
	const total = Math.max(1, a.length - 1 + b.length - 1);
	return (2 * hit) / total;
}
// A project with a repository link or a check result counts as work the user did.
const hasProgress = (s) => s.status !== "todo" || (s.sessionIds && s.sessionIds.length) || s.summary || (isProject(s) && (s.project.repo || s.project.check));

// A step that stands for a roadmap.sh project rather than a topic.
export const isProject = (s) => s && s.kind === "project" && s.project && typeof s.project.id === "string";
// The project part that travels with a step (the repository check state stays local).
const projectOf = (s) => { if (!isProject(s)) return {}; const { check, error, retried, fetchedAt, ...project } = s.project; return { kind: "project", project }; };
// Turn an accepted AI proposal into draft steps. A step that is the same step (kept, edited or
// moved, one original) keeps its identity and progress; a project also keeps kind and project.
export function acceptReview(original, resultSteps) {
	const used = new Set();
	return resultSteps.map((s) => {
		const next = { title: s.title, goal: s.goal, topics: s.topics };
		// roadmap.sh topics of every original step this one comes from: the step
		// keeps its materials even after a split, merge or translation.
		const refs = [...new Set(s.from.flatMap((i) => stepRefs(original[i - 1])))].slice(0, 6);
		if (refs.length) next.refs = refs;
		const src = s.from.length === 1 && ["kept", "edited", "moved"].includes(s.change) ? original[s.from[0] - 1] : null;
		if (src && src.id && !used.has(src.id)) {
			used.add(src.id);
			Object.assign(next, { id: src.id, status: src.status, sessionIds: src.sessionIds, doneAt: src.doneAt, summary: src.summary, weak: src.weak, ...(src.materials ? { materials: src.materials } : {}) });
		}
		// A project stays a project even when the original has no id yet (a fresh import).
		if (src && isProject(src)) Object.assign(next, { kind: src.kind, project: src.project });
		return next;
	});
}
// roadmap.sh node ids of a step (older data kept a single "ref").
export const stepRefs = (s) => (!s ? [] : Array.isArray(s.refs) ? s.refs.filter((x) => typeof x === "string" && x) : typeof s.ref === "string" && s.ref ? [s.ref] : []);
// Match new steps to old ones by title; matched steps keep id/progress. Old steps
// with progress that the new version no longer has stay, after their old neighbour.
export function mergeSteps(oldSteps, newSteps) {
	const used = new Set();
	const merged = newSteps.map((s) => {
		// Projects match by their roadmap.sh id, never by title; topics never match a project.
		if (isProject(s)) {
			const o = oldSteps.find((x) => !used.has(x.id) && isProject(x) && x.project.id === s.project.id);
			if (!o) return { ...s, _match: "new" };
			used.add(o.id);
			// New title/description/tags/difficulty; repo, check, requirements and fetch state stay.
			const project = { ...s.project, ...o.project, difficulty: s.project.difficulty, tags: s.project.tags, description: s.project.description };
			return { ...s, id: o.id, status: o.status, sessionIds: o.sessionIds, doneAt: o.doneAt, summary: o.summary, weak: o.weak, project, _match: hasProgress(o) ? "kept-progress" : "kept" };
		}
		const key = norm(s.title);
		let best = null, score = 0;
		for (const o of oldSteps) {
			if (used.has(o.id) || isProject(o)) continue;
			const d = dice(key, norm(o.title));
			if (d > score) { best = o; score = d; }
		}
		if (best && score >= 0.75) {
			used.add(best.id);
			const keepMaterials = best.materials && stepRefs(s).join() === stepRefs(best).join();
			return { ...s, id: best.id, status: best.status, sessionIds: best.sessionIds, doneAt: best.doneAt, summary: best.summary, weak: best.weak, ...(keepMaterials ? { materials: best.materials } : {}), _match: hasProgress(best) ? "kept-progress" : "kept" };
		}
		return { ...s, _match: "new" };
	});
	const dropped = oldSteps.filter((o) => !used.has(o.id) && !hasProgress(o));
	const preserved = oldSteps.filter((o) => !used.has(o.id) && hasProgress(o));
	for (const o of preserved) {
		const i = oldSteps.indexOf(o);
		const prev = oldSteps.slice(0, i).reverse().find((p) => used.has(p.id));
		const at = prev ? merged.findIndex((m) => m.id === prev.id) + 1 : 0;
		merged.splice(at, 0, { ...o, _match: "preserved" });
	}
	return { steps: merged, dropped, preserved };
}

// ---- placing roadmap.sh projects among the topic steps --------------------------------
// A project step built from a project card of the roadmap.sh list.
export const projectStep = (p) => ({ title: p.title, goal: p.description || "", topics: [...(p.tags || [])], kind: "project", project: { id: p.id, difficulty: p.difficulty || "", tags: [...(p.tags || [])], description: p.description || "" } });
const STOP = new Set("the and for with your from into using basic simple write create build script tool project".split(" "));
const wordSet = (...parts) => new Set(parts.flat().join(" ").toLowerCase().match(/[\p{L}\p{N}]+/gu)?.filter((w) => w.length >= 3 && !STOP.has(w)).map((w) => w.slice(0, 5)) || []);
const DIFF = { beginner: 0, intermediate: 1, advanced: 2 };
const byDifficulty = (a, b) => ((DIFF[a.p.project.difficulty] ?? 3) - (DIFF[b.p.project.difficulty] ?? 3)) || a.i - b.i;

// Each project goes after the topic step it shares the most words with (ties → the later
// step); no shared word → the end. Projects under one topic, and the tail, run easy → hard.
export function placeProjects(steps, projects) {
	if (!projects.length) return [...steps];
	const after = new Map(), tail = [];
	projects.forEach((p, i) => {
		const pw = wordSet(p.title, p.goal, p.topics, p.project.tags || []);
		let at = -1, best = 0;
		steps.forEach((s, j) => {
			if (isProject(s)) return;
			let n = 0;
			for (const w of wordSet(s.title, s.topics)) if (pw.has(w)) n++;
			if (n > 0 && n >= best) { best = n; at = j; }
		});
		if (at < 0) tail.push({ p, i }); else after.set(at, [...(after.get(at) || []), { p, i }]);
	});
	const out = [];
	let pending = null; // projects waiting for the existing project steps after their anchor to pass
	const flush = () => { if (pending) { out.push(...pending.sort(byDifficulty).map((x) => x.p)); pending = null; } };
	steps.forEach((s, j) => {
		if (pending && !isProject(s)) flush();
		out.push(s);
		if (after.has(j)) pending = after.get(j);
	});
	flush();
	return [...out, ...tail.sort(byDifficulty).map((x) => x.p)];
}

// Updating a roadmap: projects it already has stay after the topic that preceded them
// (or at their old index); only projects new to it are placed by words.
export function placeForUpdate(targetSteps, newTopicSteps, projects) {
	const have = new Map(targetSteps.filter(isProject).map((s) => [s.project.id, s]));
	const base = [...newTopicSteps];
	for (const [i, o] of targetSteps.entries()) {
		if (!isProject(o)) continue;
		const p = projects.find((x) => x.project.id === o.project.id);
		if (!p) continue;
		const prev = targetSteps.slice(0, i).reverse().find((x) => !isProject(x));
		let anchor = -1, score = 0;
		if (prev) base.forEach((s, j) => { if (isProject(s)) return; const d = dice(norm(prev.title), norm(s.title)); if (d > score) { anchor = j; score = d; } });
		let at;
		if (anchor >= 0 && score >= 0.75) { at = anchor + 1; while (at < base.length && isProject(base[at])) at++; } else at = Math.min(i, base.length);
		base.splice(at, 0, p);
	}
	return placeProjects(base, projects.filter((p) => !have.has(p.project.id)));
}

// Merge a fresh import into an existing roadmap. When the projects page could not be loaded
// (projectsUnknown), the roadmap's own projects are kept as they are instead of being dropped.
export function mergeUpdate(targetSteps, topicSteps, projects, projectsUnknown) {
	return mergeSteps(targetSteps, placeForUpdate(targetSteps, topicSteps, projectsUnknown ? targetSteps.filter(isProject) : projects));
}

// ---- export -------------------------------------------------------------------------
export function toMarkdown(roadmap) {
	const lines = [`# ${roadmap.name}`];
	roadmap.steps.forEach((s, i) => {
		lines.push(`${i + 1}. ${s.title}${s.goal ? ` — ${s.goal}` : ""}`);
		if (s.topics.length) lines.push(`   - ${s.topics.join("; ")}`);
	});
	return lines.join("\n") + "\n";
}
export function toJson(roadmap) {
	return JSON.stringify({ format: "roadmap-import/1", name: roadmap.name, language: roadmap.language, source: roadmap.source || undefined, steps: roadmap.steps.map((s) => ({ title: s.title, goal: s.goal, topics: s.topics, ...(s.section ? { section: s.section } : {}), ...(stepRefs(s).length ? { refs: stepRefs(s) } : {}), ...projectOf(s) })) }, null, 2);
}

// ---- small DOM helpers -----------------------------------------------------------
const el = (tag, cls, text) => {
	const node = document.createElement(tag);
	if (cls) node.className = cls;
	if (text !== undefined) node.textContent = text;
	return node;
};

export function activate(ctx) {
	let state = null;
	let reviewModels = null; // [{slot, model}] from the host catalog
	// View state lives per window, not per mount: leaving the Roadmap view while the
	// AI review runs must not lose the draft or the result.
	let mode = null; // null → decided by state; "import" | "preview" | "queue"
	let draft = null; // { name, text, steps, roadmapId?, review?, wishes?, minutes?, slot? }
	const listeners = new Set();
	const refresh = async () => {
		state = await ctx.call("state");
		setUi(state.uiLanguage);
		for (const fn of listeners) fn();
		ctx.refreshActions();
		return state;
	};
	refresh().catch(() => {});
	ctx.cleanup(ctx.onNotification((n) => { if (n.topic === "changed") refresh().catch(() => {}); }));
	ctx.cleanup(ctx.onResync(() => refresh().catch(() => {})));

	const activeRoadmap = () => state && state.roadmaps.find((r) => r.id === state.activeRoadmapId);
	const linkedStep = (sessionId) => {
		for (const r of (state ? state.roadmaps : [])) {
			const i = r.steps.findIndex((s) => s.sessionIds.includes(sessionId));
			if (i >= 0) return { roadmap: r, step: r.steps[i], index: i };
		}
		return null;
	};
	const nextIndex = (r) => r.steps.findIndex((s) => s.status === "todo" || s.status === "active");

	function info(title, text) {
		ctx.ui.openDialog({ title, content: (c) => { c.append(el("p", "rmi-p", text)); } }, { signal: ctx.signal });
	}

	// ---- interceptor: prepend the brief to the opening message of a teaching session
	ctx.registerSubmissionInterceptor({
		id: "roadmap-brief",
		async intercept(input, context) {
			if (input.type !== "text" || context.sessionKind !== "teaching") return undefined;
			const opening = !context.messages.some((m) => m && m.role === "user");
			const prepared = await ctx.call("prepare", { sessionId: context.sessionId, opening, text: input.content.text });
			if (!prepared || context.signal.aborted) return undefined;
			context.onAccepted(() => {
				ctx.call("link", { roadmapId: prepared.roadmapId, stepId: prepared.stepId, sessionId: context.sessionId }).catch(() => {});
			});
			if (prepared.text === null) return undefined; // the learner pasted the prompt: link only
			const learner = input.content.text.trim();
			return { ...input, content: { ...input.content, text: learner ? `${prepared.text}\n\n---\n\n${learner}` : prepared.text } };
		},
	});

	// ---- view ----------------------------------------------------------------------
	ctx.registerView({
		id: "roadmap",
		name: T.view,
		mount(container, signal) {
			const root = el("div", "rmi");
			container.append(root);
			let renderCtl = null;

			// Host widgets are controlled: feed every accepted value back through update().
			const widget = (method, host, props) => {
				const key = method === "mountToggle" ? "checked" : "value";
				const handle = ctx.ui[method](host, { ...props, onChange: (v) => { handle.update({ [key]: v }); return props.onChange(v); } }, { signal: renderCtl.signal });
				return handle;
			};
			const button = (host, label, onClick, extra = {}) => ctx.ui.mountButton(host, { label, onClick, size: "sm", ...extra }, { signal: renderCtl.signal });
			const guard = async (fn) => {
				try { await fn(); } catch (error) { info(T.roadmap, String(error && error.message || error)); }
			};

			function render() {
				if (renderCtl) renderCtl.abort();
				renderCtl = new AbortController();
				root.replaceChildren();
				if (!state) { root.append(el("p", "rmi-muted", "…")); return; }
				// Interface language switcher, on every screen.
				const bar = el("div", "rmi-row rmi-langbar"); root.append(bar);
				bar.append(el("span", "rmi-grow"));
				const lb = el("div", "rmi-small"); bar.append(lb);
				widget("mountSelect", lb, { label: T.uiLang, value: uiLang, options: UI_LANGS.map((value) => ({ value, label: UI_NAMES[value] })), onChange: (v) => guard(async () => { setUi(v); render(); await ctx.call("setUiLanguage", { value: v }); }) });
				const current = mode || (activeRoadmap() ? "queue" : "import");
				if (current === "import") renderImport();
				else if (current === "preview") renderPreview();
				else renderQueue();
			}

			// Any parsed input → preview. Updating an existing roadmap merges by title.
			function toPreview(parsed) {
				draft.tree = parsed.roots;
				draft.source = parsed.source || "";
				draft.materials = draft.source.startsWith("roadmap.sh/");
				draft.projects = Array.isArray(parsed.projects) ? parsed.projects : [];
				draft.projectsError = parsed.projectsError || "";
				draft.withProjects = draft.projects.length > 0;
				draft.level = parsed.level || "sections";
				if (!draft.nameSet && parsed.name) draft.name = parsed.name;
				draft.language = parsed.language || null;
				applyLevel();
				if (!draft.language) draft.language = detectLanguage(draft.steps);
				mode = "preview"; render();
			}
			function applyLevel() {
				const topics = flatten(draft.tree, draft.level);
				const projects = draft.withProjects ? (draft.projects || []).map(projectStep) : [];
				const target = draft.target && state.roadmaps.find((r) => r.id === draft.target);
				if (target) {
					const merged = mergeUpdate(target.steps, topics, projects, Boolean(draft.projectsError) && !(draft.projects || []).length);
					draft.steps = merged.steps;
					draft.roadmapId = target.id;
					draft.mergeInfo = { dropped: merged.dropped.length, preserved: merged.preserved.length };
				} else { draft.steps = placeProjects(topics, projects); draft.mergeInfo = null; }
			}
			const treeFromAi = (result) => result.sections.map((s) => ({ title: s.title, goal: s.goal || "", topics: s.topics || [], children: (s.subsections || []).map((c) => ({ title: c.title, goal: c.goal || "", topics: c.topics || [], children: [] })) }));

			function renderImport() {
				if (!draft) draft = { name: "", text: "", url: "", steps: [] };
				root.append(el("h2", "rmi-h", T.importTitle));
				if (!state.roadmaps.length) root.append(el("p", "rmi-muted", T.empty));
				const top = el("div", "rmi-row"); root.append(top);
				const nameBox = el("div", "rmi-grow"); top.append(nameBox);
				widget("mountInput", nameBox, { label: T.name, value: draft.name, placeholder: T.namePh, onChange: (v) => { draft.name = v; draft.nameSet = !!v.trim(); } });
				if (state.roadmaps.length) {
					const tBox = el("div", "rmi-small"); top.append(tBox);
					widget("mountSelect", tBox, { label: T.target, value: draft.target || "", options: [{ value: "", label: T.targetNew }, ...state.roadmaps.map((r) => ({ value: r.id, label: T.targetUpdate(r.name) }))], onChange: (v) => { draft.target = v || null; } });
				}
				// 1. link
				const urlRow = el("div", "rmi-row"); root.append(urlRow);
				const uBox = el("div", "rmi-grow"); urlRow.append(uBox);
				widget("mountInput", uBox, { label: T.url, value: draft.url || "", placeholder: T.urlPh, onChange: (v) => { draft.url = v; } });
				const ub = el("span"); urlRow.append(ub);
				button(ub, T.urlGo, () => guard(async () => {
					let url = (draft.url || "").trim();
					if (!url) return;
					if (!/^https?:\/\//i.test(url)) url = `https://${url}`;
					const got = await ctx.call("fetchUrl", { url });
					if (got.kind === "tree") { if (!draft.nameSet && got.name) draft.name = got.name; toPreview({ name: got.name, roots: got.roots, source: got.source, projects: got.projects, projectsError: got.projectsError }); return; }
					draft.text = got.text; if (!draft.nameSet && got.name) draft.name = got.name;
					const p = parseInput(got.text);
					if (p.roots.length) toPreview(p); else { render(); info(T.roadmap, T.noStepsAi); }
				}), { variant: "outline" });
				root.append(el("p", "rmi-note", T.urlNote));
				// 2. text
				const textBox = el("div", "rmi-field"); root.append(textBox);
				const area = widget("mountTextarea", textBox, { label: T.text, value: draft.text, rows: 12, placeholder: T.textPh, onChange: (v) => { draft.text = v; } });
				root.append(el("p", "rmi-muted", T.formatHelp));
				const ex = draft.extract;
				if (ex && (ex.status === "running" || ex.status === "queued")) {
					const box = el("div", "rmi-armed"); root.append(box);
					box.append(el("span", "rmi-grow rmi-pulse", T.aiParsing));
					const x = el("span"); box.append(x);
					button(x, T.aiCancel, () => guard(async () => { await ctx.call("reviewCancel", { taskId: ex.taskId }); draft.extract = null; render(); }), { variant: "ghost" });
				} else if (ex && ex.error) root.append(el("p", "rmi-warn", T.aiParseFailed(ex.error.message || ex.status)));
				const row = el("div", "rmi-row"); root.append(row);
				const [b1, b2, b3, b4, b5, b6] = [0, 1, 2, 3, 4, 5].map(() => { const h = el("span"); row.append(h); return h; });
				button(b1, T.parse, () => {
					const p = parseInput(draft.text);
					if (!p.roots.length) { info(T.roadmap, T.noStepsAi); return; }
					toPreview(p);
				}, { variant: "default" });
				const startExtract = (payload) => guard(async () => {
					const { taskId } = await ctx.call("extractStart", { ...payload, slot: draft.slot || "strong" });
					draft.extract = { taskId, status: "running" };
					render();
				});
				button(b2, T.aiParse, () => { if (draft.text.trim()) startExtract({ text: draft.text }); }, { variant: "outline" });
				const models = reviewModels || [];
				if (models.length > 1) {
					if (!draft.slot) draft.slot = "strong";
					widget("mountSelect", b3, { label: T.model, value: draft.slot, options: models.map((m) => ({ value: m.slot, label: `${T.slots[m.slot]} · ${m.model}` })), onChange: (v) => { draft.slot = v; } });
				}
				button(b4, T.example, () => { draft.text = EXAMPLE; area.update({ value: EXAMPLE }); }, { variant: "ghost" });
				// Files: text formats are read locally, PDFs go through the host converter,
				// pictures go to the AI parser (Vision slot).
				const picker = el("input"); picker.type = "file"; picker.accept = ".md,.markdown,.txt,.pdf,.csv,.tsv,.json,image/png,image/jpeg,image/webp,image/gif"; picker.hidden = true;
				picker.addEventListener("change", () => guard(async () => {
					const f = picker.files && picker.files[0];
					picker.value = "";
					if (!f) return;
					if (!draft.nameSet && f.name.replace(/\.[^.]+$/, "")) draft.name = f.name.replace(/\.[^.]+$/, "");
					if (f.type.startsWith("image/")) {
						if (f.size > 8 * 1024 * 1024) { info(T.roadmap, T.imageTooBig); return; }
						const base64 = await new Promise((resolve, reject) => { const r = new FileReader(); r.onload = () => resolve(String(r.result).split(",")[1] || ""); r.onerror = () => reject(r.error); r.readAsDataURL(f); });
						const saved = await ctx.call("saveImage", { mime: f.type, base64 });
						startExtract(saved);
						return;
					}
					const text = /\.pdf$/i.test(f.name) ? (await ctx.documents.toMarkdown(f, { signal: renderCtl.signal })).markdown : await f.text();
					draft.text = text; area.update({ value: text });
				}));
				root.append(picker);
				button(b5, T.file, () => picker.click(), { variant: "ghost" });
				if (state.roadmaps.length) button(b6, T.cancel, () => { mode = null; draft = null; render(); }, { variant: "ghost" });
				root.append(el("p", "rmi-note", T.limits));
			}

			function renderPreview() {
				const rv = draft.review;
				if (rv && rv.status === "succeeded") { renderProposal(rv.result); return; }
				root.append(el("h2", "rmi-h", T.preview));
				const nameBox = el("div", "rmi-field"); root.append(nameBox);
				widget("mountInput", nameBox, { label: T.name, value: draft.name, placeholder: T.namePh, onChange: (v) => { draft.name = v; draft.nameSet = !!v.trim(); } });
				if (!draft.language) draft.language = detectLanguage(draft.steps);
				const langRow = el("div", "rmi-row"); root.append(langRow);
				const lBox = el("div", "rmi-small"); langRow.append(lBox);
				widget("mountSelect", lBox, { label: T.lessonLang, value: draft.language, options: Object.entries(T.langs).map(([value, label]) => ({ value, label })), onChange: (v) => { draft.language = v; render(); } });
				langRow.append(el("span", "rmi-muted rmi-grow", T.langHint));
				if (draft.language !== detectLanguage(draft.steps)) root.append(el("p", "rmi-note", T.translate(T.langs[draft.language])));
				if (draft.tree && treeDepth(draft.tree) >= 2) {
					const lv = el("div", "rmi-row"); root.append(lv);
					lv.append(el("span", "rmi-muted", T.levelLabel));
					const seg = el("div"); lv.append(seg);
					widget("mountSegmentedControl", seg, { label: T.levelLabel, value: draft.level, options: [{ value: "sections", label: T.levelSections(flatten(draft.tree, "sections").length) }, { value: "subtopics", label: T.levelSub(flatten(draft.tree, "subtopics").length) }], onChange: (v) => { draft.level = v; applyLevel(); render(); } });
				}
				if (draft.mergeInfo) {
					const kept = draft.steps.filter((x) => x._match === "kept-progress").length;
					const fresh = draft.steps.filter((x) => x._match === "new").length;
					root.append(el("p", "rmi-note", T.mergeNote(kept, fresh, draft.mergeInfo.dropped, draft.mergeInfo.preserved)));
				}
				if ((draft.source || "").startsWith("roadmap.sh/")) {
					const mt = el("div", "rmi-row"); root.append(mt);
					const tgl = el("span"); mt.append(tgl, el("span", "rmi-muted", T.matToggle));
					widget("mountToggle", tgl, { label: T.matToggle, checked: Boolean(draft.materials), onChange: (v) => { draft.materials = v; } });
				}
				if (draft.projects && draft.projects.length) {
					const pt = el("div", "rmi-row"); root.append(pt);
					const ptg = el("span"); pt.append(ptg, el("span", "rmi-muted", T.projToggle(draft.projects.length)));
					widget("mountToggle", ptg, { label: T.projToggle(draft.projects.length), checked: Boolean(draft.withProjects), onChange: (v) => { draft.withProjects = v; applyLevel(); render(); } });
				}
				if (draft.projectsError) root.append(el("p", "rmi-muted", T.projectsError(draft.projectsError)));
				renderAiPanel();
				const list = el("ol", "rmi-edit"); root.append(list);
				draft.steps.forEach((step, i) => {
					const li = el("li", "rmi-edit-item"); list.append(li);
					const head = el("div", "rmi-row"); li.append(head);
					head.append(el("span", "rmi-num", String(i + 1).padStart(2, "0")));
					const t = el("div", "rmi-grow"); head.append(t);
					if (step.section) t.append(el("div", "rmi-topics", step.section));
					widget("mountInput", t, { label: `${T.stepTitle} ${i + 1}`, value: step.title, onChange: (v) => { step.title = v; } });
					if (step._match && draft.mergeInfo) {
						const bd = el("span"); head.append(bd);
						const color = { "kept-progress": "#16a34a", new: "#2563eb", preserved: "#d97706" }[step._match];
						ctx.ui.mountBadge(bd, { text: T.matchBadge[step._match], ...(color ? { color } : {}) }, { signal: renderCtl.signal });
					}
					if (isProject(step)) {
						const pb = el("span"); head.append(pb);
						ctx.ui.mountBadge(pb, { text: T.projectBadge(step.project.difficulty) }, { signal: renderCtl.signal });
					}
					const tools = el("div", "rmi-row"); head.append(tools);
					const u = el("span"), d = el("span"), x = el("span"); tools.append(u, d, x);
					const move = (dir) => { const j = i + dir; [draft.steps[i], draft.steps[j]] = [draft.steps[j], draft.steps[i]]; render(); };
					button(u, T.up, () => move(-1), { variant: "ghost", disabled: i === 0 });
					button(d, T.down, () => move(1), { variant: "ghost", disabled: i === draft.steps.length - 1 });
					button(x, T.remove, () => { draft.steps.splice(i, 1); render(); }, { variant: "ghost" });
					if (isProject(step)) { if (step.goal) li.append(el("div", "rmi-topics", step.goal)); return; }
					const g = el("div", "rmi-field"); li.append(g);
					widget("mountTextarea", g, { label: T.goal, value: step.goal, rows: 2, onChange: (v) => { step.goal = v; } });
					const tp = el("div", "rmi-field"); li.append(tp);
					widget("mountInput", tp, { label: T.topics, value: step.topics.join("; "), onChange: (v) => { step.topics = splitTopics(v); } });
				});
				const row = el("div", "rmi-row"); root.append(row);
				const a = el("span"), s = el("span"), c = el("span"); row.append(a, s, c);
				button(a, T.add, () => { draft.steps.push({ title: "", goal: "", topics: [] }); render(); }, { variant: "outline" });
				button(s, T.save, () => guard(async () => {
					const steps = draft.steps.filter((x) => x.title.trim());
					if (!steps.length) { info(T.roadmap, T.noSteps); return; }
					const source = draft.source || undefined;
					let roadmapId = draft.roadmapId;
					if (roadmapId) await ctx.call("update", { roadmapId, name: draft.name, steps, language: draft.language, ...(source ? { source } : {}) });
					else roadmapId = (await ctx.call("create", { name: draft.name || T.roadmap, steps, language: draft.language, source: draft.source || "" })).roadmapId;
					if (draft.materials && roadmapId) ctx.call("materialsFetch", { roadmapId }).catch(() => {});
					if (roadmapId && steps.some(isProject)) ctx.call("projectsFetch", { roadmapId }).catch(() => {});
					draft = null; mode = null; await refresh();
				}), { variant: "default" });
				button(c, T.cancel, () => { mode = draft.roadmapId ? null : "import"; if (draft.roadmapId) draft = null; render(); }, { variant: "ghost" });
			}

			// ---- AI review -----------------------------------------------------------
			function renderAiPanel() {
				const box = el("div", "rmi-ai"); root.append(box);
				box.append(el("div", "rmi-title", T.ai), el("p", "rmi-muted", T.aiHelp));
				const rv = draft.review;
				if (rv && (rv.status === "queued" || rv.status === "running")) {
					const row = el("div", "rmi-row"); box.append(row);
					row.append(el("span", "rmi-grow rmi-pulse", T.aiRunning));
					const x = el("span"); row.append(x);
					button(x, T.aiCancel, () => guard(async () => { await ctx.call("reviewCancel", { taskId: rv.taskId }); draft.review = null; render(); }), { variant: "ghost" });
					return;
				}
				if (rv && rv.error) box.append(el("p", "rmi-warn", T.aiFailed(rv.error.message || rv.status)));
				if (draft.wishes === undefined) { draft.wishes = ""; draft.minutes = "25"; draft.slot = "strong"; }
				const w = el("div", "rmi-field"); box.append(w);
				widget("mountTextarea", w, { label: T.wishes, value: draft.wishes, rows: 2, placeholder: T.wishesPh, onChange: (v) => { draft.wishes = v; } });
				const row = el("div", "rmi-row"); box.append(row);
				const mBox = el("div", "rmi-small"); row.append(mBox);
				widget("mountInput", mBox, { label: T.minutes, type: "number", min: 10, max: 90, step: 5, value: draft.minutes, onChange: (v) => { draft.minutes = v; } });
				const sBox = el("div", "rmi-small"); row.append(sBox);
				const models = reviewModels || [];
				if (models.length) {
					if (!models.some((m) => m.slot === draft.slot)) draft.slot = models[0].slot;
					widget("mountSelect", sBox, { label: T.model, value: draft.slot, options: models.map((m) => ({ value: m.slot, label: `${T.slots[m.slot]} · ${m.model}` })), onChange: (v) => { draft.slot = v; } });
				}
				const go = el("span"); row.append(go);
				button(go, T.ai, () => guard(async () => {
					const steps = draft.steps.filter((x) => x.title.trim());
					if (!steps.length) { info(T.roadmap, T.noSteps); return; }
					const { taskId } = await ctx.call("reviewStart", { name: draft.name, steps, wishes: draft.wishes, minutes: draft.minutes, slot: draft.slot, language: draft.language });
					draft.review = { taskId, status: "running", original: structuredClone(steps) };
					render();
				}), { variant: "default" });
			}

			function renderProposal(result) {
				const original = draft.review.original;
				root.append(el("h2", "rmi-h", T.proposal(result.steps.length, original.length)));
				if (result.notes.length) {
					const notes = el("div", "rmi-ai"); root.append(notes);
					notes.append(el("div", "rmi-title", T.why));
					const ul = el("ul", "rmi-notes"); notes.append(ul);
					for (const n of result.notes) ul.append(el("li", "", n));
				}
				const list = el("ol", "rmi-queue"); root.append(list);
				result.steps.forEach((s, i) => {
					const li = el("li", `rmi-step rmi-ch-${s.change}`); list.append(li);
					li.append(el("span", "rmi-num", String(i + 1).padStart(2, "0")));
					const body = el("div", "rmi-grow"); li.append(body);
					const head = el("div", "rmi-row"); body.append(head);
					head.append(el("span", "rmi-title", s.title));
					const badge = el("span"); head.append(badge);
					const from = s.from.length ? ` · ${T.fromN(s.from.join(", "))}` : "";
					const color = { edited: "#2563eb", split: "#9333ea", merged: "#9333ea", moved: "#d97706", added: "#16a34a" }[s.change];
					ctx.ui.mountBadge(badge, { text: `${T.changes[s.change] || s.change}${from}`, ...(color ? { color } : {}) }, { signal: renderCtl.signal });
					body.append(el("div", "rmi-goal", s.goal));
					if (s.topics.length) body.append(el("div", "rmi-topics", s.topics.join(" · ")));
				});
				const row = el("div", "rmi-row"); root.append(row);
				const a = el("span"), r = el("span"); row.append(a, r);
				button(a, T.accept, () => {
					draft.steps = acceptReview(original, result.steps);
					draft.review = null; render();
				}, { variant: "default" });
				button(r, T.reject, () => { draft.review = null; render(); }, { variant: "ghost" });
			}

			// One handler for both background tasks: the AI review and the AI parse.
			const onTaskOutcome = (outcome) => {
				if (!draft) return;
				if (draft.review && draft.review.taskId === outcome.id) { Object.assign(draft.review, outcome); render(); return; }
				if (draft.extract && draft.extract.taskId === outcome.id) {
					Object.assign(draft.extract, outcome);
					if (outcome.status === "succeeded") {
						const roots = treeFromAi(outcome.result);
						if (!roots.length) { draft.extract = null; render(); info(T.roadmap, T.aiEmpty); return; }
						draft.extract = null;
						if (!draft.nameSet && outcome.result.name) draft.name = outcome.result.name;
						toPreview({ name: outcome.result.name, roots });
						return;
					}
					render();
				}
			};
			const onReview = async (n) => {
				if (n.topic !== "review" || !draft) return;
				const mine = [draft.review, draft.extract].find((t) => t && t.taskId === n.data?.taskId);
				if (!mine) return;
				onTaskOutcome(await ctx.call("reviewGet", { taskId: mine.taskId }));
			};
			const stopReview = ctx.onNotification((n) => { onReview(n).catch(() => {}); });

			function renderQueue() {
				const r = activeRoadmap();
				const top = el("div", "rmi-row rmi-top"); root.append(top);
				if (state.roadmaps.length > 1) {
					const sel = el("div", "rmi-grow"); top.append(sel);
					ctx.ui.mountSelect(sel, {
						label: T.roadmap, value: r.id,
						options: state.roadmaps.map((x) => ({ value: x.id, label: x.name })),
						onChange: (v) => guard(() => ctx.call("select", { roadmapId: v })),
					}, { signal: renderCtl.signal });
				} else top.append(el("h2", "rmi-h rmi-grow", r.name));
				const e = el("span"), n = el("span"), xp = el("span"), del = el("span"); top.append(e, n, xp, del);
				button(xp, T.export, () => {
					const lang = r.language || detectLanguage(r.steps);
					const download = (name, text, type) => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); };
					const file = (r.name || "roadmap").replace(/[\\/:*?"<>|]+/g, "_");
					ctx.ui.openMenu(xp, { label: T.export, items: [
						{ key: "copy", label: T.exportCopy, onSelect: () => guard(async () => { await navigator.clipboard.writeText(toMarkdown(r)); info(T.export, T.exported); }) },
						{ key: "md", label: T.exportMd, onSelect: () => download(`${file}.md`, toMarkdown(r), "text/markdown") },
						{ key: "json", label: T.exportJson, onSelect: () => download(`${file}.json`, toJson({ ...r, language: lang }), "application/json") },
					] }, { signal: renderCtl.signal });
				}, { variant: "outline" });
				button(e, T.edit, () => { draft = { roadmapId: r.id, name: r.name, language: r.language || detectLanguage(r.steps), steps: structuredClone(r.steps) }; mode = "preview"; render(); }, { variant: "outline" });
				button(n, T.newRoadmap, () => { draft = null; mode = "import"; render(); }, { variant: "outline" });
				button(del, T.del, () => guard(async () => { if (window.confirm(T.confirmDel)) await ctx.call("delete", { roadmapId: r.id }); }), { variant: "ghost" });

				const done = r.steps.filter((s) => s.status === "done" || s.status === "skipped").length;
				const bar = el("div", "rmi-bar"); const fill = el("div", "rmi-fill"); fill.style.width = `${Math.round((done / r.steps.length) * 100)}%`; bar.append(fill);
				root.append(el("p", "rmi-muted", T.progress(done, r.steps.length)), bar);

				const langRow = el("div", "rmi-row"); root.append(langRow);
				const lBox = el("div", "rmi-small"); langRow.append(lBox);
				ctx.ui.mountSelect(lBox, { label: T.lessonLang, value: r.language || detectLanguage(r.steps), options: Object.entries(T.langs).map(([value, label]) => ({ value, label })), onChange: (v) => guard(() => ctx.call("update", { roadmapId: r.id, language: v })) }, { signal: renderCtl.signal });
				langRow.append(el("span", "rmi-muted rmi-grow", T.lessonLang));
				const autoRow = el("div", "rmi-row"); root.append(autoRow);
				const tg = el("span"); autoRow.append(tg, el("span", "rmi-muted", T.auto));
				widget("mountToggle", tg, { label: T.auto, checked: Boolean(state.autoNext), onChange: (v) => guard(() => ctx.call("setAutoNext", { value: v })) });

				const armed = state.armed && state.armed.roadmapId === r.id ? r.steps.findIndex((s) => s.id === state.armed.stepId) : -1;
				if (armed >= 0) {
					const box = el("div", "rmi-armed"); root.append(box);
					box.append(el("span", "rmi-grow", (state.armed.sessionId ? T.armedHere : T.armed)(armed + 1, r.steps[armed].title)));
					const x = el("span"); box.append(x);
					button(x, T.disarm, () => guard(() => ctx.call("disarm")), { variant: "ghost" });
				}
				if (nextIndex(r) < 0) root.append(el("p", "rmi-ok", T.allDone));

				const withRef = r.steps.filter((s) => stepRefs(s).length);
				if (withRef.length && (r.source || "").startsWith("roadmap.sh/")) {
					const got = withRef.filter((s) => s.materials && !s.materials.error).length;
					const failed = withRef.filter((s) => s.materials && s.materials.error).length;
					const fetched = withRef.filter((s) => s.materials).length;
					if (fetched) {
						const mr = el("div", "rmi-row"); root.append(mr);
						mr.append(el("span", `rmi-muted${fetched < withRef.length ? " rmi-pulse" : ""}`, T.matStatus(got, withRef.length)));
						if (failed && fetched === withRef.length) { const rb = el("span"); mr.append(rb); button(rb, T.matRetry, () => guard(() => ctx.call("materialsFetch", { roadmapId: r.id, retry: true })), { variant: "ghost" }); }
					}
				}
				const projects = r.steps.filter(isProject);
				if (projects.length) {
					const got = projects.filter((s) => s.project.requirements && !s.project.error).length;
					const failed = projects.filter((s) => s.project.error);
					const fetched = projects.filter((s) => s.project.requirements || s.project.error).length;
					if (fetched) {
						const pr = el("div", "rmi-row"); root.append(pr);
						pr.append(el("span", `rmi-muted${fetched < projects.length ? " rmi-pulse" : ""}`, T.projStatus(got, projects.length)));
						// The backend retries each failed project once; offer the button only while one is left.
						if (fetched === projects.length && failed.some((s) => !s.project.retried)) { const rb = el("span"); pr.append(rb); button(rb, T.matRetry, () => guard(() => ctx.call("projectsFetch", { roadmapId: r.id, retry: true })), { variant: "ghost" }); }
					}
				}
				const list = el("ol", "rmi-queue"); root.append(list);
				const next = nextIndex(r);
				r.steps.forEach((s, i) => {
					const li = el("li", `rmi-step rmi-${s.status}${i === next ? " rmi-next" : ""}${isProject(s) ? " rmi-project" : ""}`); list.append(li);
					const icon = { done: "✓", skipped: "–", active: "●", todo: "○" }[s.status];
					li.append(el("span", "rmi-icon", icon));
					const body = el("div", "rmi-grow"); li.append(body);
					const heading = `${String(i + 1).padStart(2, "0")} · ${s.title}`;
					if (isProject(s)) {
						const tr = el("div", "rmi-row"); body.append(tr);
						tr.append(el("span", "rmi-title", heading));
						const pb = el("span"); tr.append(pb);
						ctx.ui.mountBadge(pb, { text: T.projectBadge(s.project.difficulty) }, { signal: renderCtl.signal });
					} else body.append(el("div", "rmi-title", heading));
					const about = isProject(s) ? s.project.description || s.goal : s.goal;
					if (about) body.append(el("div", "rmi-goal", about));
					if (s.topics.length) body.append(el("div", "rmi-topics", s.topics.join(" · ")));
					if (s.summary) body.append(el("div", "rmi-summary", `✓ ${s.summary}`));
					if (isProject(s) && s.project.repo) body.append(el("div", "rmi-topics rmi-repo", T.projRepo(s.project.repo)));
					if (isProject(s) && s.project.check && s.project.check.items.length) {
						const c = s.project.check, good = c.items.filter((x) => x.ok).length, at = new Date(c.at);
						body.append(el("div", c.ok ? "rmi-summary" : "rmi-warn", T.projCheck(good, c.items.length, Number.isNaN(at.getTime()) ? "" : at.toLocaleString())));
					}
					if (s.materials && s.materials.resources && s.materials.resources.length) body.append(el("div", "rmi-topics", T.matCount(s.materials.resources.length)));
					if (s.weak && s.weak.length) {
						const wr = el("div", "rmi-row"); body.append(wr);
						wr.append(el("span", "rmi-warn rmi-grow", `${T.weak}: ${s.weak.join("; ")}`));
						const cb = el("span"); wr.append(cb);
						button(cb, T.weakClear, () => guard(() => ctx.call("clearWeak", { roadmapId: r.id, stepId: s.id })), { variant: "ghost" });
					}
					const actions = el("div", "rmi-row rmi-actions"); li.append(actions);
					const add = (label, fn, variant = "ghost") => { const h = el("span"); actions.append(h); button(h, label, () => guard(fn), { variant }); };
					if (s.status === "todo" || s.status === "active") {
						add(s.sessionIds.length ? T.startAgain : T.start, async () => {
							await ctx.call("arm", { roadmapId: r.id, stepId: s.id });
							ctx.app.openHome();
						}, i === next ? "default" : "outline");
					}
					{
						const h = el("span"); actions.append(h);
						const copyBtn = button(h, T.copy, () => guard(async () => {
							const { text } = await ctx.call("brief", { roadmapId: r.id, stepId: s.id });
							try {
								await navigator.clipboard.writeText(text);
								copyBtn.update({ label: T.copied });
								setTimeout(() => { if (!renderCtl.signal.aborted) copyBtn.update({ label: T.copy }); }, 2000);
							} catch {
								// Clipboard refused (no focus/permission): show the text to copy by hand.
								ctx.ui.openDialog({ title: T.copyTitle, content: (c, sig) => {
									c.append(el("p", "rmi-p", T.copyManual));
									const box = el("div", "rmi-field"); c.append(box);
									ctx.ui.mountTextarea(box, { label: T.copyTitle, value: text, rows: 10, readOnly: true, onChange: () => {} }, { signal: sig });
								} }, { signal: ctx.signal });
							}
						}), { variant: "ghost" });
					}
					if (s.sessionIds.length) add(`${T.openSession}${s.sessionIds.length > 1 ? ` (${T.sessions(s.sessionIds.length)})` : ""}`, () => ctx.app.openSession(s.sessionIds[s.sessionIds.length - 1]));
					if (s.status === "done" || s.status === "skipped") add(T.undo, () => ctx.call("setStatus", { roadmapId: r.id, stepId: s.id, status: s.sessionIds.length ? "active" : "todo" }));
					else {
						add(T.done, () => ctx.call("setStatus", { roadmapId: r.id, stepId: s.id, status: "done" }));
						add(T.skip, () => ctx.call("setStatus", { roadmapId: r.id, stepId: s.id, status: "skipped" }));
					}
				});
			}

			listeners.add(render);
			// Back on the view after leaving it: pick up a review that finished meanwhile.
			for (const t of draft ? [draft.review, draft.extract] : []) {
				if (!t || (t.status !== "running" && t.status !== "queued")) continue;
				ctx.call("reviewGet", { taskId: t.taskId }).then((o) => { if (o.status !== "running" && o.status !== "queued") onTaskOutcome(o); }).catch(() => {});
			}
			if (!reviewModels) ctx.call("reviewModels").then((m) => { reviewModels = m; render(); }).catch(() => { reviewModels = []; });
			render();
			return () => { stopReview(); listeners.delete(render); if (renderCtl) renderCtl.abort(); container.replaceChildren(); };
		},
	});

	// ---- entry points ----------------------------------------------------------------
	ctx.registerAction({ id: "open", name: T.open, run: () => ctx.app.openView("roadmap") });
	ctx.placeAction({ id: "open-sidebar", actionId: "open", location: "sidebar" });

	ctx.registerAction({
		id: "attach",
		name: T.attach,
		run: async (context) => {
			if (context.placement !== "top-bar" || context.surface !== "session") return;
			if (linkedStep(context.sessionId)) { info(T.attachTitle, T.alreadyLinked); return; }
			const r = activeRoadmap();
			if (!r) { info(T.attachTitle, T.noRoadmap); ctx.app.openView("roadmap"); return; }
			const i = nextIndex(r);
			if (i < 0) { info(T.attachTitle, T.allDone); return; }
			await ctx.call("arm", { roadmapId: r.id, stepId: r.steps[i].id, sessionId: context.sessionId });
			info(T.attachTitle, T.armedHere(i + 1, r.steps[i].title));
		},
	});
	ctx.placeAction({ id: "attach-top", actionId: "attach", location: "top-bar", sessions: ["teaching"] });
}
