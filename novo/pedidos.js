// ---------- Pedidos: mês, filtros de um toque com quantidade e quadro do tamanho da tela (como no calendário) ----------
// _pedMes: null = mês de hoje; '' = todos os meses; 'AAAA-MM' = o mês escolhido
let _pedMes=null, _pedEnt=15, _pfMais=false; const PF_ROLA={};
const PF_CHIPS=[['tudo','Tudo',{}],['andamento','Em andamento',{etapa:'andamento'}],['atrasada','Atrasados',{entrega:'atrasada'}],['hoje','Para hoje',{entrega:'hoje'}],['7d','Próximos 7 dias',{entrega:'7d'}],['receber','Falta receber',{pgto:'receber'}],['arte','Arte a resolver',{arte:'pendente'}],['Entregue','Entregues',{etapa:'Entregue'}],['Cancelado','Cancelados',{etapa:'Cancelado'}]];
const pfMesAtual=()=>_pedMes===null?hojeLocalStr().slice(0,7):_pedMes, pfAtivo=p=>p.status!=='Entregue'&&p.status!=='Cancelado';
// O que ainda está para resolver vale para qualquer mês, e a busca procura em tudo
const pfSemMes=f=>!!(f.q||f.entrega||f.pgto==='receber'||f.arte==='pendente'||f.etapa==='andamento');
// Do mês: feito, marcado para entregar ou entregue nele. No mês de hoje entra também tudo o que ainda não terminou.
function pfDoMes(p){ const m=pfMesAtual(); if(!m) return true; if(m===hojeLocalStr().slice(0,7)&&pfAtivo(p)) return true;
  if([p.data,p.entrega].some(d=>d&&String(normalizarData(d)).startsWith(m))) return true;
  if(p.status!=='Entregue'||!Array.isArray(p.historico)) return false; const h=p.historico.filter(x=>/→ Entregue/.test(x.detalhe||'')).at(-1); return !!h&&new Date(h.em).toLocaleDateString('sv-SE',{timeZone:'America/Manaus'}).startsWith(m); }
