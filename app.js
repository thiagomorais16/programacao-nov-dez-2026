const caminhos = ['M3 5h18v16H3zM7 3v4m10-4v4M3 10h18M8 15h2m4 0h2',
  'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5Q17 3 12 6v15',
  'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  'M13 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M2 21v-2a7 5 0 0 1 14 0v2M17 5q6 3 0 7m1 3q4 1 4 6',
  'M10 3l2 6 6 2-6 2-2 7-2-7-6-2 6-2zM19 2v5m-2-2h5m-3 11v6m-3-3h6',
  'M15 6l-6 6 6 6',
  'M9 6l6 6-6 6',
  'M15 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M3 21a8 7 0 0 1 16 0',
  'M8 11l8-5M8 13l8 5M8 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0M22 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0M22 19a3 3 0 1 1-6 0 3 3 0 1 1 6 0'];
function icon(i){return '<svg width="23" height="23" viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="'+caminhos[i]+'"/></svg>'}

const $ = seletor => document.querySelector(seletor);
const pessoa = $('#person');
const mes = $('#month');
const tipos = ['tudo', 'reuniao', 'campo', 'apoio', 'limpeza'];
const rotulos = ['Tudo', 'Reuniões', 'Campo', 'Apoio', 'Limpeza'];
const ignorar = new Set(['', '—', 'Congresso', 'Semana da visita', 'Stream', 'Assembleia', 'A confirmar', 'Não informado']);
const participantes = valor => valor.replace(' (a confirmar)', '').split(/[,/]/).map(n => n.trim());
const hoje = new Date().toLocaleDateString('sv-SE', {timeZone:'America/Maceio'});
let filtro = 'tudo';

function criar(tag, pai, texto, classe) {
  const el = document.createElement(tag);
  if (texto !== undefined) el.textContent = texto;
  if (classe) el.className = classe;
  pai.append(el);
  return el;
}

// Os meses e os nomes são calculados a partir dos registros.
programacao.sort((a,b) => a.data.localeCompare(b.data) || tipos.indexOf(a.tipo)-tipos.indexOf(b.tipo));
const meses = [...new Set(programacao.map(e => e.data.slice(0,7)))];
for (const chave of meses) {
  const nome = new Date(chave+'-01T12:00:00').toLocaleString('pt-BR', {month:'long'});
  mes.add(new Option(nome[0].toUpperCase()+nome.slice(1)+' '+chave.slice(0,4), chave));
}
mes.value = meses.find(m => m >= (hoje.slice(0,7) < '2027-01' ? '2027-01' : hoje.slice(0,7))) || meses.at(-1) || '';
const nomes = new Set(programacao.flatMap(e => e.partes.flatMap(p => participantes(p[1]))));
for (const nome of [...nomes].sort((a,b) => a.localeCompare(b,'pt'))) {
  if (!ignorar.has(nome)) pessoa.add(new Option(nome,nome));
}

rotulos.forEach((nome,i) => {
  const botao = criar('button', $('nav'), nome);
  botao.insertAdjacentHTML('afterbegin',icon(i));
  botao.onclick = () => { filtro = tipos[i]; mostrar(); };
});
$('.choose').insertAdjacentHTML('beforeend',icon(7));
$('#prev').innerHTML = icon(5);
$('#next').innerHTML = icon(6);
$('#prev').onclick = () => { mes.selectedIndex--; mostrar(); };
$('#next').onclick = () => { mes.selectedIndex++; mostrar(); };
pessoa.onchange = mes.onchange = mostrar;
$('#clear').onclick = () => { pessoa.value = ''; mostrar(); };

function ampliar(grande) {
  document.documentElement.classList.toggle('big',grande);
  $('#size').textContent = grande ? 'A−' : 'A+';
  $('#size').ariaLabel = grande ? 'Diminuir letras' : 'Aumentar letras';
  try { localStorage.srpBig = Number(grande); } catch {}
}
try { ampliar(localStorage.srpBig === '1'); } catch {}
$('#size').onclick = () => ampliar(!document.documentElement.classList.contains('big'));

