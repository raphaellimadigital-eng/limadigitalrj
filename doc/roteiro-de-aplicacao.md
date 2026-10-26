# Roteiro de aplicação das melhorias

Atualizado em **26/10/2026**. Complementa a [análise do projeto](analise-e-plano-de-melhoria.md).

Este documento organiza a implementação. Em 26/10/2026, as correções locais das etapas 1 e 2 foram aplicadas; um quarto modelo de confeitaria/cafeteria foi acrescentado e o enquadramento da foto da academia foi corrigido. Na etapa 3, foram preparados eventos locais de visita, abertura de modelo, clique no WhatsApp e tentativa de envio, sem dados dos campos. Sem destino de análise configurado, os eventos não são persistidos nem enviados. O painel Netlify exige login; teste real do formulário, ativação de métricas externas e publicação seguem pendentes.

Na revisão local da etapa 6, a inicial passou a abrir no tema claro, com tema escuro opcional; títulos, espaçamentos e áreas de cor foram suavizados, e duas miniaturas ganharam variantes menores. A etapa 7 continua dependente de acesso às contas. A etapa 8, publicação e conferência em produção, aguarda autorização.

## Resultado esperado da primeira rodada

- Página principal com contato e navegação mais claros, correções de acessibilidade e informações sobre uso dos dados baseadas na operação real.
- Quatro modelos acessíveis pela inicial: **imobiliária, retiro de igreja, academia/estúdio de treino e confeitaria/cafeteria**.
- Exemplos com imagens adequadas ao tamanho da tela e apresentação consistente como demonstrações.
- Prévia revisada em celular e computador, antes da publicação.
- Recebimento de contatos e medição verificados quando as respectivas contas estiverem disponíveis; registrar explicitamente qualquer dependência restante.

## Passos, na ordem de execução

### 1. Preparar uma versão de trabalho

Conferir as alterações já existentes, preservar o trabalho do usuário e separar a implementação em uma branch. Registrar a versão publicada de referência e preparar uma prévia. Não começar com migração de framework ou mudança de hospedagem.

**Entrega:** base identificada, alterações separadas e caminho definido para revisar e restaurar a versão anterior.

### 2. Corrigir o que pode atrapalhar o contato

Em `index.html` e `css/style.css`:

- Tirar o campo antispam da navegação por teclado e da apresentação acessível, preservando o funcionamento esperado pelo Netlify.
- Corrigir contraste do foco, placeholders e identificação dos campos nos dois temas.
- Orientar o preenchimento e validar o telefone, aceitando colagem e formatos atendidos.
- Ajustar o cabeçalho no limite entre menu móvel e desktop e alinhar ordem visual e ordem de foco.
- Preparar o aviso de uso dos dados e uma página própria, depois de confirmar com o responsável como o atendimento realmente funciona.

**Entrega:** formulário navegável, instruções claras, erros compreensíveis e cabeçalho sem quebras indesejadas nos tamanhos revisados. O recebimento real será conferido no passo 7.

### 3. Melhorar os dois modelos existentes

Em `exemplos/imobiliaria.html`, `exemplos/conferencia.html` e seus recursos:

- Gerar imagens WebP e variantes compatíveis com as áreas exibidas.
- Preservar os enquadramentos e informar dimensões ou reservar a proporção das imagens.
- Completar a interação por teclado das abas da conferência.
- Conferir que formulários demonstrativos não enviam inscrições ou pedidos de visita reais.
- Acrescentar ou padronizar o caminho comercial “Quero um site assim”, identificando que o contato é com a Lima Digital.

**Entrega:** os dois exemplos atuais preservados, mais leves e com interações e retorno à Lima Digital claros.

### 4. Construir o terceiro modelo

**Proposta:** uma academia ou estúdio de treino fictício, com identidade própria. O segmento amplia os exemplos para um negócio local com atendimento recorrente. A relação da Lima Digital com o CTI CrossBox ajuda a contextualizar a escolha, mas não autoriza reutilizar marca, fotos ou depoimentos do cliente.

| Modelo | Objetivo demonstrado |
|---|---|
| Imobiliária — existente | Apresentar um imóvel e despertar interesse em uma visita |
| Retiro de igreja — existente | Explicar um evento e orientar uma inscrição |
| Academia/estúdio — novo | Apresentar um negócio local e estimular uma aula experimental |

Estrutura da nova página:

1. Aviso de demonstração e acesso de volta à Lima Digital.
2. Apresentação do estúdio, proposta de treino e chamada para conhecer a aula experimental.
3. Modalidades, como funcional, força e mobilidade, com descrições objetivas.
4. Fotos ilustrativas do espaço e da experiência, com origem e permissão registradas.
5. Grade de horários fictícios, claramente contextualizada como exemplo.
6. Explicação de como seria a aula experimental e dúvidas frequentes.
7. Simulação de escolha de modalidade/horário, sem pedir nome ou telefone e sem enviar dados.
8. Chamada comercial identificada: “Quero um site assim para minha academia”, levando ao WhatsApp da Lima Digital.

Criar uma direção visual própria para o estúdio, diferente da imobiliária e do retiro. Usar HTML/CSS e apenas o JavaScript necessário. Não acrescentar pagamentos, área de aluno ou agenda real ao escopo desta demonstração.

**Entrega:** `exemplos/academia.html`, recursos visuais otimizados, aviso visível de negócio fictício, metadados próprios e `noindex`. A simulação informa “Demonstração: nenhum agendamento foi realizado”. Não inventar avaliações, resultados ou credenciais; não incluir o modelo no sitemap de páginas destinadas à indexação.

