// Visual novo: menu, topo, cores, ícones, barra do celular, feriados e orçamento. Nenhuma conta nem gravação mora aqui.
const LOGOS=@@LOGOS@@, CORES=[['azul','Azul com branco'],['branco','Branco com azul'],['marrom','Marrom com bege'],['bege','Bege com marrom']];
const ic=n=>`<i class="ph-duotone ph-${n}" aria-hidden="true"></i>`;
const MENU={visao:['','',[['dashboard','chart-bar','Dashboard'],['pedidos','clipboard-text','Pedidos'],['caixa','wallet','Caixa'],['calendario','calendar-blank','Calendário']]],
 cadastros:['Cadastros','folder',[['produtos','package','Produtos'],['materias','stack','Insumos'],['consumo','chart-line-down','Consumo'],['fornecedores','factory','Fornecedores'],['clientes','users','Clientes'],['kits','gift','Kits']]],
 operacoes:['Operações','storefront',[['vendas','shopping-bag','Vendas'],['compras','shopping-cart','Compras'],['producao','hammer','Produção'],['consignados','handshake','Consignados']]],
 financeiro:['Financeiro','coins',[['areceber','hand-coins','A receber'],['apagar','receipt','A pagar'],['custos','push-pin','Custos e taxas'],['divisaolucro','chart-pie-slice','Divisão do lucro'],['dre','chart-line','DRE']]],
 ferramentas:['Ferramentas','wrench',[['fichas','flask','Fichas técnicas'],['precificacao','calculator','Precificação'],['relatorios','trend-up','Relatórios'],['pendencias','compass','Pendências'],['config','gear','Configurações']]]};
const doMenu=sec=>{ for(const [g,[n,,l]] of Object.entries(MENU)){ const i=l.find(x=>x[0]===sec); if(i) return {g,grupo:n,icone:i[1],nome:i[2]}; } return {g:'visao',grupo:'',icone:'squares-four',nome:sec}; };
// ---------- menu e barra de baixo ----------
{ const item=([k,i,n])=>`<button type="button" class="nav-item${k==='dashboard'?' active':''}" onclick="goTo('${k}')">${ic(i)}<span>${n}</span></button>`, sb=document.getElementById('sidebar');
  sb.querySelectorAll('.nav-group').forEach(g=>g.remove());
  sb.insertAdjacentHTML('beforeend',`<button type="button" class="menu-novo" onclick="abrirNovo()">${ic('plus')}Novo</button>`+Object.entries(MENU).map(([g,[n,i,l]])=>`<div class="nav-group${n?' collapsed':''}" data-grupo="${g}">${n?`<button type="button" class="nav-label" aria-expanded="false" onclick="toggleNavGroup(this)"><span class="qi">${ic(i)}</span><b>${n}</b><span class="nav-chevron"></span></button>`:''}<div class="nav-group-items">${l.map(item).join('')}</div></div>${n?'':'<hr>'}`).join('')+`<button type="button" class="nav-item so-cel" onclick="closeSidebar();abrirCores()">${ic('palette')}<span>Cores do sistema</span></button><button type="button" class="nav-item" onclick="closeSidebar();sincronizarAgora()">${ic('arrows-clockwise')}<span>Sincronizar agora</span></button><button type="button" class="nav-item" onclick="sair()">${ic('sign-out')}<span>Sair</span></button>`);
  document.getElementById('app').insertAdjacentHTML('afterend',`<nav id="baixo" aria-label="Atalhos"><button type="button" data-b="dashboard" onclick="goTo('dashboard')">${ic('chart-bar')}Dashboard</button><button type="button" data-b="pedidos" onclick="goTo('pedidos')">${ic('clipboard-text')}Pedidos</button><button type="button" class="mais" aria-label="Novo" onclick="abrirNovo()">${ic('plus')}</button><button type="button" data-b="caixa" onclick="goTo('caixa')">${ic('wallet')}Caixa</button><button type="button" data-b="" onclick="toggleSidebar()">${ic('squares-four')}Mais</button></nav>`); }
