# .vektor — Revisão 09
Sprint 09 / v0.9.0 — Identidade visual, carregamento e inspeções

## Escopo
A Sprint 09 mantém as seis operadoras, sete laboratórios, oito operações em dois setores, seis desafios práticos, dois bosses e 16 cenas narrativas da campanha. Os novos personagens, terceiro capítulo, novas fases, mudanças de balanceamento e conteúdo adicional ficam para a Sprint 10. A lógica de combate, os parâmetros e os sprites das unidades são preservados. A entrega é acadêmica e para uso interno; não é uma versão de distribuição pública.

## Artes e identidade
As 13 imagens fornecidas foram aproveitadas: uma Key Visual da Lina, cinco promocionais individuais, três promocionais em dupla, duas CGs de inspeção, a nova ilustração base da Instrutora e a nova sheet. As 11 ilustrações opacas foram convertidas em JPEG progressivo de alta qualidade, conservando a resolução original de 1672 × 941; ocupam cerca de 5,3 MB em disco. Os arquivos originais não foram modificados. A sheet foi recortada em seis retratos RGBA de 512 × 512, com alinhamento inferior, e o retrato de diálogo foi atualizado. A base da Instrutora também foi substituída. O nome, a função e os identificadores antigos são preservados; a expressão confident passa a ser reconhecida.

O menu usa a Key Visual da Lina com um gradiente para legibilidade, sem o símbolo sobre a personagem. Registros agora oferece acesso à Galeria e ao Arquivo de inimigos. As nove artes promocionais, contando a Key Visual, ficam disponíveis de imediato; as duas CGs são liberadas ao concluir a inspeção ou a operação correspondente. A galeria possui visualização ampliada. Os nomes reais dos arquivos de dupla são promo_komi_awa.jpg e promo_hyo_maji.jpg.

## Carregamento
O módulo loading.js apresenta progresso em número de recursos/etapas realmente finalizados. No boot, carrega a marca, a Key Visual, o fundo de laboratório e um retrato, e aguarda a inicialização do renderizador. O PlayCanvas espera os callbacks das 16 texturas de unidades; há limite de oito segundos por textura e fallback existente em caso de falha. As operações pré-carregam os sprites da equipe e dos inimigos, e os laboratórios, as expressões da responsável. As inspeções pré-carregam suas CGs, sprites e retratos. As ilustrações são selecionadas conforme o contexto. Imagens já carregadas são reutilizadas; o áudio continua sob demanda, respeitando a política de autoplay do navegador. Não há espera artificial, nem carregamento integral de toda a biblioteca de áudio e imagens no boot. Durante o carregamento, controles ficam inertes e a simulação não avança. A prévia HTML usa Canvas 2D e o mesmo mecanismo de carregamento.

## Inspeções de bancada
O Arquivo de inimigos permite abrir e rever os cinco exemplos a qualquer momento, sem gastar PE ou modificar uma batalha. As inspeções também aparecem antes da primeira entrada nas operações 01-01, 01-02, 01-03, 01-04 e 02-03, depois da cena narrativa e antes da preparação da defesa. É possível voltar, mas sair sem concluir não marca a inspeção como concluída. Ao concluir, a equipe escolhida é preservada e a operação começa normalmente. Dados ilustrativos são menores que os da batalha para facilitar a observação; são explicitamente identificados como exemplos de bancada.

| Inspeção | Responsável | Conteúdo |
|---|---|---|
| Drone leve | Lina | Busca linear, chave presente e ausente; duas consultas |
| Drone de rota | Zerone | Busca binária em vetor ordenado; descarte de intervalo |
| Robô carregador | Maji e Zerone | Merge Sort mantém duas consultas pendentes; buscas as resolvem |
| Carga com muitas consultas | Hyo | Uma construção de índice, colisão e três consultas |
| Unidade modular | Instrutora | Esquema de quatro módulos e bloqueio independente |

As quatro primeiras inspeções usam traceAlgorithm e os geradores reais; o exemplo de Hyo reutiliza a tabela construída, inclusive na consulta ausente. A unidade modular utiliza um esquema explicativo, não uma simulação integral do boss. Controles de avanço contextual e retrocesso permitem acompanhar os estados. O contador de consultas só diminui ao finalizar uma busca; a ordenação e a construção da tabela não consomem pedidos. A consulta de valor ausente também é respondida. No exemplo da Maji, o vetor [8,3,6,1] fica [1,3,6,8] com dois pedidos pendentes; Zerone responde os pedidos 6 e 2. A conclusão das inspeções é armazenada separadamente em vektor.inspections.v1. Saves antigos, estrelas, laboratórios, preferências e registros narrativos não são alterados.

## Arquitetura
- collection.js: catálogo de artes, seleção contextual, desbloqueios e armazenamento.
- inspections.js: exemplos, traços dos algoritmos, contadores, diálogos e interface de inspeção.
- loading.js: pré-carregamento, cache, progresso e bloqueio de navegação.
- tools/prepare-sprint09.py: tratamento reproduzível das 13 imagens.
- tests/sprint09.test.js: sete testes novos, totalizando 64.
- renderer3d.js: expõe a promessa ready para carregamento de texturas. A lógica de renderização e a escala das unidades permanecem iguais.

## Validação e limites
64 testes automatizados aprovados; os 57 anteriores foram preservados. As cinco inspeções foram concluídas pela interface Canvas 2D no Chromium com armazenamento local simulado e HTML injetado, verificando também galeria, nova Instrutora e abertura de laboratório. A operação 01-01 foi iniciada pela campanha, incluindo cancelar e reabrir a inspeção, concluir e preservar a equipe. Verificada a caixa de fala em janela de 1366 × 650. O Vite não está instalado neste ambiente; npm run build falhou por vite: not found. O carregamento real dos materiais PlayCanvas, o tempo de boot e o áudio desta revisão ainda precisam ser verificados na máquina da equipe. Não foram modificados algoritmos, balanceamento, fases nem trilhas da Sprint 08. Os SFX permanecem opcionais.

## Trilha sonora e direitos
As nove faixas da Sprint 08 foram mantidas, incluindo seus créditos na interface. Os títulos informados pela equipe são: Royal Days, Money Makes Money, Force Addiction, Beneath The Mask (Instrumental Edition), Take A Short Rest, avg aboutfuture, Baghdad (Instrumental), Victory e Long Time (Instrumental). As licenças não foram verificadas. Uso acadêmico interno não constitui automaticamente autorização para redistribuir as músicas a futuras turmas; verificar permissões ou substituir as faixas antes de compartilhar fora da equipe.

## Execução
As dependências são idênticas à Sprint 08. Copiar os arquivos para o repositório atual preservando .git, node_modules, package-lock.json e SFX locais. Executar npm run dev e npm test. A prévia HTML contém arte e áudio; para recriar sem áudio, executar python make-preview.py --silent. Em uma instalação nova, executar npm install.
