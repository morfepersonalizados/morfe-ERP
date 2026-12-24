// ---------- custo do produto sempre pela ficha técnica (insumos + embalagem); no cadastro só se digita o preço ----------
const custoDaFicha=p=>{ const f=DB.fichas.filter(x=>x.produto===p.id); return f.length?parseFloat((f.reduce((s,x)=>s+(+x.qtd||0)*custoFichaItem(x),0)+(+p.embalagem||0)).toFixed(2)):null; };
const custosVelhos=()=>DB.produtos.map(p=>({p,novo:custoDaFicha(p)})).filter(x=>x.novo!==null&&Math.abs((+x.p.custo||0)-x.novo)>=0.01);
function custoCel(p){ return DB.fichas.some(f=>f.produto===p.id)?`<td class="text-vermelho" title="Vem da ficha técnica">${R$(p.custo)}</td>`:`<td class="text-vermelho">${+p.custo?R$(p.custo)+'<br>':''}<small class="custo-sem">sem ficha</small></td>`; }
function custoAviso(){ const n=custosVelhos().length; return n?`<div class="custo-aviso"><span>${n===1?'<strong>1 produto</strong> está':`<strong>${n} produtos</strong> estão`} com o custo diferente do que a ficha técnica dá hoje.</span><button class="btn btn-primary btn-sm" onclick="custosAtualizar()">Ver e atualizar</button></div>`:''; }
function custosAtualizar(){ const l=custosVelhos(); if(!l.length){toast('Todos os custos já batem com a ficha');return;}
  openModal('Atualizar custos pela ficha',`<p class="custo-exp">O preço de venda não muda, e os pedidos já salvos guardam o custo do dia da venda.</p><div class="tbl-wrap"><table><thead><tr><th>Produto</th><th>Custo hoje</th><th>Pela ficha</th></tr></thead><tbody>${l.map(({p,novo})=>`<tr><td>${escHtml(p.nome||'')}</td><td>${R$(p.custo)}</td><td class="fw-bold">${R$(novo)}</td></tr>`).join('')}</tbody></table></div>`,
  async()=>{ for(const {p} of l) await sincronizarCustoProduto(p.id); closeModal(); toast('Custos atualizados pela ficha'); render(currentSection); },'Atualizar custos'); }
formProduto=function(p={}){ const daFicha=p.id?custoDaFicha(p):null, copia=!p.id&&!!p.nome, c=daFicha!==null?daFicha:+p.custo||0, ins=daFicha!==null?daFicha-(+p.embalagem||0):0;
  const txt=daFicha!==null?`Insumos ${R$(ins)} + embalagem ${R$(p.embalagem)}`:copia?'Vem da ficha técnica, que é copiada junto':p.id?(c?'Valor antigo, digitado. Monte a ficha técnica para ele ficar automático.':'Monte a ficha técnica e o custo aparece aqui sozinho.'):'Depois de salvar, monte a ficha técnica e o custo aparece aqui sozinho.';
  const sel=v=>p.status===v?'selected':'';
  return `<div class="form-grid">
  <div class="form-group"><label class="form-label">SKU</label><input class="form-input" id="f-sku" value="${escHtml(p.sku||'')}"></div>
  <div class="form-group"><label class="form-label">Categoria</label><select class="form-select" id="f-cat">${p.categoria&&!getCategorias().includes(p.categoria)?`<option selected>${escHtml(p.categoria)}</option>`:''}${getCatOpts(p.categoria)}</select></div>
  <div class="form-group full"><label class="form-label">Nome do Produto *</label><input class="form-input" id="f-nome" value="${escHtml(p.nome||'')}"></div>
  <div class="form-group"><label class="form-label">Preço de Venda (R$)</label><input class="form-input" id="f-preco" type="number" inputmode="decimal" step="0.01" value="${p.preco||''}" oninput="custoLucro()"></div>
  <div class="form-group"><label class="form-label">Status</label><select class="form-select" id="f-status"><option ${sel('Ativo')}>Ativo</option><option ${sel('Inativo')}>Inativo</option></select></div>
  <div class="form-group full custo-bloco"><input type="hidden" id="f-custo" value="${c}"><div><small>Custo</small><strong>${c?R$(c):'—'}</strong></div><div><small>Lucro por peça</small><strong id="f-lucro">—</strong></div><div><small>Margem</small><strong id="f-margem">—</strong></div>
  <p>${txt}</p>${p.id?`<button type="button" class="btn btn-outline btn-sm" onclick="produtoEFicha('${p.id}')">${daFicha!==null?'Salvar e abrir a ficha':'Salvar e montar a ficha'}</button>`:''}</div></div>`; };
function custoLucro(){ const v=parseFloat(document.getElementById('f-preco')?.value)||0, c=+document.getElementById('f-custo')?.value||0, l=document.getElementById('f-lucro'), m=document.getElementById('f-margem'); if(!l) return;
  const ok=v>0&&c>0; l.textContent=ok?R$(v-c):'—'; m.textContent=ok?((v-c)/v*100).toFixed(1).replace('.',',')+'%':'—'; l.className=m.className=ok&&v<c?'ruim':''; }
{ const abre=openModal; openModal=function(){ const r=abre.apply(this,arguments); custoLucro(); return r; }; }
novoProduto=function(){ openModal('➕ Novo Produto',formProduto(),()=>salvarProduto(null,true),'Salvar e montar a ficha'); };
salvarProduto=async function(id=null,abrirFicha=false){
  const ex=id?getProd(id):{}, v=k=>document.getElementById(k).value;
  const obj={...ex,id:id||nextId(DB.produtos,'PRD'),sku:v('f-sku').trim(),categoria:v('f-cat'),nome:v('f-nome').trim(),preco:parseFloat(v('f-preco'))||0,status:v('f-status'),criado_em:id?ex?.criado_em:new Date().toISOString()};
  const c=custoDaFicha(obj); obj.custo=c!==null?c:+ex?.custo||0; // sem ficha, fica o valor que já existia
  if(!obj.nome){toast('Informe o nome do produto','error');return;}
  await salvarItem('produtos',obj);
  toast(id?'Produto atualizado!':abrirFicha?'Produto salvo. Agora ponha os insumos dele':'Produto adicionado!');
  closeModal(); if(abrirFicha) irParaFicha(obj.id); else render('produtos'); };
const produtoEFicha=window.produtoEFicha=id=>salvarProduto(id,true);
// Mudou o custo de um insumo (compra ou cadastro): os produtos que usam esse insumo acompanham
{ const salva=salvarItem; salvarItem=async function(tab,obj){ const r=await salva(tab,obj); if(tab==='materias') for(const id of new Set(DB.fichas.filter(f=>f.mp===obj.id||(Array.isArray(f.variantes)&&f.variantes.some(v=>v.mp===obj.id))).map(f=>f.produto))) await sincronizarCustoProduto(id); return r; }; }
