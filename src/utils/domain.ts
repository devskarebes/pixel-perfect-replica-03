import type { CurrentUserRes, OrderRes } from '@/api/contracts';
export const roleNames = { SEGMENT_CLERK:'Apontador', MEAL_LEADER:'Líder de refeição', MANAGEMENT:'Gerência' };
export const meals = { LUNCH:'Almoço', DINNER:'Jantar', BREAKFAST:'Café da manhã' };
export const statuses = { SUBMITTED:'Aguardando análise', APPROVED:'Aprovado', REJECTED:'Recusado', FORWARDED:'Encaminhado' };
export function allowed(role:CurrentUserRes['role'], area:string) {
 if (area === 'account') return true;
 if (role === 'MANAGEMENT') return area === 'management';
 if (area === 'management') return false;
 if (role === 'SEGMENT_CLERK') return ['home','orders','new-order'].includes(area);
 return ['home','orders','employees','locations','users','codes'].includes(area);
}
export function civilDate(date = new Date()) { return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`; }
export function shiftedDate(days:number) { const d = new Date(); d.setDate(d.getDate()+days); return civilDate(d); }
export function formatDate(value:string | undefined) { if (!value) return '—'; const [y,m,d] = value.slice(0,10).split('-'); return `${d}/${m}/${y}`; }
export function formatInstant(value:string | undefined) { return value ? new Date(value).toLocaleString('pt-BR',{dateStyle:'short',timeStyle:'short'}) : '—'; }
export function aggregate(orders:OrderRes[]) {
 const unique = [...new Map(orders.map(o=>[o.id,o])).values()];
 return { orders:unique.length, pending:unique.filter(o=>o.status==='SUBMITTED').length, forwarded:unique.filter(o=>o.status==='FORWARDED').reduce((a,o)=>a+(o.mealCount || 0),0), approved:unique.filter(o=>o.status==='APPROVED').reduce((a,o)=>a+(o.mealCount || 0),0) };
}
export function parseTSV(text:string):string[][] {
 const rows:string[][]=[]; let row:string[]=[]; let cell=''; let quoted=false;
 for(let i=0;i<text.length;i++) { const ch=text[i]; if(ch==='"') { if(quoted && text[i+1]==='"'){cell+='"';i++;} else if(quoted || !cell) quoted=!quoted; else cell+=ch; } else if(!quoted && (ch==='\t'||ch==='\n'||ch==='\r')) {row.push(cell.trim());cell='';if(ch!=='\t'){if(ch==='\r'&&text[i+1]==='\n')i++;rows.push(row);row=[];}} else cell+=ch; }
 if(quoted)throw new Error('Uma célula possui aspas sem fechamento. Confira a colagem.');
 row.push(cell.trim());rows.push(row);return rows;
}
export function normalized(value:string) { return value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toLowerCase(); }
export function intent<T>(previous:{signature:string;key:string}|null,body:T) { const signature=JSON.stringify(body);return previous?.signature===signature ? previous : {signature,key:crypto.randomUUID()}; }
