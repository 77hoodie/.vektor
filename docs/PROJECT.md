# .vektor
Documento interno de desenvolvimento | Revisão 04 | 30/11/2026

Jogo v0.4.0 (Sprint 04) • Laboratórios e interface

## 1. Proposta e escopo
.vektor (nome definido pela equipe) é um tower defense educacional sobre análise de algoritmos. O jogador posiciona operadores em um mapa quadriculado para impedir que vetores de dados cheguem à saída antes de terem suas consultas respondidas. A eficiência dos algoritmos interfere no tempo disponível para resolver cada vetor.

A referência visual é Arknights: mapa tático, personagens em estilo anime, chibis durante o combate e interface com cartões de operadores. A intenção é desenvolver uma identidade própria, sem reproduzir personagens, história ou recursos gráficos do jogo de referência. A ambientação ainda não foi decidida.

**Contexto acadêmico.** A atividade de Análise e Projeto de Algoritmos vale 2,0 pontos e admite equipes de até quatro alunos. O jogo deve integrar o conteúdo às regras, ter desafios progressivos, feedback e uma versão demonstrável. A entrega acadêmica exige código-fonte ou link e instruções de execução. Este documento é exclusivamente para organização interna; não é o material de entrega.

### Objetivos de aprendizagem
- Comparar buscas linear e binária e reconhecer o pré-requisito de ordenação.
- Entender a relação entre tamanho da entrada, número de consultas e quantidade de comparações.
- Avaliar quando ordenar antecipadamente é vantajoso; reconhecer o custo da ordenação.
- Tomar decisões sobre recursos, alcance e distribuição de operadores.

### Limites do projeto
Uma fase funcional, três operadores, quatro ondas e uma instrução inicial formam o escopo prioritário. Menu, diálogos, tutorial e suporte a áudio foram incorporados na Sprint 02. Os sprites foram integrados na Sprint 03. Quatro laboratórios e a nova interface foram incorporados na Sprint 04. Não há necessidade de backend, contas, inventário, gacha, multiplayer, física complexa ou editor visual de jogos. A quantidade final de fases e personagens será decidida depois dos testes.

## 2. Regras atuais (v0.4.0; sem alterações de balanceamento)
O mapa possui 12 × 7 células, uma rota fixa e espaços de implantação. A partida inicia com 22 pontos de implantação (PE) e 5 pontos de integridade. O limite é de seis operadores. O jogador pode implantar ou retirar operadores durante a preparação ou a onda; a retirada devolve metade do custo, arredondada para baixo.

Os PE aumentam em 1 a cada 2,5 segundos de simulação durante a onda, em 2 por vetor resolvido e em 6 ao concluir uma onda que não seja a última. Cada vetor que chega à saída reduz a integridade em 1. A vitória ocorre ao concluir as quatro ondas com integridade positiva; a derrota ocorre ao chegar a zero.

---
## 3. Algoritmos e combate
Cada inimigo carrega um vetor de valores e uma fila de chaves a consultar. O inimigo é removido quando todas as consultas terminam, inclusive buscas sem resultado. Os operadores executam os algoritmos por meio de funções geradoras que cedem o controle a cada comparação lógica de chaves.

| Operador | Pior caso | Custo | Comp./s | Alcance (células) |
|---|---|---:|---:|---:|
| Busca linear | O(n) | 7 PE | 42 | 2,4 |
| Busca binária | O(log n) | 10 PE | 42 | 2,4 |
| Merge sort | O(n log n) | 11 PE | 110 | 2,65 |

A busca linear aceita qualquer vetor. A binária aceita apenas vetores ordenados. Merge sort ordena uma cópia do vetor e publica o resultado ao concluir; não responde consultas. Custos, velocidades e alcances são valores de balanceamento provisórios.

### Modelo didático
O orçamento de comparações determina o tempo simulado de processamento. A métrica não representa tempo real de CPU nem todas as operações de uma implementação: cópias, escritas, memória e demais instruções não são contabilizadas. A busca binária conta cada elemento central visitado como uma comparação lógica.

Ordenar para fazer uma única busca normalmente não compensa. Para muitas consultas sobre um mesmo vetor, a ordenação inicial pode ser amortizada. O jogo deve permitir que o jogador perceba essa diferença, sem tornar uma estratégia sempre superior.

### Ondas implementadas
| Onda | Vetores | Elementos por vetor | Consultas por vetor | Estado inicial |
|---|---:|---:|---:|---|
| 1 | 5 | 12 | 2 | Desordenado |
| 2 | 6 | 64 | 8 | Ordenado |
| 3 | 5 | 64 | 24 | Desordenado |
| 4 | 3 + 3 + 3 | 32 / 128 / 64 | 1 / 12 / 24 | Desord. / ord. / desord. |

