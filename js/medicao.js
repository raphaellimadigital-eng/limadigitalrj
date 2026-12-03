/* Eventos locais, sem rede, cookies ou dados dos campos. Conectar um destino de análise apenas após configurá-lo. */
(function () {
  'use strict';

  var paginas = {
    'index.html': 'inicio',
    'imobiliaria.html': 'modelo_imobiliaria',
    'conferencia.html': 'modelo_retiro',
    'academia.html': 'modelo_academia',
    'cafeteria.html': 'modelo_cafeteria',
    'privacidade.html': 'privacidade',
    'obrigado.html': 'retorno_formulario'
  };
  var servicos = {
    'Sites e landing pages': 'sites',
    'Site ou landing page': 'sites',
    'Gestão de Instagram': 'instagram',
    'Tráfego pago': 'trafego',
    'Fotografia': 'fotografia',
    'Drone': 'drone',
    'Criativos para anúncio': 'criativos',
    'Perfil da Empresa no Google': 'perfil_google'
  };
  var arquivo = location.pathname.split('/').pop() || 'index.html';
  var pagina = paginas[arquivo] || 'outra';
  var eventos = window.limaDigitalEventos = window.limaDigitalEventos || [];

  function registrar(tipo, detalhes) {
    var evento = Object.assign({ tipo: tipo, pagina: pagina }, detalhes || {});
    eventos.push(evento);
    window.dispatchEvent(new CustomEvent('limadigital:evento', { detail: evento }));
  }

  registrar('visita_pagina');

  document.addEventListener('click', function (e) {
    var link = e.target.closest && e.target.closest('a[href]');
    if (!link) return;

    if (link.classList.contains('exemplo') || link.classList.contains('port-abrir')) {
      var destino = link.getAttribute('href').split('/').pop();
      registrar('abertura_modelo', { modelo: paginas[destino] || 'outro' });
    }

    if (link.hostname !== 'wa.me') return;
    var cartao = link.closest('.serv, .obj-item');
    var titulo = cartao && cartao.querySelector('h3, h4');
    var origem = 'outro';
    if (link.classList.contains('whats-flutuante')) origem = 'flutuante';
    else if (cartao) origem = 'servico';
    else if (link.closest('.menu')) origem = 'menu';
    else if (link.closest('.hero')) origem = 'hero';
    else if (link.closest('.raiox-painel')) origem = 'raio_x';
    else if (link.closest('.galeria-cta')) origem = 'galeria';
    else if (link.closest('.port')) origem = 'exemplos';
    else if (link.closest('.voo-fim')) origem = 'como_funciona';
    else if (link.closest('.quem')) origem = 'quem_faz';
    else if (link.closest('.canais, .contato-whats')) origem = 'contato';
    else if (link.closest('.demo, .aviso')) origem = 'modelo';
    else if (link.closest('footer')) origem = 'rodape';
    registrar('clique_whatsapp', {
      origem: origem,
      servico: titulo ? (servicos[titulo.textContent.trim()] || 'outro') : 'geral'
    });
  });

  var formulario = document.querySelector('form[name="contato"]');
  if (formulario) {
    formulario.addEventListener('submit', function (e) {
      if (!e.defaultPrevented) registrar('tentativa_formulario');
    });
  }
})();
