# Análise e plano de melhoria — Lima Digital

Data da análise: **25/10/2026**. Projeto: `C:\Projetos\limadigitalrj`.

Atualização de escopo em **26/10/2026**: o [roteiro de aplicação](roteiro-de-aplicacao.md) detalha a sequência da próxima rodada e inclui o terceiro modelo, de academia/estúdio de treino, como direção proposta.

## Diagnóstico

O projeto tem uma boa base para um site institucional de pequeno porte: arquitetura simples, identidade visual consistente, contato fácil e cuidados reais com HTML, acessibilidade e imagens. A evolução deve preservar essa simplicidade. Não há evidência de que migrar para React, Next.js, CMS ou banco de dados resolva os problemas encontrados.

As prioridades são garantir que os contatos sejam recebidos, corrigir barreiras de navegação, medir o interesse e demonstrar melhor a qualidade dos serviços. A falta de resultados comerciais apresentados é uma oportunidade de conteúdo; não é prova de que os serviços não entregam resultados.

## Escopo e evidências

- Leitura dos cinco HTMLs, CSS, regras de publicação, documentação e histórico recente do Git.
- Validação estática de 95 referências locais, incluindo imagens responsivas e âncoras: nenhum destino ausente, ID duplicado ou imagem sem atributo `alt`. O JSON-LD da inicial é JSON válido; isso não equivale a validar elegibilidade para resultados especiais do Google.
- Consultas HTTP somente de leitura ao site público e ao endereço antigo da Vercel.
- Inspeção visual da inicial no Chrome em desktop, celular e no limite de 921 px; inspeções de largura também em 320, 768, 1024 e 1280 px. Os cenários inspecionados não apresentaram rolagem horizontal; isso não substitui uma matriz completa de dispositivos.
- Menu móvel abriu e fechou por Escape. A troca entre temas funcionou. A árvore de acessibilidade do site publicado confirmou a exposição do campo antispam.
- Nenhum formulário foi enviado, mensagem enviada, configuração externa alterada ou código do site modificado nesta análise.

Não foram executados Lighthouse, PageSpeed Insights, auditoria completa com leitor de tela ou medição de tráfego real. Não foi acessado o painel do Netlify, Search Console ou analytics. Portanto, não há nota de desempenho nem confirmação do recebimento de mensagens.

### Situação publicada confirmada

| Verificação | Resultado observado | Consequência para o plano |
|---|---|---|
| `https://limadigitalrj.com.br/` | HTTP 200, servidor Netlify | O site já está acessível no domínio |
| Endereço HTTP e endereço com `www` | Ambos terminaram em `https://limadigitalrj.com.br/` | Os redirecionamentos básicos já funcionam; não foi registrada a cadeia completa de códigos intermediários |
| HTTPS | Requisição aceita sem ignorar validação de certificado; HSTS presente | A antiga pendência de ativar HTTPS precisa ser reconciliada |
| `/doc/pendencias.md` | HTTP 404 | A regra de bloqueio da documentação funcionou para a URL testada |
| Uma URL inexistente | HTTP 404 | A hospedagem devolveu status de erro correto nesse cenário |
| `https://lima-digital-seven.vercel.app/` | HTTP 404 | O endereço antigo não entregou uma cópia do site na consulta |
| Formulário publicado | `data-netlify` removido e `form-name` presente no HTML | Compatível com processamento pelo Netlify, mas insuficiente para comprovar submissão e notificação |
| Cabeçalhos da inicial | HSTS presente; CSP, `X-Content-Type-Options` e `X-Frame-Options` ausentes na resposta consultada | Avaliar melhorias proporcionais; não é evidência de invasão ou vulnerabilidade explorável |

## O que está bom e deve ser preservado