const pfPassa=(p,f)=>pedidoPassaFiltro(p,f)&&(pfSemMes(f)||pfDoMes(p));
const pfIgual=c=>['etapa','pgto','entrega','arte'].every(k=>(_fPed[k]||'')===(c[k]||''));
function pfZera(){ _fPedLimite=50; _pedEnt=15; for(const k in PF_ROLA) if(k!=='lado') delete PF_ROLA[k]; }
function pfChip(k){ const c=PF_CHIPS.find(x=>x[0]===k)[2]; _fPed={...FILTRO_PED_VAZIO,q:_fPed.q,...c}; pfZera(); atualizarListaPedidos(); }
function pfMes(n){ if(n===0) _pedMes=null; else if(n==='todos') _pedMes=_pedMes===''?null:''; else { const [a,m]=(pfMesAtual()||hojeLocalStr().slice(0,7)).split('-').map(Number), d=new Date(a,m-1+n,1); _pedMes=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0'); if(_pedMes===hojeLocalStr().slice(0,7)) _pedMes=null; } pfZera(); atualizarListaPedidos(); }
function pfDesenha(){ const cx=document.getElementById('ped-fi'); if(!cx) return; const foco=cx.contains(document.activeElement)?document.activeElement.dataset.k:'', lado=cx.querySelector('.cx-fi')?.scrollLeft||0, m=pfMesAtual(), noQ=_pedVisao==='quadro';
  const nome=m?new Date(+m.slice(0,4),+m.slice(5)-1,1).toLocaleDateString('pt-BR',{month:'long',year:'numeric'}):'Todos os meses', conta=c=>DB.pedidos.filter(p=>pfPassa(p,{...FILTRO_PED_VAZIO,q:_fPed.q,...c})).length;
  cx.innerHTML=`<div class="cx-cab"><button type="button" class="cx-seta" data-k="m-" onclick="pfMes(-1)" aria-label="Mês anterior">${ic('caret-left')}</button><h2>${nome[0].toUpperCase()+nome.slice(1)}</h2><button type="button" class="cx-seta" data-k="m+" onclick="pfMes(1)" aria-label="Próximo mês">${ic('caret-right')}</button>${m&&_pedMes!==null?'<button type="button" class="cx-hoje" data-k="mh" onclick="pfMes(0)">Este mês</button>':''}<button type="button" class="cx-hoje" data-k="mt" onclick="pfMes('todos')" title="${m?'Ver os pedidos de todos os meses':'Voltar para o mês de hoje'}">${m?'Ver todos':'Só este mês'}</button></div>
  <div class="cx-fi" role="group" aria-label="Quais pedidos mostrar">${PF_CHIPS.filter(c=>!noQ||c[0]!=='Cancelado').map(([k,n,c])=>`<button type="button" data-k="${k}" onclick="pfChip('${k}')" aria-pressed="${pfIgual(c)}">${n}<em>${conta(c)}</em></button>`).join('')}</div>`;
  if(foco) cx.querySelector(`[data-k="${foco}"]`)?.focus({preventScroll:true}); cx.querySelector('.cx-fi').scrollLeft=lado;
  const extra=!PF_CHIPS.some(c=>pfIgual(c[2])); if(extra) _pfMais=true; const s=document.getElementById('ped-mais-f'), b=document.getElementById('ped-mais-b'); s.hidden=!_pfMais; b.setAttribute('aria-expanded',_pfMais); b.textContent=_pfMais?'Menos filtros':'Mais filtros';
  s.querySelectorAll('select').forEach((e,i)=>e.value=_fPed[['etapa','pgto','entrega','arte'][i]]||'');
  const r=document.getElementById('ped-lista-resumo').querySelector('span'), t=_fPed.q&&m?'busca em todos os meses':m&&pfSemMes(_fPed)?'de qualquer mês':m===hojeLocalStr().slice(0,7)&&pfIgual({})?'inclui os que ainda não terminaram':''; if(r&&t) r.append(' · '+t); }
atualizarListaPedidos=(antes=>function(){ if(_pedVisao==='quadro'&&_fPed.etapa==='Cancelado') _fPed.etapa=''; antes(); pfDesenha(); pfMede(); requestAnimationFrame(pfMede); })(atualizarListaPedidos);
limparFiltrosPedidos=(antes=>function(){ _pedMes=null; _pfMais=false; pfZera(); antes(); })(limparFiltrosPedidos);
// Quem vem de um número do Dashboard precisa ver todos os pedidos daquele número
abrirPedidosFiltrados=(antes=>function(f){ _pedMes=Object.values(f||{}).some(Boolean)?'':null; _pfMais=false; pfZera(); antes(f); })(abrirPedidosFiltrados);
filtrarPedidos=(antes=>function(c,v){ pfZera(); antes(c,v); })(filtrarPedidos);
SECTIONS.pedidos=(antes=>()=>antes().replace('class="kpi-grid"','class="kpi-grid ped-num"'))(SECTIONS.pedidos);
// O quadro ocupa o que sobra da tela; cada coluna rola por dentro. A posição de cada uma fica guardada quando a tela se redesenha.
function pfMede(){ const k=document.getElementById('ped-kanban'); if(!k||!k.offsetWidth) return; const nav=document.getElementById('baixo'), rod=nav&&nav.offsetHeight||0, topo=k.getBoundingClientRect().top+scrollY, tela=innerHeight-rod;
  k.style.setProperty('--qh',Math.round(tela-topo>(rod?420:295)?tela-topo-19:Math.min(tela-(rod?96:40),rod?560:440))+'px'); k.scrollLeft=PF_ROLA.lado||0; k.querySelectorAll('.kanban-col').forEach(c=>c.scrollTop=PF_ROLA[c.getAttribute('aria-label')]||0); }
document.addEventListener('scroll',e=>{ const a=e.target; if(a.id==='ped-kanban') PF_ROLA.lado=a.scrollLeft; else if(a.classList?.contains('kanban-col')&&a.parentNode.id==='ped-kanban') PF_ROLA[a.getAttribute('aria-label')]=a.scrollTop; },true);
addEventListener('resize',pfMede); document.fonts?.ready.then(pfMede); document.addEventListener('click',e=>{ if(e.target.closest?.('.bloco-numeros,.panel-title,#menu-toggle')) setTimeout(pfMede,60); });
