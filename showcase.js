(function () {
  'use strict';

  var root = document.querySelector('[data-wl-showcase]');
  if (!root) return;

  var keys = ['crm', 'fluxos', 'followup', 'lembretes', 'fila', 'atalhos', 'painel'];
  var copy = {
    crm: {
      number: '01', kicker: 'ORGANIZAÇÃO DO FUNIL', window: 'WhaLead · CRM',
      title: 'Veja cada oportunidade na etapa certa.',
      description: 'Organize as conversas por etapa e encontre com rapidez quem precisa de atenção e qual é o próximo passo.',
      points: ['Oportunidades reunidas num quadro visual.', 'Contexto e próxima ação ao alcance.', 'Acompanhe cada lead sem sair do WhatsApp Web.'],
      note: 'Esta interface foi desenhada em elementos nítidos e usa nomes fictícios.'
    },
    fluxos: {
      number: '02', kicker: 'FLUXOS VISUAIS', window: 'WhaLead · Fluxos',
      title: 'Monte o caminho das respostas antes de ativar.',
      description: 'Desenhe o que acontece quando o cliente escreve primeiro. Teste palavras e caminhos sem enviar uma mensagem real.',
      points: ['Veja cada condição e cada saída.', 'Rode uma simulação antes de usar.', 'Escolha o modo manual ou automático na extensão.'],
      note: 'Esta simulação nunca envia. No produto, configure modo, horário e limites antes de ativar.'
    },
    followup: {
      number: '03', kicker: 'FOLLOW-UP', window: 'WhaLead · Follow-up',
      title: 'Planeje o retorno sem depender da memória.',
      description: 'Crie uma sequência ligada à etapa do lead. Cada passo vira um aviso na hora certa para você acompanhar a conversa.',
      points: ['A sequência começa ao entrar na etapa escolhida.', 'Cada passo avisa você; não envia sem você ver.', 'Quando o lead responde, o follow-up pausa.'],
      note: 'Os textos e horários são fictícios. A demonstração não cria mensagens na sua conta.'
    },
    lembretes: {
      number: '04', kicker: 'LEMBRETES', window: 'WhaLead · Lembretes',
      title: 'Retome cada conversa na hora combinada.',
      description: 'Anote um retorno, uma ligação ou uma proposta e encontre tudo numa lista simples, organizada por horário.',
      points: ['Crie lembretes ligados ao contato.', 'Veja o que está pendente e o que já foi feito.', 'Marque uma tarefa como concluída na demonstração.'],
      note: 'Os botões de tarefa aqui são apenas uma simulação visual; não alteram seus dados.'
    },
    fila: {
      number: '05', kicker: 'FILA DE ENVIO', window: 'WhaLead · Fila de envio',
      title: 'Saiba o que está aguardando na fila.',
      description: 'Confira mensagens avulsas, campanhas, horários e histórico para acompanhar os próximos envios.',
      points: ['Veja mensagens pendentes e pausadas.', 'Acompanhe o que está no horário ou já foi enviado.', 'Edite ou cancele itens da fila quando precisar.'],
      note: 'A prévia usa dados fictícios. O comportamento dos envios segue as configurações da extensão.'
    },
    atalhos: {
      number: '06', kicker: 'ATALHOS DE RESPOSTA', window: 'WhaLead · Atalhos',
      title: 'Responda com agilidade e do seu jeito.',
      description: 'Guarde textos e links que usa com frequência. Escolha um atalho para ver a prévia antes de inserir na conversa.',
      points: ['Reaproveite respostas sem redigitar tudo.', 'Personalize trechos para cada contato.', 'A mensagem fica como rascunho até você decidir enviar.'],
      note: 'Clique nas respostas da lista para trocar o texto de exemplo.'
    },
    painel: {
      number: '07', kicker: 'VISÃO GERAL', window: 'WhaLead · Painel',
      title: 'Enxergue a operação num só painel.',
      description: 'Acompanhe leads, mensagens pendentes e oportunidades por etapa para decidir onde concentrar seu próximo esforço.',
      points: ['Veja o que precisa de atenção hoje.', 'Acompanhe o funil e os valores registrados.', 'Use os indicadores como apoio para sua rotina.'],
      note: 'Os números e o gráfico são fictícios e servem apenas para ilustrar o painel.'
    }
  };

  var tabs = Array.prototype.slice.call(root.querySelectorAll('[data-showcase-tab]'));
  var panels = Array.prototype.slice.call(root.querySelectorAll('[data-showcase-panel]'));
  var windowBox = root.querySelector('.wl-demo-window');
  var currentKey = 'crm';
  var swapTimer;

  function renderPoints(items) {
    var list = root.querySelector('[data-showcase-points]');
    list.replaceChildren();
    items.forEach(function (text) {
      var li = document.createElement('li');
      var check = document.createElement('span');
      check.setAttribute('aria-hidden', 'true');
      check.textContent = '✓';
      var label = document.createElement('span');
      label.textContent = text;
      li.append(check, label);
      list.appendChild(li);
    });
  }

  function select(key, focusTab) {
    var item = copy[key];
    if (!item) return;
    currentKey = key;

    tabs.forEach(function (tab) {
      var active = tab.getAttribute('data-showcase-tab') === key;
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
      tab.tabIndex = active ? 0 : -1;
      tab.classList.toggle('is-active', active);
      if (active && focusTab) tab.focus();
    });
    panels.forEach(function (panel) {
      panel.hidden = panel.getAttribute('data-showcase-panel') !== key;
    });

    root.querySelector('[data-showcase-number]').textContent = item.number;
    root.querySelector('[data-showcase-current]').textContent = item.number;
    root.querySelector('[data-showcase-kicker]').textContent = item.kicker;
    root.querySelector('[data-showcase-title]').textContent = item.title;
    root.querySelector('[data-showcase-description]').textContent = item.description;
    root.querySelector('[data-showcase-note]').textContent = item.note;
    root.querySelector('[data-showcase-window-title]').textContent = item.window;
    renderPoints(item.points);

    if (windowBox) {
      windowBox.classList.add('is-changing');
      window.clearTimeout(swapTimer);
      swapTimer = window.setTimeout(function () { windowBox.classList.remove('is-changing'); }, 130);
    }
  }

  tabs.forEach(function (tab, index) {
    tab.addEventListener('click', function () { select(tab.getAttribute('data-showcase-tab'), false); });
    tab.addEventListener('keydown', function (event) {
      var next = index;
      if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      else if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = tabs.length - 1;
      else return;
      event.preventDefault();
      select(tabs[next].getAttribute('data-showcase-tab'), true);
    });
  });

  root.querySelector('[data-showcase-prev]').addEventListener('click', function () {
    var index = keys.indexOf(currentKey);
    select(keys[(index - 1 + keys.length) % keys.length], true);
  });
  root.querySelector('[data-showcase-next]').addEventListener('click', function () {
    var index = keys.indexOf(currentKey);
    select(keys[(index + 1) % keys.length], true);
  });

  var flowButton = root.querySelector('[data-flow-run]');
  if (flowButton) {
    flowButton.addEventListener('click', function () {
      var canvas = root.querySelector('[data-flow-canvas]');
      var status = root.querySelector('[data-flow-status]');
      if (!canvas || flowButton.disabled) return;
      flowButton.disabled = true;
      canvas.classList.remove('is-running');
      void canvas.offsetWidth;
      canvas.classList.add('is-running');
      status.textContent = 'Percorrendo as etapas do exemplo…';
      window.setTimeout(function () {
        canvas.classList.remove('is-running');
        status.textContent = 'Pronto: uma sugestão para você revisar. Nada foi enviado.';
        flowButton.disabled = false;
      }, 1900);
    });
  }

  root.querySelectorAll('[data-task-toggle]').forEach(function (button) {
    button.addEventListener('click', function () {
      var done = button.getAttribute('aria-pressed') !== 'true';
      button.setAttribute('aria-pressed', done ? 'true' : 'false');
      var card = button.closest('[data-task-card]');
      if (card) card.classList.toggle('is-done', done);
      var label = button.getAttribute('aria-label') || 'Tarefa';
      button.setAttribute('aria-label', done ? label.replace('Marcar ', 'Desmarcar ') : label.replace('Desmarcar ', 'Marcar '));
      var taskButtons = Array.prototype.slice.call(root.querySelectorAll('[data-task-toggle]'));
      var completed = taskButtons.filter(function (item) { return item.getAttribute('aria-pressed') === 'true'; }).length;
      var openCount = root.querySelector('[data-open-count]');
      var doneCount = root.querySelector('[data-done-count]');
      if (openCount) openCount.textContent = String(taskButtons.length - completed).padStart(2, '0');
      if (doneCount) doneCount.textContent = String(completed + 1).padStart(2, '0');
    });
  });

  var preview = root.querySelector('[data-shortcut-preview]');
  root.querySelectorAll('[data-shortcut-item]').forEach(function (button) {
    button.addEventListener('click', function () {
      root.querySelectorAll('[data-shortcut-item]').forEach(function (item) { item.classList.toggle('is-selected', item === button); });
      if (preview) preview.firstChild.textContent = button.getAttribute('data-shortcut-message') || '';
    });
  });

  select('crm', false);
})();
