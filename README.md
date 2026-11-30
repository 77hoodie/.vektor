# .vektor — Sprint 05 (v0.5.0)

Protótipo acadêmico de tower defense sobre análise de algoritmos. Sem editor de jogos ou backend. Arte da equipe integrada; nomes próprios e história ainda em aberto.

## Executar

Requisitos: Node.js 20.19+ ou 22.12+, npm e navegador com WebGL 2.

```sh
npm install
npm run dev
```

Abra a URL exibida pelo Vite (normalmente `http://localhost:5173`). O modo principal utiliza o PlayCanvas Engine 2.24.2 instalado localmente. A interface é HTML/CSS. Para gerar os arquivos de distribuição: `npm run build`; para servir o build: `npm run preview`.

Também existe `preview.html`: abra diretamente em um navegador de desktop. É um HTML autossuficiente, sem npm e sem conexão. Utiliza Canvas 2D em vez do PlayCanvas, mas executa a mesma lógica do jogo. Pode ser regenerado com `python make-preview.py`. Para testar apenas a versão 2D no Vite, acrescente `?offline` à URL. Se o PlayCanvas falhar ao inicializar, o jogo mostra a indicação da prévia 2D no rodapé.

## Novidades da Sprint 05

- Quatro operações, progressão e recordes de estrelas armazenados em `localStorage`. Campanha acessível por Operações; treinamento guiado separado.
- Três inimigos robóticos e boss de quatro módulos simultâneos. Se o boss escapar, a operação falha. Cada módulo conserva os pré-requisitos e a exclusividade de processamento dos algoritmos.
- Quatro layouts com decoração industrial de perímetro, sprites inimigos compactos e barras discretas. A HUD aprovada foi preservada.
- Tutorial exige a operadora e a célula iluminada; implantações extras, retirada e velocidade acelerada bloqueadas. A dispensa explícita exige confirmação. Fora do tutorial, implantações permanecem livres conforme os operadores disponíveis na fase.
- Marca .v/.vektor incorporada, instrutora removida do menu e URLs de imagens resolvidas a partir da página.
- 32 testes aprovados. Prévia 2D validada no Chromium; PlayCanvas/build ainda a validar localmente (DNS do npm indisponível no ambiente de desenvolvimento).

**Atualização:** não há novas dependências. Preserve `.git`, `node_modules`, `package-lock.json` e seus áudios; copie os arquivos da Sprint 05 e execute `npm run dev`. Em nova pasta, `npm install` é necessário.

## Novidades da Sprint 04 (histórico)

- Quatro laboratórios (fundamentos, busca linear, binária e merge sort), com exercícios interativos, contagem de comparações, feedback e conclusão salva localmente. A prática encaminha ao treinamento já existente.
- Menu com o novo fundo, seção de operadoras e acesso direto aos laboratórios. HUD com controles essenciais, cartas na base, inspeção contextual, dados e histórico sob demanda, resultados redesenhados.
- Indicadores acima das personagens removidos em 2D e 3D; estados continuam na inspeção. Disparos intermitentes, efeitos de ordenação, implantação e partículas de conclusão.
- 18 expressões novas de operadoras e dois fundos. `src/lab-model.js`, `src/labs.js` e `tools/prepare-sprint04.py` adicionados. Nenhuma dependência nova.

Atualização da Sprint 03: preserve `.git`, `node_modules`, `package-lock.json` e os arquivos de áudio próprios. Copie os arquivos da nova versão e execute `npm run dev`. Não precisa reinstalar as dependências. Em pasta nova, execute `npm install`.

## Novidades da Sprint 03 (histórico)

