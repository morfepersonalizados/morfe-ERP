// ---------- Insumos e Consumo numa tela só, em duas abas ----------
const abasIns=k=>`<div class="visao-ped abas-ins" role="group" aria-label="Insumos">${[['materias','Estoque e cadastro'],['consumo','O que foi usado']].map(([s,n])=>`<button type="button" aria-pressed="${s===k}" onclick="goTo('${s}')">${n}</button>`).join('')}</div>`;
for(const k of ['materias','consumo']) SECTIONS[k]=(antes=>()=>abasIns(k)+antes())(SECTIONS[k]);
// ---------- cliente no pedido: um campo só, com nomes parecidos; WhatsApp e cidade vêm e vão para o cadastro ----------
const soNum=s=>String(s||'').replace(/\D/g,''), telCli=c=>c.whatsapp||c.telefone||'', nomeCh=s=>textoBusca(s).trim().replace(/\s+/g,' ');
const cliComprou=(id,fora)=>{ const l=DB.pedidos.filter(p=>p.cliente===id&&p.id!==fora&&pedidoEhVendaReal(p)), v=DB.vendas.filter(x=>x.cliente===id&&x.status!=='Cancelado'); return {n:l.length+v.length,t:l.reduce((s,p)=>s+(+p.total||0),0)+v.reduce((s,x)=>s+(+x.qtd||0)*(+x.preco||0),0)}; };
const nPeds=n=>n+(n===1?' compra':' compras'), pedEl=k=>document.getElementById('ped-'+k);
const seloCliente=n=>n>=5?'Compra muito':n>=2?'Cliente recorrente':'Cliente cadastrado';
function pedCliHtml(){ const pd=window._pedTemp, c=getCli(pd.cliente), nome=pedEl('clinome')?pedEl('clinome').value:pd.cliente_nome||'', q=nomeCh(nome), d=soNum(nome);
  if(c){ const x=cliComprou(c.id,pd.id), tel=pedEl('tel')?pedEl('tel').value:pd.telefone||'', troca=telCli(c)&&soNum(tel)&&soNum(tel)!==soNum(telCli(c));
    return `<div class="cli-sel"><strong>${seloCliente(x.n)}</strong><span>${x.n?`${nPeds(x.n)}, ${R$(x.t)} no total`:'Ainda não comprou'}</span></div>${troca?`<small>O WhatsApp salvo é ${escHtml(telCli(c))}. Ao salvar, troca pelo novo.</small>`:''}`; }
  if(!q) return '';
  const l=DB.clientes.filter(k=>nomeCh(k.nome).includes(q)||d.length>=3&&(soNum(k.telefone)+' '+soNum(k.whatsapp)).includes(d)).map(k=>({k,x:cliComprou(k.id,pd.id),i:nomeCh(k.nome).startsWith(q)?0:1})).sort((a,b)=>a.i-b.i||b.x.n-a.x.n||String(a.k.nome).localeCompare(b.k.nome)).slice(0,5);
  return (l.length?`<div class="cli-lista" role="group" aria-label="Clientes parecidos">${l.map(({k,x})=>`<button type="button" onclick="onChangePedCli('${k.id}')"><span><strong>${escHtml(k.nome||'')}</strong><small>${escHtml(telCli(k)||'Sem WhatsApp')}</small></span><small>${x.n?`${nPeds(x.n)}, ${R$(x.t)}`:'Ainda não comprou'}</small></button>`).join('')}</div>`:'')+`<small>${l.length?'Toque no nome se já for cliente. Se não, ele':'Cliente novo: ele'} fica salvo em Clientes com a data de hoje quando você salvar.</small>`; }