function linha(pai,[tarefa,nomes]) {
  const item = criar('div',pai,undefined,'row');
  criar('span',item,tarefa);
  const destaque = criar('strong',item);
  const pos = pessoa.value ? nomes.indexOf(pessoa.value) : -1;
  if (pos < 0) destaque.textContent = nomes;
  else {
    destaque.append(nomes.slice(0,pos));
    criar('mark',destaque,pessoa.value);
    destaque.append(nomes.slice(pos+pessoa.value.length));
  }
}

function mostrarDia(data,atividades) {
  const cartao = criar('article',$('#list'));
  const topo = criar('div',cartao,undefined,'head');
  const dia = data.slice(-2);
  const semana = new Date(data+'T12:00:00').toLocaleDateString('pt-BR',{weekday:'long'});
  const nome = semana[0].toUpperCase()+semana.slice(1);
  criar('span',topo,dia,'num');
  criar('strong',topo,nome+(data === hoje ? ' · Hoje' : ''));
  const botao = criar('button',topo,' Compartilhar');
  botao.insertAdjacentHTML('afterbegin',icon(8));
  botao.setAttribute('aria-label','Compartilhar dia '+dia);
  const texto = [nome+', '+dia+' de '+mes.selectedOptions[0].text];

  for (const {tipo,titulo,partes} of atividades) {
    const secao = criar('section',cartao);
    const indice = tipos.indexOf(tipo);
    const nomeParte = tipo === 'reuniao' && !titulo.startsWith('Reunião') ? 'Reunião · '+titulo : titulo;
    const cabecalho = criar('h2',secao,nomeParte,'group g'+indice);
    cabecalho.insertAdjacentHTML('afterbegin',icon(indice));
    texto.push('',nomeParte);
    let destino = secao;
    partes.forEach(([tarefa,nomes],i) => {
      if (i === 1 && partes.length > 6 && !pessoa.value) {
        destino = criar('details',secao);
        destino.open = filtro === 'reuniao';
        criar('summary',destino,'Programa completo');
      }
      linha(destino,[tarefa,nomes]);
      texto.push(tarefa+(nomes ? ' — '+nomes : ''));
    });
  }
  botao.onclick = () => compartilhar(texto.join('\n'));
}

function mostrar() {
  const chave = mes.value;
  const nome = pessoa.value;
  const lista = $('#list');
  const status = $('#status');
  const campo = $('#hours');
  [lista,status,campo].forEach(el => el.replaceChildren());
  $('#prev').disabled = mes.selectedIndex <= 0;
  $('#next').disabled = mes.selectedIndex >= meses.length-1;
  $('#clear').hidden = !nome;
  [...$('nav').children].forEach((b,i) => b.setAttribute('aria-pressed',tipos[i] === filtro));

  const exibirCampo = filtro === 'tudo' || filtro === 'campo';
  const rotina = horarios.find(h => h.inicio <= chave && chave <= h.fim);
  if (exibirCampo && rotina) {
    const painel = criar('details',campo);
    painel.open = filtro === 'campo';
    criar('summary',painel,'Horários de campo').insertAdjacentHTML('afterbegin',icon(2));
    rotina.linhas.forEach(r => linha(painel,r));
  }

  const registros = programacao.filter(e => e.data.startsWith(chave));
  const dias = new Map();
  for (const evento of registros) {
    if (filtro !== 'tudo' && evento.tipo !== filtro) continue;
    const partes = evento.partes.filter(p => !nome || participantes(p[1]).includes(nome));
    if (!partes.length) continue;
    if (!dias.has(evento.data)) dias.set(evento.data,[]);
    dias.get(evento.data).push({...evento,partes});
  }
  if (registros.length && registros.every(e => e.titulo === 'Reunião de sábado')) {
    criar('p',status,'Para este mês, só temos a escala de presidência e leitura.');
  }
  if (!dias.size) {
    criar('p',status,'Nenhuma designação encontrada neste filtro.');
    criar('button',status,'Ver o mês completo').onclick = () => {
      pessoa.value = '';
      filtro = 'tudo';
      mostrar();
    };
  } else if (nome) {
    criar('p',status,dias.size+(dias.size===1?' dia':' dias')+' com designações para '+nome);
  }
  for (const [data,eventos] of dias) mostrarDia(data,eventos);
  if (exibirCampo && avisosCampo[chave]) criar('p',lista,avisosCampo[chave]);
}