A fase possui 25 vetores e 289 consultas. As ondas exploram entradas pequenas, busca em dados ordenados, reutilização de um vetor e uma carga mista.

### Por que um operador pode ficar ocioso
- Só um operador pode bloquear e processar um vetor por vez (`e.lock`). A busca binária ignora dados desordenados; merge sort ignora dados já ordenados.
- A aquisição prioriza o vetor mais avançado no caminho; ordenadores têm prioridade, seguidos pelas buscas binárias e lineares. Entre operadores da mesma classe, quem está há mais tempo sem receber alvo tem preferência. A readquisição só ocorre no próximo passo da simulação.
- Se o alvo sair do alcance, a tarefa incompleta é descartada; as consultas concluídas e as comparações já contabilizadas permanecem.
- A v0.4 preserva estados e progresso da tarefa na inspeção contextual; remove os indicadores sobre os chibis e troca ligações contínuas por efeitos de processamento. A barra do vetor mostra consultas pendentes. O total da tarefa é calculado por uma execução auxiliar do algoritmo, fora das estatísticas de comparações simuladas.

---
## 4. Stack e arquitetura
| Tecnologia | Uso atual ou previsto |
|---|---|
| PlayCanvas Engine 2.24.2 | Renderizador 3D standalone, entidades e câmera ortográfica |
| JavaScript (ES Modules) | Regras, algoritmos e integração; implementação atual |
| Vite 6.4.x | Servidor de desenvolvimento e build |
| HTML e CSS | Interface e controles sobre o canvas |
| Node.js e npm | Dependências, execução e testes com node:test |
| Canvas 2D | Prévia offline com a mesma lógica de jogo |
| Git / GitHub | Versionamento e colaboração previstos |
| TypeScript | Migração opcional, ainda não realizada |

O projeto não depende do PlayCanvas Editor. A câmera é fixa e ortográfica, o chão usa os eixos X/Z e a seleção de células é feita pela projeção de um raio sobre o plano do mapa. Os inimigos percorrem coordenadas predefinidas, sem pathfinding. A simulação utiliza passos fixos de 1/60 s e pode ser pausada ou acelerada.

### Organização atual do código
| Arquivo | Responsabilidade |
|---|---|
| `src/algorithms.js` | Buscas, ordenação e contagem de comparações |
| `src/game.js` | Estado da partida, recursos, alvos, movimento e combate |
| `src/level.js` | Mapa, rota, parâmetros de operadores e ondas |
| `src/renderer3d.js` | Cena, câmera, seleção e entidades PlayCanvas |
| `src/renderer2d.js` | Renderizador alternativo |
| `src/main.js` / `style.css` | Loop, entrada do jogador e interface |
| `src/dialogue.js` / `dialogues.json` | Cenas e falas do treinamento |
| `src/tutorial.js` | Eventos e etapas da orientação |
| `src/lab-model.js` / `labs.js` | Modelos de exercícios, registro de conclusão e telas dos laboratórios |
| `src/audio.js` / `preferences.js` | Áudio opcional e preferências locais |
| `tests/` | Testes automatizados da lógica e do fluxo |
| `index.html` / `preview.html` | Entrada do jogo e prévia independente |
| `make-preview.py` / `README.md` | Geração da prévia e instruções |

### Execução local
Requisitos documentados: Node.js 20.19+ ou 22.12+, npm e navegador com WebGL 2. Na pasta do projeto:

```sh
npm install
npm run dev
npm test
npm run build
```

