# .vektor — v0.9.0
Tower defense educacional sobre análise de algoritmos. PlayCanvas standalone, Vite e JavaScript.

## Executar
Requisitos: Node.js 20.19+ ou 22.12+, npm e navegador com WebGL 2.

```sh
npm install
npm run dev
npm test
npm run build
```

Se estiver atualizando a Sprint 08, mantenha `.git`, `node_modules`, `package-lock.json` e o áudio local. As dependências não mudaram. Não é preciso reinstalar. O Vite indica a URL local. `npm run preview` serve o build. `preview.html` é a alternativa Canvas 2D autossuficiente; `?offline` seleciona 2D no Vite. Falha de inicialização 3D também aciona o fallback.

## Jogo
- Seis operadoras: Lina (linear), Zerone (binária), Maji (merge), Awa (bubble), Komi (insertion), Hyo (hash).
- Sete laboratórios e oito operações em dois setores, mais treinamento restrito. Na formação, selecione até quatro tipos, incluindo Lina ou Hyo.
- Clique em uma operadora e uma célula válida para implantar. Clique em uma unidade para inspecionar. Teclas 1–6, Esc, Espaço e Enter (diálogos). Na campanha, o limite é seis unidades implantadas.
- A tabela hash usa encadeamento separado. Seus passos e comparações são métricas separadas. O contador de memória mede gavetas + chaves dos índices concluídos ativos, não bytes.
- Cenas narrativas em `src/dialogues.json`, com Registros e histórico. Progresso local preservado.

## Sprint 07 — Ensino
- Seis demonstrações geradas pela execução dos algoritmos: reproduzir, pausar, voltar, avançar, velocidade e busca na linha do tempo.
- Simulador com entradas de até 64 inteiros, chave, capacidade hash e comparação de consultas.
- 21 exercícios independentes, dicas progressivas, relatório local e seis práticas de combate exclusivas.
- Diálogos elevados, controles persistentes, rolagem interna, opção de texto ampliado e avanço automático nas cenas.

## Áudio
Coloque as suas faixas em `public/assets/audio/music/` e efeitos em `public/assets/audio/sfx/`. Consulte `public/assets/audio/README.md`. Nenhum áudio é obrigatório.

## Documentação e validação
`docs/PROJECT.md` e `docs/PROJECT.pdf` são os documentos internos da revisão 09. `npm test`: 64 testes passaram neste ambiente. A prévia 2D foi exercitada no Chromium com armazenamento simulado. PlayCanvas e Vite não estavam no cache npm; valide a renderização 3D e o build na sua máquina. Balanceamento e textos narrativos provisórios.

## Sprint 08
Central de estudo, simulador guiado separado, transições e trilha provisória. Áudio em public/assets/audio/music; efeitos opcionais em sfx. Créditos no jogo e em docs/PROJECT.md. As faixas foram fornecidas pela equipe; não há licença de distribuição verificada. Para prévia sem áudio: `python make-preview.py --silent`.

## Sprint 09
Key Visual da Lina, 11 ilustrações na galeria (duas CGs desbloqueáveis), Instrutora v2, carregamento contextual com progresso real, cinco inspeções de bancada acessíveis por Registros e campanha. Sem novos algoritmos, personagens ou operações.
