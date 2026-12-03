/* Vitrine de exemplos (carrossel manual), blocos surgindo ao rolar e altímetro lateral.
   Sem dependências. Sem JavaScript, os exemplos continuam acessíveis pela rolagem lateral
   e todo o conteúdo aparece normalmente. */
(function () {
  'use strict';
  var reduzir = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. Vitrine de exemplos */
  var trilho = document.getElementById('port-trilho');
  if (trilho) {
    var slides = [].slice.call(trilho.children);
    var infos = [].slice.call(document.querySelectorAll('.port-info'));
    var cont = document.getElementById('port-cont');
    var marcos = [].slice.call(document.querySelectorAll('.port-marco'));
    var atual = 0;
    var marcar = function (i) {
      if (i === atual) return;
      atual = i;
      slides.forEach(function (s, k) { s.classList.toggle('ativo', k === i); });
      infos.forEach(function (f, k) { f.hidden = k !== i; });
      marcos.forEach(function (m, k) {
        m.classList.toggle('ativo', k === i);
        m.classList.toggle('passou', k < i);
        if (k === i) m.setAttribute('aria-current', 'true'); else m.removeAttribute('aria-current');
      });
      var nome = marcos[i] ? marcos[i].querySelector('.port-marco-nome').textContent : '';
      if (cont) cont.textContent = 'Exemplo ' + (i + 1) + ' de ' + slides.length + (nome ? ': ' + nome : '');
    };
    // Centro do slide medido na tela (não depende de offsetLeft, que variava com a largura)
    var centroDe = function (s) {
      var r = s.getBoundingClientRect(), t = trilho.getBoundingClientRect();
      return r.left + r.width / 2 - t.left - trilho.clientLeft + trilho.scrollLeft;
    };
    var maisPerto = function () {
      var centro = trilho.scrollLeft + trilho.clientWidth / 2, melhor = 0, dist = Infinity;
      slides.forEach(function (s, k) {
        var d = Math.abs(centroDe(s) - centro);
        if (d < dist) { dist = d; melhor = k; }
      });
      return melhor;
    };
    var ir = function (i) {
      i = (i + slides.length) % slides.length;
      marcar(i);
      trilho.scrollTo({ left: centroDe(slides[i]) - trilho.clientWidth / 2, behavior: reduzir ? 'auto' : 'smooth' });
    };
    var pendente = false, arrastando = false;
    trilho.addEventListener('scroll', function () {
      if (pendente) return;
      pendente = true;
      requestAnimationFrame(function () {
        pendente = false;
        if (!arrastando) marcar(maisPerto());
      });
    }, { passive: true });
    document.getElementById('port-ant').addEventListener('click', function () { ir(atual - 1); });
    document.getElementById('port-prox').addEventListener('click', function () { ir(atual + 1); });
    // Arrastar com o mouse no computador (no celular o dedo já rola sozinho)
    var x0 = 0, sl0 = 0, moveu = false;
    trilho.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      arrastando = true; moveu = false; x0 = e.clientX; sl0 = trilho.scrollLeft;
      trilho.classList.add('arrastando');
    });
    window.addEventListener('pointermove', function (e) {
      if (!arrastando) return;
      var dx = e.clientX - x0;
      if (Math.abs(dx) > 5) moveu = true;
      trilho.scrollLeft = sl0 - dx;
    });
    window.addEventListener('pointerup', function (e) {
      if (!arrastando) return;
      arrastando = false;
      trilho.classList.remove('arrastando');
      var dx = e.clientX - x0;
      if (!moveu) return;
      // Um arrasto curto já troca de slide, para o lado que a pessoa puxou
      var alvo = maisPerto();
      if (alvo === atual && Math.abs(dx) > 60) alvo = atual + (dx < 0 ? 1 : -1);
      ir(Math.max(0, Math.min(slides.length - 1, alvo)));
    });
    trilho.addEventListener('dragstart', function (e) { e.preventDefault(); });
    marcos.forEach(function (m, k) { m.addEventListener('click', function () { ir(k); }); });
    slides.forEach(function (s, k) {
      s.addEventListener('click', function (e) {
        if (moveu) { e.preventDefault(); moveu = false; return; }
        if (k !== atual) { e.preventDefault(); ir(k); }
      });
    });
    trilho.closest('.port').addEventListener('keydown', function (e) {
      if (e.target.closest('input, textarea')) return;
      if (e.key === 'ArrowLeft') { ir(atual - 1); e.preventDefault(); }
      if (e.key === 'ArrowRight') { ir(atual + 1); e.preventDefault(); }
    });
  }

  /* 2. Textos e blocos aparecem ao rolar: títulos sobem de dentro de uma máscara,
        blocos sobem, deslizam da esquerda/direita ou crescem, um pouco depois do outro. */
  if (!reduzir && 'IntersectionObserver' in window) {
    var regras = [
      ['main .cabeca p, .voo-cab p, .obj-nota, .voo-fim, .galeria-cta', 'sobe'],
      ['.objetivo, .cliente, .faq > details', 'sobe'],
      ['.port, .galeria', 'zoom'],
      ['.quem-foto, .voo-passo.voo-esq, .contato-in > :first-child', 'esq'],
      ['.quem-texto > :not(h2), .voo-passo.voo-dir, .contato-in > :last-child', 'dir']
    ];
    var revelar = function (el) { el.classList.add('visto'); };
    var limpar = function (el) {
      // terminado o efeito, o elemento volta ao estilo normal (hover etc.)
      var tirar = function (e) {
        if (e.target !== el) return;
        el.removeEventListener('transitionend', tirar);
        el.classList.remove('revela', 'visto');
        el.removeAttribute('data-revela');
        el.style.removeProperty('--atraso');
      };
      el.addEventListener('transitionend', tirar);
    };
    var obs = new IntersectionObserver(function (entradas) {
      var novos = entradas.filter(function (en) { return en.isIntersecting; }).map(function (en) { return en.target; });
      novos.sort(function (a, b) {
        var ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
        return (ra.top - rb.top) || (ra.left - rb.left);
      });
      novos.forEach(function (el, i) {
        el.style.setProperty('--atraso', Math.min(i * 0.09, 0.45) + 's');
        if (el.classList.contains('revela')) limpar(el);
        revelar(el);
        obs.unobserve(el);
      });
    }, { rootMargin: '0px 0px -10% 0px' });

    var preparar = function (el) {
      if (el.getBoundingClientRect().top < innerHeight) return false; // o que já está na tela não anima
      obs.observe(el);
      return true;
    };
    // títulos: o texto sobe de dentro de uma máscara
    [].forEach.call(document.querySelectorAll('main h2'), function (h) {
      if (h.querySelector('.mascara')) return;
      h.innerHTML = '<span class="mascara"><span class="mascara-txt">' + h.innerHTML + '</span></span>';
      var m = h.firstChild;
      if (!preparar(m)) m.classList.add('visto');
    });
    regras.forEach(function (r) {
      [].forEach.call(document.querySelectorAll(r[0]), function (el) {
        if (el.hasAttribute('data-revela')) return;
        if (el.getBoundingClientRect().top < innerHeight) return;
        el.setAttribute('data-revela', r[1]);
        el.classList.add('revela');
        obs.observe(el);
      });
    });
    document.documentElement.classList.add('js-revela');
  }

  /* 3. Altímetro lateral: sobe de 0 a 120 m conforme a página desce */
  var alt = document.createElement('div');
  alt.className = 'altimetro';
  alt.setAttribute('aria-hidden', 'true');
  alt.innerHTML = '<div class="altimetro-trilho"><div class="altimetro-nivel"></div></div>' +
    '<span class="altimetro-marca" style="bottom:0">0</span>' +
    '<span class="altimetro-marca" style="bottom:50%">60</span>' +
    '<span class="altimetro-marca" style="bottom:100%">120</span>' +
    '<span class="altimetro-valor">0 m</span>';
  document.body.appendChild(alt);
  var nivel = alt.querySelector('.altimetro-nivel'), valor = alt.querySelector('.altimetro-valor');
  var agendado = false;
  var atualizar = function () {
    agendado = false;
    var max = document.documentElement.scrollHeight - innerHeight;
    var p = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
    nivel.style.height = (p * 100).toFixed(1) + '%';
    valor.style.bottom = (p * 100).toFixed(1) + '%';
    valor.textContent = Math.round(p * 120) + ' m';
  };
  addEventListener('scroll', function () { if (!agendado) { agendado = true; requestAnimationFrame(atualizar); } }, { passive: true });
  addEventListener('resize', atualizar);
  atualizar();
  /* 4. Plano de voo: um drone sobrevoa as etapas. Vai para a etapa em que o mouse está
        ou, rolando a página, para a etapa no meio da tela. Pousa dentro do cartão. */
  var voo = document.querySelector('.voo');
  var passos = voo ? [].slice.call(voo.querySelectorAll('.voo-passo')) : [];
  if (voo && passos.length) {
    var drone = document.createElement('li');
    drone.className = 'voo-drone parado';
    drone.setAttribute('aria-hidden', 'true');
    drone.setAttribute('role', 'presentation');
    drone.innerHTML = '<svg viewBox="0 0 46 32"><g class="corpo">' +
      '<path d="M10 8l26 16M36 8L10 24" stroke="#FF7900" stroke-width="2.4" stroke-linecap="round"/>' +
      '<ellipse class="helice" cx="10" cy="8" rx="8.5" ry="2.6" fill="none" stroke="#FF7900" stroke-width="1.8"/>' +
      '<ellipse class="helice" cx="36" cy="8" rx="8.5" ry="2.6" fill="none" stroke="#FF7900" stroke-width="1.8"/>' +
      '<ellipse class="helice" cx="10" cy="24" rx="8.5" ry="2.6" fill="none" stroke="#FF7900" stroke-width="1.8"/>' +
      '<ellipse class="helice" cx="36" cy="24" rx="8.5" ry="2.6" fill="none" stroke="#FF7900" stroke-width="1.8"/>' +
      '<rect x="17" y="11.5" width="12" height="9" rx="3" fill="#FF7900"/>' +
      '<circle cx="23" cy="16" r="1.6" fill="#111"/></g></svg>';
    voo.appendChild(drone);

    var vooAtual = -1, sobMouse = false, tempoVoo = 0;
    var posicionar = function (i, instantaneo) {
      var p = passos[i];
      var x = p.offsetLeft + p.offsetWidth - drone.offsetWidth - 14;
      var y = p.offsetTop + 12;
      var antes = parseFloat(drone.style.getPropertyValue('--x')) || x;
      drone.style.setProperty('--incl', (x > antes ? 12 : x < antes ? -12 : 6) + 'deg');
      if (instantaneo) {
        drone.classList.add('parado');
      } else {
        drone.classList.remove('parado');
        drone.classList.add('voando');
        clearTimeout(tempoVoo);
        tempoVoo = setTimeout(function () { drone.classList.remove('voando'); }, 700);
      }
      drone.style.setProperty('--x', x + 'px');
      drone.style.setProperty('--y', y + 'px');
    };
    var travar = function (i, instantaneo) {
      if (i === vooAtual && !instantaneo) return;
      vooAtual = i;
      passos.forEach(function (p, k) { p.classList.toggle('travado', k === i); });
      posicionar(i, instantaneo);
    };
    passos.forEach(function (p, k) {
      p.addEventListener('mouseenter', function () { sobMouse = true; travar(k); });
    });
    voo.addEventListener('mouseleave', function () { sobMouse = false; });

    var pedidoVoo = false;
    var pelaRolagem = function () {
      pedidoVoo = false;
      if (sobMouse) return;
      var r = voo.getBoundingClientRect(), meio = window.innerHeight / 2;
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      var melhor = 0, dist = Infinity;
      passos.forEach(function (p, k) {
        var b = p.getBoundingClientRect(), d = Math.abs(b.top + b.height / 2 - meio);
        if (d < dist) { dist = d; melhor = k; }
      });
      travar(melhor);
    };
    window.addEventListener('scroll', function () {
      if (!pedidoVoo) { pedidoVoo = true; requestAnimationFrame(pelaRolagem); }
    }, { passive: true });
    window.addEventListener('resize', function () { if (vooAtual >= 0) posicionar(vooAtual, true); });
    travar(0, true);
    requestAnimationFrame(function () { drone.classList.remove('parado'); pelaRolagem(); });
  }
})();