- Nome público `.vektor`, menu com a instrutora e cartões ilustrados.
- Seis poses chibi em PNG RGBA de 512 × 512, cinco expressões separadas, retratos e ícones.
- Planos texturizados orientados à câmera no PlayCanvas, com âncora nos pés, base/sombra, espelhamento e alternância de poses ligada à simulação. Se uma textura não carregar, a primitiva original permanece disponível.
- A prévia 2D incorpora as imagens no HTML e utiliza as mesmas regras.
- `src/art.js` centraliza caminhos, poses e orientação. `tools/prepare-art.py` permite repetir o tratamento do ZIP original com Pillow (opcional, apenas para preparação de arte).
- Nenhuma mudança nos algoritmos, ondas, alcance, custo ou dependências.

**Atualização da Sprint 02:** copie os arquivos desta versão por cima do checkout existente, preservando `.git`, `node_modules`, `package-lock.json` e seus arquivos de áudio. Execute `npm run dev`. Não é necessário reinstalar se as dependências anteriores estiverem intactas. A versão do pacote passou para 0.3.0, mas as dependências e o identificador npm foram mantidos. Em uma pasta nova sem `node_modules`, execute `npm install`.

## Funcionalidades da Sprint 02 mantidas

- Menu principal, treinamento, configurações, créditos e retorno ao menu com confirmação.
- Tutorial na primeira partida, reativável em Treinamento. A instrutora orienta implantação, inspeção e escolhas de algoritmos. A inspeção pausa a simulação até clicar no vetor ou pular o tutorial.
- Diálogos de treinamento em `src/dialogues.json`, com digitação, Enter para completar/avançar, botão de pular e histórico. Nenhuma história definitiva foi escrita.
- Dicas contextuais não bloqueantes, exibidas uma vez por tipo de situação, com intervalo mínimo de 7 segundos simulados; registradas no histórico.
- Estados e progresso disponíveis no painel de inspeção; indicadores sobre as operadoras e linhas contínuas removidos na Sprint 04.
- Preferências e conclusão/dispensa do treinamento salvas localmente quando o navegador permite. Nenhum servidor de dados.

A primeira partida inclui o tutorial; selecione Treinamento para repeti-lo. Esc fecha o diálogo ou as configurações; durante a partida cancela a seleção. O botão Pular cena fecha apenas a fala atual; Pular tutorial desativa a orientação obrigatória para a partida.

## Jogar

- Escolha um operador no painel e clique em uma célula verde livre. Passe o cursor sobre uma célula para ver os trechos do caminho dentro do alcance.
- Inicie a onda. Os vetores percorrem a rota fixa e os operadores trabalham automaticamente.
- Clique em um vetor para inspecionar os dados, a chave procurada e as consultas pendentes. Clique em um operador para ver as métricas ou retirá-lo; a retirada devolve metade do custo, arredondada para baixo.
- Pontos de implantação (PE) são recuperados durante a onda e ao concluir ondas ou resolver vetores. Limite de seis operadores. É possível implantar durante uma onda.
- Um vetor sai do mapa quando todas as suas consultas são respondidas, inclusive consultas cuja chave não existe. Cada vetor que atinge a saída reduz a integridade em um ponto. Vença as quatro ondas sem deixar a integridade chegar a zero.
- Espaço inicia/pausa, Esc cancela, 1–3 escolhem os operadores. O botão de velocidade alterna entre 1×, 2× e 4×.

## Modelo didático

Os três operadores executam busca linear, busca binária e merge sort. As funções geradoras em `src/algorithms.js` suspendem a execução a cada comparação entre chaves. A partida distribui essas comparações no tempo simulado. Uma comparação representa o confronto entre duas chaves, não o número de instruções JavaScript. Movimentação, cópias, escritas do merge sort e memória não estão incluídas nesta métrica. Os limites assintóticos apresentados são de pior caso. A velocidade de processamento, os custos e alcances são parâmetros de balanceamento, não propriedades dos algoritmos.