function compartilhar(texto) {
  $('textarea').value = texto;
  $('#copy').textContent = 'Copiar texto';
  $('#wa').href = 'https://wa.me/?text='+encodeURIComponent(texto);
  $('dialog').showModal();
}
$('#copy').onclick = async () => {
  try {
    await navigator.clipboard.writeText($('textarea').value);
    $('#copy').textContent = 'Copiado!';
  } catch {
    $('textarea').select();
    $('#copy').textContent = document.execCommand('copy') ? 'Copiado!' : 'Selecione e copie';
  }
};
for (const [nome,url] of documentos) {
  const link = criar('a',$('#files'),nome+' · PDF');
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener';
  if (url.startsWith('data:')) link.download = nome+'.pdf';
}
for (const nota of notas) criar('p',$('#notas'),nota);
$('#notas').hidden = !notas.length;
mostrar();

// O comunicado funciona mesmo sem conta no serviço de notificações.
(function configurarAvisos() {
  const painel = $('#comunicados');
  const botao = $('#receber');
  const estado = $('#resultado');
  if (avisoGeral.trim()) {
    painel.hidden = $('#recado').hidden = false;
    $('#recado').textContent = avisoGeral;
  }
  if (!oneSignalAppId.trim() || location.protocol !== 'https:') return;
  painel.hidden = false;
  const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  if (ios && !navigator.standalone && !matchMedia('(display-mode: standalone)').matches) {
    estado.textContent = 'Para receber avisos no iPhone ou iPad, abra no Safari, toque em Compartilhar, depois em Adicionar à Tela de Início e abra pelo ícone.';
    return;
  }
  if (!('Notification' in window) || !('serviceWorker' in navigator) || !('PushManager' in window)) {
    estado.textContent = 'Este navegador não oferece notificações. Consulte os avisos aqui.';
    return;
  }
  function falhou() {
    estado.textContent = 'Não foi possível conectar ao serviço de avisos. Recarregue a página para tentar novamente.';
  }
  const pasta = new URL('./',location.href).pathname;
  window.OneSignalDeferred = window.OneSignalDeferred || [];
  window.OneSignalDeferred.push(async function(servico) {
    try {
      await servico.init({
        appId: oneSignalAppId.trim(),
        serviceWorkerPath: pasta + 'OneSignalSDKWorker.js',
        serviceWorkerParam: {scope:pasta},
        welcomeNotification: {disable:true},
        promptOptions: {slidedown:{prompts:[{type:'push',autoPrompt:false}]}}
      });
      const inscricao = servico.User.PushSubscription;
      function atualizar() {
        const bloqueado = Notification.permission === 'denied';
        botao.hidden = bloqueado;
        botao.textContent = inscricao.optedIn ? 'Desativar notificações' : 'Ativar notificações';
        estado.textContent = bloqueado ? 'Permita notificações nas configurações do navegador para receber avisos.' :
          inscricao.optedIn ? 'Notificações ativadas neste aparelho.' : 'Receba avisos gerais pelo OneSignal.';
      }
      inscricao.addEventListener('change',atualizar);
      servico.Notifications.addEventListener('permissionChange',atualizar);
      botao.onclick = async () => {
        botao.disabled = true;
        try {
          if (inscricao.optedIn) await inscricao.optOut();
          else await inscricao.optIn();
          atualizar();
        } catch {
          estado.textContent = 'Não foi possível mudar sua inscrição. Confira a permissão e tente novamente.';
        } finally { botao.disabled = false; }
      };
      atualizar();
    } catch { falhou(); }
  });
  const sdk = document.createElement('script');
  sdk.src = 'https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js';
  sdk.onerror = falhou;
  document.head.append(sdk);
})();