| Área | Evidência | Valor para o negócio |
|---|---|---|
| Arquitetura | HTML, CSS e pouco JavaScript, sem dependências de execução | Baixo custo de manutenção e publicação simples |
| Identidade | Preto e laranja, tipografia consistente e foto aérea própria em destaque | Marca reconhecível e conexão com o serviço de drone |
| Contato | WhatsApp por serviço, mensagens prontas, contatos no rodapé e formulário | Caminhos claros para pedir orçamento |
| Conteúdo de confiança | Clientes identificados, etapas da contratação, domínio no nome do cliente e separação entre gestão e verba de anúncios | Reduz dúvidas antes do orçamento |
| SEO básico | Título, descrição, canonical, metadados sociais, sitemap e dados estruturados | Base técnica já preparada para rastreamento e compartilhamento |
| Acessibilidade | `lang`, rótulos dos campos, skip link, foco visível, estado do menu e movimento reduzido | Várias decisões corretas já implementadas |
| Imagens da inicial | WebP, `srcset` na galeria, carregamento adiado e prioridade na imagem principal | Evita transferências desnecessárias em parte do site |
| Demonstrações | Avisos de conteúdo fictício e `noindex` | Apresenta o trabalho sem confundir exemplos com clientes reais |

## Achados que orientam a execução

### Prioridade 1 — contatos e acessibilidade

