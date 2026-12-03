# .vektor — Revisão 10
Sprint 10 / v1.0.0 — candidata à entrega acadêmica

## Escopo e propósito
Serious game de Análise e Projeto de Algoritmos. A versão mantém seis operadoras, sete laboratórios, oito operações em dois setores, dois bosses, seis desafios práticos, 21 exercícios adicionais, cinco inspeções de bancada, 16 cenas narrativas e 11 ilustrações de galeria. Nenhum novo algoritmo ou capítulo foi acrescentado. A versão 1.0.0 é candidata à entrega, sujeita à validação final da equipe.

## Menu e apresentação
O menu alterna a Key Visual da Lina e as artes individuais de Zerone, Maji, Awa, Komi e Hyo. Cada fundo permanece 15 segundos, com transição de opacidade de 1,5 segundo e aproximação de até 3%. As imagens são pré-carregadas antes da troca; a navegação e a música continuam independentes. A preferência de fundo rotativo ou fixo é armazenada com as preferências existentes. A rotação automática é suspensa fora do menu, com modal aberto, aba oculta ou preferência de redução de movimento. Os gradientes protegem a leitura; a Key Visual tem tratamento próprio.

## Ambiente de batalha
Quatro temas compartilham o mesmo tabuleiro de 12 × 7 células e as rotas da revisão 09: recebimento (01-01/02), triagem (01-03/04), manutenção (02-01/02) e processamento (02-03/04). Paletas, fundações, estações, caixas, tubulações, servidores, bancadas, sinalização e esteiras com movimento de roletes são gerados por código. Os elementos decorativos ficam em células bloqueadas e não alteram a lógica. Ambos os renderizadores usam o catálogo em environment.js; a prévia 2D é uma interpretação gráfica dos mesmos temas, não um render do PlayCanvas. A escala das unidades e a câmera funcional foram preservadas. A versão 3D precisa de validação visual e de desempenho na máquina da equipe.

## Regras de combate
Os drones leves das operações comuns foram reforçados em três patamares. As duas operações de boss foram preservadas integralmente, inclusive as hordas anteriores e os reforços; também foram preservados treinamento, desafios práticos, custos, taxas, economia de PE e integridade.

| Patamar | Elementos | Consultas | Células/s | Intervalo (s) |
| --- | --- | --- | --- | --- |
| Inicial (01-01) | 12 | 3 | 0,75 | 1,55 |
| Intermediário (01-02, 01-03, 02-01) | 16 | 4 | 0,78 | 1,50 |
| Avançado (02-03) | 24 | 5 | 0,80 | 1,40 |

A formação pré-batalha e o limite simultâneo de implantação são propriedades distintas. A equipe continua exigindo Lina ou Hyo nas operações da campanha. A regra de duplicatas em campo e o custo de implantação permanecem.

| Operação | Tipos na formação | Unidades em campo |
| --- | --- | --- |
| 01-01 Recepção | 1 | 6 |
| 01-02 Distribuição | 2 | 6 |
| 01-03 Triagem | 3 | 7 |
| 01-04 Carga pesada | 3 | 6 |
| 02-01 Manutenção | 4 | 7 |
| 02-02 Reclassificação | 5 | 7 |
| 02-03 Indexação | 6 | 8 |
| 02-04 Sobrecarga | 4 | 6 |

O limite é verificado pelo modelo Game, não apenas pela HUD. O nome próprio passa a ser o título dos cartões de combate; o algoritmo fica abaixo em menor destaque. A neutralização retira o alvo imediatamente, atribui a recompensa uma vez e registra um evento visual de até 450 ms. No 2D o sprite encolhe e desaparece; no 3D encolhe. Esse efeito não é um alvo, não altera as consultas, o resultado, o relógio ou a economia. A reinicialização invalida entidades visuais antigas. As ordenadoras continuam sem remover consultas.

## README e transparência
As quatro artes chibi enviadas pela equipe (2172 × 724) foram convertidas para JPEG progressivo e mantidas fora de public/, em docs/readme/. O banner inclui a wordmark original, sem gerar outra logo. O README apresenta o jogo, o combate, os laboratórios, o elenco, instruções, documentação e créditos. CHANGELOG.md resume as dez sprints. A declaração de uso de IA está no README e na tela de créditos: arte gerada e apoio à programação, escrita e documentação; reconhecimento do trabalho de artistas e desenvolvedores; rejeição à substituição desses profissionais; projeto acadêmico sem publicação em lojas ou objetivo de remuneração.

As nove faixas comerciais da Sprint 08 permanecem, com créditos no jogo e no README de áudio. A atribuição não é autorização de redistribuição. Antes de compartilhar com outras turmas ou disponibilizar o repositório, verificar permissões ou substituir/remover as faixas. O jogo funciona sem áudio. Os SFX não foram fornecidos e continuam opcionais.

## Validação e limites
71 testes Node aprovados, incluindo os 64 anteriores. As oito operações e os seis desafios práticos permanecem vencíveis nas simulações automatizadas; as duas fases de boss mantêm seus parâmetros. Os novos testes verificam formação, limite em campo, parâmetros dos drones, isolamento das decorações, neutralização visual, preferências e links do README. A interface Canvas 2D foi testada no Chromium com código injetado, imagens de referência redimensionadas para o teste e armazenamento simulado, incluindo seleção de wallpaper, formação com seis tipos e entrada em 02-03 com oito vagas. A navegação direta para arquivo/local HTTP é bloqueada neste ambiente. npm run build falhou porque Vite não está instalado; PlayCanvas não foi executado. Não foram refeitos integralmente os sete laboratórios e as cinco inspeções pela interface nesta revisão. Avaliação com leigos, SFX, revisão auditiva, testes 3D, desempenho e balanceamento humano permanecem para a equipe.

## Execução
Node.js 20.19+ ou 22.12+, npm, navegador WebGL 2. Instalação nova: npm install. Atualização: preservar .git, node_modules, package-lock.json e SFX locais; dependências inalteradas. npm run dev para executar; npm test para validar lógica; npm run build e npm run preview para produção. python make-preview.py gera preview.html autossuficiente; --silent gera sem áudio. A prévia 2D não substitui a validação do PlayCanvas. O documento da revisão anterior está em docs/PROJECT-rev09.md.
