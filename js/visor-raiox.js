/* Visor pilotável (modo drone) e raio-x do negócio.
   Sem dependências. Se este arquivo não carregar, o visor fica como antes
   e o botão do raio-x continua abrindo o WhatsApp com uma mensagem geral. */
(function () {
  'use strict';

  var reduzir = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var WHATS = 'https://wa.me/5521982232973?text=';

  /* ---------------------------------------------------------------------------
     1. Visor pilotável
     ------------------------------------------------------------------------- */
  var visor = document.querySelector('.hero .visor');
  if (visor) montarVisor(visor);

  function montarVisor(visor) {
    var picture = visor.querySelector('picture');
    if (!picture) return;

    // A foto passa a ficar dentro de uma "cena" que aproxima e afasta
    var cena = document.createElement('div');
    cena.className = 'visor-cena';
    visor.insertBefore(cena, picture);
    cena.appendChild(picture);

    var sombra = document.createElement('div');
    sombra.className = 'visor-sombra';
    sombra.setAttribute('aria-hidden', 'true');
    visor.insertBefore(sombra, cena.nextSibling);

    var hud = document.createElement('div');
    hud.className = 'hud';
    hud.setAttribute('aria-hidden', 'true');
    hud.innerHTML =
      '<div class="hud-topo"><span class="hud-rec"><i></i><span data-hud="rec">REC 00:00</span></span>' +
      '<span class="hud-bateria"><span class="hud-sinal"><span></span><span></span><span></span><span></span></span><span data-hud="bat">87%</span></span></div>' +
      '<div class="hud-bussola"><div class="hud-fita"></div></div><div class="hud-seta"></div>' +
      '<div class="hud-base"><div class="hud-tele"><span class="hud-alt" data-hud="alt">120<small>M</small></span>' +
      '<span class="hud-vs"><span class="hud-k">V.S</span> <span data-hud="vs">0.0</span> m/s · <span class="hud-k">Dist</span> <span data-hud="dist">324</span> m</span>' +
      '<span data-hud="gps">22°56\'07"S 42°29\'09"O</span></div>' +
      '<div class="hud-ficha"><span>4K · 30 fps</span><span>1/1000 · ISO 100</span></div></div>';
    visor.appendChild(hud);

    var alt = document.createElement('div');
    alt.className = 'altitude';
    alt.tabIndex = 0;
    alt.setAttribute('role', 'slider');
    alt.setAttribute('aria-label', 'Altura do drone');
    alt.setAttribute('aria-valuemin', '0');
    alt.setAttribute('aria-valuemax', '120');
    alt.innerHTML =
      '<div class="altitude-trilho"><div class="altitude-preenche"></div></div>' +
      '<span class="altitude-marca" style="bottom:8px">0</span>' +
      '<span class="altitude-marca" style="bottom:calc(8px + (100% - 16px) * .5)">60</span>' +
      '<span class="altitude-marca" style="bottom:calc(100% - 8px)">120</span>' +
      '<div class="altitude-botao"></div>';
    visor.appendChild(alt);

    var aviso = document.createElement('div');
    aviso.className = 'visor-aviso';
    aviso.setAttribute('aria-hidden', 'true');
    aviso.textContent = 'Arraste para pilotar';
    visor.appendChild(aviso);

    visor.classList.add('visor-ativo');
    var dica = document.querySelector('.dica-voo');
    if (dica) dica.hidden = false;

    // Bússola
    var fita = hud.querySelector('.hud-fita');
    var PX = 3;
    var nomes = { 0: 'N', 45: 'NE', 90: 'L', 135: 'SE', 180: 'S', 225: 'SO', 270: 'O', 315: 'NO' };
    var html = '';
    for (var d = -360; d <= 720; d += 15) {
      var n = ((d % 360) + 360) % 360;
      if (n % 45 === 0) html += '<span class="maior' + (nomes[n].length === 1 ? ' cardeal' : '') + '" style="left:' + d * PX + 'px"><b>' + nomes[n] + '</b><i></i></span>';
      else html += '<span style="left:' + d * PX + 'px"><i></i></span>';
    }
    fita.innerHTML = html;

    var el = {};
    hud.querySelectorAll('[data-hud]').forEach(function (n) { el[n.getAttribute('data-hud')] = n; });
    var botao = alt.querySelector('.altitude-botao');
    var preenche = alt.querySelector('.altitude-preenche');

    // Começa a 120 m: o mesmo enquadramento que o visor sempre teve
    var alvo = 120, atual = 120, anterior = 120, vs = 0;
    var px = 0, py = 0, tx = 0, ty = 0;
    var mexeu = false, visivel = true, mouse = false;
    var inicio = performance.now();

    function setAlvo(v, doUsuario) {
      alvo = Math.max(0, Math.min(120, v));
      if (doUsuario && !mexeu) { mexeu = true; aviso.classList.add('some'); }
    }
    function dms(v, pos, neg) {
      var s = v < 0 ? neg : pos; v = Math.abs(v);
      var g = Math.floor(v), m = Math.floor((v - g) * 60), sec = Math.round(((v - g) * 60 - m) * 60) % 60;
      return g + '°' + (m < 10 ? '0' : '') + m + "'" + (sec < 10 ? '0' : '') + sec + '"' + s;
    }
    function quadro(agora) {
      if (visivel) {
        atual += (alvo - atual) * (reduzir ? 1 : 0.08);
        if (Math.abs(alvo - atual) < 0.05) atual = alvo;
        vs = vs * 0.85 + (atual - anterior) * 60 * 0.15; anterior = atual;
        if (!reduzir && !mouse) { var t = agora / 1000; tx = Math.sin(t * 0.23) * 0.4; ty = Math.cos(t * 0.19) * 0.3; }
        px += (tx - px) * 0.05; py += (ty - py) * 0.05;

        var esc = 1 + (120 - atual) / 120 * 1.6;
        var mx = (esc - 1) * visor.clientWidth * 0.45, my = (esc - 1) * visor.clientHeight * 0.45;
        cena.style.transform = 'translate(' + (-px * mx).toFixed(1) + 'px,' + (-py * my).toFixed(1) + 'px) scale(' + esc.toFixed(4) + ')';

        var p = atual / 120, a = Math.round(atual);
        botao.style.bottom = 'calc(8px + (100% - 16px) * ' + p.toFixed(4) + ')';
        preenche.style.height = (p * 100).toFixed(2) + '%';
        el.alt.innerHTML = a + '<small>M</small>';
        el.vs.textContent = (Math.abs(vs) < 0.05 ? 0 : vs).toFixed(1);
        el.dist.textContent = Math.round(60 + atual * 2.2);
        fita.style.transform = 'translateX(' + (fita.parentNode.clientWidth / 2 - (205 + px * 25) * PX).toFixed(1) + 'px)';
        el.gps.textContent = dms(-22.93531 + py * 0.0003, 'N', 'S') + ' ' + dms(-42.48592 + px * 0.0004, 'L', 'O');
        var seg = Math.floor((agora - inicio) / 1000), min = Math.floor(seg / 60);
        el.rec.textContent = 'REC ' + (min < 10 ? '0' : '') + min + ':' + (seg % 60 < 10 ? '0' : '') + (seg % 60);
        el.bat.textContent = Math.max(20, 87 - Math.floor(seg / 40)) + '%';
        alt.setAttribute('aria-valuenow', a);
        alt.setAttribute('aria-valuetext', a + ' metros');
      }
      requestAnimationFrame(quadro);
    }
    requestAnimationFrame(quadro);

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (e) { visivel = e[0].isIntersecting; }).observe(visor);
    }

    // Demonstração: logo depois de abrir, o drone desce até a igreja e volta
    if (!reduzir) {
      setTimeout(function () {
        if (mexeu) return;
        var t0 = performance.now();
        (function demo(agora) {
          if (mexeu) return;
          var p = Math.min(1, (agora - t0) / 4200);
          alvo = 120 - 95 * Math.sin(Math.PI * p); // desce e volta
          if (p < 1) requestAnimationFrame(demo); else alvo = 120;
        })(t0);
      }, 900);
    }

    function deY(y) { var r = alt.getBoundingClientRect(); return (1 - (y - r.top - 8) / (r.height - 16)) * 120; }
    alt.addEventListener('pointerdown', function (e) { alt.setPointerCapture(e.pointerId); setAlvo(deY(e.clientY), true); e.preventDefault(); });
    alt.addEventListener('pointermove', function (e) { if (alt.hasPointerCapture(e.pointerId)) setAlvo(deY(e.clientY), true); });
    alt.addEventListener('keydown', function (e) {
      var passos = { ArrowUp: 5, ArrowRight: 5, ArrowDown: -5, ArrowLeft: -5, PageUp: 20, PageDown: -20 };
      if (e.key in passos) { setAlvo(alvo + passos[e.key], true); e.preventDefault(); }
      else if (e.key === 'Home') { setAlvo(0, true); e.preventDefault(); }
      else if (e.key === 'End') { setAlvo(120, true); e.preventDefault(); }
    });
    visor.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse') return;
      mouse = true;
      var r = visor.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
    });
    visor.addEventListener('pointerleave', function () { mouse = false; });
  }

  /* ---------------------------------------------------------------------------
     2. Raio-x do negócio
     ------------------------------------------------------------------------- */
  var form = document.getElementById('raiox-perguntas');
  if (!form) return;

  var PERGUNTAS = [
    { id: 'google', servico: 'Perfil da Empresa no Google', porque: 'Para aparecer no Maps quando alguém procura o que você oferece perto de casa.' },
    { id: 'site', servico: 'Site ou landing page', porque: 'Um endereço seu, bonito no celular e com botão de WhatsApp, que não depende só do Instagram.' },
    { id: 'insta', servico: 'Gestão de Instagram', porque: 'Posts e artes no padrão da sua marca, com planejamento e relatório todo mês.' },
    { id: 'foto', servico: 'Fotografia', porque: 'Fotos do espaço, da equipe e dos produtos, entregues em até 48 horas.' },
    { id: 'ads', servico: 'Tráfego pago', porque: 'Anúncios levando gente para o seu WhatsApp, com acompanhamento do resultado.' },
    { id: 'drone', servico: 'Drone', porque: 'Imagens aéreas que mostram o tamanho e a localização do imóvel, obra ou evento.' }
  ];

  var $ = function (id) { return document.getElementById(id); };
  var nivel = $('raiox-nivel'), metros = $('raiox-metros'), estagio = $('raiox-estagio'), descricao = $('raiox-descricao');
  var progresso = $('raiox-progresso'), sugestoes = $('raiox-sugestoes'), zap = $('raiox-zap'), msg = $('raiox-msg');
  var negocio = $('raiox-negocio'), copiar = $('raiox-copiar');
  var mini = $('raiox-mini'), miniTexto = $('raiox-mini-texto'), miniBarra = $('raiox-mini-barra');
  var flutuante = document.querySelector('.whats-flutuante');
  var mostrado = 0, ultimoRegistro = '';

  function contar(ate) {
    if (reduzir) { metros.innerHTML = ate + '<small>m</small>'; mostrado = ate; return; }
    var de = mostrado, t0 = performance.now();
    (function passo(agora) {
      var p = Math.min(1, (agora - t0) / 600);
      metros.innerHTML = Math.round(de + (ate - de) * (1 - Math.pow(1 - p, 3))) + '<small>m</small>';
      if (p < 1) requestAnimationFrame(passo); else mostrado = ate;
    })(t0);
  }

  function atualizar() {
    var soma = 0, respondidas = 0, faltam = [];
    PERGUNTAS.forEach(function (q) {
      var marcada = form.querySelector('input[name="' + q.id + '"]:checked');
      var bloco = $('raiox-p-' + q.id);
      if (bloco) bloco.classList.toggle('respondida', !!marcada);
      if (!marcada) return;
      respondidas++;
      soma += +marcada.value;
      if (marcada.value !== '2') faltam.push({ q: q, v: +marcada.value });
    });

    var m = Math.round(soma / (PERGUNTAS.length * 2) * 120);
    nivel.style.height = (m / 120 * 100) + '%';
    contar(m);
    progresso.textContent = respondidas + ' de ' + PERGUNTAS.length + ' respondidas';
    if (miniTexto) miniTexto.textContent = m + ' m · ' + respondidas + '/' + PERGUNTAS.length;
    if (miniBarra) miniBarra.style.width = (m / 120 * 100) + '%';

    var e, d;
    if (!respondidas) { e = 'Pronto para decolar'; d = 'Marque uma resposta em cada pergunta. O resultado muda na hora.'; }
    else if (m <= 30) { e = 'Ainda no chão'; d = 'Pouca gente consegue encontrar seu negócio na internet. Dá para subir rápido com o básico.'; }
    else if (m <= 70) { e = 'Decolando'; d = 'Algumas pessoas acham você, mas muitas passam direto. Os itens abaixo fazem diferença.'; }
    else if (m <= 105) { e = 'Boa altura'; d = 'Seu negócio já aparece. Falta pouco para ser visto de longe.'; }
    else { e = 'Vista do alto'; d = 'Seu negócio é fácil de encontrar. Agora é manter tudo atualizado.'; }
    estagio.textContent = e;
    descricao.textContent = d;

    faltam.sort(function (a, b) { return a.v - b.v; });
    sugestoes.innerHTML = '';
    if (!respondidas) sugestoes.innerHTML = '<li class="vazio">As sugestões aparecem aqui conforme você responde.</li>';
    else if (!faltam.length) sugestoes.innerHTML = '<li class="vazio">Nada urgente até aqui. Continue respondendo.</li>';
    else {
      faltam.slice(0, 3).forEach(function (f, i) {
        var li = document.createElement('li');
        li.innerHTML = '<span class="raiox-num">' + (i + 1) + '</span><span><b></b><span class="t"></span></span>';
        li.querySelector('b').textContent = f.q.servico;
        li.querySelector('.t').textContent = f.q.porque;
        sugestoes.appendChild(li);
      });
      if (faltam.length > 3) {
        var li = document.createElement('li');
        li.innerHTML = '<span class="raiox-num">+' + (faltam.length - 3) + '</span><span class="t"></span>';
        li.querySelector('.t').textContent = faltam.slice(3).map(function (f) { return f.q.servico; }).join(', ');
        sugestoes.appendChild(li);
      }
    }

    var texto;
    if (respondidas) {
      var nome = negocio.value.trim();
      texto = 'Olá, Raphael! Fiz o raio-x no site' + (nome ? ' para ' + nome : '') + ' e o resultado foi ' + m + ' m de altura (' + respondidas + ' de ' + PERGUNTAS.length + ' perguntas).';
      texto += faltam.length ? '\nQuero ajuda com: ' + faltam.map(function (f) { return f.q.servico; }).join(', ') + '.' : '\nQuero manter meu negócio bem visto. Podemos conversar?';
      texto += ' [site-raiox]';
    } else {
      texto = 'Olá, Raphael! Quero saber por onde começar com o meu negócio na internet. [site-raiox]';
    }
    msg.textContent = texto;
    zap.href = WHATS + encodeURIComponent(texto);

    // Evento local (js/medicao.js), uma vez a cada resultado completo
    if (respondidas === PERGUNTAS.length && window.limaDigitalEventos) {
      var chave = m + ':' + faltam.length;
      if (chave !== ultimoRegistro) {
        ultimoRegistro = chave;
        var ev = { tipo: 'raiox_concluido', pagina: 'inicio', altura: m, lacunas: faltam.length };
        window.limaDigitalEventos.push(ev);
        window.dispatchEvent(new CustomEvent('limadigital:evento', { detail: ev }));
      }
    }
  }

  form.addEventListener('change', atualizar);
  form.addEventListener('submit', function (e) { e.preventDefault(); });

  // No celular, uma pergunta por vez (deixa a página bem mais curta).
  // Sem JS ou no computador, todas as perguntas continuam visíveis.
  (function () {
    var blocos = [].slice.call(form.querySelectorAll('.raiox-pergunta'));
    if (!blocos.length || !window.matchMedia) return;
    var mq = window.matchMedia('(max-width: 760px)');
    var atual = 0, timer = 0;

    var nav = document.createElement('div');
    nav.className = 'raiox-passos';
    nav.innerHTML = '<button type="button" class="raiox-passo-btn" data-dir="-1">← Anterior</button>' +
      '<span class="raiox-passo-cont" aria-live="polite"></span>' +
      '<button type="button" class="raiox-passo-btn" data-dir="1">Próxima →</button>';
    var ant = nav.children[0], cont = nav.children[1], prox = nav.children[2];
    var painel = $('raiox-painel');

    function mostrar(i, focar) {
      atual = Math.max(0, Math.min(blocos.length - 1, i));
      blocos.forEach(function (b, n) { b.classList.toggle('atual', n === atual); });
      cont.textContent = 'Pergunta ' + (atual + 1) + ' de ' + blocos.length;
      ant.disabled = atual === 0;
      var ultima = atual === blocos.length - 1;
      prox.textContent = ultima ? 'Ver resultado ↓' : 'Próxima →';
      if (focar) {
        var alvo = blocos[atual].querySelector('input:checked') || blocos[atual].querySelector('input');
        if (alvo) alvo.focus({ preventScroll: true });
      }
    }

    function ligar() {
      if (mq.matches) {
        form.classList.add('passo-a-passo');
        if (!nav.parentNode) form.appendChild(nav);
        mostrar(atual, false);
      } else {
        form.classList.remove('passo-a-passo');
        blocos.forEach(function (b) { b.classList.remove('atual'); });
        if (nav.parentNode) nav.parentNode.removeChild(nav);
      }
    }

    nav.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      clearTimeout(timer);
      var dir = +b.getAttribute('data-dir');
      if (dir > 0 && atual === blocos.length - 1) {
        if (painel) painel.scrollIntoView({ behavior: reduzir ? 'auto' : 'smooth', block: 'start' });
        return;
      }
      mostrar(atual + dir, true);
    });

    // Avança sozinho só no toque/clique (não nas setas do teclado)
    form.addEventListener('click', function (e) {
      if (!form.classList.contains('passo-a-passo')) return;
      if (!e.target.matches('input[type="radio"]') || e.detail === 0) return;
      if (atual >= blocos.length - 1) return;
      clearTimeout(timer);
      timer = setTimeout(function () { mostrar(atual + 1, true); }, reduzir ? 0 : 350);
    });

    if (mq.addEventListener) mq.addEventListener('change', ligar); else if (mq.addListener) mq.addListener(ligar);
    ligar();
  })();
  negocio.addEventListener('input', atualizar);

  copiar.addEventListener('click', function () {
    var texto = msg.textContent;
    function pronto(rotulo) { copiar.textContent = rotulo; setTimeout(function () { copiar.textContent = 'Copiar mensagem'; }, 1800); }
    function selecionar() {
      var r = document.createRange(); r.selectNodeContents(msg);
      var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
      pronto('Texto selecionado');
    }
    try { navigator.clipboard.writeText(texto).then(function () { pronto('Mensagem copiada'); }, selecionar); }
    catch (e) { selecionar(); }
  });

  // No celular, enquanto as perguntas estão na tela, a barrinha do resultado
  // aparece no rodapé e o botão flutuante do WhatsApp sai do caminho
  if (mini && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (e) {
      var on = e[0].isIntersecting && window.innerWidth <= 960;
      mini.classList.toggle('on', on);
      mini.setAttribute('aria-hidden', on ? 'false' : 'true');
      mini.inert = !on;
      if (flutuante) flutuante.classList.toggle('recolhido', on);
    }, { rootMargin: '-20% 0px -40% 0px' }).observe(form);
  }

  atualizar();
})();