1. **Recebimento do formulário ainda não comprovado.** A marcação em [index.html](../index.html), linha 329, está preparada para Netlify Forms. A documentação local ainda deixa notificações como pendentes. O HTML publicado sugere detecção no deploy, mas só um teste conferido no painel e no destino da notificação valida o fluxo. A detecção precisa estar ativa na hospedagem, conforme a [documentação do Netlify](https://docs.netlify.com/manage/forms/setup/).
2. **Campo antispam invisível continua acessível.** Em `index.html:331`, a classe de `css/style.css:256` apenas desloca o conteúdo para fora da tela. O navegador publicado também o expõe como “Não preencha”. Corrigir a apresentação e a navegação sem remover o campo esperado pelo Netlify.
3. **Contraste insuficiente em alguns estados do tema claro.** O foco global laranja de `css/style.css:77` tem aproximadamente 2,63:1 sobre o fundo claro e 2,89:1 sobre branco. O placeholder claro tem aproximadamente 3,63:1 sobre branco. Reforçar foco, texto auxiliar e identificação dos campos. Para texto de tamanho normal, incluindo o placeholder, usar pelo menos [4,5:1](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html); para pistas visuais necessárias de componentes e estados, [3:1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html), conforme o W3C. Uma borda decorativa isolada não implica automaticamente descumprimento.
4. **WhatsApp aceita texto arbitrário.** `index.html:333` usa `type="tel"` e `required`, sem validação de formato. Orientar e validar dígitos sem impedir colagem, DDD ou uso internacional. Validação de formato não comprova a existência de uma conta no WhatsApp.

### Prioridade 2 — conversão, medição e consistência

5. **Medição não está implementada no código.** O script de analytics de `index.html:427` está comentado e tem `SEU_TOKEN`. Pode haver configuração externa não inspecionada. O plano deve separar visitas, cliques de intenção, contatos recebidos e vendas.
6. **O portfólio não sustenta igualmente todos os serviços.** Existem sete ofertas, três perfis de clientes, dois exemplos fictícios e uma galeria de drone. Faltam exemplos próprios de fotografia, criativos e resultados contextualizados. A análise não verificou os trabalhos dentro dos perfis externos.
7. **A proposta inicial é ampla.** O slogan cria identidade, mas o subtítulo lista muitos serviços. Hipótese comercial: sites como oferta principal, acompanhados por Instagram/Google e produção de imagem, podem deixar a decisão mais clara. Validar essa prioridade com o responsável antes de reorganizar o conteúdo.
8. **Falta informação sobre uso dos dados no formulário.** Não há aviso ou página explicando como nome, telefone e mensagem são tratados. Preparar conteúdo baseado na operação real, incluindo o processamento pelo Netlify. Não publicar textos que afirmem práticas ainda não adotadas.
9. **Cabeçalho comprimido perto de 921 px.** Na inspeção visual, a marca, “Como funciona” e “Pedir orçamento” quebraram em duas linhas. Ajustar o ponto em que o menu recolhe ou os espaçamentos; evitar uma mudança que apenas esconda conteúdo necessário.
10. **Abas da conferência têm suporte parcial ao teclado.** Em `exemplos/conferencia.html:208` e `299`, há semântica de abas, mas o script só trata clique. Botões ainda aceitam Enter/Espaço; faltam setas e gestão do foco esperadas pelo [padrão de abas do W3C](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/).
11. **Exemplos ainda usam JPEG sem variantes responsivas.** Os arquivos únicos referenciados por `img src` somam cerca de 1,24 MB na imobiliária e 0,70 MB na conferência, sem CSS e fontes. São somas de arquivos, não medições de transferência ou velocidade no navegador.

### Prioridade 3 — manutenção e crescimento

12. **Documentação mistura tarefas concluídas e futuras.** DNS, HTTPS e Vercel continuam como pendências antigas. `melhorias-futuras.md` sugere lançar um serviço do Google que já está ativo. Consolidar o acompanhamento para não repetir trabalho.
13. **Cabeçalhos podem ser reforçados.** Não há configuração local de cabeçalhos. Planejar `nosniff`, política de referenciador e restrição de enquadramento compatível com os usos do site. Se houver CSP, começar em modo de relatório, considerando scripts inline, fontes e formulário antes de bloquear recursos.
14. **Ordem visual e foco diferem no topo desktop.** O CSS reordena tema e menu em relação ao HTML. Alinhar as ordens para tornar a navegação por teclado previsível.
15. **Atualização depende de conferência manual.** WhatsApp e contatos aparecem em vários pontos; não há rotina de checagem no repositório. Uma validação leve e uma checklist atendem ao tamanho atual do projeto.

## Plano de execução

Esforços abaixo são estimativas de trabalho ativo, não prazos garantidos. Publicação, tokens, fotos, autorização de clientes e decisões comerciais podem ampliar o calendário.

### Etapa 1 — garantir a operação e corrigir barreiras

Janela sugerida: primeiros 2 a 3 dias. Esforço: aproximadamente 1 a 2 dias de trabalho ativo.

| Ação | Responsável / dependência | Critério de conclusão |
|---|---|---|
| Conferir formulário detectado, armazenamento e destino das notificações | Responsável com acesso ao Netlify; teste controlado coordenado | Uma submissão identificada como teste aparece no painel, chega ao destino esperado e leva à página correta; erro de envio não é tratado como sucesso |
| Ocultar corretamente o honeypot | Desenvolvimento | Campo permanece no contrato do Netlify, mas não aparece ao leitor de tela nem recebe foco por Tab |
| Corrigir contraste do foco, placeholder e identificação dos campos | Desenvolvimento | Foco perceptível nos dois temas; checagem de contraste do texto e dos estados aplicáveis, além de revisão visual |
| Validar e orientar o telefone | Desenvolvimento; definir formatos atendidos | Número brasileiro com e sem formatação e colagem funcionam; conteúdo inválido recebe instrução clara; formato internacional previsto continua aceito |
| Atualizar status das pendências já verificadas | Desenvolvimento | Documento diferencia “concluído e verificado”, “a confirmar” e “pendente”, com data |
| Elaborar aviso e página sobre uso dos dados | Responsável define a operação; desenvolvimento implementa | Texto corresponde ao tratamento real e fica acessível junto ao formulário e no rodapé |

### Etapa 2 — medir o interesse e tornar a oferta mais clara

Janela sugerida: primeira semana, após o recebimento de contatos estar validado. Esforço: aproximadamente 1 a 2 dias ativos, além das decisões do responsável.

| Ação | Responsável / dependência | Critério de conclusão |
|---|---|---|
| Levantar o que já está configurado de analytics e Search Console | Responsável com acesso às contas | Evita duplicar scripts; registra propriedade, destino e acesso responsável |
| Ativar medição de visitas | Responsável fornece configuração; desenvolvimento integra | Uma visita controlada aparece no destino esperado, sem erros no navegador |
| Definir e implementar medição de intenção | Escolha de ferramenta com suporte aos eventos necessários | Diferencia clique no WhatsApp por serviço e posição do botão; nenhum nome, telefone ou mensagem é enviado como parâmetro |
| Distinguir clique, envio e contato recebido | Desenvolvimento e operação | Visitar `obrigado.html` diretamente não conta como envio confirmado; clique no WhatsApp não conta como conversa recebida |
| Revisar título, subtítulo e hierarquia dos serviços | Responsável define oferta prioritária; desenvolvimento aplica | A primeira tela comunica público, serviço e próximo passo, mantendo a identidade e sem promessas não comprovadas |
| Ajustar cabeçalho, ordem do foco e abas do exemplo | Desenvolvimento | Sem quebras indesejadas no limite desktop; ordem de Tab coerente; abas com setas, estado e foco corretos |

O Cloudflare Web Analytics já está previsto no código e pode atender à leitura de visitas e experiência. Sua [documentação de métricas](https://developers.cloudflare.com/web-analytics/data-metrics/high-level-metrics/) não deve ser confundida com um plano completo de eventos de conversão. Escolher a instrumentação de cliques pelo requisito real antes de implementá-la.

### Etapa 3 — fortalecer a prova do trabalho e otimizar os exemplos

Janela sugerida: segunda semana. Esforço: aproximadamente 1 a 2 dias ativos, após receber material e autorizações.

| Ação | Responsável / dependência | Critério de conclusão |
|---|---|---|
| Preparar dois casos reais de serviços prioritários | Responsável fornece material e autorização | Cada caso informa contexto, entrega, imagens e resultado verificável; se não houver métrica, descreve a entrega sem inventar números |
| Acrescentar depoimentos quando disponíveis | Responsável obtém texto e autorização | Depoimento fiel, atribuição acordada e relação clara com o serviço |
| Completar a apresentação de fotografia e criativos | Responsável seleciona trabalhos próprios | Quem considera o serviço consegue ver exemplos relevantes no site |
| Revisar direitos e contexto das fotos das demonstrações | Responsável confirma origem e permissão | Mantém apenas material com origem e uso esclarecidos, ou substitui por alternativa adequada |
| Aplicar WebP, tamanhos responsivos e dimensões nas imagens dos exemplos | Desenvolvimento | Qualidade e enquadramento preservados; comparação antes/depois mostra redução da transferência em cenários equivalentes |
| Medir desempenho da inicial e dos dois exemplos | Desenvolvimento | Registra URLs, ferramenta, data e condições; corrige o principal gargalo identificado em vez de perseguir uma nota isolada |

Metas de experiência: LCP até 2,5 s, INP até 200 ms e CLS até 0,1 no percentil 75 dos dados reais, quando houver amostra. São as referências de [Core Web Vitals](https://web.dev/articles/vitals). Medições de laboratório ajudam no diagnóstico; não comprovam sozinhas essas metas em usuários reais.

### Etapa 4 — melhorar descoberta e manutenção

Janela sugerida: semanas 3 e 4, conforme o volume de contatos e capacidade de produção.

| Ação | Responsável / dependência | Critério de conclusão |
|---|---|---|
| Conferir indexação e sitemap no Search Console | Responsável com acesso | Página principal inspecionada, sitemap processado e problemas registrados; não prometer posição no Google |
| Criar uma página específica para o serviço prioritário | Evidências e conteúdo das etapas anteriores | Página com conteúdo próprio, trabalhos, região atendida, escopo, FAQ, contato, metadados, links internos e inclusão no sitemap |
| Harmonizar informações do site e Perfil da Empresa no Google | Responsável confirma valores e condições atuais | Nome, contatos, serviços e preços divulgados não se contradizem |
| Reforçar cabeçalhos e revisar cache | Desenvolvimento; verificar integrações | Fontes, temas, formulário e demonstrações continuam funcionando; evitar cache longo para arquivos sem estratégia de atualização |
| Criar uma validação leve de publicação | Desenvolvimento | Detecta arquivos/âncoras ausentes, JSON inválido e placeholders ativos indevidos; incluir revisão manual de contatos e formulário |
| Consolidar documentação | Desenvolvimento | Um backlog atual, guia de publicação e histórico separado; revisão mensal simples |

Atualizar `lastmod` no sitemap quando houver mudança significativa real de conteúdo, links ou dados estruturados. Não mudar a data automaticamente só para aparentar atualização: a [orientação do Google](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) pede precisão e não garante indexação ou ranking.

## Como acompanhar o resultado

| Indicador | Como usar |
|---|---|
| Visitas por origem e dispositivo | Entender quem chega ao site e em que tela |
| Cliques no WhatsApp por serviço e posição | Comparar interesse entre ofertas e botões; tratar como intenção |
| Submissões confirmadas no formulário | Contar apenas envios aceitos, separando testes e spam |
| Conversas efetivamente recebidas | Registrar manualmente, sem presumir que todo clique vira contato |
| Pedidos de orçamento e propostas fechadas | Entender qualidade dos contatos e resultado comercial |
| LCP, INP e CLS | Observar experiência por dispositivo, considerando amostra e condições |

Criar uma referência inicial de 2 a 4 semanas. Em tráfego baixo, avaliar números absolutos e relatos dos clientes; variações de poucas visitas não sustentam conclusões sobre conversão. Depois, comparar períodos equivalentes e mudar um elemento comercial relevante por vez. Não definir uma meta de aumento percentual sem referência inicial.

## Verificação de publicação, conforme a alteração

Sempre revisar as diferenças e conferir o conteúdo e os links afetados. Aplicar os demais itens às áreas alteradas: mudanças de layout pedem a matriz de telas; mudanças de formulário, medição ou hospedagem pedem as respectivas verificações. Um ajuste pequeno de texto não exige repetir toda a matriz. Na primeira rodada de melhorias, registrar uma revisão completa como referência.

- [ ] Revisar celular, tablet e desktop, incluindo 320, 390, 768, 921, 1024 e 1280 px.
- [ ] Conferir os dois temas, zoom de 200%, foco e navegação por teclado.
- [ ] Abrir e fechar menu por botão, Escape e seleção de link; conferir FAQ e abas.
- [ ] Conferir links de orçamento, telefone, exemplos, imagens e âncoras.
- [ ] Em alterações do formulário, validar envio controlado no ambiente adequado e conferir recebimento.
- [ ] Confirmar analytics sem duplicação, eventos sem dados dos campos e distinção entre intenção e contato.
- [ ] Conferir HTTPS, redirecionamentos, 404 e bloqueio de documentação após mudar regras de hospedagem.
- [ ] Revisar diferenças de código e conteúdo, usar prévia de publicação e registrar como restaurar a versão anterior.

## Decisões do responsável antes das etapas dependentes

1. Qual serviço deve receber o maior destaque e quais públicos têm prioridade.
2. Quem recebe os contatos, em quanto tempo responde e onde registra o atendimento.
3. Quais trabalhos e depoimentos têm autorização para publicação.
4. Quais informações de tratamento de dados correspondem à operação real.
5. Quem fornece ou configura os acessos de analytics, Search Console e Netlify, sem inserir credenciais na documentação.

Essas decisões não impedem os ajustes locais de acessibilidade, responsividade, imagens e documentação. Não é necessário refazer o site para iniciar o plano.
