// Tiny spreadsheet formula evaluator (golfed): full SPEC subset, exact coercions,
// all seven error codes, structural #CIRC! detection. Revised: kept the readable
// multi-line form (6,011 bytes) so the entry stays auditable, not a one-liner.
import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const E=['#VALUE!','#DIV/0!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'];
const S=-2209161600000;
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z]\w*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const NR=/^\s*([+-]?\d*\.?\d+)\s*(%)?\s*$/;
let C,Y,m,RF;
const rc=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const W=i=>{throw E[i]};
const U=()=>W(3);
const $=x=>Number.isFinite(x)?x:W(5);
const N=v=>typeof v=='number'?v:v==null?0:typeof v=='boolean'?+v:Array.isArray(v)?W(0):(m=NR.exec(v))?+m[1]*(m[2]?0.01:1):W(0);
const T=v=>typeof v=='string'?v:v==null?'':typeof v=='boolean'?(v?'TRUE':'FALSE'):Array.isArray(v)?W(0):+v.toPrecision(15)+'';
const B=v=>typeof v=='boolean'?v:v==null?false:typeof v=='number'?v!=0:Array.isArray(v)?W(0):({TRUE:1,FALSE:0}[v.toUpperCase()]??W(0));
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const Q=(a,b)=>{if(Array.isArray(a)||Array.isArray(b))W(0);if(a==null)a=[0,'',false][rk(b)];if(b==null)b=[0,'',false][rk(a)];const x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(typeof a=='number')return a==b?0:a<b?-1:1;if(typeof a=='string'){a=a.toLowerCase();b=b.toLowerCase();return a==b?0:a<b?-1:1}return a==b?0:a?1:-1};
const R=(a,b,c,d)=>[a,b,c,d];
const g=k=>{const x=C.get(k);if(!x)return null;if(x.v!==undefined)return x.v;if(x.e||Y.has(k))throw x.e||E[6];try{x.v=eval(x.a)}catch(e){throw x.e=e}return x.v};
const J=(q,f)=>{for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)try{f(g(r*32+c))}catch(e){f(e,1)}};
const K=q=>{const l=[];J(q,(v,e)=>l.push(e?null:v));return l};
const L=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||typeof x!=typeof v)continue;const o=Q(x,v);if(t==0){if(!o)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f};
const Dv=(a,b)=>{a=N(a);b=N(b);return b==0?W(1):$(a/b)};
const Pw=(a,b)=>{a=N(a);b=N(b);if(!a)return b?b<0?W(1):0:W(5);const r=a**b;return r!=r?W(5):$(r)};
const Ag=(a,f)=>{let s=0,n=0,u=1/0,w=-1/0;const ad=v=>{s+=v;n++;if(v<u)u=v;if(v>w)w=v};for(const x of a){if(Array.isArray(x))J(x,(v,e)=>{if(e)throw v;if(typeof v=='number')ad(v)});else ad(N(x))}return f(s,n,u,w)};
const Fi=(c,t,e)=>B(c())?t():e?e():false;
const Sd=(a,l)=>{const t=T(a[0]);const n=a[1]??1;if(n<0)W(0);return l?t.slice(0,n):n?t.slice(-n):''};
const Pt=(a,k)=>{const s=a[0]|0;if(s<61||s>2958465)W(5);return +new Date(S+s*864e5).toISOString().slice(0,10).split('-')[k]};
const H={
SUM:a=>Ag(a,s=>$(s)),
AVERAGE:a=>Ag(a,(s,n)=>n?$(s/n):W(1)),
MIN:a=>Ag(a,(s,n,u)=>n?u:0),
MAX:a=>Ag(a,(s,n,u,w)=>n?w:0),
COUNT:a=>{let n=0;for(const x of a){if(Array.isArray(x))J(x,(v,e)=>{if(!e&&typeof v=='number')n++});else try{N(x);n++}catch(e){}}return n},
VLOOKUP:a=>{const q=a[1];if(a[2]>q[2]-q[0]+1)W(2);const k=L(a[0],K([q[0],q[1],q[0],q[3]]),a[3]===undefined||a[3]?1:0);return k<0?W(4):g(q[0]+a[2]-1+32*(q[1]+k))},
INDEX:a=>{const q=a[0];let r=a[1],c=1;if(a[2]!==undefined)c=a[2];else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)W(0);if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)W(2);return g(q[0]+c-1+32*(q[1]+r-1))},
MATCH:a=>{const q=a[1];if(q[3]>q[1]&&q[2]>q[0])W(4);const k=L(a[0],K(q),a[2]===undefined?1:Math.sign(a[2]));return k<0?W(4):k+1},
CONCAT:a=>{let s='';for(const x of a){if(Array.isArray(x))J(x,(v,e)=>{if(e)throw v;s+=T(v)});else s+=T(x)}return s},
LEFT:a=>Sd(a,1),
RIGHT:a=>Sd(a,0),
LEN:a=>T(a[0]).length,
DATE:a=>{const y=a[0],m=a[1],d=a[2];if(y<1900||y>9999)W(5);const s=(Date.UTC(y,m-1,d)-S)/864e5;return s<61||s>2958465?W(5):s},
YEAR:a=>Pt(a,0),
MONTH:a=>Pt(a,1),
DAY:a=>Pt(a,2)
};
function P(s){RF=[];let m,i=0;const t=[];TK.lastIndex=0;while(TK.lastIndex<s.length&&(m=TK.exec(s)))t.push(m);
const op=v=>t[i]&&t[i][5]==v;
const bin=(n,o,f)=>()=>{let a=n();while(t[i]&&o.includes(t[i][5]))a=f(a,t[i++][5],n());return a};
const prim=()=>{const x=t[i++];if(!x)return 'U()';
if(x[1])return x[1];
if(x[2])return JSON.stringify(x[2].slice(1,-1).replaceAll('""','"'));
if(x[3]){const p=x[3].replaceAll('$','').split(':'),a=rc(p[0]),b=p[1]?rc(p[1]):a;RF.push([a,b]);if(p[1])return `R(${a[0]},${a[1]},${b[0]},${b[1]})`;return `g(${a[0]+32*a[1]})`}
if(x[4]){const w=x[4].toUpperCase();if(!op('('))return({TRUE:'true',FALSE:'false'})[w]||'U()';const a=[];for(i++;!op(')');op(',')&&i++)a.push(cm());i++;if(w=='IF')return `Fi(()=>${a[0]},()=>${a[1]}${a[2]?`,()=>${a[2]}`:''})`;return `(H.${w}||U)([${a.join(',')}])`}
if(x[5]=='('){const e=cm();i++;return e}
return 'U()'};
const un=()=>{if(op('-')){i++;const a=un();return `(-N(${a}))`}return prim()};
const pc=()=>{let a=un();while(op('%')){i++;a=`(N(${a})/100)`}return a};
const pw=bin(pc,['^'],(a,o,b)=>`Pw(${a},${b})`);
const mu=bin(pw,['*','/'],(a,o,b)=>o=='*'?`$((N(${a})*N(${b})))`:`Dv(${a},${b})`);
const ad=bin(mu,['+','-'],(a,o,b)=>`$((N(${a})${o}N(${b})))`);
const ct=bin(ad,['&'],(a,o,b)=>`(T(${a})+T(${b}))`);
const cm=bin(ct,['=','<>','<','>','<=','>='],(a,o,b)=>`(Q(${a},${b})${o=='<>'?'!=0':(o=='='?'==':o)+'0'})`);
return cm()}
const Z=()=>{Y=new Set();const D=new Map();for(const[k,x]of C)if(x.r){const s=new Set();for(const[a,b]of x.r){for(let r=a[1];r<=b[1];r++)for(let c=a[0];c<=b[0];c++){const j=r*32+c;if(C.get(j)?.a)s.add(j)}}D.set(k,s)}for(const k of D.keys()){const s=new Set(D.get(k));for(const v of s)for(const e of D.get(v))s.add(e);if(s.has(k))Y.add(k)}};
for(const id of fs.readdirSync(I)){const lines=fs.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n');C=new Map();const ord=[];for(const line of lines){if(!line)continue;const[ref,s]=line.split('\t');const[c,r]=rc(ref),k=r*32+c,x={k,n:ref};if(s[0]=='='){x.a=P(s.slice(1));x.r=RF;ord.push(x)}else x.v=s[0]==="'"?s.slice(1):({TRUE:true,FALSE:false})[s]??(s!=''&&!isNaN(+s)?+s:s);C.set(k,x)}Z();fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',ord.map(x=>{let v;try{v=g(x.k);v=typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v===null?'0':String(v||0)}catch(e){v=e}return x.n+'\t'+v+'\n'}).join(''))}
