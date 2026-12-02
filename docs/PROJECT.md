# .vektor
Documento interno de desenvolvimento | Revisão 07 | 02/12/2026

Jogo v0.7.0 (Sprint 07) — Consolidação do ensino e da interface

## 1. Proposta e escopo
.vektor é um tower defense educacional sobre análise de algoritmos. O jogador posiciona operadoras para processar consultas transportadas por robôs antes que cheguem ao terminal. O tempo de processamento depende do trabalho do algoritmo; o posicionamento, os recursos e o tipo de dados influenciam a estratégia.

A atividade acadêmica vale 2 pontos e admite equipes de até quatro alunos. A prioridade é ensinar com regras e interações, oferecer desafios progressivos e apresentar uma versão jogável. Esta documentação é interna. A entrega acadêmica será o código ou link acompanhado de instruções.

A referência visual é Arknights, sem reproduzir seus personagens, história ou assets. Cenários 3D, personagens 2D orientados para a câmera, HUD enxuta e arte própria. Não há contas, servidor, gacha ou inventário.

## 2. Elenco e funções
| Nome | Habilidade | PE | Taxa por segundo | Alcance (células) |
|---|---|---:|---:|---:|
| Lina | Busca linear | 7 | 42 | 2,4 |
| Zerone | Busca binária | 10 | 42 | 2,4 |
| Maji | Merge sort | 11 | 110 | 2,65 |
| Awa | Bubble sort | 5 | 65 | 2,4 |
| Komi | Insertion sort | 8 | 85 | 2,4 |
| Hyo | Tabela hash | 18 | 100 | 2,2 |

A Instrutora conduz os fundamentos e o tutorial. Awa usa chiclete como detalhe visual. Os nomes próprios foram definidos pela equipe; os algoritmos continuam identificados na HUD. Nas operações, o jogador escolhe até quatro tipos disponíveis, incluindo Lina ou Hyo para atender dados desordenados. O máximo de seis unidades implantadas permanece. O tutorial mantém as três classes originais e a sequência obrigatória da Sprint 05.

### Modelo didático
- Busca linear: O(n) no pior caso; não exige ordem. Busca binária: O(log n) no pior caso; exige dados ordenados.
- Merge sort: O(n log n) no pior caso; usa espaço auxiliar linear na implementação. Bubble sort com saída antecipada e insertion sort: O(n) no melhor caso e O(n²) no pior. As versões clássicas in-place usam O(1) espaço auxiliar, mas o jogo trabalha em cópias para publicar o resultado apenas ao concluir e permitir interrupções.
- Hyo constrói uma tabela com encadeamento separado (buckets, função de resto e listas de colisão). Na implementação de combate, a capacidade é 2n+1. Construir custa trabalho proporcional a n; consultas têm O(1) esperado sob hipóteses adequadas de distribuição e ocupação, e O(n) no pior caso. Usa O(n) memória auxiliar. Não se usa Map como substituto do algoritmo.
- O índice é associado ao vetor ou módulo e reaproveitado enquanto ele existir. Construção, cálculo de hash, inserção e comparação são passos modelados. Comparações entre chaves são registradas separadamente. A memória exibida é o pico de slots e chaves dos índices concluídos ativos, não bytes, nem o pico total de memória da aplicação.
- Os geradores JavaScript cedem o controle por comparação ou passo de hashing. A taxa é parâmetro de jogo, não medição da CPU. Não contabilizamos todas as movimentações, atribuições e alocações dos algoritmos de busca e ordenação. Não comparar as taxas como benchmark de hardware.

## 3. Regras e combate
Mapas de 12 × 7 células, rotas fixas, implantação em células válidas. A integridade inicial e os PE variam por operação. Cada vetor comum que chega à saída retira um ponto de integridade. Um boss que chega à saída causa derrota. As consultas podem ter resultado ausente; ainda assim são consideradas concluídas quando o algoritmo termina.

Cada vetor ou módulo possui bloqueio exclusivo. Os ordenadores publicam dados ordenados e os buscadores resolvem as consultas. Se o alvo sai do alcance, a tarefa em andamento é descartada, mas o trabalho já contabilizado e as consultas concluídas permanecem. A prioridade original de ordenadores e busca binária foi estendida para as novas classes (ordenadores, hash, binária, linear). A ordem e as taxas ainda precisam de balanceamento manual. Nenhuma classe é necessariamente ótima para todos os dados.

Economia: +1 PE a cada 2,5 s de simulação durante a onda, +2 por inimigo comum resolvido, +8 pelo boss, +6 entre ondas. Retirada devolve metade do custo, arredondada para baixo. As operações mantêm integridade inicial 5. O jogador pode pausar e usar 1x, 2x ou 4x fora do tutorial. A lógica roda em passos de 1/60 s.