Um vetor é atendido por um operador de cada vez. Se ele sair do alcance, a tarefa atual é descartada, mas as consultas concluídas permanecem e as comparações já realizadas continuam no contador. O merge sort trabalha sobre uma cópia e só publica o vetor ordenado ao concluir. Um operador binário só atende vetores ordenados. Um ordenador disponível tem prioridade sobre os buscadores para vetores desordenados; a busca binária tem prioridade sobre a linear em dados compatíveis. Entre operadores da mesma classe, quem está há mais tempo sem receber um alvo é atendido primeiro. Alvos liberados durante o processamento só são redistribuídos no passo seguinte. Essa regra é provisória: ainda não estima se ordenar vale a pena em todos os casos. O progresso de cada tarefa usa o total exato de comparações calculado por uma execução auxiliar da função geradora, sem alterar o vetor nem as estatísticas simuladas. O contador contabiliza apenas as comparações da tarefa em andamento, incluindo trabalho interrompido, e não o custo real de CPU.

As ondas trabalham, em sequência, com dados pequenos, dados já ordenados, reutilização do vetor em várias consultas e uma carga mista. A ordem dos vetores e consultas é gerada de forma determinística para facilitar testes.

## Código

| Arquivo | Responsabilidade |
|---|---|
| `src/algorithms.js` | Algoritmos independentes da engine |
| `src/game.js` | Estado, recursos, movimentação e processamento |
| `src/level.js` | Mapa, rota, operadores e composição das ondas |
| `src/renderer3d.js` | Entidades, materiais, câmera ortográfica e seleção PlayCanvas |
| `src/renderer2d.js` | Renderizador alternativo para testes offline |
| `src/main.js` | Interface, entrada do jogador e loop de simulação |
| `src/style.css` | Interface, retratos e menu |
| `src/art.js` | Caminhos de imagens, poses e orientação |
| `src/dialogue.js` / `dialogues.json` | Controlador de cenas e falas, incluindo metadados de expressão |
| `src/tutorial.js` | Estados e eventos do tutorial |
| `src/lab-model.js` / `labs.js` | Exercícios, telas e progresso dos laboratórios |
| `src/preferences.js` | Preferências locais |
| `src/audio.js` | Música e efeitos opcionais com HTMLAudioElement |
| `tests/` | Testes automatizados, sem dependências externas |
| `docs/PROJECT.md` | Documento interno atualizado |

JavaScript modular foi escolhido para manter a lógica executável diretamente no Node e no HTML offline. Pode ser migrado para TypeScript após o primeiro teste da equipe. A renderização continua separada da lógica, agora com chibis e fallback em primitivas.

## Áudio

Coloque os arquivos em `public/assets/audio/music/` e `public/assets/audio/sfx/`. A lista de nomes está em `public/assets/audio/README.md`. Nenhuma faixa ou efeito foi incluído. O controlador usa HTMLAudioElement tanto para música quanto para efeitos, para evitar implementar dois sistemas diferentes na prévia e no PlayCanvas. Os arquivos são opcionais. A reprodução começa após uma interação; música em loop, transição de volume, dois controles de volume. A reprodução efetiva depende dos arquivos e do navegador.

## Testes e limitações

```sh
npm test
```

24/24 testes aprovados, incluindo os 19 anteriores e cinco testes dos laboratórios e assets. A simulação completa das quatro ondas continua vencível sem perdas. O fluxo dos quatro laboratórios, respostas incorretas, conclusão, operadoras, implantação, início de onda, dados e retorno ao menu foi exercitado no Chromium via conteúdo HTML com armazenamento simulado, porque a navegação direta é bloqueada pela política do ambiente.

O cache npm deste ambiente não contém PlayCanvas/Vite. A inicialização do 3D atualizado e o build Vite precisam ser testados localmente. Os arquivos JavaScript foram verificados sintaticamente. Nenhuma música ou efeito real foi incluído.

Inimigos, mapas novos, campanha, boss e novas operadoras estão fora da Sprint 04. História e nomes próprios continuam em aberto.

Referência de API: https://developer.playcanvas.com/user-manual/engine/standalone/
