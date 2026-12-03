<p align="center">
  <img src="docs/readme/header.jpg" alt=".vektor — Lina chibi carregando uma placa" width="100%">
</p>

<h3 align="center">Defesa de vetores</h3>
<p align="center">Serious game · Tower defense · Análise e Projeto de Algoritmos</p>
<p align="center"><a href="#como-jogar">Como jogar</a> · <a href="#sobre-o-uso-de-ia">Uso de IA</a> · <a href="docs/PROJECT.md">Documentação</a></p>

## Sobre o jogo

Uma instalação automatizada recebe cargas de dados que precisam ser verificadas antes de chegar ao terminal. Coordene seis operadoras especializadas em algoritmos, escolha onde implantá-las e resolva as consultas a tempo.

O **.vektor** é um jogo de estratégia para um jogador, desenvolvido como atividade acadêmica de Análise e Projeto de Algoritmos. Não é necessário saber programar para começar: os laboratórios apresentam os conceitos e permitem experimentá-los antes das operações.

<img src="docs/readme/combat.jpg" alt="Lina corre atrás de um drone enquanto Zerone observa" width="100%">

## Monte sua estratégia

- Oito operações em dois setores, quatro ambientes industriais e dois encontros com unidades modulares.
- Cada robô transporta um vetor e consultas pendentes. Buscas respondem às consultas; ordenações preparam os dados para outras operadoras.
- Escolha a equipe, administre PE e aproveite os requisitos e custos de cada algoritmo. O limite de implantação varia de seis a oito unidades, conforme a operação.

<img src="docs/readme/laboratory.jpg" alt="Hyo explica seu experimento a Maji" width="100%">

## Aprenda no laboratório

Sete laboratórios apresentam fundamentos, buscas, ordenações e hashing. Acompanhe demonstrações passo a passo, resolva exercícios com dicas progressivas e teste suas próprias entradas no simulador livre. Seis desafios práticos permitem aplicar os conceitos em combate.

O arquivo de inimigos reúne cinco inspeções que mostram como as operadoras processam os robôs. O registro de aprendizado acompanha as atividades realizadas; não representa uma nota nem garante domínio do conteúdo. As comparações contabilizadas vêm dos algoritmos implementados no jogo, não de uma fórmula de dano arbitrária.

<img src="docs/readme/operators.jpg" alt="Awa retira uma caixa e Komi tenta impedir a pilha de cair" width="100%">

## Conheça a equipe

| Operadora | Especialização |
| --- | --- |
| Lina | Linear Search — busca em qualquer vetor |
| Zerone | Binary Search — busca em dados ordenados |
| Maji | Merge Sort — ordenação de cargas maiores |
| Awa | Bubble Sort — ordenação econômica |
| Komi | Insertion Sort — ordenação de entradas pequenas ou quase ordenadas |
| Hyo | Hash Table — indexação e consultas repetidas |

A Instrutora acompanha o treinamento inicial. A campanha tem cenas narrativas, registros e uma galeria de ilustrações.

## Sobre o uso de IA

Queremos ser transparentes: o .vektor foi feito por estudantes para uma atividade acadêmica, não por artistas ou desenvolvedores de jogos profissionais. Utilizamos inteligência artificial para gerar ilustrações e auxiliar a programação, a escrita e a documentação. O projeto foi conduzido e revisado pela equipe, mas isso não equivale ao trabalho de profissionais especializados.

**Não apoiamos, de forma alguma, a substituição de artistas e programadores competentes por IA.** Reconhecemos o valor do conhecimento, do tempo e do trabalho criativo dessas pessoas. Sempre que possível, apoie artistas e desenvolvedores que se dedicam a entregar seus produtos.

O .vektor não será publicado em lojas, não tem fins comerciais e não buscamos remuneração. Foi pensado exclusivamente como projeto acadêmico, com eventual utilização em futuras turmas da disciplina.

## Como jogar

**Requisitos:** Node.js 20.19+ ou 22.12+, npm e navegador com WebGL 2 para a versão 3D.

```sh
npm install
npm run dev
```

Abra a URL local indicada pelo Vite. Se estiver atualizando uma versão anterior, preserve `.git`, `node_modules`, `package-lock.json` e os SFX locais; as dependências não mudaram.

A prévia offline Canvas 2D é gerada com `python make-preview.py` (ou `python make-preview.py --silent` sem músicas). Abra `preview.html` em um navegador. Também é possível usar `?offline` na URL do Vite para selecionar a versão 2D.

| Controle | Ação |
| --- | --- |
| Clique na operadora e na célula | Implantar |
| Clique em uma unidade | Inspecionar |
| 1–6 | Selecionar tipo de operadora |
| Espaço | Iniciar onda / pausar |
| Esc | Cancelar seleção |
| Enter | Completar / avançar fala |

O progresso fica salvo localmente no navegador. Não há servidor ou conta de usuário.

## Tecnologia e documentação

PlayCanvas standalone · JavaScript (ES modules) · Vite · Canvas 2D (prévia offline)

```sh
npm test
npm run build
npm run preview
```

- [Documento do projeto](docs/PROJECT.md) ([PDF](docs/PROJECT.pdf))
- [Histórico de desenvolvimento](CHANGELOG.md)
- [Áudio e créditos](public/assets/audio/README.md)

A versão 1.0.0 é candidata à entrega acadêmica: a validação final em PlayCanvas e com jogadores leigos deve ser realizada pela equipe.

## Créditos

Projeto acadêmico de Análise e Projeto de Algoritmos, desenvolvido pela equipe da disciplina. As ilustrações utilizam IA, conforme a declaração acima. A trilha provisória foi fornecida pela equipe e é atribuída aos respectivos titulares em [Áudio e créditos](public/assets/audio/README.md) e no jogo. A atribuição não constitui licença: antes de compartilhar com futuras turmas, verifique as permissões ou substitua as faixas. O jogo também funciona sem áudio.

<p align="center"><strong>.vektor</strong> · 2026</p>
