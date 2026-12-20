<p align="center">
  <img src="assets/banner.png" alt="Roadmap import: um passo = uma sessão Teach" width="100%">
</p>

<p align="center">
  <b>v0.7.0</b> · MIT · LearnHarness 0.9.2+
  <br>
  <a href="README.md">English</a> · <a href="README.ru.md">Русский</a> · <b>Português</b> · <a href="README.es.md">Español</a> · <a href="README.de.md">Deutsch</a> · <a href="README.fr.md">Français</a>
</p>

Um plugin para o [LearnHarness](https://github.com/amosblomqvist/learnharness) que transforma
um roadmap grande em uma fila de passos pequenos, com objetivos verificáveis. Cada nova
sessão Teach começa pelo objetivo do próximo passo, e o professor marca o passo como feito
quando você o alcança.

```mermaid
flowchart LR
  A["link do roadmap.sh<br>lista · tabela · PDF<br>sumário · imagem"] --> B["Analisar<br>(ou Analisar com IA)"]
  B --> C["Conferir os passos<br>(+ Revisar com IA)"]
  C --> D["Fila<br>01 · 02 · 03 …"]
  D -->|Começar| E["Nova sessão Teach<br>recebe o objetivo do passo"]
  E -->|o professor verifica| F["Passo ✓<br>o próximo está pronto"]
  F --> D
```

## Recursos

| | |
|---|---|
| **Importa de qualquer lugar** | Um link do roadmap.sh, listas e títulos colados, tabelas (Markdown, Excel, CSV), o sumário de um livro, um PDF, ou qualquer texto ou imagem via IA |
| **Seção ou subtema** | Você escolhe o que é um passo: roadmap.sh/linux dá 16 seções ou 87 subtemas |
| **Revisar com IA** | Ajusta o roadmap a uma sessão Teach por passo: objetivos verificáveis, ordem de pré-requisitos, divide ou junta conforme a duração da sessão. Nenhum passo original se perde, e você aceita ou rejeita a proposta |
| **Uma sessão por passo** | Clique em Começar e abra uma sessão Teach: o objetivo, os temas e os passos concluídos vão na frente da sua primeira mensagem. No modo automático, cada nova sessão pega o próximo passo |
| **Ferramentas do professor** | O professor pode começar o próximo passo e, depois de verificar você, marca-o como feito com um resumo de uma linha |
| **Os pontos fracos seguem adiante** | Ao concluir um passo, o professor anota o que ficou inseguro. Os próximos passos começam com um aquecimento curto nesses pontos, e o professor os remove quando você os domina |
| **Materiais do passo** | Em importações do roadmap.sh, cada passo recebe a descrição do tema e links para cursos, artigos e vídeos; o professor recomenda um ou dois |
| **O progresso sobrevive a atualizações** | Importe uma versão nova no mesmo roadmap: os passos correspondentes mantêm status e sessões |
| **Exportação** | Copiar como Markdown, ou baixar .md e .json (o JSON pode ser importado de volta) |
| **Seis idiomas** | Interface, prompts dos passos e análise da importação, além de um idioma das aulas por roadmap |

## Início rápido

1. Instale o plugin (abaixo), ative-o e reinicie o LearnHarness.
2. Barra lateral → **Abrir Roadmap** → cole `roadmap.sh/linux` em **Link** → **Carregar pelo link** → **Salvar roadmap**.
3. Clique em **Começar** no passo 1, abra uma nova sessão **Teach** e envie qualquer mensagem.

A sessão recebe o nome do passo (`01 · Navigation Basics…`), então a lista de sessões se
lê como o próprio roadmap.

## Instalação

- **Pelo app**: Settings → Community plugins → Browse, quando o plugin estiver no catálogo.
- **Manualmente**: baixe `roadmap-import-<versão>.zip` em
  [Releases](https://github.com/sysvltk/roadmap-import/releases) e extraia em
  `<pasta de plugins>/roadmap-import/dist/` (Settings → Community plugins mostra a pasta).
  Clique em Refresh, ative **Roadmap import** e reinicie o LearnHarness.
- **Atualização manual**: substitua só `dist/`. Seus roadmaps ficam ao lado, na pasta `data/`.

## Formatos de importação

| Origem | O que vira um passo |
|---|---|
| `roadmap.sh/<nome>` | Cada tema do caminho principal; os subtemas viram temas, ou passos no nível de subtema |
| Lista numerada, itens `- `, títulos `##` | Cada item de primeiro nível. `Título — objetivo` separa o objetivo; `Objetivo: …` o define; `a; b; c` e `Temas: …` adicionam temas |
| Tabela (Markdown, células do Excel ou Sheets, CSV/TSV) | Cada linha. Cabeçalhos como Título/Objetivo/Temas são reconhecidos nos seis idiomas |
| Sumário de livro | Cada capítulo; suas seções viram temas. Prefácio, índice e números de página são descartados |
| Link de arquivo do GitHub, outra página web | Carregado como texto e analisado como acima |
| PDF, .md, .txt, .csv, .tsv, .json | Lidos no seu computador e analisados como acima |
| Qualquer outra coisa, ou uma imagem | **Analisar com IA**: um modelo extrai a estrutura (imagens usam o slot Vision) |

## Projetos

Ao importar do roadmap.sh, você pode adicionar os projetos práticos do roadmap como passos, colocados depois dos temas a que pertencem. Cada passo de projeto traz os requisitos originais, e o professor o conduz com dicas e perguntas, nunca com a solução. Quando você diz que terminou, o professor verifica seu repositório público no GitHub pela API pública, sem token: se é público, se tem README, se liga à página do projeto e se não há e-mails pessoais nos commits. A verificação nunca mostra um e-mail que não seja noreply, só quantos commits têm um; por isso, defina um endereço noreply do GitHub antes do primeiro commit. A entrega no roadmap.sh continua manual: o plugin nunca faz login nem envia nada por você.

## Idiomas

- **Interface**: o seletor fica no topo da tela Roadmap e a escolha é salva. O padrão é o
  idioma do sistema.
- **Aulas**: cada roadmap tem seu idioma das aulas. O prompt do passo é escrito nele, e a
  linha de idioma (`Idioma da aula (Lesson language): …`) diz ao professor em que idioma
  ensinar. Se o roadmap estiver em outro idioma, **Revisar com IA** traduz os passos.

## Privacidade

- Seus roadmaps ficam no seu computador, na pasta `data/` do plugin.
- Uma requisição à internet só sai quando você clica em **Carregar pelo link**, e só para esse site. Em importações do roadmap.sh com materiais ativados, o plugin depois carrega os materiais de cada passo de api.roadmap.sh. Com projetos ativados, ele também carrega roadmap.sh/<slug>/projects na importação e, em segundo plano, roadmap.sh/projects/<id> para os requisitos de cada projeto. api.github.com e raw.githubusercontent.com só são acessados quando o professor executa a verificação do repositório (dados públicos, sem token).
- Os recursos de IA usam os modelos definidos em Settings → Agent → Models. O plugin não
  traz modelos nem chaves próprios.

## Limitações

- A API de plugins não consegue criar uma sessão nem preencher a caixa de mensagem, então
  você abre a sessão Teach. Uma API para isso foi pedida em
  [learnharness#1588](https://github.com/amosblomqvist/learnharness/issues/1588).
- Só o agente professor conhece os passos (não o avaliador nem a prática).
- A importação de imagem precisa de um modelo Vision que aceite imagens em resultados de
  ferramentas. Se falhar, o erro aparece e você pode colar o texto.

## Desenvolvimento

JavaScript puro, sem build. `dist/main.js` tem a tela, os analisadores, a mesclagem e a
exportação; `dist/backend.cjs` tem o armazenamento, o conversor do roadmap.sh, o
carregamento por link, os workers de IA e as ferramentas do professor. Edite `dist/` no
lugar e reinicie o LearnHarness.

Relatos de bugs e ideias são bem-vindos em [Issues](https://github.com/sysvltk/roadmap-import/issues).

## Licença

MIT, veja [LICENSE](LICENSE).
