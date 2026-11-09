# Pendências

Atualizado em 26/10/2026. Marque `[x]` quando concluir.

## Revisão local de 26/10/2026

- [x] Quatro modelos integrados à inicial e conferidos em celular, tablet e desktop, sem rolagem horizontal.
- [x] Tema claro inicial, tema escuro opcional, miniaturas otimizadas e checagem local de links, âncoras e recursos.
- [ ] Conferir recebimento real do formulário e notificação no painel Netlify com acesso autenticado.
- [ ] Ativar e verificar métricas externas após acesso à conta e definição do destino; os eventos locais atuais não são persistidos.
- [ ] Autorizar publicação e conferir as rotas no domínio após o deploy. Atualizar `<lastmod>` no momento da publicação.

## Visor pilotável e raio-x (08/11/2026)

- [ ] Testar no celular de verdade: arrastar a barra do visor, responder o raio-x e abrir o WhatsApp pelo botão do resultado.
- [ ] Conferir nos dois temas (claro e escuro) e com "reduzir movimento" ligado no sistema.
- [ ] Publicar e atualizar `<lastmod>` do `sitemap.xml` se a data mudar.

## Alta prioridade: colocar o site no ar com o domínio

- [ ] **Trocar os servidores DNS no Registro.br.** Use os 4 servidores que o Netlify mostra em *Domains → limadigitalrj.com.br → Name servers*. Caminho no Registro.br: quadro **DNS → Alterar servidores DNS**. Não use a opção "Provedor de serviços".
- [ ] **Ligar o HTTPS (cadeado).** Quando sumir o aviso "Netlify DNS propagating...", vá em *Domain management → HTTPS → Verify DNS configuration*.
- [ ] **Testar os dois endereços:** `limadigitalrj.com.br` e `www.limadigitalrj.com.br`.
- [ ] **Ativar o aviso por e-mail do formulário.** Netlify → *Forms* → *Enable form detection* (se aparecer) → aba *Submission notifications* → *Email notification* → formulário **contato**. Depois envie um teste pelo site e confira também a caixa de spam.
- [ ] **Desligar o site antigo na Vercel** (`lima-digital-seven.vercel.app`), para não existirem dois sites iguais no Google.

## Média prioridade: depende de dados seus

- [ ] **CNPJ no rodapé.** No `index.html`, procure `CNPJ 00.000.000/0001-00`, troque pelo número real e apague as marcas de comentário (`<!--` e `-->`) daquela linha.
- [ ] **Estatísticas de visitas (Cloudflare Web Analytics, grátis e sem cookies).** Crie a conta em dash.cloudflare.com → *Web Analytics* → *Add a site* → copie o token. No fim do `index.html`, troque `SEU_TOKEN` e apague as marcas de comentário.
- [ ] **Google Search Console.** Cadastre `limadigitalrj.com.br` e envie `https://limadigitalrj.com.br/sitemap.xml`.
- [ ] **Depoimentos reais.** Peça uma frase a cada cliente (CTI CrossBox, Torcida Fla São José, Ele Reina), com nome e autorização para publicar.
- [ ] **Definir preços** de gestão de Instagram, tráfego pago, fotografia, drone e criativos. Os de site já estão definidos: R$ 500 a 1.500, mais R$ 50 a 150 por mês de manutenção.

## Adiado (não agora)

- [ ] **E-mail profissional** (`contato@limadigitalrj.com.br`). Por enquanto fica o Gmail. Quando for criar, a opção grátis é o Zoho Mail; depois troque o Gmail no `index.html` (contato, rodapé e dados estruturados).
- [ ] **CNAE do MEI.** Foto (7420-0/01), drone (7420-0/02) e vídeo (5912-0/99) cabem no MEI. Sites, gestão de Instagram e tráfego pago não têm ocupação de MEI. Ver com contador ou Sebrae quando for formalizar esses serviços.

## Autorizações de imagem

- [ ] **Fotos do exemplo de retiro** (`exemplos/img/culto-*.jpg`). Se não forem suas, confirme a licença. A foto da roda de violão mostra rostos, então peça autorização a quem aparece ou troque a foto.
- [ ] **Casa do exemplo da imobiliária.** É uma casa real fotografada com drone num anúncio fictício. Confirme que o dono autoriza.

## Conteúdo que ainda falta

- [ ] **Fotos de eventos** (corporativos e de igreja) para a página inicial, quando tiver os primeiros trabalhos.
- [ ] **Portfólio de fotografia**, porque hoje só há trabalhos com drone.
- [x] **Perfil da Empresa no Google** virou serviço ativo em 20/10 (site, posts e catálogo do WhatsApp).
- [x] **Perfil da Empresa no Google da Lima Digital — verificado em 21/10** (nome no Google: "Lima Digital RJ")
  - [x] Perfil criado: nome, categoria "Agência de marketing digital", telefone, site e horário
  - [x] Verificação aprovada
  - [x] Área de atendimento: Rio e Baixada
  - [x] Serviços, descrição e fotos
  - [x] Primeira publicação: "A Lima Digital chegou ao Google!"
  - [x] Link do perfil no site (contato, rodapé e dados estruturados): https://maps.google.com/?cid=13539286264367947364 · 21/10
  - [ ] Apagar a avaliação feita pela própria conta (o dono não pode avaliar a própria empresa)
  - [ ] Revisar os preços dos produtos no Google (hoje: site R$ 400, Instagram R$ 500, drone R$ 500)
  - [ ] Pedir avaliação aos 2 clientes pelo WhatsApp (link de "Solicitar avaliações")
