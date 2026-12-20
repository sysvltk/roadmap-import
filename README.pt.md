<p align="center">
  <img src="assets/banner.png" alt="Roadmap import: um passo = uma sessão Teach" width="100%">
</p>

<p align="center">
  <b>v0.7.0</b> · MIT · LearnHarness 0.9.2+
  <br>
  <a href="README.md">English</a> · <a href="README.ru.md">Русский</a> · <b>Português</b> · <a href="README.es.md">Español</a> · <a href="README.de.md">Deutsch</a> · <a href="README.fr.md">Français</a>
</p>

Roadmap import é um plugin para o [LearnHarness](https://github.com/amosblomqvist/learnharness).
Ele divide um roadmap grande em passos pequenos que dá para verificar. Cada nova sessão
Teach começa pelo objetivo do próximo passo, e o professor marca o passo como feito depois
de confirmar que você chegou lá.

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

| Recurso | O que faz |
|---|---|
| Importação de várias fontes | Aceita um link do roadmap.sh, listas e títulos colados, tabelas (Markdown, Excel, CSV), o sumário de um livro ou um PDF. Qualquer outro texto ou imagem passa pela IA. |
| Seção ou subtema | Você decide o que conta como passo. roadmap.sh/linux dá 16 seções ou 87 subtemas. |
| Revisar com IA | Reorganiza o roadmap para que cada passo caiba em uma sessão Teach. Os objetivos ficam verificáveis, os passos seguem a ordem dos pré-requisitos, e passos longos ou curtos demais são divididos ou juntados conforme a duração da sua sessão. Nenhum passo original se perde, e você aceita ou rejeita a proposta. |
| Uma sessão por passo | Quando você começa um passo e abre uma sessão Teach, o objetivo do passo, seus temas e os passos já concluídos vão na frente da sua primeira mensagem. No modo automático, cada nova sessão pega o próximo passo. |
| Ferramentas do professor | O professor pode começar o próximo passo. Depois de verificar você, ele marca o passo como feito com um resumo de uma linha. |
| Os pontos fracos seguem adiante | Ao concluir um passo, o professor anota o que ainda ficou inseguro. Os próximos passos começam com um aquecimento curto nesses pontos, e o professor os remove quando você os domina. |
| Materiais do passo | Os passos importados do roadmap.sh recebem a descrição do tema e links para cursos, artigos e vídeos. O professor recomenda um ou dois. |
| O progresso sobrevive a atualizações | Você pode importar uma versão nova no mesmo roadmap. Os passos que correspondem mantêm o status e as sessões. |
| Exportação | Copie o roadmap como Markdown ou baixe como .md ou .json. O arquivo JSON pode ser importado de volta sem perdas. |
| Seis idiomas | A interface, os prompts dos passos e a análise da importação funcionam em seis idiomas, e cada roadmap tem seu próprio idioma das aulas. |

## Início rápido

1. Instale o plugin (veja abaixo), ative-o e reinicie o LearnHarness.
2. Na barra lateral, escolha **Abrir Roadmap**, cole `roadmap.sh/linux` em **Link**, clique em **Carregar pelo link** e depois em **Salvar roadmap**.
3. Clique em **Começar** no passo 1, abra uma nova sessão **Teach** e envie qualquer mensagem.

A sessão recebe o nome do passo (`01 · Navigation Basics…`), então uma pasta de sessões se
lê como o próprio roadmap.

## Instalação

Pelo app: abra Settings → Community plugins → Browse. Isso funciona quando o plugin
estiver no catálogo.

Manualmente: baixe `roadmap-import-<versão>.zip` em
[Releases](https://github.com/sysvltk/roadmap-import/releases) e extraia em
`<pasta de plugins>/roadmap-import/dist/`. Settings → Community plugins mostra onde fica a
pasta de plugins. Clique em Refresh, ative **Roadmap import** e reinicie o LearnHarness.

Para atualizar manualmente, substitua só `dist/`. Seus roadmaps ficam ao lado, em `data/`.

## Formatos de importação

| Origem | O que vira um passo |
|---|---|
| `roadmap.sh/<nome>` | Cada tema do caminho principal. Os subtemas viram temas, ou passos se você escolher o nível de subtema. |
| Lista numerada, itens `- `, títulos `##` | Cada item de primeiro nível. `Título — objetivo` separa o objetivo, `Objetivo: …` o define, e `a; b; c` ou `Temas: …` adicionam temas. |
| Tabela (Markdown, células copiadas do Excel ou Sheets, CSV/TSV) | Cada linha. Cabeçalhos como Título, Objetivo e Temas são reconhecidos nos seis idiomas. |
| Sumário de livro | Cada capítulo, com as seções como temas. Prefácio, índice e números de página são descartados. |
| Link de arquivo do GitHub, outra página web | A página é carregada como texto e analisada como acima. |
| PDF, .md, .txt, .csv, .tsv, .json | O arquivo é lido no seu computador e analisado como acima. |
| Qualquer outra coisa, ou uma imagem | **Analisar com IA**: um modelo extrai a estrutura. Imagens vão para o slot Vision. |

## Projetos

Ao importar do roadmap.sh, você também pode adicionar os projetos práticos do roadmap.
Cada um vira um passo e entra depois dos temas em que se apoia. O passo de projeto traz os
requisitos originais do roadmap.sh, e o professor ajuda com dicas e perguntas, mas não
escreve a solução por você.

Quando você diz que terminou um projeto, o professor verifica seu repositório público no
GitHub pela API pública do GitHub, sem token. A verificação olha quatro coisas: o
repositório é público, tem README, o README tem link para a página do projeto e os commits
não têm e-mails pessoais. Se algum commit usa um endereço que não é noreply do GitHub, a
verificação informa quantos commits fazem isso, mas nunca mostra o endereço. Para evitar
isso, configure um endereço noreply antes do primeiro commit.

A entrega no roadmap.sh é com você. O plugin não faz login lá e não envia nada em seu nome.

## Idiomas

O idioma da interface muda pelo seletor no topo da tela Roadmap. A escolha fica salva, e
enquanto você não escolhe, o plugin usa o idioma do sistema.

As aulas têm um idioma próprio, definido para cada roadmap. O prompt do passo é escrito
nesse idioma e traz uma linha que diz ao professor em que idioma ensinar:
`Idioma da aula (Lesson language): …`. Se o roadmap estiver em outro idioma,
**Revisar com IA** traduz os passos.

## Privacidade

Seus roadmaps ficam no seu computador, na pasta `data/` do plugin.

O plugin só acessa a internet nestes casos:

- Quando você clica em **Carregar pelo link**, ele pede esse endereço e só ele.
- Em importações do roadmap.sh com os materiais ativados, ele carrega os materiais de cada passo de api.roadmap.sh.
- Com os projetos ativados, ele carrega roadmap.sh/<slug>/projects durante a importação e depois, em segundo plano, roadmap.sh/projects/<id> para buscar os requisitos de cada projeto.
- Quando o professor executa a verificação do repositório, ele acessa api.github.com e raw.githubusercontent.com. Lê só dados públicos e não envia token.

Os recursos de IA rodam nos modelos que você escolhe em Settings → Agent → Models. O plugin
não traz modelos nem chaves de API próprios.

## Limitações

- A API de plugins não consegue criar uma sessão nem escrever na caixa de mensagem, então
  você mesmo abre a sessão Teach. Uma API para isso foi pedida em
  [learnharness#1588](https://github.com/amosblomqvist/learnharness/issues/1588).
- Só o agente professor conhece os passos. Os agentes de avaliação e de prática não os veem.
- A importação de imagem precisa de um modelo Vision que aceite imagens em resultados de
  ferramentas. Se o modelo recusar, você vê o erro e pode colar o texto.

## Desenvolvimento

O plugin é escrito em JavaScript puro e não tem etapa de build. `dist/main.js` contém a
tela, os analisadores, a mesclagem e a exportação. `dist/backend.cjs` contém o
armazenamento, o conversor do roadmap.sh, o carregamento por link, os workers de IA e as
ferramentas do professor. Edite os arquivos em `dist/` diretamente e reinicie o LearnHarness
para carregar as mudanças. Os testes ficam em `test/` e rodam com
`node test/<nome>.test.mjs`.

Relatos de bugs e ideias são bem-vindos em [Issues](https://github.com/sysvltk/roadmap-import/issues).

## Licença

MIT, veja [LICENSE](LICENSE).
