/* Laboratory tools. No official fiscal validation. */
(function(root){
'use strict';
function sped(text){
 if(typeof text!=='string'||text.length>10485760)throw Error('Arquivo inválido ou acima do limite');
 const counts=Object.create(null),blocks=Object.create(null),warnings=[];let total=0,invalid=0,declared=null,first='',last='';
 for(const raw of text.replace(/^\uFEFF/,'').split(/\r\n|\n|\r/)){
 if(!raw.trim())continue;
 const m=/^\|([A-Z0-9]{4})\|/.exec(raw);
 if(!m||!raw.endsWith('|')){invalid++;continue}
 const code=m[1];if(!first)first=code;last=code;total++;counts[code]=(counts[code]||0)+1;blocks[code[0]]=(blocks[code[0]]||0)+1;
 if(code==='9999'){const v=raw.split('|')[2];declared=/^\d+$/.test(v)?Number(v):null;}
 }
 if(first!=='0000')warnings.push('Registro inicial 0000 ausente');
 if(last!=='9999')warnings.push('Registro final 9999 ausente');
 if(declared!==total)warnings.push('Total 9999 não coincide com registros lidos');
 if(invalid)warnings.push('Linhas com formato inválido: '+invalid);
 if(counts['0000']!==1||counts['9999']!==1)warnings.push('Abertura ou encerramento não únicos');
 return{total,invalid,declared,counts,blocks,warnings};
}
function evaluate(rule,base,date){
 if(!rule||typeof rule.name!=='string'||!rule.name.trim()||typeof rule.ref!=='string'||!rule.ref.trim())throw Error('Regra incompleta');
 if(!validDate(rule.date)||!validDate(date)||date<rule.date)throw Error('Data fora da vigência inicial');
 if(typeof rule.rate!=='number'||!Number.isFinite(rule.rate)||rule.rate<0||rule.rate>100)throw Error('Alíquota inválida');
 const cents=root.AvilaCore.cents(base);return{rule:rule.name,reference:rule.ref,date,rate:rule.rate,base:cents/100,result:Math.round(cents*rule.rate/100)/100,mode:'experimental'};
}
function validDate(s){if(typeof s!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(s))return false;const d=new Date(s+'T00:00:00Z');return Number.isFinite(d.valueOf())&&d.toISOString().slice(0,10)===s}
function workflow(raw){if(!Array.isArray(raw)||!raw.length||raw.length>100)throw Error('Fluxo inválido');return raw.map((x,i)=>{if(typeof x!=='string'||!x.trim())throw Error('Etapa vazia');return{order:i+1,label:x.trim(),status:'Não executada'}})}
root.AvilaLab=Object.freeze({sped,evaluate,validDate,workflow});
})(globalThis);