// Um grupo aberto por vez
const abreGrupo=(g,abrir)=>document.querySelectorAll('#sidebar .nav-group').forEach(x=>{ if(x.dataset.grupo==='visao') return; const a=x===g&&abrir; x.classList.toggle('collapsed',!a); x.querySelector('.nav-label').setAttribute('aria-expanded',a); });
toggleNavGroup=el=>{ const g=el.closest('.nav-group'); abreGrupo(g,g.classList.contains('collapsed')); };
garantirGrupoAberto=sec=>abreGrupo(document.querySelector(`#sidebar .nav-item[onclick*="'${sec}'"]`)?.closest('.nav-group'),true);
restaurarEstadoGruposNav=()=>{};
Object.values(MENU).forEach(([,,l])=>l.forEach(([k,,n])=>{ TITLES[k]=n; }));
// ---------- topo ----------
{ const t=document.getElementById('page-title'), cx=document.createElement('div'); cx.className='topo-tit'; t.before(cx); cx.append(Object.assign(document.createElement('small'),{id:'page-grupo'}),t); cx.insertAdjacentHTML('beforebegin','<span class="qi topo-ic" id="page-icone"></span>');
  const b=document.getElementById('menu-toggle'); b.innerHTML=ic('sidebar-simple'); b.setAttribute('aria-label','Mostrar ou esconder o menu');
  document.getElementById('topbar-right').innerHTML=`<button class="btn" onclick="abrirBuscaGlobal()" aria-label="Buscar em tudo">${ic('magnifying-glass')}</button><button type="button" id="sync-badge" class="ok" onclick="verPendencias()" aria-label="Dados salvos">${ic('cloud-check')}</button><button class="btn so-pc" onclick="abrirCores()" aria-label="Cores do sistema">${ic('palette')}</button><button class="btn" id="btn-tema" onclick="alternarTemaEscuro()"></button>`; }
