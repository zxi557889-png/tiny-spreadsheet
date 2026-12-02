import*as fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',tr=Math.trunc;
const E=c=>({e:c}),J=v=>v?.e,$=x=>Number.isFinite(x)?x:X6;
const X1=E('#VALUE!'),X2=E('#DIV/0!'),X3=E('#REF!'),X4=E('#NAME?'),X5=E('#N/A'),X6=E('#NUM!'),X7=E('#CIRC!');
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
let C,Y;
const rc=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function P(s){let m,i=0;const t=[];TK.lastIndex=0;while(TK.lastIndex<s.length&&(m=TK.exec(s)))t.push(m);
const op=v=>t[i]&&t[i][5]==v;
const bin=(n,o)=>()=>{let a=n();while(t[i]&&o.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a};
const prim=()=>{const x=t[i++];
if(x[1])return['v',+x[1]];
if(x[2])return['v',x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]){const[a,b=a]=x[3].replaceAll('$','').split(':').map(rc);return['R',[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])],!x[3].includes(':')];}
if(x[4]){const w=x[4].toUpperCase();
if(!op('('))return['v',w=='TRUE'?true:w=='FALSE'?false:X4];
const a=[];for(i++;!op(')');op(',')&&i++)a.push(cm());i++;return['f',w,a];}
if(x[5]=='('){const e=cm();i++;return e;}
return['v',X4];};
const un=()=>op('-')||op('+')?['u',t[i++][5],un()]:prim();
const pc=()=>{let a=un();for(;op('%');i++)a=['p',a];return a};
const pw=bin(pc,'^'),mu=bin(pw,'*/'),ad=bin(mu,'+-'),ct=bin(ad,'&'),cm=bin(ct,'=<><><=>=');
return cm();}
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%)?\s*$/;
const N=v=>{
if(typeof v=='number')return v;
if(v===null)return 0;
if(typeof v=='boolean')return v?1:0;
if(J(v))return v;
return NR.test(v)?+v.replace('%','')*(v.includes('%')?.01:1):X1;};
const T=v=>typeof v=='string'?v:v===null?'':typeof v=='boolean'?(v?'TRUE':'FALSE'):J(v)?v:''+ +v.toPrecision(15);
const B=v=>{
if(typeof v=='boolean')return v;
if(typeof v=='number')return v!==0;
if(v===null)return false;
if(J(v))return v;
return{true:1,false:0}[v.toLowerCase()]??X1;};
const cv=a=>{const v=V(a);return J(v)?v:N(v);};
const K=a=>{const x=cv(a);return J(x)?x:tr(x);};
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const Q=(a,b)=>{
if(a===null)a=typeof b=='number'?0:typeof b=='string'?'':false;
if(b===null)b=typeof a=='number'?0:typeof a=='string'?'':false;
const x=rk(a),y=rk(b);
if(x!=y)return x<y?-1:1;
if(typeof a=='number')return a<b?-1:a>b?1:0;
if(typeof a=='string'){a=a.toLowerCase();b=b.toLowerCase();return a<b?-1:a>b?1:0;}
return a===b?0:a?1:-1;};
const EP=Date.UTC(1899,11,30);
const ser=(y,m,d)=>(Date.UTC(y,m-1,d)-EP)/864e5;
function L(v,l,t){
let f=-1;
for(let k=0;k<l.length;k++){
const x=l[k];
if(x===null||J(x)||typeof x!==typeof v)continue;
const c=Q(x,v);
if(t?(t>0?c<=0:c>=0):!c){if(!t)return k;f=k;}else if(t)break;}
return f;};
function A(q){const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(g(c,r));return o;}
function g(c,r){
const k=r*32+c,x=C.get(k);
if(!x)return null;
if(!x.a)return x.v;
if(Y.has(k)||x.b)return X7;
if(x.d)return x.v;
x.b=1;x.v=V(x.a);x.b=0;x.d=1;
return x.v;}
function W(n,out){const k=n[0];
if(k=='R')out.push(n[1]);
else for(const a of k=='f'?n[2]:k=='b'?[n[2],n[3]]:k=='u'?[n[2]]:k=='p'?[n[1]]:[])W(a,out);}
function Z(){
const G=new Map();
for(const[k,x]of C)if(x.a){
const rs=[];W(x.a,rs);const s=new Set();
for(const q of rs)for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++){const kk=r*32+c;if(C.get(kk)?.a)s.add(kk);}
G.set(k,s);}
Y=new Set();
for(const k of G.keys()){
const s=new Set([k]),q=[k];let c=0;
while(q.length){
const n=q.pop();
for(const e of G.get(n))if(e==k)c=1;else if(!s.has(e)){s.add(e);q.push(e);}}
if(c)Y.add(k);}}
function V(n){
const k=n[0];
if(k=='v')return n[1];
if(k=='R')return n[2]?g(n[1][0],n[1][1]):X1;
if(k=='u'){const v=V(n[2]);if(J(v))return v;if(n[1]=='+')return v;const x=N(v);return J(x)?x:-x||0;}
if(k=='p'){const v=V(n[1]);if(J(v))return v;const x=N(v);return J(x)?x:x/100;}
if(k=='f')return H(n[1],n[2]);
const a=V(n[2]);if(J(a))return a;
const b=V(n[3]);if(J(b))return b;
const o=n[1];
if(o=='&')return T(a)+T(b);
if('=<>'.includes(o[0])){const c=Q(a,b);return{'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o];}
const x=N(a),y=N(b);if(J(x))return x;if(J(y))return y;
if(o=='^'){
if(x==0){if(y==0)return X6;if(y<0)return X2;}
const r=Math.pow(x,y);
return Number.isNaN(r)?X6:$(r);}
return{'+':$(x+y),'-':$(x-y),'*':$(x*y),'/':y==0?X2:$(x/y)}[o];}
function W2(a,f,s){for(const x of a){if(x[0]=='R'){for(const v of A(x[1])){const r=f(v,1);if(r)return r;}}else{const v=V(x);if(J(v)){if(!s)return v;}else{const r=f(v);if(r)return r;}}}}
const ar=(a,l,h)=>a.length<l||a.length>h;
function H(w,a){
if(w=='IF'){
if(ar(a,2,3))return X1;
const c=V(a[0]);if(J(c))return c;
const b=B(c);if(J(b))return b;
return b?V(a[1]):a[2]?V(a[2]):false;}
if(w=='SUM'||w=='AVERAGE'||w=='MIN'||w=='MAX'){
let s=0,n=0,mn=Infinity,mx=-Infinity;
const r=W2(a,(v,f)=>{
if(J(v))return v;
const z=f?v:N(v);if(J(z))return z;
if(typeof z=='number'){s+=z;n++;if(z<mn)mn=z;if(z>mx)mx=z;}});
if(r)return r;
if(w=='SUM')return $(s);
if(w=='AVERAGE')return n?$(s/n):X2;
return n?$(w=='MIN'?mn:mx):0;}
if(w=='COUNT'){
let n=0;
W2(a,(v,f)=>{
if(f){if(typeof v=='number')n++;}
else if(typeof v=='number'||typeof v=='boolean')n++;
else if(typeof v=='string'&&!J(N(v)))n++;},1);
return n;}
if(w=='CONCAT'){
let s='';
const r=W2(a,v=>{if(J(v))return v;s+=T(v);});
if(r)return r;
return s;}
if(w=='VLOOKUP'){
if(ar(a,3,4))return X1;
const v=V(a[0]);if(J(v))return v;
if(a[1][0]!='R')return X1;
const t=a[1][1];
const z=cv(a[2]);if(J(z))return z;
let ap=true;
if(a[3]){const q=V(a[3]);if(J(q))return q;const b=B(q);if(J(b))return b;ap=b;}
const ci=tr(z);
if(ci<1)return X1;
if(ci>t[2]-t[0]+1)return X3;
const k=L(v,A([t[0],t[1],t[0],t[3]]),ap?1:0);
return k<0?X5:g(t[0]+ci-1,t[1]+k);}
if(w=='INDEX'){
if(ar(a,2,3))return X1;
if(a[0][0]!='R')return X1;
const q=a[0][1];
let ri=K(a[1]);if(J(ri))return ri;
let ci=1;
if(a[2]){ci=K(a[2]);if(J(ci))return ci;}
else if(q[1]==q[3]&&q[2]>q[0]){ci=ri;ri=1;}
if(ri<1||ci<1)return X1;
if(ri>q[3]-q[1]+1||ci>q[2]-q[0]+1)return X3;
return g(q[0]+ci-1,q[1]+ri-1);}
if(w=='MATCH'){
if(ar(a,2,3))return X1;
const v=V(a[0]);if(J(v))return v;
if(a[1][0]!='R')return X1;
const q=a[1][1];
let ty=1;
if(a[2]){const x=cv(a[2]);if(J(x))return x;ty=Math.sign(tr(x));}
if(q[3]>q[1]&&q[2]>q[0])return X5;
const k=L(v,A(q),ty);
return k<0?X5:k+1;}
if(w=='LEFT'||w=='RIGHT'){
if(ar(a,1,2))return X1;
const v=V(a[0]);if(J(v))return v;
let n=1;
if(a[1]){n=K(a[1]);if(J(n))return n;}
if(n<0)return X1;
const s=T(v);
return w=='LEFT'?s.slice(0,n):n?s.slice(-n):'';}
if(w=='LEN'){
if(ar(a,1,1))return X1;
const v=V(a[0]);if(J(v))return v;
return T(v).length;}
if(w=='DATE'){
if(ar(a,3,3))return X1;
const y=K(a[0]),m=K(a[1]),d=K(a[2]);
if(J(y))return y;if(J(m))return m;if(J(d))return d;
if(y<1900||y>9999)return X6;
const s=ser(y,m,d);
return s<61||s>2958465?X6:s;}
if(w=='YEAR'||w=='MONTH'||w=='DAY'){
if(ar(a,1,1))return X1;
const x=cv(a[0]);if(J(x))return x;
const s=Math.floor(x);
if(s<61||s>2958465)return X6;
const dt=new Date(EP+s*864e5);
return w=='YEAR'?dt.getUTCFullYear():w=='MONTH'?dt.getUTCMonth()+1:dt.getUTCDate();}
return X4;}
const F=v=>J(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v===null?'0':String(v||0);
for(const id of fs.readdirSync(I)){
const lines=fs.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n');
C=new Map();const ord=[];
for(const line of lines){
if(!line)continue;
const t=line.indexOf('\t'),ref=line.slice(0,t),s=line.slice(t+1);
const[c,r]=rc(ref);
const x={};
if(s[0]=='='){x.a=P(s.slice(1));ord.push(ref);}
else x.v=s[0]==="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
C.set(r*32+c,x);}
Z();
fs.mkdirSync(O+'/'+id,{recursive:true});
fs.writeFileSync(O+'/'+id+'/values.txt',ord.map(ref=>{const[c,r]=rc(ref);return ref+'\t'+F(g(c,r))+'\n';}).join(''));}