### 5. Apresentar os três modelos na página principal

Em `index.html` e `css/style.css`:

- Acrescentar o terceiro cartão e sua miniatura.
- Atualizar o texto “Duas landing pages” para uma apresentação dos três modelos.
- Usar três colunas em telas largas e uma coluna em telas menores como ponto de partida; definir o breakpoint conforme a legibilidade das miniaturas. Se duas colunas forem adequadas em tablet, manter o terceiro cartão com a mesma largura na linha seguinte.
- Ajustar tipografia e espaçamento das miniaturas para que título e botão não sejam cortados.
- Preservar os três cartões nos temas claro e escuro.
- Rever o subtítulo e as chamadas comerciais da inicial para dar mais clareza ao serviço prioritário, mantendo os demais serviços disponíveis.

**Entrega:** o visitante encontra os três modelos, entende o propósito de cada um e consegue abrir qualquer exemplo e retornar à Lima Digital.

### 6. Revisar a prévia

Conferir as áreas modificadas em 320/390, 768 e 1280 px, além dos dois lados dos breakpoints alterados. Revisar teclado, foco, contraste, imagens e botões. Na inicial, conferir os três cartões nos dois temas. Na nova demonstração, verificar que simulação e contato comercial têm destinos e mensagens diferentes.

Executar checagem de links, âncoras e recursos e medir a inicial e os três exemplos com condições registradas. Aplicar os demais testes conforme o que foi alterado; uma troca de texto isolada não exige repetir toda a revisão.

**Entrega:** uma prévia concreta para revisão, com correções aplicadas e limitações registradas. Não apresentar uma nota de desempenho sem medição.

### 7. Concluir o que depende de contas externas

Essa frente pode avançar em paralelo aos passos 2 a 6 quando houver acesso e informações.

- No Netlify, conferir detecção do formulário, registro de submissões e destino da notificação. Coordenar um envio de teste identificado, verificando painel, recebimento e página de retorno.
- Levantar se analytics já existe fora do código, evitando duplicidade. Configurar visitas e, com ferramenta que suporte os eventos necessários, interesse por serviço, abertura dos exemplos e cliques comerciais.
- Separar clique no WhatsApp, envio aceito e conversa recebida. Não enviar dados dos campos como parâmetros de analytics.
- Conferir Search Console e informações públicas da empresa.
- Confirmar material e autorizações para casos reais e depoimentos. Manter essa prova de trabalho separada dos modelos fictícios.

**Entrega:** cada integração registrada como verificada ou pendente com dependência explícita. Não inventar tokens ou publicar uma afirmação de recebimento sem conferir o fluxo.

### 8. Publicar e conferir os caminhos principais

Publicar a versão revisada pelo fluxo do repositório. Logo depois, conferir a inicial, os quatro modelos, contato, recursos e comportamento de erro. Revalidar redirecionamentos e bloqueio da documentação se as regras da hospedagem forem alteradas.

Atualizar o guia técnico e o backlog: marcar o que foi realmente concluído, manter pendências dependentes de acesso e registrar a versão publicada. Em falha relevante, restaurar a versão anterior pelo fluxo de publicação.

**Entrega:** site publicado com quatro modelos e registro verificável das melhorias aplicadas.

### 9. Evoluir com dados e trabalhos reais

Depois da primeira rodada, acompanhar visitas, cliques, contatos e orçamentos por 2 a 4 semanas, considerando o volume de tráfego. Usar os resultados e as prioridades comerciais para escolher a primeira página específica de serviço. Acrescentar casos reais e depoimentos autorizados conforme estiverem disponíveis.

Revisar cabeçalhos e cache de forma proporcional, verificando fontes, scripts e formulário antes de aplicar restrições. Evitar acumular novas páginas antes de completar as entregas da primeira rodada.

## Mapa dos arquivos

| Arquivo ou pasta | Trabalho previsto |
|---|---|
| `index.html` | Formulário, cabeçalho, chamadas e terceiro cartão |
| `css/style.css` | Contraste, foco, responsividade e grade dos modelos |
| `exemplos/imobiliaria.html` | Imagens, revisão do fluxo demonstrativo e contato comercial |
| `exemplos/conferencia.html` | Imagens, teclado das abas e contato comercial |
| `exemplos/academia.html` — novo | Terceiro modelo completo |
| `exemplos/img/academia-*` — novos | Fotos ilustrativas, variantes e miniatura |
| `privacidade.html` — novo | Informação baseada no tratamento real dos dados |
| `robots.txt` / `sitemap.xml` | Conferência das páginas indexáveis e datas significativas |
| Configuração da hospedagem | Integrações e, depois, cabeçalhos/cache compatíveis |
| `doc/` | Origem dos recursos, guia e tarefas concluídas ou pendentes |

## Organização das entregas

Separar as mudanças em lotes revisáveis: **correções essenciais → melhoria dos exemplos atuais → terceiro modelo → integração na inicial → medição e publicação**. A documentação deve acompanhar cada lote. A primeira rodada não exige abrir uma frente de migração tecnológica.

Estimativa inicial: **4 a 7 dias de trabalho ativo** para desenvolvimento, recursos visuais e revisão, sujeita ao refinamento do escopo. Espera por acessos, informações operacionais, material autorizado ou publicação acrescenta tempo de calendário. O terceiro modelo faz parte dessa estimativa; casos reais ainda sem material podem entrar depois.