const botaoTema=()=>{ const e=document.body.classList.contains('tema-escuro'), b=document.getElementById('btn-tema'); b.innerHTML=ic(e?'sun':'moon'); b.setAttribute('aria-label',e?'Usar o modo claro':'Usar o modo escuro'); };
alternarTemaEscuro=(antes=>()=>{ antes(); botaoTema(); })(alternarTemaEscuro); inicializarTema=(antes=>()=>{ antes(); botaoTema(); })(inicializarTema); botaoTema();
const renderAntes=render;
render=sec=>{ const m=doMenu(sec); renderAntes(sec);
  document.getElementById('page-grupo').textContent=m.grupo; const q=document.getElementById('page-icone'); q.className='qi topo-ic g-'+m.g; q.innerHTML=ic(m.icone);
  document.querySelectorAll('#baixo [data-b]').forEach(b=>b.toggleAttribute('aria-current',b.dataset.b?b.dataset.b===sec:!['dashboard','pedidos','caixa'].includes(sec)));
  document.querySelectorAll('#sidebar .nav-item').forEach(b=>b.classList.contains('active')?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current')); };
setSyncStatus=(status,msg)=>{ const e=document.getElementById('sync-badge'); if(!e) return; const t=String(msg).replace(/[\p{Extended_Pictographic}\uFE0F]/gu,'').trim(); e.className=status; e.title=t; e.setAttribute('aria-label',t); e.innerHTML=ic({ok:'cloud-check',loading:'arrows-clockwise',error:'cloud-warning'}[status]||'cloud')+(status==='error'?`<span>${escHtml(t)}</span>`:''); };
// Celular e tablet: o menu fecha depois de escolher (a barra lateral cobre a tela até 1020 px)
goTo=(antes=>sec=>{ antes(sec); if(window.event?.target?.closest?.('#baixo')) _atalhoPara=''; if(innerWidth<=1020) document.body.classList.add('sidebar-hidden'); scrollTo(0,0); })(goTo);
inicializarSidebar=()=>{ const s=localStorage.getItem('morfe_sidebar_hidden'); document.body.classList.toggle('sidebar-hidden',innerWidth<=1020||s==='1'); };
toggleSidebar=()=>{ const h=document.body.classList.toggle('sidebar-hidden'); if(innerWidth>1020) localStorage.setItem('morfe_sidebar_hidden',h?'1':'0'); };
closeSidebar=()=>{ if(innerWidth<=1020) document.body.classList.add('sidebar-hidden'); };
// ---------- cores ----------
const corAtual=()=>{ let c='azul'; try{ c=localStorage.getItem('morfe_cor')||c; }catch(e){} return LOGOS[c]?c:'azul'; };
const poeCor=c=>{ document.documentElement.dataset.cor=c; try{ localStorage.setItem('morfe_cor',c); }catch(e){} document.querySelectorAll('#sidebar-logo img,.login-logo img').forEach(i=>i.src=LOGOS[c]); };
const janela=(titulo,html)=>{ openModal(titulo,html,null); document.getElementById('modal-save-btn').style.display='none'; document.getElementById('modal-cancel-btn').textContent='Fechar'; };
function abrirCores(){ const e=document.body.classList.contains('tema-escuro'); janela('Cores do sistema',`<div class="cores">${CORES.map(([k,n])=>`<button type="button" aria-pressed="${k===corAtual()}" onclick="poeCor('${k}');abrirCores()"><img src="${LOGOS[k]}" alt="">${n}</button>`).join('')}</div><button type="button" class="btn btn-outline" style="width:100%;justify-content:center;margin-top:12px" onclick="alternarTemaEscuro();abrirCores()">${ic(e?'sun':'moon')}${e?'Usar o modo claro':'Usar o modo escuro'}</button>`); }
poeCor(corAtual());
// ---------- botão Novo ----------
function abrirNovo(){ const b=(i,t,f)=>`<button type="button" onclick="closeModal();${f}">${ic(i)}${t}</button>`; if(innerWidth<=1020) document.body.classList.add('sidebar-hidden');
  janela('O que você quer lançar?',`<div class="grade-novo">${b('clipboard-text','Novo pedido','novoPedidoOrc()')}${b('wallet','Saída do caixa','abrirSaida()')}${b('shopping-cart','Compra','novaCompra()')}${b('user','Cliente','novoCli()')}${b('receipt','Conta a pagar','novoAP()')}${b('hand-coins','A receber','novoAR()')}</div>`); }
// ---------- ícones no lugar dos desenhinhos ----------
const ICONES={'✅':'check-circle','⚠️':'warning','📦':'package','✏️':'pencil-simple','🗑️':'trash','💰':'money','📋':'clipboard-text','🔀':'shuffle','💡':'lightbulb','➕':'plus','💾':'','🎁':'gift','🤝':'handshake','💬':'chat-circle','🔍':'magnifying-glass','📅':'calendar-blank','📊':'chart-bar','📤':'receipt','🏭':'factory','🔬':'flask','🔁':'repeat','💳':'credit-card','📴':'cloud-slash','👤':'user','🛒':'shopping-cart','🎨':'palette','🧱':'stack','🧮':'calculator','🏦':'wallet','🔄':'arrows-clockwise','📍':'map-pin','💚':'heart','📄':'file-text','🔴':'warning-circle','🔧':'wrench','↩️':'arrow-u-up-left','🏠':'house','📥':'hand-coins','🧹':'broom','🚚':'truck','📈':'trend-up','🏪':'storefront','🎉':'confetti','📝':'note-pencil','🛟':'lifebuoy','📌':'push-pin','🧩':'chart-pie-slice','⚙️':'gear','🔒':'lock','➖':'minus','⚡':'lightning','📉':'chart-line-down','👥':'users','🏗️':'hammer','🧭':'compass','❌':'x-circle','📣':'megaphone','🧾':'receipt','🎯':'target','🏆':'trophy','📜':'scroll','🏷️':'tag','📆':'calendar-blank','💸':'money','🗂️':'folder','🟡':'warning-circle','🛠️':'wrench','✍️':'pencil-line','❔':'question','🧊':'snowflake','🕐':'clock','🔗':'link','🖼️':'image','🗓️':'calendar-blank','⏱️':'timer','🔓':'lock-open','🛡️':'shield-check','☁️':'cloud','ℹ️':'info','🎛️':'sliders-horizontal','🛵':'moped','🧪':'test-tube','❓':'question','🟢':'check-circle','⏳':'hourglass','📎':'paperclip','🛍️':'shopping-bag','⏰':'alarm','☀️':'sun','⬆️':'arrow-up','⬇️':'arrow-down','🟠':'warning-circle','🔋':'battery-low'};
const MEDALHA={"🥇":"1º","🥈":"2º","🥉":"3º"};
const SO_EMOJI=new Map(Object.entries(ICONES).map(([k,v])=>[k.replace(/\uFE0F/g,''),v])), RE_EMOJI=/(\p{Extended_Pictographic})\uFE0F?[ \u00A0]?/gu;
const FORA_EMOJI='textarea,option,script,style,svg,input,.orc,pre,[contenteditable]';
function trocaEmoji(raiz){ if(raiz.nodeType===3) raiz=raiz.parentNode; if(!raiz||raiz.nodeType!==1||raiz.closest(FORA_EMOJI)) return;
  const w=document.createTreeWalker(raiz,NodeFilter.SHOW_TEXT), l=[]; while(w.nextNode()){ const t=w.currentNode; RE_EMOJI.lastIndex=0; if(RE_EMOJI.test(t.data)&&!t.parentNode.closest(FORA_EMOJI)) l.push(t); }
  l.forEach(t=>{ const f=document.createDocumentFragment(); let p=0,mudou=false; RE_EMOJI.lastIndex=0; for(const m of t.data.matchAll(RE_EMOJI)){ const n=SO_EMOJI.get(m[1]), md=MEDALHA[m[1]]; if(md){ mudou=true; f.append(t.data.slice(p,m.index)); p=m.index+m[0].length; f.append(Object.assign(document.createElement("b"),{className:"medalha",textContent:md})); continue; } if(n===undefined) continue; mudou=true; f.append(t.data.slice(p,m.index)); p=m.index+m[0].length; if(n){ const i=document.createElement('i'); i.className='ph-duotone ph-'+n; i.setAttribute('aria-hidden','true'); f.append(i,' '); } } if(mudou){ f.append(t.data.slice(p)); t.replaceWith(f); } });
  raiz.querySelectorAll("[placeholder]").forEach(i=>{ i.placeholder=i.placeholder.replace(RE_EMOJI,""); });
  // Botão só com desenho precisa de nome para quem usa leitor de tela
  raiz.querySelectorAll('button:not([aria-label])').forEach(b=>{ if(!b.textContent.trim()&&b.title) b.setAttribute('aria-label',b.title); }); }
new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(trocaEmoji))).observe(document.getElementById('content'),{childList:true,subtree:true});
['modal','drawer','toast','orc-preview-actions','login-screen'].forEach(i=>{ const e=document.getElementById(i); if(e){ trocaEmoji(e); new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(trocaEmoji))).observe(e,{childList:true,subtree:true}); } });
// ---------- feriados ----------
@@FERIADOS@@
const FERIADO_TIPO={n:'feriado nacional',a:'feriado do Amazonas',m:'feriado de Manaus',f:'ponto facultativo'};
const feriadosDia=(a,m,d)=>feriados(a).filter(x=>x.d.getMonth()===m&&x.d.getDate()===d);
const feriadoLinha=(x,dia)=>`<div class="fer-linha"><span class="qi ${x.t==='f'?'fac':''}">${ic('flag')}</span><span><strong>${x.n}</strong><small>${dia?'Dia '+x.d.getDate()+', '+x.d.toLocaleDateString('pt-BR',{weekday:'long'})+', ':''}${FERIADO_TIPO[x.t]}</small></span></div>`;
const feriadosMesHtml=(a,m)=>{ const l=feriados(a).filter(x=>x.d.getMonth()===m); return `<div class="panel"><div class="panel-header"><span class="panel-title">Feriados do mês</span></div>${l.map(x=>feriadoLinha(x,true)).join('')||'<p style="padding:14px 18px;color:var(--apagado)">Nenhum feriado neste mês.</p>'}</div>`; };
// ---------- filtros do calendário ----------
let _calFiltro='';
const CAL_FILTROS=[['','Tudo'],['pedidos','Pedidos'],['atrasados','Atrasados'],['hoje','Para hoje'],['proximos','Próximos'],['vendas','Vendas'],['contas','Contas a pagar'],['feriados','Feriados']], CAL_PED=['pedidos','atrasados','hoje','proximos'];
const calMostra=k=>!_calFiltro||_calFiltro===k;
const calAbertos=()=>DB.pedidos.filter(p=>p.status!=='Entregue'&&p.status!=='Cancelado');
// Pedidos de cada filtro, pela data de entrega. "Pedidos" é o mês da tela; os outros valem para qualquer mês.
function calPedidos(f){ const h=hojeLocalStr(), mes=`${_calAnoAtual}-${String(_calMesAtual+1).padStart(2,'0')}`;
  return calAbertos().map(p=>({p,d:p.entrega?normalizarData(p.entrega):''})).filter(({d})=>d&&(f==='atrasados'?d<h:f==='hoje'?d===h:f==='proximos'?d>h:d.startsWith(mes))).sort((a,b)=>a.d.localeCompare(b.d)).map(x=>x.p); }
