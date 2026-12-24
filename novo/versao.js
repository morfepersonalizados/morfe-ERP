// ---------- versão nova: o aparelho descobre sozinho e não abre mais a página guardada pelo navegador ----------
// versao.json é gravado pelo montar.js. Ao abrir, atualiza na hora; com o sistema em uso, só mostra o botão (não interrompe o que está sendo digitado).
let _verVista=0;
async function pegaNovo(){ if(caixaPendente()){ toast('Espere terminar de salvar e toque em Atualizar de novo','error'); return false; } try{ const r=await fetch('./',{cache:'reload'}); if(!r.ok) throw 0; await r.text(); }catch(e){ toast('Sem internet para atualizar agora','error'); return false; } location.reload(); return true; }
function faixaVersao(){ if(document.getElementById('faixa-versao')) return; document.body.insertAdjacentHTML('beforeend','<div id="faixa-versao" role="status"><span>Tem versão nova do sistema</span><button type="button" onclick="pegaNovo()">Atualizar</button></div>'); }
async function verVersao(abrindo){ if(!abrindo&&Date.now()-_verVista<60000) return; _verVista=Date.now(); let v=0; try{ const r=await fetch('./versao.json?'+Date.now(),{cache:'no-store'}); if(!r.ok) return; v=+(await r.json()).v||0; }catch(e){ return; } if(v<=VERSAO_APP) return;
  let ja=true; try{ ja=sessionStorage.getItem('morfe_pegou')===String(v); if(!ja) sessionStorage.setItem('morfe_pegou',String(v)); }catch(e){}
  if(abrindo&&!ja&&!document.querySelector('#modal-overlay.open')&&!caixaPendente()&&await pegaNovo()) return; faixaVersao(); }
if(location.protocol==='https:'||location.hostname==='erp.teste'){ verVersao(true); setInterval(verVersao,300000); document.addEventListener('visibilitychange',()=>{ if(document.visibilityState==='visible') verVersao(); }); addEventListener('focus',()=>verVersao()); }
