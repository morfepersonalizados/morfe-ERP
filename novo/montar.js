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
t=t.trimEnd()+'\n\n<style>\n'+le('visual.css')+le('calendario.css')+le('orcamento.css')+'</style>\n<script>\n'+le('visual.js').replace('@@LOGOS@@',()=>le('logos.json')).replace('@@CALENDARIO@@',()=>le('calendario.js').trimEnd()).replace('@@FERIADOS@@',()=>le('feriados.js').trimEnd())+'</script>\n';
if(/@@/.test(le('visual.js').replace('@@LOGOS@@','').replace('@@FERIADOS@@','').replace('@@CALENDARIO@@',''))) throw new Error('sobrou marcador');
for(const m of t.matchAll(/<script>([\s\S]*?)<\/script>/g)) new Function(m[1]); // confere se nada quebrou
fs.writeFileSync(path.join(D,'..','index.html'),t); console.log('montado',Math.round(t.length/1024)+' KB');
