# JOGOS VORAZES — especificação do projeto

## Identidade visual
- Substituir completamente a marca DOS SONHOS MÁGICOS por **JOGOS VORAZES**.
- Direção visual: Halloween sombrio, elegante e cinematográfico; preto, roxo profundo, laranja queimado, vermelho escuro e detalhes metálicos.
- Não usar estética de Fazenda/BARN nem magia de sonhos.
- Não usar logotipo inventado.

## Participantes e imagens
Usar somente estas três imagens originais fornecidas pelo usuário, cada uma no card correspondente:
1. **Heloisa Martins** — foto do casal junto.
2. **BARN 3** — pôster Big A Reality Brasil.
3. **felipinhoalves00** — foto com filtro de cachorrinho.

Não incluir THE LEGENDS, Jordana ou Samira. Não gerar imagens por IA.
Arquivos esperados em `public/participants/`:
- `heloisa-martins.webp`
- `barn-3.webp`
- `felipinhoalves00.webp`

## Votação
Pergunta: **QUEM DEVE FICAR?** A votação é para permanência; vence quem tiver mais votos equivalentes.

### Primeira tela
Antes de exibir os participantes, mostrar **ESCOLHA COMO VOCÊ QUER VOTAR**:
- **VOTO DA TORCIDA** — 1 clique = 1 voto.
- **VOTO ÚNICO** — uma utilização = 10.000 votos.
Após a escolha, exibir os três cards. Manter o botão **TROCAR MODALIDADE** acessível no celular.

### Voto da Torcida
- Botão: **VOTAR — +1 VOTO**.
- Cada clique válido registra exatamente 1 voto.
- Sem limite diário, semanal, mensal ou total.
- Intervalo solicitado entre cliques: **65 milissegundos (0,065 segundo)**.
- A cada 150 votos de torcida, interromper a sequência e mostrar a verificação: **“Votou demais, verifique se você é realmente um humano”**. Só continuar após validação bem-sucedida.
- Aplicar proteção contra automação e abuso no servidor; o intervalo do navegador não é mecanismo de segurança.

### Voto Único
- Botão: **VOTAR — 10.000 VOTOS**.
- Uma única utilização por identidade de usuário/sessão durante toda a votação.
- Escolher apenas um participante; registrar 10.000 votos equivalentes.
- Persistir o bloqueio no backend/banco de dados e rejeitar tentativas repetidas no servidor.
- Após usar, esconder/desabilitar Voto Único para essa identidade. Ao trocar modalidade, deixar disponível somente Voto da Torcida.

## Privacidade e apuração
- Não exibir ao público contagens, ranking, porcentagens ou resultados.
- Resultado administrativo = votos da torcida + equivalência dos votos únicos.
- Guardar participante, modalidade, quantidade, equivalência, data/hora e identificador seguro.
- A apuração deve percorrer todos os registros/páginas, sem truncar nos primeiros 1.000.

## Administração
Painel privado com autenticação real no servidor (não colocar senha administrativa em JavaScript público nem em arquivo versionado).
Exibir totais por participante/modalidade, equivalências, porcentagens, ranking, status e histórico.
Ações: **ENCERRAR VOTAÇÃO**, **REABRIR VOTAÇÃO** e **ZERAR VOTOS** (esta última exige confirmação).
Encerrar bloqueia novos votos sem apagar resultados.

## Requisitos técnicos obrigatórios
- A votação, o bloqueio do Voto Único, a verificação humana, a autorização administrativa e o encerramento devem ser validados no backend/banco de dados.
- Não tratar localStorage, cookie editável ou código frontend como proteção suficiente.
- Configurar banco de dados e segredos no ambiente de hospedagem; não publicar senha, chaves privadas ou tokens.
- Interface responsiva, acessível e otimizada para celular.

## Estado da entrega
Este documento registra os requisitos aprovados pelo usuário. A implementação só deve ser considerada concluída depois que os três arquivos de imagem forem adicionados a `public/participants/`, o backend for configurado e os fluxos forem testados.
