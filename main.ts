import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
import{join}from'node:path';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',fl=Math.floor,tr=Math.trunc;
const E=c=>({e:c}),isE=v=>v&&typeof v=='object',fin=x=>Number.isFinite(x)?x:E('#NUM!');
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
let C,Y;
function P(s){let m,i=0;const t=[];TK.lastIndex=0;while(TK.lastIndex<s.length&&(m=TK.exec(s)))t.push(m);
const op=v=>t[i]&&t[i][5]==v;
const bin=(n,o)=>()=>{let a=n();while(t[i]&&o.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a};
const prim=()=>{const x=t[i++];
if(x[1])return['v',+x[1]];
if(x[2])return['v',x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]){const[a,b=a]=x[3].replaceAll('$','').split(':').map(q=>{let r=0;for(let j=1;j<q.length;j++)r=r*10+q.charCodeAt(j)-48;return[q.charCodeAt(0)-64,r]});return['R',{c1:Math.min(a[0],b[0]),r1:Math.min(a[1],b[1]),c2:Math.max(a[0],b[0]),r2:Math.max(a[1],b[1])},!x[3].includes(':')];}
if(x[4]){const w=x[4].toUpperCase();
if(!op('('))return['v',w=='TRUE'?true:w=='FALSE'?false:E('#NAME?')];
const a=[];for(i++;!op(')');op(',')&&i++)a.push(cm());i++;return['f',w,a];}
if(x[5]=='('){const e=cm();i++;return e;}
return['v',E('#NAME?')];};
const un=()=>op('-')||op('+')?['u',t[i++][5],un()]:prim();
const pc=()=>{let a=un();for(;op('%');i++)a=['p',a];return a};
const pw=bin(pc,['^']),mu=bin(pw,['*','/']),ad=bin(mu,['+','-']),ct=bin(ad,['&']),cm=bin(ct,['=','<>','<','>','<=','>=']);
return cm();}
const NR=/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/;
const toN=v=>{
if(typeof v=='number')return v;
if(v===null)return 0;
if(typeof v=='boolean')return v?1:0;
if(isE(v))return v;
let s=v.trim(),p=1;
if(s.endsWith('%')){p=.01;s=s.slice(0,-1).trim();}
return NR.test(s)?+s*p:E('#VALUE!');};
const toT=v=>typeof v=='string'?v:v===null?'':typeof v=='boolean'?(v?'TRUE':'FALSE'):isE(v)?v:String(Number(v.toPrecision(15)));
const toB=v=>{
if(typeof v=='boolean')return v;
if(typeof v=='number')return v!==0;
if(v===null)return false;
if(isE(v))return v;
const s=v.toLowerCase();
return s=='true'?true:s=='false'?false:E('#VALUE!');};
const toI=a=>{const v=ev(a);if(isE(v))return v;const x=toN(v);return isE(x)?x:tr(x);};
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
function cp(a,b){
if(a===null&&b===null)return 0;
if(a===null)a=typeof b=='number'?0:typeof b=='string'?'':false;
if(b===null)b=typeof a=='number'?0:typeof a=='string'?'':false;
const x=rk(a),y=rk(b);
if(x!=y)return x<y?-1:1;
if(typeof a=='number')return a<b?-1:a>b?1:0;
if(typeof a=='string'){a=a.toLowerCase();b=b.toLowerCase();return a<b?-1:a>b?1:0;}
return a===b?0:a?1:-1;}
const days=(y,m,d)=>{y-=m<=2?1:0;const e=fl(y/400),o=y-e*400;return e*146097+o*365+fl(o/4)-fl(o/100)+fl((153*(m+(m>2?-3:9))+2)/5)+d-1-719468;};
const civ=z=>{z+=719468;const e=fl(z/146097),d=z-e*146097,o=fl((d-fl(d/1460)+fl(d/36524)-fl(d/146096))/365),y=d-(365*o+fl(o/4)-fl(o/100)),p=fl((5*y+2)/153),m=p+(p<10?3:-9);return[o+e*400+(m<=2?1:0),m,y-fl((153*p+2)/5)+1];};
const EP=days(1899,12,30);
const ser=(y,m,d)=>{const t=y*12+m-1,yy=fl(t/12);return days(yy,t-yy*12+1,1)+d-1-EP;};
function lk(v,l,t){
let f=-1;
for(let k=0;k<l.length;k++){
const x=l[k];
if(x===null||isE(x)||typeof x!==typeof v)continue;
const c=cp(x,v);
if(!t){if(!c)return k;}
else if(t>0){if(c<=0)f=k;else break;}
else{if(c>=0)f=k;else break;}}
return f;}
function cellsOf(q){const o=[];for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++)o.push(get(c,r));return o;}
function get(c,r){
const k=r*32+c,x=C.get(k);
if(!x)return null;
if(!x.a)return x.v;
if(Y.has(k))return E('#CIRC!');
if(x.b)return E('#CIRC!');
if(x.d)return x.v;
x.b=1;x.v=ev(x.a);x.b=0;x.d=1;
return x.v;}
function refs(n,out){
const k=n[0];
if(k=='R')out.push(n[1]);
else if(k=='f')for(const a of n[2])refs(a,out);
else if(k=='b'){refs(n[2],out);refs(n[3],out);}
else if(k=='u')refs(n[2],out);
else if(k=='p')refs(n[1],out);}
function cyc(){
const G=new Map();
for(const[k,x]of C)if(x.a){
const rs=[];refs(x.a,rs);const s=new Set();
for(const q of rs)for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++){const kk=r*32+c;if(C.get(kk)?.a)s.add(kk);}
G.set(k,s);}
Y=new Set();
for(const k of G.keys()){
const seen=new Set([k]),st=[k];
while(st.length){
const n=st.pop();
for(const e of G.get(n)||[]){
if(e===k){Y.add(k);st.length=0;break;}
if(!seen.has(e)){seen.add(e);st.push(e);}}}}}
function ev(n){
const k=n[0];
if(k=='v')return n[1];
if(k=='R')return n[2]?get(n[1].c1,n[1].r1):E('#VALUE!');
if(k=='u'){const v=ev(n[2]);if(isE(v))return v;if(n[1]=='+')return v;const x=toN(v);return isE(x)?x:x===0?0:-x;}
if(k=='p'){const v=ev(n[1]);if(isE(v))return v;const x=toN(v);return isE(x)?x:x/100;}
if(k=='f')return fn(n[1],n[2]);
const a=ev(n[2]);if(isE(a))return a;
const b=ev(n[3]);if(isE(b))return b;
const o=n[1];
if(o=='&')return toT(a)+toT(b);
if(o=='='||o=='<>'||o=='<'||o=='>'||o=='<='||o=='>='){const c=cp(a,b);return o=='='?c==0:o=='<>'?c!=0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0;}
const x=toN(a);if(isE(x))return x;
const y=toN(b);if(isE(y))return y;
if(o=='+')return fin(x+y);
if(o=='-')return fin(x-y);
if(o=='*')return fin(x*y);
if(o=='/')return y==0?E('#DIV/0!'):fin(x/y);
if(x==0){if(y==0)return E('#NUM!');if(y<0)return E('#DIV/0!');}
const r=Math.pow(x,y);
return Number.isNaN(r)?E('#NUM!'):fin(r);}
function fn(w,a){
if(w=='IF'){
if(a.length<2||a.length>3)return E('#VALUE!');
const c=ev(a[0]);if(isE(c))return c;
const b=toB(c);if(isE(b))return b;
return b?ev(a[1]):a[2]?ev(a[2]):false;}
if(w=='SUM'||w=='AVERAGE'||w=='MIN'||w=='MAX'){
if(!a.length)return E('#VALUE!');
let s=0,n=0,mn=Infinity,mx=-Infinity;
for(const x of a){
if(x[0]=='R'){for(const v of cellsOf(x[1])){if(isE(v))return v;if(typeof v=='number'){s+=v;n++;if(v<mn)mn=v;if(v>mx)mx=v;}}}
else{const v=ev(x);if(isE(v))return v;const z=toN(v);if(isE(z))return z;s+=z;n++;if(z<mn)mn=z;if(z>mx)mx=z;}}
if(w=='SUM')return fin(s);
if(w=='AVERAGE')return n?fin(s/n):E('#DIV/0!');
return n?fin(w=='MIN'?mn:mx):0;}
if(w=='COUNT'){
if(!a.length)return E('#VALUE!');
let n=0;
for(const x of a){
if(x[0]=='R'){for(const v of cellsOf(x[1]))if(typeof v=='number')n++;}
else{const v=ev(x);if(typeof v=='number'||typeof v=='boolean')n++;else if(typeof v=='string'&&!isE(toN(v)))n++;}}
return n;}
if(w=='CONCAT'){
if(!a.length)return E('#VALUE!');
let s='';
for(const x of a){
if(x[0]=='R'){for(const v of cellsOf(x[1])){if(isE(v))return v;s+=toT(v);}}
else{const v=ev(x);if(isE(v))return v;s+=toT(v);}}
return s;}
if(w=='VLOOKUP'){
if(a.length<3||a.length>4)return E('#VALUE!');
const v=ev(a[0]);if(isE(v))return v;
if(v===null)return E('#N/A');
if(a[1][0]!='R')return E('#VALUE!');
const t=a[1][1];
const c=ev(a[2]);if(isE(c))return c;
const z=toN(c);if(isE(z))return z;
let ap=true;
if(a[3]){const q=ev(a[3]);if(isE(q))return q;const b=toB(q);if(isE(b))return b;ap=b;}
const ci=tr(z);
if(ci<1)return E('#VALUE!');
const wd=t.c2-t.c1+1;
if(ci>wd)return E('#REF!');
const fc=[];for(let r=t.r1;r<=t.r2;r++)fc.push(get(t.c1,r));
const k=lk(v,fc,ap?1:0);
return k<0?E('#N/A'):get(t.c1+ci-1,t.r1+k);}
if(w=='INDEX'){
if(a.length<2||a.length>3)return E('#VALUE!');
if(a[0][0]!='R')return E('#VALUE!');
const q=a[0][1];
let ri=toI(a[1]);if(isE(ri))return ri;
let ci=1;
if(a[2]){ci=toI(a[2]);if(isE(ci))return ci;}
else if(q.r1==q.r2&&q.c2>q.c1){ci=ri;ri=1;}
if(ri<1||ci<1)return E('#VALUE!');
if(ri>q.r2-q.r1+1||ci>q.c2-q.c1+1)return E('#REF!');
return get(q.c1+ci-1,q.r1+ri-1);}
if(w=='MATCH'){
if(a.length<2||a.length>3)return E('#VALUE!');
const v=ev(a[0]);if(isE(v))return v;
if(v===null)return E('#N/A');
if(a[1][0]!='R')return E('#VALUE!');
const q=a[1][1];
let ty=1;
if(a[2]){const t=ev(a[2]);if(isE(t))return t;const x=toN(t);if(isE(x))return x;ty=Math.sign(tr(x));}
if(q.r2>q.r1&&q.c2>q.c1)return E('#N/A');
const k=lk(v,cellsOf(q),ty);
return k<0?E('#N/A'):k+1;}
if(w=='LEFT'||w=='RIGHT'){
if(a.length<1||a.length>2)return E('#VALUE!');
const v=ev(a[0]);if(isE(v))return v;
let n=1;
if(a[1]){n=toI(a[1]);if(isE(n))return n;}
if(n<0)return E('#VALUE!');
const s=toT(v);
return w=='LEFT'?s.slice(0,n):n?s.slice(-n):'';}
if(w=='LEN'){
if(a.length!=1)return E('#VALUE!');
const v=ev(a[0]);if(isE(v))return v;
return toT(v).length;}
if(w=='DATE'){
if(a.length!=3)return E('#VALUE!');
const y=toI(a[0]);if(isE(y))return y;
const m=toI(a[1]);if(isE(m))return m;
const d=toI(a[2]);if(isE(d))return d;
if(y<1900||y>9999)return E('#NUM!');
const s=ser(y,m,d);
return s<61||s>2958465?E('#NUM!'):s;}
if(w=='YEAR'||w=='MONTH'||w=='DAY'){
if(a.length!=1)return E('#VALUE!');
const v=ev(a[0]);if(isE(v))return v;
const x=toN(v);if(isE(x))return x;
const s=fl(x);
if(s<61||s>2958465)return E('#NUM!');
return civ(s+EP)[w=='YEAR'?0:w=='MONTH'?1:2];}
return E('#NAME?');}
function fmt(v){
if(isE(v))return v.e;
if(typeof v=='boolean')return v?'TRUE':'FALSE';
if(typeof v=='string')return JSON.stringify(v);
if(v===null)return '0';
return String(v===0?0:v);}
for(const id of readdirSync(I).sort()){
const lines=readFileSync(join(I,id,'workbook.txt'),'utf8').split('\n');
C=new Map();const ord=[];
for(const line of lines){
if(!line)continue;
const t=line.indexOf('\t'),ref=line.slice(0,t),s=line.slice(t+1);
const c=ref.charCodeAt(0)-64;let r=0;for(let j=1;j<ref.length;j++)r=r*10+ref.charCodeAt(j)-48;
const x={};
if(s[0]=='='){x.a=P(s.slice(1));ord.push(ref);}
else x.v=s[0]==="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
C.set(r*32+c,x);}
cyc();
mkdirSync(join(O,id),{recursive:true});
writeFileSync(join(O,id,'values.txt'),ord.map(ref=>{const c=ref.charCodeAt(0)-64;let r=0;for(let j=1;j<ref.length;j++)r=r*10+ref.charCodeAt(j)-48;return ref+'\t'+fmt(get(c,r))+'\n';}).join(''));}
