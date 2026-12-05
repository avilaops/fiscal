/* Pure validation helpers shared by the console and its tests. */
(function(root){
'use strict';
const plain=x=>x!==null&&typeof x==='object'&&!Array.isArray(x)&&Object.getPrototypeOf(x)===Object.prototype;
const scalar=x=>x===null||typeof x==='string'||typeof x==='boolean'||(typeof x==='number'&&Number.isFinite(x));
function validRows(x,width){return Array.isArray(x)&&x.length<=10000&&x.every(r=>Array.isArray(r)&&r.length===width&&r.every(scalar)&&String(r[0]??'').trim()!=='')}
function cleanData(x,widths){const result={};if(!plain(x))return result;for(const [k,w] of Object.entries(widths)){if(validRows(x[k],w))result[k]=x[k]}return result}
function mergeRows(previous,incoming,uniqueKey=false){const result=previous.slice();const seen=new Set(previous.map(r=>uniqueKey?String(r[0]).trim():JSON.stringify(r)));let duplicates=0;for(const r of incoming){const k=uniqueKey?String(r[0]).trim():JSON.stringify(r);if(seen.has(k)){duplicates++;continue}seen.add(k);result.push(r)}return{rows:result,duplicates,added:result.length-previous.length}}
function cents(v){if(typeof v!=='number'||!Number.isFinite(v)||v<0||v>1e12)throw new RangeError('Valor monetário inválido');return Math.round((v+Number.EPSILON)*100)}
function difference(paid,expected){return(cents(paid)-cents(expected))/100}
function ncm(v){return typeof v==='string'&&/^(\d{8}|\d{4}\.\d{2}\.\d{2})$/.test(v.trim())}
function auditRows(a){if(!Array.isArray(a)||a.length>10000)throw new Error('Lote inválido');return a.map(x=>{if(!plain(x)||typeof x.referencia!=='string'||!x.referencia.trim())throw new Error('Referência inválida');return[x.referencia.trim(),'Comparação em lote',difference(x.recolhido,x.esperado),'Pendente de revisão']})}
function parseHash(hash,max){const m=/^#modulo-(\d+)$/.exec(hash);const i=m?Number(m[1]):0;return Number.isInteger(i)&&i>=0&&i<max?i:0}
function readStorage(key,fallback){try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}}
function writeStorage(key,value){try{localStorage.setItem(key,JSON.stringify(value));return true}catch(e){throw new Error('Não foi possível gravar no navegador. Verifique espaço e permissões.',{cause:e})}}
root.AvilaCore=Object.freeze({plain,validRows,cleanData,mergeRows,cents,difference,ncm,auditRows,parseHash,readStorage,writeStorage});
})(globalThis);