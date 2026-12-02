import f from'node:fs';
const e=process.env,D=e.MAKEFUN_INPUT_DIR||'/input',U=e.MAKEFUN_OUTPUT_DIR||'/output';
const E='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(c=>({e:c}));
const J=v=>v?.e!==undefined;
const A=s=>[s.charCodeAt(0)-64,+s.slice(1)];
let m,u;
const X=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|([<>][=>]?|[-+*/^&=<>%(),]))/y;
function tk(s){const o=[];X.lastIndex=0;while(X.lastIndex<s.length&&(m=X.exec(s)))o.push([m[1]?'n':m[2]?'s':m[3]?'r':m[4]?'w':'o',m[1]?+m[1]:m[2]?m[2].slice(1,-1).replaceAll('""','"'):m[3]?m[3].replaceAll('$',''):m[4]?m[4].toUpperCase():m[5]]);return o;}
function ps(s){const t=tk(s);let i=0;const op=v=>t[i]&&t[i][0]=='o'&&t[i][1]==v;
const bn=(n,o)=>()=>{let a=n();while(t[i]&&t[i][0]=='o'&&o.includes(t[i][1]))a=['b',t[i++][1],a,n()];return a;};
const pm=()=>{const x=t[i++];
if(x[0]=='n'||x[0]=='s')return['l',x[1]];
if(x[0]=='r'){const q=x[1].split(':').map(A),a=q[0],b=q[1]||a;return q[1]?['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]:['r',a[0],a[1]];}
if(x[0]=='w'){if(op('(')){i++;const a=[];if(!op(')')){a.push(cm());while(op(',')){i++;a.push(cm());}}i++;return['f',x[1],a];}return['l',x[1]=='TRUE'||x[1]=='FALSE'?x[1][0]=='T':E[3]];}
if(x[0]=='o'){const e=cm();i++;return e;}};
const un=()=>{let a=op('-')||op('+')?['n',t[i++][1],un()]:pm();while(op('%')){i++;a=['p',a];}return a;};
const pw=bn(un,'^'),pd=bn(pw,'*/'),sm=bn(pd,'+-'),cc=bn(sm,'&'),cm=bn(cc,'=<><>>=<=');
return cm();}
const H=Date.UTC(1899,11,30);
const Q=/^\s*([+-]?(\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v=='number'?v:v===null?0:J(v)?v:typeof v=='boolean'?+v:((m=Q.exec(v))?m[3]=='%'?+m[1]/100:+m[1]:E[1]);
const S=v=>typeof v=='string'?v:v===null?'':J(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':+v.toPrecision(15)+'';
const B=v=>typeof v=='boolean'?v:J(v)?v:v===null?false:typeof v=='number'?v!==0:((u=v.toUpperCase())=='TRUE'||u=='FALSE'?u[0]=='T':E[1]);
const K=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const O=(a,b)=>{if(a===null)a=[0,'',false][K(b)];if(b===null)b=[0,'',false][K(a)];const ra=K(a),rb=K(b);if(ra!=rb)return ra<rb?-1:1;if(ra==1)a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b);};
const Z=x=>isFinite(x)?x:E[5];
function wb(text){
const cells=new Map(),ord=[];
for(const line of text.split('\n')){if(!line)continue;const[ref,s]=line.split('\t'),[c,r]=A(ref),x={};
if(s[0]=='='){x.ast=ps(s.slice(1));ord.push([ref,c,r]);}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
cells.set(r*32+c,{...x,c,r});}
const fs=[...cells.values()].filter(x=>x.ast);
const refs=n=>{const o=[];const w=n=>{if(!Array.isArray(n))return;if(n[0]=='r'){const g=cells.get(n[2]*32+n[1]);g?.ast&&o.push(g);}else if(n[0]=='g'){for(const g of fs)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])o.push(g);}else for(const v of n)w(v);};w(n);return o;};
const cr=new Set();
for(const x of fs){const sn=new Set([x]),st=refs(x.ast);while(st.length){const w=st.pop();if(w===x){cr.add(x);break;}if(!sn.has(w)){sn.add(w);st.push(...refs(w.ast));}}}
const cv=(c,r)=>{const x=cells.get(r*32+c);if(!x)return null;if(!x.ast)return x.v;if(cr.has(x))return E[6];if(x.v===undefined)x.v=rs(ev(x.ast));return x.v;};
const rs=v=>v===null?0:v??E[1];
const rc=n=>n[0]=='g'?[n[1],n[2],n[3],n[4]]:n[0]=='r'?[n[1],n[2],n[1],n[2]]:null;
const cf=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(cv(c,r));return o;};
const W=n=>{const v=N(ev(n));return J(v)?v:Math.trunc(v);};
const ns=a=>{const o=[];for(const n of a){const q=rc(n);if(q){for(const v of cf(q)){if(J(v))return v;if(typeof v=='number')o.push(v);}}else{const v=N(ev(n));if(J(v))return v;o.push(v);}}return o;};
const lk=(v,l,t)=>{if(v===null||J(v))return -1;let k=-1;for(let i=0;i<l.length;i++){const x=l[i];if(x===null||J(x)||K(x)!=K(v))continue;const o=O(x,v);if(t===0){if(o===0)return i;}else if(t===1?o<=0:o>=0)k=i;else break;}return k;};
const sm2=x=>x.reduce((s,y)=>s+y,0);
const ex=(a,hi)=>{const x=ns(a);if(J(x))return x;let mo=x.length?x[0]:0;for(const y of x)if(hi?y>mo:y<mo)mo=y;return mo;};
const rq=(a,i,l,h)=>{if(a.length<l||a.length>h)return E[1];const q=rc(a[i]);return q||E[1];};
function sd(a,l){if(a.length<1||a.length>2)return E[1];const t=S(ev(a[0]));if(J(t))return t;const n=a.length==2?W(a[1]):1;if(J(n))return n;if(n<0)return E[1];return l?t.slice(0,n):n==0?'':t.slice(-n);}
function pt(a,k){if(a.length!=1)return E[1];let n=N(ev(a[0]));if(J(n))return n;if(!((n=Math.floor(n))>=61&&n<=2958465))return E[5];const d=new Date(H+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];}
const fv=a=>{const v=ev(a[0]);return J(v)?v:v??E[4];};
const F={
SUM:a=>{const x=ns(a);return J(x)?x:Z(sm2(x));},
AVERAGE:a=>{const x=ns(a);return J(x)?x:x.length?Z(sm2(x)/x.length):E[0];},
MIN:a=>ex(a,0),MAX:a=>ex(a,1),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of cf(q))if(typeof v=='number')n++;}else{const v=ev(x);n+=typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&!J(N(v))?1:0;}}return n;},
IF:a=>{if(a.length<2||a.length>3)return E[1];const c=B(ev(a[0]));if(J(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false;},
VLOOKUP:a=>{const q=rq(a,1,3,4);if(J(q))return q;const v=fv(a);if(J(v))return v;const col=W(a[2]);if(J(col))return col;const ap=a.length==4?B(ev(a[3])):true;if(J(ap))return ap;if(col<1||col>q[2]-q[0]+1)return E[col<1?1:2];const k=lk(v,cf([q[0],q[1],q[0],q[3]]),ap?1:0);return k<0?E[4]:cv(q[0]+col-1,q[1]+k);},
INDEX:a=>{const q=rq(a,0,2,3);if(J(q))return q;let r=W(a[1]),c=1;if(J(r))return r;if(a.length==3){c=W(a[2]);if(J(c))return c;}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1;}if(r<1||c<1||r>q[3]-q[1]+1||c>q[2]-q[0]+1)return E[r<1||c<1?1:2];return cv(q[0]+c-1,q[1]+r-1);},
MATCH:a=>{const q=rq(a,1,2,3);if(J(q))return q;const v=fv(a);if(J(v))return v;let t=a.length==3?W(a[2]):1;if(J(t))return t;t=Math.sign(t);if(q[1]!=q[3]&&q[0]!=q[2])return E[4];const k=lk(v,cf(q),t);return k<0?E[4]:k+1;},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?cf(q):[ev(x)]){const t=S(v);if(J(t))return t;s+=t;}}return s;},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(a.length!=1)return E[1];const t=S(ev(a[0]));return J(t)?t:t.length;},
DATE:a=>{if(a.length!=3)return E[1];const p=a.map(W);if(p.some(J))return p.find(J);if(p[0]<1900||p[0]>9999)return E[5];const s=(Date.UTC(p[0],p[1]-1,p[2])-H)/864e5;return s>=61&&s<=2958465?s:E[5];},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function ev(n){const k=n[0];
if(k=='l')return n[1];
if(k=='r')return cv(n[1],n[2]);
if(k=='g')return E[1];
if(k=='n'){const v=ev(n[2]);if(n[1]=='+')return v;const x=N(v);return J(x)?x:x&&-x;}
if(k=='p'){const x=N(ev(n[1]));return J(x)?x:x/100;}
if(k=='f'){const y=F[n[1]];return y?y(n[2]):E[3];}
return bi(n[1],ev(n[2]),ev(n[3]));}
function bi(op,a,b){
if(op=='&'){const s=S(a);if(J(s))return s;const t=S(b);return J(t)?t:s+t;}
if('=<>'.includes(op[0])){if(J(a))return a;if(J(b))return b;const o=O(a,b);return op=='='?o==0:op=='<>'?o!=0:op=='<'?o<0:op=='>'?o>0:op=='<='?o<=0:o>=0;}
const x=N(a);if(J(x))return x;const y=N(b);if(J(y))return y;
if(op=='+')return Z(x+y);if(op=='-')return Z(x-y);if(op=='*')return Z(x*y);
if(op=='/')return y==0?E[0]:Z(x/y);
if(x==0&&y==0)return E[5];if(x==0&&y<0)return E[0];const p=x**y;return p!==p?E[5]:Z(p);}
const fm=v=>J(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):v===null?'0':v||0+'';
return ord.map(([x,c,r])=>x+'\t'+fm(cv(c,r))+'\n').join('');}
for(const id of f.readdirSync(D).sort()){f.mkdirSync(U+'/'+id,{recursive:true});f.writeFileSync(U+'/'+id+'/values.txt',wb(f.readFileSync(D+'/'+id+'/workbook.txt','utf8')));}