### Inimigos e boss
Drone leve, drone de rota, robô carregador e unidade modular (boss). Sprites existentes e escalas preservados. As fases iniciais permanecem acessíveis; a 01-03 e a horda da 01-04 têm mais inimigos. O primeiro boss possui 113 consultas (antes: 77) e velocidade de 0,45 célula/s (antes: 0,18). O boss avançado possui 128 consultas iniciais e pode receber 24 adicionais em um módulo ativo. A metade da carga inicial resolvida aciona seis reforços e a carga extra, uma única vez. Velocidade 0,50 célula/s. Os módulos são alvos independentes, permitindo várias operadoras trabalhando simultaneamente.

## 4. Campanha e ensino
| Operação | Nome | Conteúdo central |
|---|---|---|
| 01-01 | Recepção | Lina, vetores pequenos |
| 01-02 | Distribuição | Zerone, dados ordenados |
| 01-03 | Triagem | Maji, ordenação e buscas |
| 01-04 | Carga pesada | Primeiro boss reforçado |
| 02-01 | Manutenção | Awa, ordenação econômica |
| 02-02 | Reclassificação | Komi, vetores quase ordenados |
| 02-03 | Indexação | Hyo, consultas repetidas |
| 02-04 | Sobrecarga | Horda e boss avançado |

Todas as operações possuem duas ondas e layouts definidos por coordenadas. O segundo setor reutiliza o kit de cenário industrial da Sprint 05. A formação informa a composição das ondas, custos e disponibilidade. Os personagens são introduzidos progressivamente. Vencer desbloqueia a operação seguinte, com avaliação de uma a três estrelas segundo a integridade. Repetir com desempenho inferior preserva o recorde. Os dados locais da versão anterior são preservados.

### Sete laboratórios
Fundamentos (inclui espaço auxiliar), busca linear, busca binária, merge sort, bubble sort, insertion sort e tabela hash. Exercícios exigem a ação correta: comparar o par, trocar ou deslocar elementos, escolher bucket e examinar as chaves em sequência. As comparações dos exercícios de ordenação são confrontadas com a execução real. As atividades são acessíveis a qualquer momento; a prática pode encaminhar à operação correspondente quando liberada. Nos três novos algoritmos, é possível praticar fora da progressão sem desbloquear fases.

## 5. Narrativa
A equipe trabalha em uma instalação experimental de transporte e processamento. O primeiro capítulo começa com a certificação do coordenador. Cargas inesperadas levam ao setor de manutenção; no segundo, uma fila adicional de consultas ameaça sobrecarregar a unidade modular. A investigação termina com a suspensão das entregas e a revisão dos registros.

Há 16 cenas (antes/depois de cada operação), editáveis em src/dialogues.json. O sistema mostra até três retratos, destaca quem fala e mantém o histórico. Enter completa ou avança; Esc ou Pular cena encerram a cena. Registros permite rever cenas visitadas, inclusive as das fases já concluídas em saves anteriores. Cenas anteriores já vistas não interrompem a repetição das operações. Os textos e a premissa ficam sujeitos à revisão da equipe.