function calEntregaDia(e){ if(!e||!_calFiltro) return e; if(!CAL_PED.includes(_calFiltro)) return undefined; const ids=new Set(calPedidos(_calFiltro).map(p=>p.id)), l=e.pedidos.filter(i=>ids.has(i)); return l.length?{qtd:l.length,pedidos:l}:undefined; }
function calFiltrar(k){ _calFiltro=k; render('calendario'); document.querySelector('.cal-filtros [aria-pressed=true]')?.focus({preventScroll:true}); }
const calFiltrosHtml=()=>`<div class="cal-filtros" role="group" aria-label="O que mostrar no calendário">${CAL_FILTROS.map(([k,n])=>`<button type="button" class="chip" aria-pressed="${_calFiltro===k}" onclick="calFiltrar('${k}')">${n}${CAL_PED.includes(k)?` <b>${calPedidos(k).length}</b>`:''}</button>`).join('')}</div>`;
const calLinha=(icone,cor,titulo,sub,dir,acao)=>`<button type="button" class="fer-linha cal-item" onclick="${acao}"><span class="qi ${cor}">${ic(icone)}</span><span><strong>${escHtml(titulo)}</strong><small>${escHtml(sub)}</small></span><b>${dir}</b></button>`;
function calListaHtml(){ const f=_calFiltro, dt=d=>new Date(normalizarData(d)+'T00:00:00').toLocaleDateString('pt-BR',{weekday:'short',day:'2-digit',month:'2-digit'}); let tit,linhas,vazio,nota='';
  if(CAL_PED.includes(f)){ const l=calPedidos(f); tit={pedidos:'Pedidos para entregar neste mês',atrasados:'Pedidos atrasados',hoje:'Pedidos para entregar hoje',proximos:'Próximos pedidos'}[f]; vazio={pedidos:'Nenhum pedido para entregar neste mês.',atrasados:'Nenhum pedido atrasado.',hoje:'Nenhum pedido para entregar hoje.',proximos:'Nenhum pedido depois de hoje.'}[f];
    linhas=l.map(p=>calLinha('truck',pedidoAtrasado(p,hojeLocalStr())?'ruim':'aten',nomeCli(p.cliente)||p.cliente_nome||'Sem cliente',`${p.id}, entrega ${dt(p.entrega)}, ${p.status}`,R$(p.total),`abrirResumoPedido('${p.id}')`));
    const sem=calAbertos().filter(p=>!p.entrega).length; if(sem&&f==='pedidos') nota=`${sem} ${sem===1?'pedido aberto está':'pedidos abertos estão'} sem data de entrega e não ${sem===1?'aparece':'aparecem'} no calendário.`; }
  else if(f==='contas'){ const l=DB.apagar.filter(a=>{ if(!a.venc||!apagarAberta(a)) return false; const d=new Date(normalizarData(a.venc)+'T00:00:00'); return d.getMonth()===_calMesAtual&&d.getFullYear()===_calAnoAtual; }).sort((a,b)=>normalizarData(a.venc).localeCompare(normalizarData(b.venc))); tit='Contas a pagar neste mês'; vazio='Nenhuma conta em aberto neste mês.'; linhas=l.map(a=>calLinha('receipt','ruim',a.credor||a.descricao||'Conta','Vence '+dt(a.venc),R$(saldoAP(a)),`editarAP('${a.id}')`)); }
  else return '';
  return `<div class="panel cal-lista"><div class="panel-header"><span class="panel-title">${tit}</span></div>${linhas.join('')||`<p class="cal-nota">${vazio}</p>`}${nota?`<p class="cal-nota">${nota}</p>`:''}</div>`; }
