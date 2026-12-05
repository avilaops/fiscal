/* Internal, synthetic interchange format; not an official DI/DUIMP schema. */
(function(root){
'use strict';
const C=root.AvilaCore,L=root.AvilaLab;
function str(x,max=200){if(typeof x!=='string'||!x.trim()||x.length>max)throw Error('Texto inválido');return x.trim()}
function amount(x){return C.cents(x)/100}
function declarations(raw){
 if(!Array.isArray(raw)||raw.length>1000)throw Error('Lote inválido');
 const seen=new Set();
 return raw.map(d=>{
 if(!C.plain(d)||!['DI','DUIMP'].includes(d.tipo)||!L.validDate(d.data))throw Error('Declaração inválida');
 const id=str(d.id,80),key=d.tipo+':'+id;if(seen.has(key))throw Error('Declaração duplicada: '+key);seen.add(key);
 if(!Array.isArray(d.itens)||!d.itens.length||d.itens.length>1000)throw Error('Itens inválidos');
 let total=0;const items=new Set();
 const itens=d.itens.map(i=>{if(!C.plain(i)||!C.ncm(i.ncm)||!Number.isFinite(i.quantidade)||i.quantidade<=0)throw Error('Item inválido');const sku=str(i.sku,80);if(items.has(sku))throw Error('SKU duplicado no lote interno');items.add(sku);const valor=amount(i.valorBRL);total+=C.cents(valor);if(total>1e14)throw Error('Total acima do limite');return{sku,ncm:i.ncm.replace(/\./g,''),quantidade:i.quantidade,valorBRL:valor}});
 return{id,tipo:d.tipo,data:d.data,itens,totalBRL:total/100,referencia:key,estado:'Importado — formato interno'};
 });
}
function reconcile(expected,actual){
 if(!Array.isArray(expected)||!Array.isArray(actual)||expected.length>10000||actual.length>10000)throw Error('Lote inválido');
 function index(list){const m=new Map();for(const x of list){if(!C.plain(x))throw Error('Registro inválido');const k=str(x.referencia,100);if(m.has(k))throw Error('Referência duplicada: '+k);m.set(k,amount(x.valor))}return m}
 const a=index(expected),b=index(actual);
 return [...new Set([...a.keys(),...b.keys()])].map(referencia=>{const previsto=a.get(referencia)??null,realizado=b.get(referencia)??null;const diferenca=previsto===null||realizado===null?null:C.difference(realizado,previsto);return{referencia,previsto,realizado,diferenca,estado:previsto===null?'Sem previsão':realizado===null?'Sem realizado':diferenca===0?'Conciliado':'Divergência'}});
}
const stages=['Rascunho','Em revisão','Revisado internamente','Arquivado'];
function dossier(raw){if(!C.plain(raw)||!stages.includes(raw.estado))throw Error('Estado inválido');if(!Array.isArray(raw.evidencias)||raw.evidencias.length>100)throw Error('Evidências inválidas');return{id:str(raw.id,100),categoria:str(raw.categoria,200),titulo:str(raw.titulo,200),estado:raw.estado,evidencias:raw.evidencias.map(x=>str(x,500)),observacoes:typeof raw.observacoes==='string'?raw.observacoes.slice(0,4000):'',tipo:'Dossiê interno — sem protocolo'};}
function transition(d,next){const x=dossier(d);if(stages.indexOf(next)!==stages.indexOf(x.estado)+1)throw Error('Transição inválida');if(next==='Revisado internamente'&&!x.evidencias.length)throw Error('Informe evidências antes da revisão');return{...x,estado:next}}
root.AvilaOpsLab=Object.freeze({declarations,reconcile,dossier,transition,stages:Object.freeze(stages)});
})(globalThis);