Direção de escrita: falas específicas à situação, vocabulário distinto, pouca exposição, conflitos pequenos que tenham motivo e humor ocasional. Evitar contrastes artificiais, slogans, diálogos que repetem a personalidade declarada e jargão sem função. Referências consultadas: Center for Fiction, Tips for Writing Dialogue (https://centerforfiction.org/writing-tools/tips-for-writing-dialogue/); Wikipedia, Signs of AI writing (https://en.wikipedia.org/wiki/Signs_of_AI_writing), como lista de padrões, não detector de autoria.

## 6. Stack, arquitetura e assets
PlayCanvas Engine 2.24.2 standalone; Vite ^6.4.0; JavaScript ES Modules; HTML/CSS; Node/npm; node:test. Canvas 2D como prévia alternativa, compartilhando a lógica. Sem dependências novas na Sprint 07.

| Arquivo | Responsabilidade |
|---|---|
| algorithms.js | Seis habilidades, geradores, métricas |
| game.js | Estado, alvos, combate, boss e recursos |
| level.js / campaign.js | Operadoras, tutorial, oito operações |
| progression.js | Estrelas, desbloqueios, equipe e registros |
| lab-model.js / labs.js | Exercícios e interface de aprendizagem |
| dialogue.js / dialogues.json | Controlador e cenas |
| renderer3d.js / renderer2d.js | Cena, sprites e efeitos |
| art.js / enemies.js / environment.js | Recursos gráficos e cenário |
| main.js / style.css | Navegação, HUD, formação e narrativa |
| audio.js / preferences.js / tutorial.js | Áudio, preferências e treinamento |
| tools/prepare-sprint06.py | Tratamento dos assets enviados |
| tests/ | Testes da lógica |

Arte: doze PNGs fornecidos pela equipe, convertidos em 30 recursos (3 ilustrações, 3 ícones, 6 poses e 18 expressões), mantendo transparência, escala de 512 × 512 para poses e expressões. As poses têm base alinhada em y=480; os pés servem de referência horizontal. O drone de Hyo está dentro da composição do sprite. Os fundos e inimigos anteriores foram reaproveitados. Não há novos indicadores sobre os rostos. O menu mantém a marca .v e não inclui a Instrutora.

Áudio continua opcional, com arquivos em public/assets/audio/music e sfx. Não há faixas incluídas. Os arquivos locais da equipe devem ser preservados ao atualizar.

## 7. Execução e verificação
Na pasta do projeto: npm install (somente se necessário), npm run dev, npm test e npm run build. Se já existe node_modules da Sprint 06, não é necessário instalar novamente: não houve mudança nas dependências. Preserve .git, node_modules, package-lock.json e áudio local. preview.html contém a versão Canvas 2D autossuficiente.

Validação nesta revisão: 49 testes node:test aprovados (42 anteriores e 7 novos); oito operações e o tutorial permanecem cobertos pelos testes anteriores; seis desafios exclusivos vencíveis sem perda de integridade por planos simulados. O visualizador foi comparado aos geradores reais para resultados, contagens, colisões e chaves ausentes. Na prévia Canvas 2D em Chromium, a interface do laboratório da Awa foi concluída com demonstração, prática, erro e três exercícios extras; relatório e cena narrativa foram conferidos. Caixas de fala e controles testados em 1920×1080, 1600×900, 1366×768, 1280×720, 1366×650, 1024×570 e 390×740. Isso não equivale a testar todos os exercícios em todas as resoluções. A navegação direta file:// é bloqueada pela política do ambiente; testamos o HTML inserido na página. A persistência foi exercitada por testes com armazenamento simulado. O cache npm não contém PlayCanvas, impedindo execução 3D e build Vite.

## 8. Pendências e histórico
Pendentes: teste manual do balanceamento dos dois bosses, escalas de Hyo em 3D, ritmo das oito operações, revisão humana dos diálogos, áudio real, polimento de cenário e menu. A economia básica não mudou; o aumento de pressão decorre da carga, velocidade e reforços, além do limite de quatro classes por equipe. Não foram incluídos novos inimigos nem novas imagens de fundo.

Histórico: Rev. 01 — protótipo; Rev. 02 — menu, tutorial, diálogos e feedback; Rev. 03 — sprites, retratos e nome; Rev. 04 — laboratórios e HUD; Rev. 05 — campanha inicial, inimigos e boss; Rev. 06 — seis operadoras, sete laboratórios, oito operações e narrativa.


## 9. Sprint 07 — Ampliação do aprendizado
O percurso mantém as explicações e exercícios guiados das versões anteriores. Os seis laboratórios de habilidades apresentam uma demonstração antes de liberar a prática; o visualizador permanece acessível para revisão. Os fundamentos mantêm sua sequência introdutória. Cada laboratório recebe três exercícios independentes com exemplos diferentes, totalizando 21. As respostas incorretas fornecem dicas progressivas; a resposta correta libera o avanço. Não há penalidade em PE ou notas.

O módulo visualizer.js registra eventos emitidos opcionalmente pelos geradores reais (comparações, intervalos, trocas, divisões, intercalações, deslocamentos e operações de hash). A instrumentação não introduz yields adicionais. O visualizador suporta avanço, retrocesso, reprodução automática, pausa, velocidade, reinício, entradas personalizadas e presets de 8, 16, 32 ou 64 elementos. A busca binária rejeita entradas desordenadas. A tabela hash apresenta gavetas e colisões com capacidade configurável. O painel de comparação executa busca linear, merge + binária e construção/consulta hash sobre a mesma sequência determinística de até 32 chaves. O relatório distingue comparações, passos modelados e memória em gavetas + chaves. Não é benchmark de tempo real.

O módulo learning.js registra tentativas, resolução, acerto inicial e desafios vencidos em chaves localStorage independentes, sem apagar o progresso anterior. Os indicadores não demonstram eficácia pedagógica por si só. As seis práticas de combate têm uma onda cada e equipes específicas; ordenadoras contam com Zerone. Não afetam estrelas da campanha ou treinamento.

Interface: grid responsivo com área de exercícios rolável, navegação reservada, caixas de fala elevadas, faixas angulares com cor da personagem, opção de texto ampliado, avanço automático opcional em cenas narrativas e respeito a prefers-reduced-motion. A HUD e os sprites não foram alterados.

Pendências para o próximo ciclo: balanceamento manual de Hyo e bosses, acabamento de cenário 3D e inimigos, áudio definitivo, revisão narrativa, identidade final do menu, otimização de imagens e teste de produção. Não há novos assets nesta revisão. Avaliação com jogadores leigos é tarefa da equipe: aplicar perguntas equivalentes antes/depois, observar uma escolha inédita de estratégia, anotar dificuldades e registrar resultados sem tratá-los como comprovação científica.
