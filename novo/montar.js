// Monta o ERP com o visual novo: pega o sistema do ramo main (com as correções dele) e veste por cima.
// Uso: node novo/montar.js            Se um trecho do main mudar e a troca não encaixar, avisa e não grava nada.
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process'),D=__dirname,le=f=>fs.readFileSync(path.join(D,f),'utf8').replace(/\r/g,'');
let t=execFileSync('git',['show','main:index.html'],{cwd:D,maxBuffer:5e7,encoding:'utf8'}).replace(/\r/g,'');
const x=(a,b)=>{ const n=t.split(a).length-1; if(n!==1) throw new Error(n+'x: '+a.slice(0,120)); t=t.replace(a,()=>b); };
const corta=(ini,fim,novo)=>{ const i=t.indexOf(ini),j=t.indexOf(fim,i); if(i<0||j<0||t.indexOf(ini,i+1)>=0) throw new Error('corte: '+ini); t=t.slice(0,i)+novo+t.slice(j); };
x('family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">','family=Red+Hat+Display:wght@600;700;800&family=Red+Hat+Text:wght@400;500;600;700&display=swap" rel="stylesheet">\n<link href="https://cdn.jsdelivr.net/npm/@phosphor-icons/web@2.1.1/src/duotone/style.css" rel="stylesheet">');
// Janela do dia com o feriado
x("  openModal(`📅 ${dataFormatada}`,\n    `<div","  openModal(`📅 ${dataFormatada}`,\n    feriadosDia(dataObj.getFullYear(),dataObj.getMonth(),dataObj.getDate()).map(f=>feriadoLinha(f)).join('')+`<div");
// Orçamento do cliente no desenho novo (as contas são as mesmas funções do sistema)
corta("  const cli=getCli(pd.cliente);\n  const calc=pedidoCalc(pd);\n  const valorCheio","\n  const actions=document.getElementById('orc-preview-actions');","  document.getElementById('orc-print-area').innerHTML = orcamentoDoc(pd);\n");
// Produtos: custo vem da ficha técnica
x('<td class="text-vermelho">${R$(p.custo)}</td>\n            <td class="fw-bold" style="color:${lucroP','${custoCel(p)}\n            <td class="fw-bold" style="color:${lucroP');
x('(nome, categoria, preço final) — sem controle','(nome, categoria, preço final): <strong>o custo vem sozinho da ficha técnica</strong>, você só coloca o preço de venda. Sem controle');
x('clica em "Ficha" na linha do produto.\n  </div>','clica em "Ficha" na linha do produto.\n  </div>${custoAviso()}');
// "Aplicar preço sugerido" gravava o custo com uma fatia do custo fixo junto, que já é descontada à parte na DRE
x('p.preco=parseFloat(c.precoSugerido.toFixed(2));p.custo=parseFloat((c.custoInsumos+c.custoFixo+c.embalagem).toFixed(2));','p.preco=parseFloat(c.precoSugerido.toFixed(2));if(DB.fichas.some(f=>f.produto===prodId))p.custo=parseFloat((c.custoInsumos+c.embalagem).toFixed(2));');
// Hoje: o que é para hoje fica amarelo (atenção); vermelho continua só para o que está ruim
x("abrirPedidosFiltrados({entrega:'hoje'})\",false]","abrirPedidosFiltrados({entrega:'hoje'})\",2]");
x("${i[4]?'urgente':''}","${i[4]===2?'atencao':i[4]?'urgente':''}");
// Cliente no pedido: um campo só; o cadastro novo leva cidade e a data do dia
corta("        <div style=\"margin-bottom:8px\">${sselHTML('ped-cli'",'\n      </div>\n      <div class="ped-topo-datas"','        ${pedCliCampos(pd)}');
x("whatsapp:pd.telefone.trim(),cidade:'',cadastro:'Automático (via pedido '+pd.id+')'","whatsapp:pd.telefone.trim(),cidade:document.getElementById('ped-cidade')?.value.trim()||'',cadastro:hojeLocalStr()");
x("  pd.data=document.getElementById('ped-data')?.value||pd.data;","  if(!_clienteAutoCriado) await pedCliGuarda(pd);\n  pd.data=document.getElementById('ped-data')?.value||pd.data;");
x("Cliente${c.cidade?' · '+escHtml(c.cidade):''}</div>","Cliente${c.cidade?' · '+escHtml(c.cidade):''}${cliDesde(c)?' · desde '+formatarDataBR(cliDesde(c)):''}</div>");
// Devolução ao cliente: sai do caixa numa linha própria, sem ser despesa (a soma das entradas já desconta em metricasFinanceiras)
x("DB.pedidos.forEach(p=>(p.entradas||[]).forEach(e=>l.push({data:dt(e.data||p.data),tipo:'entrada',origem:'Pedido'","DB.pedidos.forEach(p=>(p.entradas||[]).filter(e=>(+e.valor||0)<0).forEach(e=>l.push({data:dt(e.data||p.data),tipo:'saida',origem:'Devolução',desc:'Devolvido ao cliente · '+p.id+' · '+nomeVenda(p),valor:-e.valor,abrir:\"abrirResumoPedido('\"+p.id+\"')\"})));\n  DB.pedidos.forEach(p=>(p.entradas||[]).filter(e=>!((+e.valor||0)<0)).forEach(e=>l.push({data:dt(e.data||p.data),tipo:'entrada',origem:'Pedido'");
x("a devolução ao cliente não é feita pelo sistema.","se for devolver, depois abra o pedido cancelado e toque em Devolvi ao cliente.");
// Custo da sacola entra uma vez no pedido, junto do primeiro item (igual ao custo estimado do pedido)
x("    const fatorAjuste=calc.somaItens>0?calc.total/calc.somaItens:1;","    const fatorAjuste=calc.somaItens>0?calc.total/calc.somaItens:1; let sac=custoSacolas(p);");
x("custoTotal:custoItemPedido(it)*(+it.qtd||1), status:p.status, origem:'pedido', id:p.id\n      });","custoTotal:custoItemPedido(it)*(+it.qtd||1)+sac, status:p.status, origem:'pedido', id:p.id\n      }); sac=0;");
x('onclick="novoAP()">+ Conta avulsa</button>','onclick="novoAP()">+ Gasto ou conta</button>');
t=t.trimEnd()+'\n\n<style>\n'+le('visual.css')+le('cores.css')+le('calendario.css')+le('orcamento.css')+le('custo.css')+le('cliente.css')+le('inicio.css')+le('ficha.css')+le('lancar.css')+'</style>\n<script>\n'+le('visual.js').replace('@@LOGOS@@',()=>le('logos.json')).replace('@@CALENDARIO@@',()=>le('calendario.js').trimEnd()).replace('@@FERIADOS@@',()=>le('feriados.js').trimEnd())+le('custo.js')+le('cliente.js')+le('inicio.js')+le('ficha.js')+le('lancar.js')+'</script>\n';
if(/@@/.test(le('visual.js').replace('@@LOGOS@@','').replace('@@FERIADOS@@','').replace('@@CALENDARIO@@',''))) throw new Error('sobrou marcador');
for(const m of t.matchAll(/<script>([\s\S]*?)<\/script>/g)) new Function(m[1]); // confere se nada quebrou
fs.writeFileSync(path.join(D,'..','index.html'),t); console.log('montado',Math.round(t.length/1024)+' KB');