const pedCliAviso=()=>{ pedEl('cliinfo').innerHTML=pedCliHtml(); };
function pedCliCampos(pd){ const c=getCli(pd.cliente); return `<input type="hidden" id="ped-cli_val" value="${escHtml(pd.cliente||'')}">
  <input class="form-input" id="ped-clinome" autocomplete="off" placeholder="Nome ou WhatsApp do cliente" aria-label="Cliente" value="${escHtml(pd.cliente_nome||c?.nome||'')}" oninput="pedCliDigita()">
  <div id="ped-cliinfo" aria-live="polite">${pedCliHtml()}</div>
  <div class="cli-dois"><input class="form-input" id="ped-tel" inputmode="tel" placeholder="WhatsApp (ex: 92999990000)" aria-label="WhatsApp" value="${escHtml(pd.telefone||'')}" oninput="pedCliAviso()"><input class="form-input" id="ped-cidade" placeholder="Cidade" aria-label="Cidade" value="${escHtml(c?c.cidade||'':'Manaus')}"></div>`; }
window.pedCliAviso=pedCliAviso;
// Nome inteiro igual ao de um cadastro só: já é ele. Mudou o nome: deixa de ser aquele cliente.
function pedCliDigita(){ const n=nomeCh(pedEl('clinome').value), l=n?DB.clientes.filter(k=>nomeCh(k.nome)===n):[], pd=window._pedTemp, era=getCli(pd.cliente);
  if(l.length===1){ if(pd.cliente!==l[0].id) onChangePedCli(l[0].id,true); else pedCliAviso(); return; }
  if(era){ if(pedEl('tel').value===telCli(era)) pedEl('tel').value=''; pedEl('cidade').value='Manaus'; }
  pd.cliente=''; pedEl('cli_val').value=''; pedCliAviso(); }
onChangePedCli=function(id,digitando){ const c=getCli(id); if(!c) return; window._pedTemp.cliente=id; pedEl('cli_val').value=id; if(!digitando) pedEl('clinome').value=c.nome; if(telCli(c)) pedEl('tel').value=telCli(c); pedEl('cidade').value=c.cidade||''; pedCliAviso(); };
// Ao salvar o pedido, o cadastro do cliente recebe o WhatsApp e a cidade que mudaram
async function pedCliGuarda(pd){ const c=getCli(pd.cliente); if(!c) return; const tel=(pd.telefone||'').trim(), cid=(pedEl('cidade')?.value||'').trim(), novo={...c};
  if(tel&&soNum(tel)!==soNum(telCli(c))){ if(!c.telefone||soNum(c.telefone)===soNum(c.whatsapp)) novo.telefone=tel; novo.whatsapp=tel; }
  if(cid&&cid!==(c.cidade||'')&&pedEl('cli_val')?.value===c.id) novo.cidade=cid;
  if(JSON.stringify(novo)!==JSON.stringify(c)) await salvarItem('clientes',novo); }
// Data do cadastro: sempre preenchida. Cliente criado por um pedido guardava um texto no lugar da data; usa o dia em que ele foi criado.
const cliDesde=c=>/^\d{4}-\d{2}-\d{2}/.test(c.cadastro||'')?c.cadastro.slice(0,10):c.criado_em&&!isNaN(new Date(c.criado_em))?isoLocal(new Date(c.criado_em)):'';
formCli=function(c={}){ const cp=(k,r,v,m='')=>`<div class="form-group${k==='f-cnome'?' full':''}"><label class="form-label" for="${k}">${r}</label><input class="form-input" id="${k}" value="${escHtml(v||'')}" ${m}></div>`;
  return `<div class="form-grid">${cp('f-cnome','Nome *',c.nome)}${cp('f-ctel','Telefone',c.telefone,'inputmode="tel"')}${cp('f-cwpp','WhatsApp (com DDD)',c.whatsapp,'inputmode="tel" placeholder="92999990000"')}${cp('f-ccidade','Cidade',c.id?c.cidade:'Manaus')}${cp('f-ccad','Data do cadastro',c.id?cliDesde(c):hojeLocalStr(),'type="date"')}</div>`; };
