# .vektor — Revisão 08
Sprint 08 / v0.8.0 — Experiência, movimento e áudio

## Escopo
A Sprint 08 preserva as seis operadoras, sete laboratórios, oito operações, seis desafios práticos e a progressão anterior. A prioridade é separar estudo guiado de experimentação livre, reorganizar a navegação, esclarecer o registro de aprendizado e distinguir visualmente os tipos de processamento.

## Central de estudo
O menu principal contém Continuar, Operações, Laboratório, Operadoras e Registros. Configurações e Créditos ficam no rodapé. O treinamento guiado foi movido para Operações. A central de Laboratório oferece atividades individuais, simulador livre e Meu aprendizado.

### Demonstrações guiadas
As seis demonstrações usam estados produzidos pelos geradores reais de algoritmos. Cada uma tem entrada fixa, explicações da operadora, retrato, contador de comparações, progresso e ação contextual. Não há alteração de algoritmo, vetor, chave, capacidade, reprodução automática ou salto para o final. É possível retroceder apenas um passo por vez, sair e rever a demonstração. A etapa do laboratório só é liberada após chegar ao estado final.

### Simulador livre
Conserva os vetores personalizados, seleção de algoritmo, entradas pré-definidas, comparação de estratégias e reprodução com controle de velocidade. Configurações e comparação ficam recolhidas por padrão. Os dados ocupam o painel principal, com cores por algoritmo, destaque de pares e representação das partes da intercalação. O simulador livre não libera o laboratório guiado.

### Meu aprendizado
Mostra laboratórios concluídos, exercícios independentes resolvidos e desafios vencidos, distinguindo atividade de domínio do conteúdo. Sugere uma revisão baseada em respostas incorretas na primeira tentativa ou um laboratório ainda não concluído. Possui atalhos de revisão e de demonstração. Os registros permanecem no armazenamento local existente.

## Movimento
Entradas de telas, painéis, retratos e modais possuem animações curtas. Operações, início de ondas e entrada do boss possuem faixas animadas. As faixas bloqueiam temporariamente as ações e a simulação, sem consumir tempo de deslocamento durante sua exibição. O treinamento restrito não recebe as faixas de operação e onda. A preferência de redução de movimento do sistema é respeitada. As transições para resultados foram acrescentadas. A HUD existente foi preservada.

## Processamento
A ordenação modifica somente o vetor e seu estado. Ela não remove consultas. A indexação constrói a estrutura auxiliar. Uma busca concluída remove uma consulta; somente a conclusão de todas as consultas neutraliza o inimigo. Nos bosses a neutralização exige todos os módulos. A Sprint 08 diferencia os eventos sorted, indexed, hit e resolved; os ordenadores e a construção de índice usam pulsos, sem partículas de impacto. O renderer 2D acrescenta um rótulo breve de conclusão da preparação junto ao alvo. Seis testes verificam os três ordenadores em vetores e módulos. Os atributos e ondas permanecem inalterados nesta revisão; o balanceamento manual continua pendente.

## Áudio
Nove arquivos MP3 enviados pela equipe foram convertidos para OGG Vorbis, 44,1 kHz, com normalização de loudness a -18 LUFS como alvo e pico verdadeiro de -2 dBTP como alvo. A música inicia após interação, usa crossfade e respeita o controle de volume. Vitória e derrota não entram em loop. Efeitos são opcionais e permanecem ausentes nesta entrega; os eventos estão preparados para integração futura. Há limitação de simultaneidade e repetição de SFX.

| Contexto | Faixa fornecida |
|---|---|
| Menu | Persona 5 OST — Royal Days |
| Laboratório | Yakuza 0 OST — Money Makes Money |
| Tutorial | Yakuza 0 OST — Force Addiction |
| História | Persona 5 OST — Beneath The Mask (Instrumental Edition) |
| Preparação | Persona 5 OST — Take A Short Rest |
| Batalha | Arknights OST — avg aboutfuture |
| Boss | OsamaSon — Baghdad (Instrumental) |
| Vitória | Persona 5 OST — Victory |
| Derrota | Playboi Carti — Long Time (Instrumental) |

Os créditos reproduzem as informações fornecidas pela equipe, não constituem verificação de titularidade ou autorização. As músicas são provisórias para avaliação local. Antes de publicação/distribuição pública, verificar as licenças ou substituir as faixas.

## Validação e pendências
57 testes automatizados aprovados, incluindo os 49 anteriores. As seis demonstrações foram percorridas no Chromium, com bloqueio de saída antecipada e verificação de layout da busca binária em cinco dimensões. A navegação da central, simulador livre e apresentação de onda foram verificadas na prévia 2D. O áudio foi testado no Chromium com três faixas reais: menu, laboratório e vitória. O mapeamento dos nove contextos e cabeçalhos OGG tem teste automatizado. Não foram ouvidas integralmente todas as faixas nem verificados pontos de loop musical. O PlayCanvas/Vite não foi executado no ambiente: Vite não está instalado. Validar os efeitos 3D, transições e áudio na máquina da equipe. O conteúdo de campanha e o balanceamento foram mantidos para a próxima discussão.

## Execução
As dependências permanecem idênticas à Sprint 07. Preservar .git, node_modules, package-lock.json e SFX locais. Executar npm run dev e npm test. A prévia HTML inclui os assets e a música. Para gerar uma prévia sem música, executar python make-preview.py --silent. Para entrega pública, preparar versão com músicas autorizadas.