// ---------- orçamento do cliente ----------
function orcamentoDoc(pd){
  const calc=pedidoCalc(pd), cli=getCli(pd.cliente), ip=infoPagamentoPedido(pd), cfg=DB.config||{}, e=escHtml, dt=v=>new Date(normalizarData(v)+'T00:00:00').toLocaleDateString('pt-BR');
  const de=calc.subtotal+calc.totalAcrescimos, eco=Math.max(0,de-calc.total);
  const cel=(a,b)=>b?`<div><span>${a}</span><b>${e(b)}</b></div>`:'', lin=(a,b,k='')=>`<p class="${k}"><span>${a}</span><b>${b}</b></p>`;
  const itens=(pd.itens||[]).filter(i=>i.desc||i.prod).map(it=>{ const c=itemCalc(it), ehKit=it.prod&&String(it.prod).startsWith('KIT:'); let kit='';
    if(ehKit) kit=(getItem(DB.kits,String(it.prod).replace('KIT:',''))?.itens||[]).map(ki=>`${(+ki.qtd||1)*(+it.qtd||1)}× ${nomeProd((it.kit_modelos&&it.kit_modelos[ki.prod])||ki.prod)}`).join(', ');
    return `<tr><td><b>${e(it.desc||nomeProd(it.prod))}${it.variante?` (${e(it.variante)})`:''}</b>${kit?`<small>Inclui: ${e(kit)}</small>`:''}${c.desc>0?`<small class="od">Desconto de ${R$(c.desc)} (${pctFmt(c.desc,c.sub)})</small>`:''}</td><td>${it.qtd||1}</td><td>${R$(it.valor||0)}</td><td><b>${R$(c.sub)}</b></td></tr>`; }).join('');
  return `<div class="orc"><header><img src="${LOGOS.azul}" alt=""><div><h1>${e(cfg.empresa||'Morfê Personalizados')}</h1><span>${e([cfg.cidade,cfg.instagram].filter(Boolean).join(', ')||'Personalização sob medida')}</span></div><aside><span>Orçamento</span><b>${e(pd.id)}</b><span>${dt(pd.data||hojeLocalStr())}</span></aside></header>
  <section class="oc">${cel('Cliente',cli?.nome||pd.cliente_nome||'Não informado')}${cel('WhatsApp',cli?.whatsapp||cli?.telefone||pd.telefone)}${cel('Entrega prevista',pd.entrega?dt(pd.entrega):'A combinar')}${cel('Cidade',cli?.cidade)}</section>
  <table><thead><tr><th>Produto</th><th>Qtd</th><th>Cada</th><th>Total</th></tr></thead><tbody>${itens}</tbody></table>
  <section class="os">${lin('Produtos',R$(calc.subtotal))}${(pd.acrescimos||[]).map(a=>lin(e(a.motivo||'Acréscimo'),'+ '+R$(a.valor))).join('')}${calc.descItens>0?lin(`Desconto nos produtos (${pctFmt(calc.descItens,calc.subtotal)})`,'− '+R$(calc.descItens),'od'):''}${calc.descGeral>0?lin(`Desconto (${pctFmt(calc.descGeral,calc.somaItens)})`,'− '+R$(calc.descGeral),'od'):''}</section>
  <section class="ot"><div><span>Valor total</span>${eco>.004?`<em>Você economiza ${R$(eco)}</em>`:''}</div><div>${eco>.004?`<s>de ${R$(de)}</s>`:''}<strong>${R$(calc.total)}</strong></div></section>
  ${ip.falta>.004?`<section class="op"><h2>Como pagar</h2>${ip.pago>.004?lin('Já pago',R$(ip.pago)):''}${ip.sinal>.004?lin('Sinal para começar a produção (50%)',R$(ip.sinal)):''}${lin(ip.pago>.004?'Para quitar':'Ou o valor total',R$(ip.falta))}${lin('Forma',e(pd.forma||'A combinar'))}<div>Chave PIX: ${e(chavePix())}</div></section>`:ip.pago>.004?`<section class="op"><h2>Pedido pago</h2>${lin('Recebido',R$(ip.pago))}${lin('Forma',e(pd.forma||'A combinar'))}</section>`:''}
  ${pd.obs?`<section class="oo"><b>Observações</b>${e(pd.obs)}</section>`:''}<footer>Obrigado pela preferência!</footer></div>`; }
// No celular a folha de 650 px aparece reduzida; a imagem sai sempre no tamanho cheio.
function ajustarOrcamento(){ const a=document.getElementById('orc-print-area'), l=document.getElementById('orc-preview-box').clientWidth, k=Math.min(1,l/650); a.style.width='650px'; a.style.transform=k<1?`scale(${k})`:''; a.style.marginBottom=k<1?-(a.offsetHeight*(1-k))+'px':''; }
abrirPreviewOrcamento=(antes=>id=>{ antes(id); ajustarOrcamento(); })(abrirPreviewOrcamento);
abrirPreviewKit=(antes=>id=>{ document.getElementById('orc-print-area').style.cssText=''; antes(id); })(abrirPreviewKit);
addEventListener('resize',()=>{ if(document.querySelector('#orc-print-area .orc')&&document.getElementById('orc-preview-overlay').classList.contains('open')) ajustarOrcamento(); });
