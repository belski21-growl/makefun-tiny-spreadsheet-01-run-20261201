import fs from'node:fs';
const I='/input',O='/output';
const E=c=>({e:c}),V=()=>E('#VALUE!'),N=()=>E('#N/A'),D=()=>E('#DIV/0!'),U=()=>E('#NUM!');
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const TR=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
let PG;
function P(s){
 const t=[...s.matchAll(TR)];
 let i=0;const o=v=>t[i]?.[5]===v;
 const bn=(n,ps)=>()=>{let a=n();while(t[i]&&ps.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a};
 const pr=()=>{
  const x=t[i++];
  if(x[1])return['l',+x[1]];
  if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];
  if(x[3]){const[q,w]=x[3].replaceAll('$','').split(':'),A=at(q);if(!w){PG[0].push(A);return['r',...A,...A]}const B=at(w),g=[Math.min(A[0],B[0]),Math.min(A[1],B[1]),Math.max(A[0],B[0]),Math.max(A[1],B[1])];PG[1].push(g);return['R',...g]}
  if(x[4]){const w=x[4].toUpperCase();
   if(o('(')){i++;const a=[];while(!o(')')){a.push(cp());if(o(','))i++;else break}i++;return['f',w,a]}
   return w==='TRUE'||w==='FALSE'?['l',w==='TRUE']:['N',w]}
  const e=cp();i++;return e};
 const pc=()=>{let a=o('-')||o('+')?['n',t[i++][5],pc()]:pr();while(o('%')){i++;a=['p',a]}return a};
 const cp=bn(bn(bn(bn(bn(pc,'^'),'*/'),'+-'),'&'),'=<> <= >=');
 PG=[[],[]];
 return cp();
}
const fin=x=>isFinite(x)?x:U();
const NT=/^\s*([+-]?[\d.]+(?:e[+-]?\d+)?)\s*(%?)\s*$/i;
const toN=v=>{if(typeof v=='number')return v;if(v===null)return 0;if(v?.e)return v;if(typeof v=='boolean')return v?1:0;const m=NT.exec(v),x=m?+m[1]:NaN;return x!==x?V():m[2]?x/100:x};
const toT=v=>typeof v=='string'?v:v===null?'':v?.e?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):!v?'0':String(+v.toPrecision(15));
const toB=v=>{if(typeof v=='boolean')return v;if(v?.e)return v;if(v===null)return false;if(typeof v=='number')return v!==0;const u=v.toUpperCase();return u==='TRUE'?true:u==='FALSE'?false:V()};
const rk=v=>v===+v?0:typeof v=='string'?1:2;
const df=(v,o)=>v??(typeof o=='number'?0:typeof o=='string'?'':false);
const ord=(a,b)=>{a=df(a,b);b=df(b,a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase()}return(a>b)-(a<b)};
function wb(text){
 const T={};
 for(const line of text.split('\n')){
  if(!line)continue;
  const[ref,s]=line.split('\t'),[c,r]=at(ref),x={c,r,k:ref};
  if(s[0]==='='){x.a=P(s.slice(1));x.s=PG[0];x.g=PG[1]}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
  T[r*32+c]=x;
 }
 const FL=Object.values(T).filter(x=>x.a);
 const nm=g=>{const o=[];for(const[c,r]of g.s){const x=T[r*32+c];x?.a&&o.push(x)}for(const q of g.g)o.push(...FL.filter(h=>h.c>=q[0]&&h.c<=q[2]&&h.r>=q[1]&&h.r<=q[3]));return o};
 const cy=f=>{const e=new Set([f]),st=nm(f);while(st.length){const g=st.pop();if(g===f)return 1;if(e.has(g))continue;e.add(g);st.push(...nm(g))}return 0};
 for(const f of FL)if(cy(f))f.y=1;
 const get=(c,r)=>{const x=T[r*32+c];return!x?null:!x.a?x.v:x.y?E('#CIRC!'):x.v===undefined?(x.v=ev(x.a)):x.v};
 const R=n=>n[0]==='r'||n[0]==='R'?n:null;
 const L=n=>{const o=[];for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)o.push(get(c,r));return o};
 const ea=(a,f)=>{for(const n of a){const q=R(n);if(q){for(const v of L(q)){const r=f(v,1);if(r)return r}}else{const r=f(ev(n),0);if(r)return r}}};
 const nums=a=>{const o=[];const e=ea(a,(v,r)=>{if(v?.e)return v;if(r){if(typeof v=='number')o.push(v)}else{const x=toN(v);if(x?.e)return x;o.push(x)}});return e||o};
 const look=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||v==null||x.e||v.e||rk(x)!==rk(v))continue;const o=ord(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
 const Z=a=>{const x=toN(ev(a));return x?.e?x:Math.trunc(x)};
 const ac=(a,l,h)=>a.length<l||a.length>h;
 const side=(a,l)=>{if(ac(a,1,2))return V();const t=toT(ev(a[0]));if(t?.e)return t;const n=a.length===2?Z(a[1]):1;if(n?.e)return n;if(n<0)return V();return l?t.slice(0,n):n?t.slice(-n):''};
 const part=(a,k)=>{if(ac(a,1,1))return V();let n=toN(ev(a[0]));if(n?.e)return n;n|=0;if(n<61|n>2958465)return U();const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
 const ag=(a,f)=>{const x=nums(a);return x?.e?x:f(x)};
 const FN={
  SUM:a=>ag(a,x=>fin(x.reduce((s,n)=>s+n,0))),
  AVERAGE:a=>ag(a,x=>x.length?fin(x.reduce((s,n)=>s+n,0)/x.length):D()),
  MIN:a=>ag(a,x=>x.length?Math.min(...x):0),
  MAX:a=>ag(a,x=>x.length?Math.max(...x):0),
  COUNT:a=>{let n=0;ea(a,(v,r)=>{if(typeof v=='number')n++;else if(!r&&(typeof v=='boolean'||(typeof v=='string'&&!toN(v).e)))n++});return n},
  IF:a=>{if(ac(a,2,3))return V();const c=toB(ev(a[0]));if(c?.e)return c;if(c)return ev(a[1]);return a.length===3?ev(a[2]):false},
  VLOOKUP:a=>{if(ac(a,3,4))return V();const v=ev(a[0]);if(v?.e)return v;if(v===null)return N();const q=R(a[1]);if(!q)return V();const c=Z(a[2]);if(c?.e)return c;const p=a.length===4?toB(ev(a[3])):true;if(p?.e)return p;if(c<1|c>q[3]-q[1]+1)return c<1?V():E('#REF!');const k=look(v,L(['R',q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)return N();return get(q[1]+c-1,q[2]+k)},
  INDEX:a=>{if(ac(a,2,3))return V();const q=R(a[0]);if(!q)return V();let r=Z(a[1]);if(r?.e)return r;let c=1;if(a.length===3){c=Z(a[2]);if(c?.e)return c}else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1}if(r<1|c<1)return V();if(r>q[4]-q[2]+1|c>q[3]-q[1]+1)return E('#REF!');return get(q[1]+c-1,q[2]+r-1)},
  MATCH:a=>{if(ac(a,2,3))return V();const v=ev(a[0]);if(v?.e)return v;if(v===null)return N();const q=R(a[1]);if(!q)return V();let t=1;if(a.length===3){t=Z(a[2]);if(t?.e)return t;t=Math.sign(t)}if(q[2]!==q[4]&&q[1]!==q[3])return N();const k=look(v,L(q),t);return k<0?N():k+1},
  CONCAT:a=>{let s='';const e=ea(a,v=>{const t=toT(v);if(t?.e)return t;s+=t});return e||s},
  LEFT:a=>side(a,1),RIGHT:a=>side(a,0),
  LEN:a=>{if(ac(a,1,1))return V();const t=toT(ev(a[0]));return t?.e?t:t.length},
  DATE:a=>{if(ac(a,3,3))return V();const p=[];for(const n of a){const x=Z(n);if(x?.e)return x;p.push(x)}const[y,m,d]=p;if(y<1900|y>9999)return U();const s=Date.UTC(y,m-1,d)/864e5+25569;if(!(s>=61&&s<=2958465))return U();return s},
  YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
 function ev(n){
  switch(n[0]){
   case'l':return n[1];
   case'r':return get(n[1],n[2]);
   case'R':return V();
   case'N':return E('#NAME?');
   case'n':{const v=ev(n[2]);if(n[1]==='+')return v;const x=toN(v);return x?.e?x:-x||0}
   case'p':{const x=toN(ev(n[1]));return x?.e?x:x/100}
   case'f':return(FN[n[1]]||(()=>E('#NAME?')))(n[2]);
   default:{const a=ev(n[2]),b=ev(n[3]),op=n[1];
    if(op==='&'){const s=toT(a);if(s?.e)return s;const t=toT(b);return t?.e?t:s+t}
    if(op[0]==='='||op[0]==='<'||op[0]==='>'){if(a?.e)return a;if(b?.e)return b;const o=ord(a,b);return op==='='?o===0:op==='<>'?o!==0:op==='<'?o<0:op==='>'?o>0:op==='<='?o<=0:o>=0}
    const x=toN(a);if(x?.e)return x;
    const y=toN(b);if(y?.e)return y;
    if(op==='+')return fin(x+y);
    if(op==='-')return fin(x-y);
    if(op==='*')return fin(x*y);
    if(op==='/')return y===0?D():fin(x/y);
    if(!x)return y===0?U():y<0?D():0;
    return fin(Math.pow(x,y))}
  }
 }
 return FL.map(f=>{const v=get(f.c,f.r);return f.k+'\t'+(v?.e?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):String(v||0))+'\n'}).join('');
}
for(const id of fs.readdirSync(I).sort()){
 fs.mkdirSync(O+'/'+id,{recursive:true});
 fs.writeFileSync(O+'/'+id+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));
}