O Vite informa o endereço local (normalmente http://localhost:5173). `npm run preview` serve o build. `preview.html` abre diretamente no navegador; `?offline` ativa o modo 2D no Vite. Se a engine falhar ao inicializar, o jogo tenta usar o renderizador alternativo.

---
### Validação
A Sprint 01 teve sete testes aprovados e a equipe confirmou o PlayCanvas funcional. A Sprint 02 passou em 15 testes, incluindo a vitória nas quatro ondas sem perdas. O fluxo 2D foi testado no Chromium; a inicialização do 3D atualizado e o build Vite ainda precisam de validação local (dependência indisponível no cache npm deste ambiente).

## 5. Sprint 02 — implementação
O código v0.2.0 mantém a fase, os três operadores e o balanceamento inicial. Não foram criados retratos, chibis, história ou assets de áudio.

### Combate e feedback
- Estados dos operadores: processando, ordenando, incompatível, alvo ocupado, aguardando e disponível. Lista de operadores implantados e painel de inspeção explicam os estados.
- Ligações entre operadores e alvos, pulsos de conclusão e barras de progresso por tarefa foram implementados nos dois renderizadores. A implementação 3D ainda precisa de validação local.
- Distribuição revisada para alternar operadores de mesma classe. O bloqueio exclusivo e a interrupção por alcance foram mantidos. A prioridade do ordenador é provisória; ordenar nem sempre compensa.

### Menu, instrutora e diálogos
Menu com Iniciar partida, Treinamento, Configurações e Créditos. Retorno e reinício pedem confirmação. Volume de música e efeitos, velocidade do texto, dicas e tela cheia podem ser ajustados. Preferências e conclusão ou dispensa do treinamento são salvas em localStorage quando disponível.

O treinamento orienta a implantação, pausa a primeira onda para a inspeção de um vetor e apresenta buscas binárias e ordenação nas ondas seguintes. Pode ser repetido pelo menu ou pulado. Dicas contextuais não bloqueiam a partida, têm intervalo mínimo e aparecem uma vez por tipo de situação.

Falas provisórias em `src/dialogues.json` usam identificador, personagem, expressão, texto e opção de pausar. Enter completa a digitação e avança; há botão de pular e histórico com diálogos e dicas. A Sprint 03 associa as expressões a retratos PNG.

### Áudio
`src/audio.js` usa HTMLAudioElement para música e efeitos em ambos os renderizadores. Música em loop, transições de volume, volumes separados e início após interação do usuário. A reprodução com arquivos reais ainda precisa ser testada. Nenhuma faixa foi incluída.

Caminhos: `public/assets/audio/music/` (menu.ogg, tutorial.ogg, battle.ogg, results.ogg) e `public/assets/audio/sfx/` (click.wav, deploy.wav, process.wav, resolved.wav, warning.wav). Os arquivos são opcionais. Usar recursos com permissão de uso.

---
## 6. Sprint 03 — arte e personagens
A equipe definiu o nome **.vektor**, com ponto inicial, e forneceu 12 PNGs de referência: três da instrutora e três de cada operadora. Foram produzidos 19 arquivos de trabalho, preservando o ZIP original sem alterações. As personagens têm as mesmas habilidades da Sprint 02.

- Instrutora: ilustração de corpo inteiro no menu, retrato na abertura do tutorial e cinco expressões individuais nos diálogos e nas dicas (neutral, explaining, serious, concerned, pleased).
- Operadoras: ilustrações no painel de inspeção, ícones nos cartões e chibis de espera e ataque. Seis poses RGBA em telas de 512 × 512 px, com âncora nos pés, proporção preservada e ajustes de escala individuais.
- PlayCanvas: planos texturizados voltados à câmera, base de implantação, transparência, espelhamento conforme a posição do alvo e fallback para a primitiva quando não há textura. A busca linear e a binária alternam as poses durante o processamento; merge sort conserva a pose de ataque enquanto ordena. As animações usam o relógio da simulação, sem alterar comparações ou dano.
- Prévia Canvas 2D: os mesmos sprites e retratos, incorporados diretamente no HTML offline.

Arquivos em `public/assets/characters/{instructor,linear,binary,merge}/`. O módulo `src/art.js` centraliza caminhos, expressões, orientação e poses. `tools/prepare-art.py` processa o ZIP de origem com Pillow (opcional; não é dependência do jogo). `make-preview.py` incorpora os PNGs na prévia.

Dependências npm inalteradas. Para atualizar a Sprint 02, preserve `.git`, `node_modules`, `package-lock.json` e os áudios próprios; copie os arquivos da nova versão e execute `npm run dev`. Em pasta nova, sem dependências, rode `npm install`.

### Direção artística e redação
A ambientação segue em aberto: pesquisa industrial, logística, computação retrô ou instalação universitária. Operadores podem ter nomes próprios e habilidades técnicas. Evitar nomes artificiais, distopias genéricas, frases promocionais e diálogos redundantes. A equipe decide história, nomes e arte.

## 7. Sprint 04 — ensino e interface
Quatro laboratórios independentes e repetíveis, acessíveis pelo menu. A instrutora apresenta conceitos para iniciantes; cada operadora explica a própria habilidade com retratos e reações. O avanço dos exercícios de busca e ordenação depende de ações corretas, com feedback e possibilidade de reiniciar. A conclusão é salva em localStorage (`vektor-labs-v1`), sem desbloqueios obrigatórios.

| Laboratório | Atividades |
|---|---|
| Fundamentos | Sequenciar instruções, identificar valor e índice, variar n e observar comparações no pior caso |
| Busca linear | Encontrar um valor, tratar ausência e relacionar comparações a O(n) |
| Busca binária | Selecionar o centro, descartar intervalos e identificar a necessidade de ordem |
| Merge sort | Intercalar partes, contar comparações e comparar o custo de uma consulta e de consultas repetidas |

A contagem nos exercícios de busca e intercalação coincide com os algoritmos reais para as entradas usadas; a tabela de custos executa as funções originais. O botão de prática abre o treinamento existente, não uma fase independente por laboratório. Os roteiros são provisórios, sem história definitiva.

### Revamp visual
- Menu de tela inteira com o fundo de observação fornecido, nova tipografia, seção Laboratório e seção Operadoras com retratos completos, parâmetros e acesso direto às atividades.
- HUD com campo de batalha ampliado, métricas essenciais no topo e retratos/custos na faixa inferior. Inspeção abre apenas ao selecionar um vetor ou operadora; telemetria e histórico são acessíveis sob demanda. Resultados incluem consultas, comparações, ordenações e interrupções.
- Removidos os sinais de estado e barras de tarefa sobre as operadoras nos dois renderizadores. Estados continuam na inspeção. Efeitos de disparo em pulsos, processamento de ordenação, implantação e partículas de conclusão. Regras e parâmetros de combate preservados; apenas o metadado de efeito distingue consulta, ordenação e neutralização.
- As três sheets foram divididas em 18 PNGs RGBA de 512 × 512, na ordem neutral, explaining, confident, serious, concerned, pleased. Dois fundos foram convertidos para JPEG. As expressões da instrutora e poses anteriores foram preservadas. Script opcional `tools/prepare-sprint04.py` reproduz o tratamento com Pillow.

### Validação da Sprint 04
24/24 testes Node aprovados, incluindo a vitória nas quatro ondas sem perdas, equivalência entre exercícios e algoritmos, custo amortizado, registro de conclusão e presença dos novos arquivos de arte. O fluxo dos quatro laboratórios, respostas incorretas, conclusão, operadoras, implantação, início de onda, consulta de dados e retorno ao menu foi testado na prévia 2D em Chromium. O navegador bloqueou navegação direta e os testes carregaram o conteúdo HTML com armazenamento local simulado. A engine e o build Vite precisam ser validados na máquina da equipe; dependências não instaladas neste ambiente. Não houve alteração nas dependências npm.

### Próximas sprints
Sprint 05: campanha com progressão de fases, mapas, cenário, inimigos robóticos e boss. Sprint 06: novas operadoras e laboratórios, balanceamento, narrativa e polimento. Não implementados nesta revisão. A história, os nomes próprios e as artes dos inimigos continuam em aberto.

## 8. Pendências e registro de decisões
| Situação | Decisão ou pendência |
|---|---|
| Definido | Nome .vektor; tower defense educacional; PlayCanvas standalone; cenário 2.5D |
| Implementado | Sprints 01–04: fase, algoritmos, tutorial, áudio opcional, arte, laboratórios e nova interface |
| Confirmado | Sprint 02 testada e commitada pela equipe; 19/19 testes v0.3.0 e fluxo 2D no Chromium |
| A validar | Renderizador 3D v0.4.0, build Vite, áudio real e balanceamento |
| A decidir | Universo, história, nomes próprios, inimigos, cenário, músicas e quantidade de fases |

### Validação da Sprint 03
Os 19 testes automatizados passaram, incluindo a simulação das quatro ondas sem perdas e os novos testes de arte. Os arquivos JavaScript passaram na verificação sintática. Menu, troca de retrato por Enter, implantação, inspeção, combate e retorno ao menu foram testados na prévia 2D no Chromium. A integração 3D não pôde ser executada aqui porque o registro npm não respondeu; verificar escala, orientação, transparência e seleção dos chibis na máquina da equipe. As artes de inimigos, texturas, áudio real e história continuam pendentes.

### Histórico do documento
- Rev. 01 (30/11/2026): consolidação da Sprint 01 e planejamento da Sprint 02, com base no enunciado, código e discussões da equipe.

- Rev. 02 (30/11/2026): implementação da Sprint 02 com menu, tutorial, diálogos, áudio opcional e feedback de combate. Arte, personagens e integração de sprites adiados para a Sprint 03.

- Rev. 03 (30/11/2026): nome .vektor e integração das ilustrações fornecidas pela equipe. Regras e dependências preservadas.

- Rev. 04 (30/11/2026): quatro laboratórios, registro de conclusão, nova interface, retratos das operadoras, fundos e efeitos. Campanha, inimigos e mapas novos ficam para a próxima sprint.
