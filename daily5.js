/* Daily 5 — GCSE Maths daily skills quiz.
   Loaded by gcse-exam-questions.html. Questions are generated from the date,
   so every student who picks the same level on the same day gets the same five. */
(function(){
'use strict';
const START=[2026,10,30],EXAM1=[2027,4,14],EXAMEND=[2027,5,14];

/* ---------- seeded random numbers ---------- */
function seedOf(s){let h=1779033703^s.length;for(let i=0;i<s.length;i++){h=Math.imul(h^s.charCodeAt(i),3432918353);h=h<<13|h>>>19}
 h=Math.imul(h^h>>>16,2246822507);h=Math.imul(h^h>>>13,3266489909);return(h^=h>>>16)>>>0}
function rng(seed){let a=seedOf(seed);
 const f=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 const R={f,i:(a,b)=>a+Math.floor(f()*(b-a+1)),p:x=>x[Math.floor(f()*x.length)],
  sh:x=>{x=x.slice();for(let i=x.length-1;i>0;i--){const j=Math.floor(f()*(i+1));[x[i],x[j]]=[x[j],x[i]]}return x},
  nz:(a,b)=>{let v;do v=a+Math.floor(f()*(b-a+1));while(!v);return v},s:()=>f()<.5?-1:1};
 return R}

/* ---------- number helpers ---------- */
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a};
const lcm=(a,b)=>a/gcd(a,b)*b;
const rd=(x,dp)=>{const k=Math.pow(10,dp),v=x*k;return Math.round(v+(v>=0?1e-9:-1e-9))/k};
const sf=(x,n)=>{if(!x)return 0;const e=Math.floor(Math.log10(Math.abs(x)));return rd(x,n-1-e)};
const isPrime=n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i==0)return false;return true};
const simp=(n,d)=>{const g=gcd(n,d)||1;let a=n/g,b=d/g;if(b<0){a=-a;b=-b}return[a,b]};
function P(x){if(typeof x=='string')return x;if(!isFinite(x))return String(x);let s=String(parseFloat(x.toPrecision(12)));
 if(/e/.test(s)){s=x.toFixed(14).replace(/\.?0+$/,'')}return s}
function N(x,dp){let s=dp!=null?(rd(x,dp)).toFixed(dp):P(x);const neg=s[0]=='-';if(neg)s=s.slice(1);
 let [i,f]=s.split('.');if(i.length>4)i=i.replace(/\B(?=(\d{3})+(?!\d))/g,',');return(neg?'−':'')+i+(f!=null?'.'+f:'')}
const money=x=>'£'+(Math.abs(x-Math.round(x))<1e-9?N(Math.round(x)):N(x,2));
function D(s){s=String(s).replace(/sqrt/g,'√').replace(/pi/g,'π');
 s=s.replace(/\^\(([^)]*)\)/g,'<sup>$1</sup>').replace(/\^2(?![0-9])/g,'²').replace(/\^3(?![0-9])/g,'³').replace(/\^(-?\d+|[a-z])/g,'<sup>$1</sup>');
 return s.replace(/-/g,'−')}
const fr=(n,d)=>{if(typeof n=='string'||typeof d=='string')return`<span class="fr"><i>${typeof n=='number'?N(n):n}</i><i>${typeof d=='number'?N(d):d}</i></span>`;if(d==1)return N(n);const neg=(n<0)!=(d<0);return(neg?'−':'')+`<span class="fr"><i>${Math.abs(n)}</i><i>${Math.abs(d)}</i></span>`};
const frs=(n,d)=>{const[a,b]=simp(n,d);return fr(a,b)};
/* plain algebra builder: [[coef,'x^2'],[coef,'x'],[coef,'']] */
function ex(T){let s='';T.forEach(([c,v])=>{if(!c)return;const a=Math.abs(c),t=(a==1&&v?'':P(a))+v;if(!s)s=(c<0?'-':'')+t;else s+=(c<0?' - ':' + ')+t});return s||'0'}
const lin=(a,b,v='x')=>ex([[a,v],[b,'']]);
const quad=(a,b,c,v='x')=>ex([[a,v+'^2'],[b,v],[c,'']]);
const sgn=(b)=>b<0?' − '+N(-b):' + '+N(b);           // " + 3" / " − 3"
const br=x=>x<0?'('+N(x)+')':N(x);
const cv=(a,b)=>`<span class="cv"><i>${N(a)}</i><i>${N(b)}</i></span>`;
const tbl=(rows,head)=>'<table class="t">'+rows.map((r,i)=>'<tr>'+r.map(c=>(i==0&&head?'<th>':'<td>')+c+(i==0&&head?'</th>':'</td>')).join('')+'</tr>').join('')+'</table>';
const ord=n=>n+(['th','st','nd','rd'][(n%100>10&&n%100<14)?0:n%10<4?n%10:0]);
const deg=Math.PI/180;
const fac=k=>k<2?1:k*fac(k-1);

/* triangle diagram: pts in a 260x175 box; s = labels of side opposite each vertex; a = angle labels; r = right-angle vertex */
function tri(o){const p=o.pts||[[30,150],[225,150],[225,35]],cx=(p[0][0]+p[1][0]+p[2][0])/3,cy=(p[0][1]+p[1][1]+p[2][1])/3;
 let g=`<svg class="dg" viewBox="0 0 260 180" role="img" aria-label="Triangle diagram, not drawn accurately"><polygon points="${p.map(q=>q.join(',')).join(' ')}" fill="none" stroke="currentColor" stroke-width="2"/>`;
 if(o.r!=null){const v=p[o.r],a=p[(o.r+1)%3],b=p[(o.r+2)%3],u=(q)=>{const dx=q[0]-v[0],dy=q[1]-v[1],L=Math.hypot(dx,dy);return[dx/L*12,dy/L*12]},A=u(a),B=u(b);
  g+=`<path d="M${v[0]+A[0]},${v[1]+A[1]} l${B[0]},${B[1]} l${-A[0]},${-A[1]}" fill="none" stroke="currentColor" stroke-width="1.5"/>`}
 (o.s||[]).forEach((t,i)=>{if(!t)return;const a=p[(i+1)%3],b=p[(i+2)%3],mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,dx=mx-cx,dy=my-cy,L=Math.hypot(dx,dy)||1;
  g+=`<text x="${mx+dx/L*16}" y="${my+dy/L*16+5}" text-anchor="middle">${t}</text>`});
 (o.a||[]).forEach((t,i)=>{if(!t)return;const v=p[i],dx=cx-v[0],dy=cy-v[1],L=Math.hypot(dx,dy);
  g+=`<text x="${v[0]+dx/L*30}" y="${v[1]+dy/L*30+5}" text-anchor="middle" class="ang">${t}</text>`});
 (o.v||[]).forEach((t,i)=>{if(!t)return;const v=p[i],dx=v[0]-cx,dy=v[1]-cy,L=Math.hypot(dx,dy);
  g+=`<text x="${v[0]+dx/L*13}" y="${v[1]+dy/L*13+5}" text-anchor="middle" class="vx">${t}</text>`});
 return g+'</svg><div class="nda">Not drawn accurately</div>'}

/* ---------- reading what students type ---------- */
const SUP={'⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9','⁻':'-'};
function nrm(s){s=String(s||'').trim().replace(/[−–—]/g,'-').replace(/[×✕]/g,'*').replace(/÷/g,'/').replace(/\s+/g,' ');
 s=s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+/g,m=>'^'+[...m].map(c=>SUP[c]).join(''));
 s=s.replace(/sqrt|root/gi,'√').replace(/<=|=</g,'≤').replace(/>=|=>/g,'≥');return s}
function tok(s){const T=[];let i=0;
 while(i<s.length){const c=s[i];
  if(c==' '){i++;continue}
  if(/[0-9.]/.test(c)){let j=i;while(j<s.length&&/[0-9.]/.test(s[j]))j++;const t=s.slice(i,j);if(t=='.'||(t.match(/\./g)||[]).length>1)throw 0;T.push({k:'n',v:parseFloat(t)});i=j;continue}
  if(c=='π'){T.push({k:'n',v:Math.PI});i++;continue}
  if(/[a-zA-Z]/.test(c)){T.push({k:'v',v:c});i++;continue}
  if('+-*/^()'.includes(c)){T.push({k:c});i++;continue}
  if(c=='√'){T.push({k:'√'});i++;continue}
  if(c=='['||c=='{'){T.push({k:'('});i++;continue}if(c==']'||c=='}'){T.push({k:')'});i++;continue}
  throw 0}
 return T}
function parse(s){const T=tok(s);let p=0;const pk=()=>T[p],eat=k=>{if(T[p]&&T[p].k==k){p++;return true}return false};
 function E(){let v=Tm();while(pk()&&(pk().k=='+'||pk().k=='-')){const o=T[p++].k,r=Tm(),l=v;v=o=='+'?e=>l(e)+r(e):e=>l(e)-r(e)}return v}
 function Tm(){let v=U();for(;;){const t=pk();if(!t)break;
  if(t.k=='*'||t.k=='/'){p++;const r=U(),l=v;v=t.k=='*'?e=>l(e)*r(e):e=>l(e)/r(e)}
  else if(t.k=='n'||t.k=='v'||t.k=='('||t.k=='√'){const r=Pw(),l=v;v=e=>l(e)*r(e)}else break}return v}
 function U(){if(eat('-')){const r=U();return e=>-r(e)}if(eat('+'))return U();return Pw()}
 function Pw(){const b=A();if(eat('^')){const x=U();return e=>Math.pow(b(e),x(e))}return b}
 function A(){const t=T[p++];if(!t)throw 0;
  if(t.k=='n')return()=>t.v;
  if(t.k=='v')return e=>{if(!(t.v in e))throw 0;return e[t.v]};
  if(t.k=='('){const v=E();if(!eat(')'))throw 0;return v}
  if(t.k=='√'){const r=Pw();return e=>Math.sqrt(r(e))}throw 0}
 const f=E();if(p!=T.length)throw 0;return f}
const varsIn=s=>[...new Set((s.match(/[a-zA-Z]/g)||[]))];
function numOf(raw,o){o=o||{};let s=nrm(raw);if(!s)return NaN;
 if(o.pi)s=s.replace(/pi/gi,'π');
 s=s.replace(/^[a-zA-Z]\s*=\s*/,'').replace(/[£$€°]/g,'').replace(/(\d),(?=\d{3}(\D|$))/g,'$1');
 const pc=/%\s*$/.test(s);s=s.replace(/%/g,'');
 s=s.replace(/\s*[a-zA-Z][a-zA-Z\/ ]*(\^\(?[23]\)?)?\s*$/,'').trim();   // trailing units
 const m=/^(-?)(\d+) (\d+)\s*\/\s*(\d+)$/.exec(s);let v;
 if(m)v=(m[1]?-1:1)*(+m[2]+m[3]/m[4]);
 else{try{v=parse(s)({})}catch(e){return NaN}}
 return pc&&o.pct?v/100:v}
const close=(a,b,t)=>a===b||Math.abs(a-b)<=(t!=null?t:1e-9*Math.max(1,Math.abs(b)));
const topTerms=s=>{let d=0,n=1,prev='';for(const c of s){if(c=='(')d++;else if(c==')')d--;else if((c=='+'||c=='-')&&d==0&&prev&&/[0-9a-zA-Z)π.]/.test(prev))n++;if(c!=' ')prev=c}return n};
const sqfree=n=>{for(let i=2;i*i<=n;i++)if(n%(i*i)==0)return false;return true};
function exprEq(a,b,vars){let fa,fb;try{fa=parse(a);fb=parse(b)}catch(e){return null}
 const R=rng('eq'+a+'|'+b);
 for(const pos of [false,true]){let good=0;
  for(let k=0;k<8;k++){const e={};vars.forEach(v=>e[v]=pos?rd(.3+R.f()*3,3):(rd(R.f()*4-1.7,3)||0.613));let x,y;try{x=fa(e);y=fb(e)}catch(er){return null}
   if(!isFinite(y))continue;if(!isFinite(x)||Math.abs(x-y)>1e-7*Math.max(1,Math.abs(y)))return false;good++}
  if(good>=3)return true}
 return false}
function ineqParse(s){s=nrm(s).replace(/\s/g,'');const parts=s.split(/or|,|;|∪/i).filter(Boolean);const out=[];
 for(const p of parts){const bits=p.split(/(<|≤|>|≥)/);if(bits.length<3)return null;
  const iv={lo:-Infinity,li:false,hi:Infinity,hi_:false};
  const vi=bits.findIndex((b,i)=>i%2==0&&/^[a-zA-Z]$/.test(b));if(vi<0)return null;
  for(let i=1;i<bits.length;i+=2){const L=bits[i-1],op=bits[i],Rr=bits[i+1];const inc=op=='≤'||op=='≥';
   let val,side;if(i-1==vi){val=numOf(Rr);side=(op=='<'||op=='≤')?'hi':'lo'}else if(i+1==vi){val=numOf(L);side=(op=='<'||op=='≤')?'lo':'hi'}else return null;
   if(isNaN(val))return null;if(side=='lo'){iv.lo=val;iv.li=inc}else{iv.hi=val;iv.hi_=inc}}
  out.push(iv)}
 return out.sort((a,b)=>a.lo-b.lo)}

/* check(spec, typed) -> {ok, msg} */
function check(k,raw){const s=nrm(raw);if(!s)return{ok:false,msg:'No answer given'};
 const t=k.t;
 try{
 if(t=='num'){const v=numOf(raw,{pi:k.pi});return{ok:!isNaN(v)&&close(v,k.v,k.tol)}}
 if(t=='frac'){const v=numOf(raw);if(isNaN(v)||!close(v,k.n/k.d))return{ok:false};
  const c=s.replace(/^[a-z]\s*=\s*/i,'');if(/\./.test(c)&&!k.dec)return{ok:false,msg:'Right value, but give it as a fraction'};
  const m=/^-?(?:\d+ )?(\d+)\s*\/\s*(\d+)$/.exec(c);if(m&&k.simp!==false&&gcd(+m[1],+m[2])>1)return{ok:false,msg:'Right value, but not in its simplest form'};
  return{ok:true}}
 if(t=='prob'){const v=numOf(raw,{pct:true}),want=k.d?k.n/k.d:k.v;return{ok:!isNaN(v)&&close(v,want,k.tol)}}
 if(t=='ratio'){const a=s.split(':').map(x=>numOf(x));if(a.length!=k.r.length||a.some(isNaN))return{ok:false,msg:a.length!=k.r.length?'Write it as a ratio, like '+k.r.map((_,i)=>'abc'[i]).join(' : '):''};
  const f=a[0]/k.r[0];if(!a.every((x,i)=>close(x,k.r[i]*f,1e-9)))return{ok:false};
  if(k.one&&!close(a[0],1))return{ok:false,msg:'Right ratio, but write it in the form 1 : n'};
  if(k.simp!==false&&!k.one&&(a.some(x=>!Number.isInteger(x))||a.reduce(gcd)!=1))return{ok:false,msg:'Equivalent ratio, but not in its simplest form'};return{ok:true}}
 if(t=='set'){const a=s.replace(/^\{|\}$/g,'').split(/,|;|\bor\b|\band\b/i).map(x=>x.trim()).filter(Boolean).map(x=>numOf(x));
  if(a.some(isNaN))return{ok:false};const w=k.v.slice().sort((x,y)=>x-y);a.sort((x,y)=>x-y);
  if(a.length!=w.length)return{ok:false,msg:a.length<w.length?'Some values are missing':'There are values that should not be there'};
  return{ok:a.every((x,i)=>close(x,w[i],k.tol))}}
 if(t=='coord'){const want=k.vs||[k.v];const g=s.match(/\(([^()]*)\)/g)||(want.length==1?['('+s+')']:[]);
  const got=g.map(x=>x.slice(1,-1).split(/,|;/).map(y=>numOf(y)));
  if(got.length!=want.length||got.some(c=>c.length!=2||c.some(isNaN)))return{ok:false,msg:'Write coordinates like (3, −2)'};
  const used=new Set();return{ok:want.every(w=>{const i=got.findIndex((c,j)=>!used.has(j)&&close(c[0],w[0],k.tol)&&close(c[1],w[1],k.tol));if(i<0)return false;used.add(i);return true})}}
 if(t=='xy'){let x=/x\s*=\s*([^,;]+)/i.exec(s),y=/y\s*=\s*([^,;]+)/i.exec(s);let X,Y;
  if(x&&y){X=numOf(x[1]);Y=numOf(y[1])}else{const a=s.replace(/[()]/g,'').split(/,|;|\band\b/i);if(a.length!=2)return{ok:false,msg:'Give both values, like x = 3, y = −1'};X=numOf(a[0]);Y=numOf(a[1])}
  return{ok:close(X,k.x,k.tol)&&close(Y,k.y,k.tol)}}
 if(t=='ineq'){const g=ineqParse(raw),w=ineqParse(k.s);if(!g)return{ok:false,msg:'Write it as an inequality, like x > 3'};
  return{ok:g.length==w.length&&g.every((a,i)=>close(a.lo,w[i].lo,1e-9)&&close(a.hi,w[i].hi,1e-9)&&(a.lo==-Infinity||a.li==w[i].li)&&(a.hi==Infinity||a.hi_==w[i].hi_))}}
 if(t=='sf'){let c=s.replace(/\s/g,'');let m=/^(-?[\d.]+)(?:\*|x)10\^\(?(-?\d+)\)?$/i.exec(c)||/^(-?[\d.]+)e(-?\d+)$/i.exec(c);
  if(!m){const v=numOf(raw);if(!isNaN(v)&&close(v,k.v,Math.abs(k.v)*1e-9))return{ok:false,msg:'Right value, but write it in standard form'};return{ok:false}}
  const a=+m[1],v=a*Math.pow(10,+m[2]);if(!close(v,k.v,Math.abs(k.v)*1e-9))return{ok:false};
  if(Math.abs(a)<1||Math.abs(a)>=10)return{ok:false,msg:'Right value, but the first number must be at least 1 and less than 10'};return{ok:true}}
 if(t=='text'){const c=s.toLowerCase().replace(/[^a-z0-9 ]/g,' ');return{ok:k.acc.some(a=>new RegExp('\\b'+a+'\\b').test(c))&&!(k.no||[]).some(a=>new RegExp('\\b'+a+'\\b').test(c))}}
 if(t=='pf'){const parts=s.replace(/\s/g,'').split(/\*|x|\./i);let prod=1;
  for(const q of parts){const m=/^(\d+)(?:\^\(?(\d+)\)?)?$/.exec(q);if(!m)return{ok:false,msg:'Write it as a product, like 2³ × 3 × 5'};if(!isPrime(+m[1]))return{ok:false,msg:m[1]+' is not a prime number'};prod*=Math.pow(+m[1],m[2]?+m[2]:1)}
  return{ok:prod==k.v}}
 /* algebraic and exact-value answers */
 let c=s;if(k.pi)c=c.replace(/pi/gi,'π');if(c.includes('='))c=c.slice(c.lastIndexOf('=')+1).trim();
 const allowed=k.vars||varsIn(k.s.replace(/pi/g,''));const used=varsIn(c);
 if(used.some(v=>!allowed.includes(v)))return{ok:false,msg:allowed.length?'Use only '+allowed.join(', ')+' in your answer':'Give a number, not letters'};
 let ref=k.s.replace(/pi/g,'π');if(ref.includes('='))ref=ref.slice(ref.lastIndexOf('=')+1);
 const eq=exprEq(nrm(c),nrm(ref),allowed);if(eq===null)return{ok:false,msg:"Couldn't read that answer"};if(!eq)return{ok:false};
 const form=msg=>({ok:false,msg});
 if(k.pi&&!c.includes('π'))return form('Right value, but leave your answer in terms of π');
 if((t=='exact'||t=='surd')&&/\d\.\d/.test(c))return form('Right value, but give an exact answer, not a decimal');
 if(t=='surd'){const rs=[...c.matchAll(/√\(?(\d+)/g)].map(m=>+m[1]);if(rs.some(r=>!sqfree(r)))return form('Right value, but the surd can be simplified further');
  if(k.rat&&/\/\s*\(?[^/]*√/.test(c))return form('Right value, but rationalise the denominator');if(k.s.includes('√')&&!c.includes('√'))return form('Give your answer as a surd');}
 if(k.noBr&&/\(/.test(c))return form('Right, but expand the brackets fully');
 if(k.br&&!/\(/.test(c))return form('Equivalent, but it needs to be factorised');
 if(k.fac){const i=c.indexOf('(');if(i<=0||!/\)$/.test(c))return form('Equivalent, but it needs to be factorised');const outer=c.slice(0,i).replace(/\*$/,'');
  const oe=exprEq(nrm(outer),k.fac,allowed);if(!oe)return form('Equivalent, but not fully factorised');}
 if(k.maxT&&topTerms(c)>k.maxT)return form('Equivalent, but it can be simplified further');
 if(k.noSq&&/\^\(?2|²/.test(c))return form('Equivalent, but it can be simplified further');
 if(k.one&&(c.match(/\//g)||[]).length!=1)return form('Equivalent, but write it as a single fraction');
 return{ok:true}
 }catch(e){return{ok:false,msg:"Couldn't read that answer"}}}

/* how each answer is shown, and the canonical typed form */
function sfParts(v){let e=Math.floor(Math.log10(Math.abs(v)));let m=rd(v/Math.pow(10,e),10);if(Math.abs(m)>=10){m=rd(m/10,10);e++}return[m,e]}
const ID=s=>D(s).replace(/<=/g,'≤').replace(/>=/g,'≥').replace(/<(?!\/?sup)/g,'&lt;');
function show(k){const u=k.u?(/^[%°]/.test(k.u)?k.u:' '+k.u):'',pre=k.pre||'';switch(k.t){
 case'num':return pre+(k.dp!=null?N(k.v,k.dp):N(k.v))+u;
 case'frac':return(k.mixed&&k.n>k.d&&k.d>1?Math.floor(k.n/k.d)+fr(k.n%k.d,k.d):fr(k.n,k.d))+u;
 case'prob':return k.d?fr(k.n,k.d):N(k.v);
 case'ratio':return k.r.map(x=>N(x)).join(' : ');
 case'set':return k.v.map(x=>N(x)).join(', ')+u;
 case'coord':return(k.vs||[k.v]).map(c=>'('+N(c[0])+', '+N(c[1])+')').join(' and ');
 case'xy':return'x = '+N(k.x)+', y = '+N(k.y);
 case'sf':{const[m,e]=sfParts(k.v);return N(m)+' × 10<sup>'+N(e)+'</sup>'+u}
 case'text':return k.show||k.acc[0];
 case'ineq':return ID(k.s);
 default:return D(k.s)+u}}
function typed(k){switch(k.t){
 case'num':return P(k.dp!=null?rd(k.v,k.dp):k.v);case'frac':return k.d==1?P(k.n):k.n+'/'+k.d;case'prob':return k.d?k.n+'/'+k.d:P(k.v);
 case'ratio':return k.r.join(':');case'set':return k.v.map(P).join(', ');case'coord':return(k.vs||[k.v]).map(c=>'('+P(c[0])+', '+P(c[1])+')').join(' and ');
 case'xy':return'x = '+P(k.x)+', y = '+P(k.y);case'sf':{const[m,e]=sfParts(k.v);return P(m)+' x 10^'+e}case'text':return k.acc[0];default:return k.s}}
const HINT={frac:'Fraction, e.g. 3/4 or 1 2/3',prob:'Fraction, decimal or percentage',ratio:'Ratio, e.g. 2:3',set:'Separate values with commas',coord:'Coordinates, e.g. (3, -2)',
 xy:'e.g. x = 3, y = -1',ineq:'e.g. x > 3  or  -2 < x <= 4',sf:'e.g. 3.2 x 10^4',pf:'e.g. 2^3 x 3 x 5',surd:'Use √ or sqrt, e.g. 3√2',exact:'Exact value, e.g. √3/2',expr:'Use ^ for powers, e.g. x^2 + 3x'};

/* =====================  FOUNDATION: grades 1–3  ===================== */
const F={};
F.n=[
['Negative numbers',R=>{const op=R.p(['+','−','×','÷']);let a,b,v,w;
 if(op=='+'){a=-R.i(2,15);b=R.i(1,20);if(R.f()<.4)b=-b;v=a+b;w=b<0?[`Adding a negative is the same as subtracting: ${N(a)} − ${-b}`,`= ${N(v)}`]:[`Start at ${N(a)} and count ${b} up the number line`,`You reach ${N(v)}`]}
 else if(op=='−'){a=R.i(-12,10);b=-R.i(2,12);v=a-b;w=[`Subtracting a negative is the same as adding: ${N(a)} − (${N(b)}) = ${N(a)} + ${-b}`,`= ${N(v)}`]}
 else if(op=='×'){a=R.i(2,9)*R.s();b=-R.i(2,9);v=a*b;w=[a<0?'Negative × negative gives a positive answer':'Positive × negative gives a negative answer',`${Math.abs(a)} × ${Math.abs(b)} = ${Math.abs(v)}, so the answer is ${N(v)}`]}
 else{b=R.i(2,9)*R.s();v=R.i(2,9)*R.s();if(b>0&&v>0)v=-v;a=b*v;w=[(a<0)==(b<0)?'The signs are the same, so the answer is positive':'The signs are different, so the answer is negative',`${Math.abs(a)} ÷ ${Math.abs(b)} = ${Math.abs(v)}, so the answer is ${N(v)}`]}
 return{q:`Work out ${N(a)} ${op} ${br(b)}`,k:{t:'num',v},w}}],
['Order of operations',R=>{const t=R.i(0,3),a=R.i(2,9),b=R.i(2,9),c=R.i(2,9);let q,v,w;
 if(t==0){v=a+b*c;q=`${a} + ${b} × ${c}`;w=[`Multiply before adding: ${b} × ${c} = ${b*c}`,`${a} + ${b*c} = ${v}`]}
 else if(t==1){v=(a+b)*c;q=`(${a} + ${b}) × ${c}`;w=[`Brackets first: ${a} + ${b} = ${a+b}`,`${a+b} × ${c} = ${v}`]}
 else if(t==2){const d=b*c+R.i(1,20);v=d-b*c;q=`${d} − ${b} × ${c}`;w=[`Multiply before subtracting: ${b} × ${c} = ${b*c}`,`${d} − ${b*c} = ${v}`]}
 else{const e=b*c;v=a*a+c;q=`${a}² + ${e} ÷ ${b}`;w=[`Indices first: ${a}² = ${a*a}`,`Then divide: ${e} ÷ ${b} = ${c}`,`${a*a} + ${c} = ${v}`]}
 return{q:`Work out ${q}`,k:{t:'num',v},w}}],
['Multiplying and dividing by 10, 100 and 1000',R=>{const p=R.p([10,100,1000]),x=R.i(11,999)/R.p([1,10,100]),mul=R.f()<.5,v=mul?rd(x*p,6):rd(x/p,8),z=String(p).length-1;
 return{q:`Work out ${N(x)} ${mul?'×':'÷'} ${N(p)}`,k:{t:'num',v},w:[`${mul?'Multiplying':'Dividing'} by ${N(p)} moves every digit ${z} place${z>1?'s':''} to the ${mul?'left':'right'}`,`${N(x)} ${mul?'×':'÷'} ${N(p)} = ${N(v)}`]}}],
['Rounding to decimal places',R=>{const dp=R.i(1,2),x=rd(R.i(1,60)+R.i(1,9999)/10000,4),s=x.toFixed(4),i=s.indexOf('.'),dg=+s[i+dp+1],v=rd(x,dp);
 return{q:`Round ${s} to ${dp} decimal place${dp>1?'s':''}`,k:{t:'num',v,dp},w:[`Look at the digit in decimal place ${dp+1}: it is ${dg}`,dg>=5?'It is 5 or more, so round up':'It is less than 5, so round down',`${s} ≈ ${v.toFixed(dp)}`]}}],
['Rounding to the nearest 10, 100 or 1000',R=>{const p=R.p([10,100,1000]);let x=R.i(1000,99999);while(x%p==0)x++;const v=Math.round(x/p)*p,name={10:'ten',100:'hundred',1000:'thousand'}[p],dg=Math.floor(x/(p/10))%10;
 return{q:`Round ${N(x)} to the nearest ${name}`,k:{t:'num',v},w:[`The digit after the ${name}s column is ${dg}`,dg>=5?'It is 5 or more, so round up':'It is less than 5, so round down',`${N(x)} ≈ ${N(v)}`]}}],
['Factors',R=>{const n=R.p([12,16,18,20,24,28,30,32,36,40,42,45,48,50,54,60]),f=[];for(let i=1;i<=n;i++)if(n%i==0)f.push(i);const pr=f.filter(x=>x*x<=n).map(x=>x+' × '+n/x);
 return{q:`Write down all the factors of ${n}`,k:{t:'set',v:f},w:[`Find factor pairs: ${pr.join(', ')}`,`Factors: ${f.join(', ')}`]}}],
['Prime numbers',R=>{const a=R.p([10,20,30,40,50,60,70,80]),pr=[];for(let i=a+1;i<a+10;i++)if(isPrime(i))pr.push(i);
 return{q:`Write down all the prime numbers between ${a} and ${a+10}`,k:{t:'set',v:pr},w:['A prime number has exactly two factors: 1 and itself',`Check each number from ${a+1} to ${a+9}; even numbers and multiples of 3, 5 or 7 are not prime`,`Primes: ${pr.join(', ')}`]}}],
['Squares, cubes and roots',R=>{const t=R.i(0,3);let n,q,v,w;
 if(t==0){n=R.i(2,15);v=n*n;q=`${n}²`;w=[`${n}² = ${n} × ${n} = ${v}`]}
 else if(t==1){n=R.p([2,3,4,5,10]);v=n**3;q=`${n}³`;w=[`${n}³ = ${n} × ${n} × ${n} = ${v}`]}
 else if(t==2){n=R.i(2,15);v=n;q=`√${n*n}`;w=[`Which number multiplied by itself gives ${n*n}?`,`${n} × ${n} = ${n*n}, so √${n*n} = ${n}`]}
 else{n=R.p([2,3,4,5,10]);v=n;q=`∛${n**3}`;w=[`Which number cubed gives ${n**3}?`,`${n} × ${n} × ${n} = ${n**3}, so ∛${n**3} = ${n}`]}
 return{q:`Work out ${q}`,k:{t:'num',v},w}}],
['Fractions of amounts',R=>{const d=R.p([3,4,5,6,8,10]);let n=R.i(1,d-1);while(gcd(n,d)>1)n=R.i(1,d-1);const A=d*R.i(2,12),v=A/d*n;
 return{q:`Work out ${fr(n,d)} of ${A}`,k:{t:'num',v},w:[`Divide by the denominator: ${A} ÷ ${d} = ${A/d}`,`Multiply by the numerator: ${A/d} × ${n} = ${v}`]}}],
['Simplifying fractions',R=>{const d=R.i(3,12);let n=R.i(1,d-1);while(gcd(n,d)>1)n=R.i(1,d-1);const k=R.i(2,6);
 return{q:`Write ${fr(n*k,d*k)} in its simplest form`,k:{t:'frac',n,d},w:[`The highest common factor of ${n*k} and ${d*k} is ${k}`,`${n*k} ÷ ${k} = ${n} and ${d*k} ÷ ${k} = ${d}`,`Simplest form: ${fr(n,d)}`]}}],
['Adding and subtracting fractions',R=>{let d1=R.i(2,8),d2=R.i(2,9);while(d2==d1)d2=R.i(2,9);const n1=R.i(1,d1-1),n2=R.i(1,d2-1);let add=R.f()<.6;if(!add&&n1/d1<=n2/d2)add=true;
 const L=lcm(d1,d2),a=n1*L/d1,b=n2*L/d2,t=add?a+b:a-b,[sn,sd]=simp(t,L);
 return{q:`Work out ${fr(n1,d1)} ${add?'+':'−'} ${fr(n2,d2)}`,k:{t:'frac',n:sn,d:sd},w:[`Use a common denominator of ${L}: ${fr(n1,d1)} = ${fr(a,L)} and ${fr(n2,d2)} = ${fr(b,L)}`,`${fr(a,L)} ${add?'+':'−'} ${fr(b,L)} = ${fr(t,L)}`].concat(sn!=t?[`Simplify: ${fr(sn,sd)}`]:[])}}],
['Fractions, decimals and percentages',R=>{const t=R.i(0,3);
 if(t==0){const[n,d]=R.p([[1,4],[3,4],[1,5],[2,5],[3,5],[4,5],[1,8],[3,8],[5,8],[7,8],[3,20],[7,20],[9,25],[3,10],[7,10]]);return{q:`Write ${fr(n,d)} as a decimal`,k:{t:'num',v:n/d},w:[`Divide the numerator by the denominator: ${n} ÷ ${d}`,`= ${N(n/d)}`]}}
 if(t==1){const v=R.i(1,99)/100*(R.f()<.3?0.1:1);return{q:`Write ${N(rd(v,3))} as a percentage`,k:{t:'num',v:rd(v*100,1),u:'%'},w:['Multiply by 100 to change a decimal to a percentage',`${N(rd(v,3))} × 100 = ${N(rd(v*100,1))}%`]}}
 if(t==2){const p=R.p([5,15,20,25,35,40,45,60,64,75,80,85,12,36,90]),[n,d]=simp(p,100);return{q:`Write ${p}% as a fraction in its simplest form`,k:{t:'frac',n,d},w:[`${p}% = ${fr(p,100)}`,`Simplify by dividing by ${gcd(p,100)}: ${fr(n,d)}`]}}
 const p=R.p([2,4,5,6,8,12,15,16,24,25,35,45,65,75,85]),[n,d]=simp(p,100);return{q:`Write 0.${String(p).padStart(2,'0')} as a fraction in its simplest form`,k:{t:'frac',n,d},w:[`0.${String(p).padStart(2,'0')} = ${fr(p,100)} (hundredths)`,`Simplify by dividing by ${gcd(p,100)}: ${fr(n,d)}`]}}],
['Written multiplication and division',R=>{if(R.f()<.5){const a=R.i(13,89),b=R.i(12,48),v=a*b,t=Math.floor(b/10)*10,u=b%10;
  return{q:`Work out ${a} × ${b} without a calculator`,k:{t:'num',v},w:[`Split ${b} into ${t} + ${u}`,`${a} × ${t} = ${a*t}`,`${a} × ${u} = ${a*u}`,`${a*t} + ${a*u} = ${v}`]}}
 const d=R.i(3,9),v=R.i(24,199),a=d*v;return{q:`Work out ${a} ÷ ${d} without a calculator`,k:{t:'num',v},w:[`Use short division: how many ${d}s go into each part of ${a}, carrying remainders`,`${a} ÷ ${d} = ${v}`,`Check: ${v} × ${d} = ${a}`]}}],
['Calculating with decimals',R=>{const t=R.i(0,2);
 if(t==0){const a=R.i(11,99)/10,b=R.i(101,999)/100,v=rd(a+b,2);return{q:`Work out ${N(a)} + ${N(b)}`,k:{t:'num',v},w:['Line up the decimal points',`${a.toFixed(2)} + ${b.toFixed(2)} = ${N(v)}`]}}
 if(t==1){const a=R.i(51,99)/10,b=R.i(101,499)/100,v=rd(a-b,2);return{q:`Work out ${N(a)} − ${N(b)}`,k:{t:'num',v},w:['Line up the decimal points and write the first number as '+a.toFixed(2),`${a.toFixed(2)} − ${b.toFixed(2)} = ${N(v)}`]}}
 const a=R.i(2,9),b=R.i(2,9),ka=R.p([10,1]),kb=10,v=rd(a/ka*b/kb,3);return{q:`Work out ${N(a/ka)} × ${N(b/kb)}`,k:{t:'num',v},w:[`Ignore the decimal points: ${a} × ${b} = ${a*b}`,`There ${ka==10?'are 2 decimal places':'is 1 decimal place'} in the question, so the answer has the same`,`${N(a/ka)} × ${N(b/kb)} = ${N(v)}`]}}],
['HCF and LCM',R=>{const h=R.i(2,6),a=h*R.i(2,6);let b=h*R.i(2,7);while(b==a)b=h*R.i(2,7);const H=gcd(a,b),L=lcm(a,b),hc=R.f()<.5;
 const fa=[],fb=[];for(let i=1;i<=Math.max(a,b);i++){if(a%i==0)fa.push(i);if(b%i==0)fb.push(i)}
 return hc?{q:`Find the highest common factor (HCF) of ${a} and ${b}`,k:{t:'num',v:H},w:[`Factors of ${a}: ${fa.join(', ')}`,`Factors of ${b}: ${fb.join(', ')}`,`The highest number in both lists is ${H}`]}
 :{q:`Find the lowest common multiple (LCM) of ${a} and ${b}`,k:{t:'num',v:L},w:[`Multiples of ${a}: ${[1,2,3,4,5,6].map(i=>a*i).join(', ')}, …`,`Multiples of ${b}: ${[1,2,3,4,5,6].map(i=>b*i).join(', ')}, …`,`The first number in both lists is ${L}`]}}],
['Estimating calculations',R=>{let a,b,ra,rb,v,q,div=R.f()<.5;
 for(let k=0;k<50;k++){a=rd(R.i(11,99)*R.p([1,10])+R.i(1,9)/10,1);b=rd(R.i(2,9)+R.i(1,9)/10,1);ra=sf(a,1);rb=sf(b,1);if(!div||ra%rb==0)break}
 if(div&&ra%rb!=0){div=false}v=div?ra/rb:ra*rb;q=`${N(a)} ${div?'÷':'×'} ${N(b)}`;
 return{q:`By rounding each number to 1 significant figure, estimate ${q}`,k:{t:'num',v},w:[`${N(a)} ≈ ${N(ra)} and ${N(b)} ≈ ${N(rb)}`,`${N(ra)} ${div?'÷':'×'} ${N(rb)} = ${N(v)}`]}}],
];
F.a=[
['Collecting like terms',R=>{const[x,y]=R.p([['a','b'],['x','y'],['m','n'],['c','d'],['s','t']]),p=R.i(2,9),q=R.nz(-6,8),r=R.nz(-5,7),s=R.nz(-6,7);
 const A=p+r,B=q+s;if(!A||!B)return F.a[0][1](R);const S=ex([[A,x],[B,y]]);
 return{q:`Simplify ${D(ex([[p,x],[q,y],[r,x],[s,y]]))}`,k:{t:'expr',s:S,maxT:2},w:[`Collect the ${x} terms: ${p} ${r<0?'−':'+'} ${Math.abs(r)} = ${N(A)}, giving ${D(ex([[A,x]]))}`,`Collect the ${y} terms: ${N(q)} ${s<0?'−':'+'} ${Math.abs(s)} = ${N(B)}, giving ${D(ex([[B,y]]))}`,`Answer: ${D(S)}`]}}],
['Substitution',R=>{const x=R.nz(-5,6),y=R.nz(-4,5),a=R.i(2,6),b=R.i(2,5),t=R.i(0,2);let q,v,w;
 if(t==0){v=a*x+b*y;q=`${a}x + ${b}y`;w=[`${a} × ${br(x)} = ${a*x}`,`${b} × ${br(y)} = ${b*y}`,`${a*x} + ${br(b*y)} = ${v}`]}
 else if(t==1){v=x*x+a;q=`x² + ${a}`;w=[`x² = ${br(x)}² = ${x*x}`,`${x*x} + ${a} = ${v}`]}
 else{v=a*(x-y);q=`${a}(x − y)`;w=[`x − y = ${N(x)} − ${br(y)} = ${x-y}`,`${a} × ${br(x-y)} = ${v}`]}
 return{q:`Work out the value of ${q} when x = ${N(x)}${t==1?'':' and y = '+N(y)}`,k:{t:'num',v},w}}],
['Expanding a single bracket',R=>{const k=R.nz(-6,7)*(R.f()<.75?1:1),a=R.i(1,6),b=R.nz(-9,9),S=lin(k*a,k*b);if(Math.abs(k)==1)return F.a[2][1](R);
 return{q:`Expand ${N(k)}(${D(lin(a,b))})`,k:{t:'expr',s:S,noBr:1},w:[`Multiply each term inside the bracket by ${N(k)}`,`${N(k)} × ${D(ex([[a,'x']]))} = ${D(ex([[k*a,'x']]))} and ${N(k)} × ${br(b)} = ${N(k*b)}`,`Answer: ${D(S)}`]}}],
['Factorising into a single bracket',R=>{const k=R.i(2,9);let a=R.i(1,7),b=R.nz(-9,9);while(gcd(a,b)!=1)b=R.nz(-9,9);const v=R.p(['x','y','a','n']),E=lin(k*a,k*b,v),S=k+'('+lin(a,b,v)+')';
 return{q:`Factorise ${D(E)}`,k:{t:'expr',s:S,fac:String(k)},w:[`The highest common factor of ${k*a} and ${Math.abs(k*b)} is ${k}`,`Divide each term by ${k}: ${D(lin(a,b,v))}`,`Answer: ${D(S)}`]}}],
['Solving linear equations',R=>{const a=R.i(2,9),x=R.i(-4,12),b=R.nz(-15,15),c=a*x+b;
 return{q:`Solve ${D(lin(a,b))} = ${N(c)}`,k:{t:'num',v:x},w:[`${b>0?'Subtract':'Add'} ${Math.abs(b)} on both sides: ${a}x = ${N(c-b)}`,`Divide both sides by ${a}: x = ${N(x)}`]}}],
['Continuing sequences',R=>{if(R.f()<.7){const a=R.i(-10,20),d=R.nz(-8,9),T=[0,1,2,3].map(i=>a+i*d),v=a+4*d;
  return{q:`Write down the next term in the sequence ${T.map(x=>N(x)).join(', ')}, …`,k:{t:'num',v},w:[`The terms go ${d>0?'up':'down'} by ${Math.abs(d)} each time`,`${N(T[3])} ${d>0?'+':'−'} ${Math.abs(d)} = ${N(v)}`]}}
 const a=R.i(1,5),r=R.p([2,3]),T=[0,1,2,3].map(i=>a*r**i),v=a*r**4;return{q:`Write down the next term in the sequence ${T.join(', ')}, …`,k:{t:'num',v},w:[`Each term is multiplied by ${r}`,`${T[3]} × ${r} = ${v}`]}}],
['nth term of a linear sequence',R=>{const d=R.nz(-6,7),b=R.i(-6,9),T=[1,2,3,4].map(n=>d*n+b),S=lin(d,b,'n');
 return{q:`Find an expression for the nth term of the sequence ${T.map(x=>N(x)).join(', ')}, …`,k:{t:'expr',s:S,vars:['n']},w:[`The common difference is ${N(d)}, so the nth term starts ${D(ex([[d,'n']]))}`,`When n = 1, ${D(ex([[d,'n']]))} = ${N(d)}; the first term is ${N(T[0])}, so adjust by ${N(b)}`,`nth term = ${D(S)}`]}}],
['Function machines',R=>{const m=R.i(2,6),c=R.nz(-9,9),fwd=R.f()<.55,x=R.i(-3,12),y=m*x+c;
 const box=`input → <span class="bx">× ${m}</span> → <span class="bx">${c<0?'− '+(-c):'+ '+c}</span> → output`;
 return fwd?{q:`${box}<br>Work out the output when the input is ${N(x)}`,k:{t:'num',v:y},w:[`${N(x)} × ${m} = ${m*x}`,`${m*x} ${c<0?'−':'+'} ${Math.abs(c)} = ${N(y)}`]}
 :{q:`${box}<br>The output is ${N(y)}. Work out the input.`,k:{t:'num',v:x},w:['Work backwards using inverse operations',`${N(y)} ${c<0?'+':'−'} ${Math.abs(c)} = ${N(m*x)}`,`${N(m*x)} ÷ ${m} = ${N(x)}`]}}],
['Writing expressions',R=>{const t=R.i(0,2);
 if(t==0){const n=R.i(3,9),c=R.i(15,95);return{q:`Pens cost <i>x</i> pence each and a ruler costs ${c}p. Write an expression for the total cost, in pence, of ${n} pens and one ruler.`,k:{t:'expr',s:`${n}x + ${c}`,vars:['x'],maxT:2},w:[`${n} pens cost ${n} × x = ${n}x`,`Add the ruler: ${n}x + ${c}`]}}
 if(t==1){const a=R.i(2,9);return{q:`A rectangle has length (x + ${a}) cm and width x cm. Write an expression for its perimeter. Simplify your answer.`,k:{t:'expr',s:`4x + ${2*a}`,vars:['x'],maxT:2},w:['Perimeter = length + width + length + width',`= (x + ${a}) + x + (x + ${a}) + x`,`= 4x + ${2*a}`]}}
 const a=R.i(2,6),b=R.i(3,9);return{q:`Sam is <i>n</i> years old. Ali is ${a} times Sam's age. Ben is ${b} years younger than Ali. Write an expression for Ben's age.`,k:{t:'expr',s:`${a}n - ${b}`,vars:['n'],maxT:2},w:[`Ali: ${a}n`,`Ben: ${a}n − ${b}`]}}],
['Simplifying products',R=>{const t=R.i(0,3),a=R.i(2,7),b=R.i(2,7);
 if(t==0)return{q:`Simplify ${a}a × ${b}b`,k:{t:'expr',s:`${a*b}ab`,maxT:1},w:[`Multiply the numbers: ${a} × ${b} = ${a*b}`,`Multiply the letters: a × b = ab`,`Answer: ${a*b}ab`]};
 if(t==1)return{q:`Simplify ${a}x × ${b}x`,k:{t:'expr',s:`${a*b}x^2`,maxT:1},w:[`${a} × ${b} = ${a*b}`,'x × x = x²',`Answer: ${a*b}x²`]};
 if(t==2){const n=R.i(3,5);return{q:`Simplify ${Array(n).fill('m').join(' × ')}`,k:{t:'expr',s:`m^${n}`,maxT:1},w:[`m is multiplied by itself ${n} times`,`Answer: ${D('m^'+n)}`]}}
 return{q:`Simplify ${a*b}xy ÷ ${b}y`,k:{t:'expr',s:`${a}x`,maxT:1},w:[`${a*b} ÷ ${b} = ${a}`,'xy ÷ y = x',`Answer: ${a}x`]}}],
['Integer solutions to inequalities',R=>{const lo=R.i(-5,2),hi=lo+R.i(3,6),li=R.f()<.5,hc=R.f()<.5,v=[];for(let n=lo;n<=hi;n++){if(n==lo&&!li)continue;if(n==hi&&!hc)continue;v.push(n)}
 return{q:`List all the integers <i>n</i> such that ${N(lo)} ${li?'≤':'&lt;'} n ${hc?'≤':'&lt;'} ${N(hi)}`,k:{t:'set',v},w:[`${li?'≤ means '+N(lo)+' is included':'< means '+N(lo)+' is not included'}; ${hc?N(hi)+' is included':N(hi)+' is not included'}`,`Integers: ${v.map(x=>N(x)).join(', ')}`]}}],
['Forming and solving equations',R=>{const x=R.i(3,15),a=R.i(2,5),b=R.i(1,12),c=a*x+b;
 return{q:`I think of a number, multiply it by ${a} and add ${b}. The answer is ${c}. What number did I think of?`,k:{t:'num',v:x},w:[`Let the number be x: ${a}x + ${b} = ${c}`,`${a}x = ${c-b}`,`x = ${x}`]}}],
];
F.r=[
['Simplifying ratios',R=>{let a=R.i(1,9),b=R.i(1,9);while(gcd(a,b)!=1||a==b)b=R.i(1,9);const k=R.i(2,9);
 return{q:`Write ${a*k} : ${b*k} in its simplest form`,k:{t:'ratio',r:[a,b]},w:[`The highest common factor of ${a*k} and ${b*k} is ${k}`,`Divide both parts by ${k}: ${a} : ${b}`]}}],
['Sharing in a ratio',R=>{let a=R.i(1,7),b=R.i(1,7);while(a==b)b=R.i(1,7);const u=R.i(3,15),T=(a+b)*u,[p,q]=R.sh(['Amir','Bea','Cara','Dev','Ella','Femi']);
 return{q:`${p} and ${q} share £${T} in the ratio ${a} : ${b}. How much does ${q} get?`,k:{t:'num',v:b*u,pre:'£'},w:[`Total parts: ${a} + ${b} = ${a+b}`,`One part: £${T} ÷ ${a+b} = £${u}`,`${q} gets ${b} parts: ${b} × £${u} = £${b*u}`]}}],
['Percentages of amounts',R=>{const p=R.p([10,20,25,30,40,5,15,35,60,75,12,45]),A=R.p([40,60,80,120,200,240,360,400,50,90]),v=A*p/100;
 return{q:`Work out ${p}% of ${A}`,k:{t:'num',v},w:p==10?[`10% of ${A} = ${A} ÷ 10 = ${N(v)}`]:[p%10==0?`10% of ${A} = ${A/10}`:p%5==0?`10% of ${A} = ${A/10}, so 5% = ${A/20}`:`1% of ${A} = ${A/100}`,`${p}% = ${N(v)}`]}}],
['Percentage increase and decrease',R=>{const p=R.p([10,20,25,5,15,30,50]),A=R.p([40,60,80,120,200,240,360,500]),up=R.f()<.5,ch=A*p/100,v=up?A+ch:A-ch;
 return{q:`${up?'Increase':'Decrease'} £${A} by ${p}%`,k:{t:'num',v,pre:'£'},w:[`${p}% of £${A} = £${N(ch)}`,`£${A} ${up?'+':'−'} £${N(ch)} = ${money(v)}`]}}],
['Converting metric units',R=>{const t=R.p([['km','m',1000],['m','cm',100],['cm','mm',10],['kg','g',1000],['litres','ml',1000],['m','mm',1000]]),big=R.f()<.5,x=big?R.i(12,95)/10:R.i(15,950)*(t[2]/10),v=big?x*t[2]:x/t[2];
 return{q:`Convert ${N(rd(x,3))} ${big?t[0]:t[1]} to ${big?t[1]:t[0]}`,k:{t:'num',v:rd(v,4),u:big?t[1]:t[0]},w:[`1 ${t[0]=='litres'?'litre':t[0]} = ${N(t[2])} ${t[1]}`,big?`Multiply by ${N(t[2])}: ${N(rd(x,3))} × ${N(t[2])} = ${N(rd(v,4))}`:`Divide by ${N(t[2])}: ${N(rd(x,3))} ÷ ${N(t[2])} = ${N(rd(v,4))}`]}}],
['Direct proportion: recipes',R=>{const p1=R.p([2,4,5,6,8]),p2=R.p([3,6,10,12,9,15]);if(p1==p2)return F.r[5][1](R);const per=R.p([25,30,40,50,60,75,80,100,120,150])/ (p1%2?1:1),q1=per*p1,v=per*p2;
 return{q:`A recipe for ${p1} people uses ${q1} g of flour. How much flour is needed for ${p2} people?`,k:{t:'num',v,u:'g'},w:[`For 1 person: ${q1} ÷ ${p1} = ${per} g`,`For ${p2} people: ${per} × ${p2} = ${v} g`]}}],
['Best buys',R=>{const na=R.p([4,5,6,8]),nb=R.p([10,12,15,20]),ua=R.i(30,60),ub=ua+R.p([-6,-4,-3,3,4,6]),pa=na*ua,pb=nb*ub,best=ub<ua?'B':'A';
 return{q:`Pack A: ${na} cans for ${money(pa/100)}. Pack B: ${nb} cans for ${money(pb/100)}. Which pack is better value? Type A or B.`,k:{t:'text',acc:[best.toLowerCase()],no:[best=='A'?'b':'a'],show:best},w:[`Pack A: ${money(pa/100)} ÷ ${na} = ${ua}p per can`,`Pack B: ${money(pb/100)} ÷ ${nb} = ${ub}p per can`,`Pack ${best} is cheaper per can, so it is better value`]}}],
['Ratios and fractions',R=>{let a=R.i(1,8),b=R.i(1,8);while(a==b)b=R.i(1,8);const[n,d]=simp(b,a+b);
 return{q:`The ratio of boys to girls in a club is ${a} : ${b}. What fraction of the club are girls?`,k:{t:'frac',n,d},w:[`Total parts: ${a} + ${b} = ${a+b}`,`Girls are ${b} parts out of ${a+b}: ${fr(b,a+b)}`].concat(n!=b?[`Simplify: ${fr(n,d)}`]:[])}}],
['Speed, distance and time',R=>{const s=R.p([30,40,45,50,60,70,80]),t=R.p([2,3,4,1.5,2.5]),d=s*t,k=R.i(0,2);
 if(k==0)return{q:`A car travels ${d} miles in ${N(t)} hours. Work out its average speed.`,k:{t:'num',v:s,u:'mph'},w:['Speed = distance ÷ time',`${d} ÷ ${N(t)} = ${s} mph`]};
 if(k==1)return{q:`A coach travels at ${s} mph for ${N(t)} hours. How far does it travel?`,k:{t:'num',v:d,u:'miles'},w:['Distance = speed × time',`${s} × ${N(t)} = ${d} miles`]};
 return{q:`A train travels ${d} km at an average speed of ${s} km/h. How many hours does the journey take?`,k:{t:'num',v:t,u:'hours'},w:['Time = distance ÷ speed',`${d} ÷ ${s} = ${N(t)} hours`]}}],
['Map scales',R=>{const sc=R.p([25000,50000,100000,20000]),cm=R.p([2,3,4,5,6,8,2.5,3.5]),km=cm*sc/100000;
 return{q:`A map has a scale of 1 : ${N(sc)}. Two towns are ${N(cm)} cm apart on the map. How far apart are they in real life, in km?`,k:{t:'num',v:rd(km,4),u:'km'},w:[`1 cm on the map is ${N(sc)} cm in real life`,`${N(cm)} × ${N(sc)} = ${N(cm*sc)} cm`,`÷ 100 000 to change cm to km: ${N(rd(km,4))} km`]}}],
['Exchange rates',R=>{const r=R.p([1.15,1.2,1.25,1.3,1.4,1.16]),c=R.p(['euros','dollars']),A=R.p([20,40,50,80,120,150,200]),to=R.f()<.6;
 if(to)return{q:`£1 = ${N(r)} ${c}. Change £${A} into ${c}.`,k:{t:'num',v:rd(A*r,2)},w:[`Multiply by ${N(r)}: ${A} × ${N(r)} = ${N(rd(A*r,2))} ${c}`]};
 const x=rd(A*r,2);return{q:`£1 = ${N(r)} ${c}. Change ${N(x)} ${c} into pounds.`,k:{t:'num',v:A,pre:'£'},w:[`Divide by ${N(r)}: ${N(x)} ÷ ${N(r)} = £${A}`]}}],
['One number as a percentage of another',R=>{const d=R.p([20,25,40,50,80,200]),p=R.p([10,15,20,30,35,40,45,60,65,70,75,85,90]),n=d*p/100;if(!Number.isInteger(n))return F.r[11][1](R);
 return{q:`A student scored ${n} out of ${d} in a test. What percentage is this?`,k:{t:'num',v:p,u:'%'},w:[`Write as a fraction: ${fr(n,d)}`,`× 100: ${n} ÷ ${d} × 100 = ${p}%`]}}],
['Simple interest',R=>{const P0=R.p([200,400,500,800,1000,1500,2000]),r=R.p([2,3,4,5]),y=R.i(2,5),I=P0*r/100*y;
 return{q:`£${N(P0)} is invested at ${r}% simple interest per year. How much interest is earned in ${y} years?`,k:{t:'num',v:I,pre:'£'},w:[`Interest each year: ${r}% of £${N(P0)} = £${N(P0*r/100)}`,`For ${y} years: ${y} × £${N(P0*r/100)} = ${money(I)}`]}}],
['Converting units of time',R=>{const t=R.i(0,2);
 if(t==0){const h=R.p([1.5,2.25,3.75,0.4,1.2,2.5,0.75]);return{q:`How many minutes are there in ${N(h)} hours?`,k:{t:'num',v:h*60,u:'minutes'},w:['1 hour = 60 minutes',`${N(h)} × 60 = ${N(h*60)} minutes`]}}
 if(t==1){const m=R.p([90,135,150,45,165,210,105]);return{q:`Write ${m} minutes in hours as a decimal.`,k:{t:'num',v:m/60,u:'hours'},w:[`Divide by 60: ${m} ÷ 60 = ${N(m/60)} hours`]}}
 const a=R.i(1,6),b=R.p([15,20,35,40,45,50]),d=R.i(70,200),e=a*60+b+d;return{q:`A film starts at ${a}:${String(b).padStart(2,'0')} pm and lasts ${d} minutes. At what time does it end? (Give your answer as minutes past ${Math.floor(e/60)} pm.)`,k:{t:'num',v:e%60,u:'minutes'},w:[`${d} minutes = ${Math.floor(d/60)} h ${d%60} min`,`${a}:${String(b).padStart(2,'0')} + ${Math.floor(d/60)} h ${d%60} min = ${Math.floor(e/60)}:${String(e%60).padStart(2,'0')} pm`,`That is ${e%60} minutes past ${Math.floor(e/60)}`]}}],
];
F.g=[
['Perimeter',R=>{if(R.f()<.5){const l=R.i(4,15)+R.p([0,.5]),w=R.i(2,9);return{q:`A rectangle is ${N(l)} cm long and ${w} cm wide. Work out its perimeter.`,k:{t:'num',v:2*(l+w),u:'cm'},w:['Perimeter = add all four sides',`${N(l)} + ${w} + ${N(l)} + ${w} = ${N(2*(l+w))} cm`]}}
 const s=R.i(3,12),n=R.p([[5,'pentagon'],[6,'hexagon'],[8,'octagon']]);return{q:`A regular ${n[1]} has sides of length ${s} cm. Work out its perimeter.`,k:{t:'num',v:s*n[0],u:'cm'},w:[`A ${n[1]} has ${n[0]} equal sides`,`${n[0]} × ${s} = ${s*n[0]} cm`]}}],
['Area of 2D shapes',R=>{const t=R.i(0,3),a=R.i(3,14),b=R.i(2,10),c=R.i(3,12);
 if(t==0)return{q:`A rectangle measures ${a} cm by ${b} cm. Work out its area.`,k:{t:'num',v:a*b,u:'cm²'},w:['Area = length × width',`${a} × ${b} = ${a*b} cm²`]};
 if(t==1)return{q:`A triangle has base ${a} cm and perpendicular height ${b} cm. Work out its area.`,k:{t:'num',v:a*b/2,u:'cm²'},w:['Area = ½ × base × height',`½ × ${a} × ${b} = ${N(a*b/2)} cm²`]};
 if(t==2)return{q:`A parallelogram has base ${a} cm and perpendicular height ${b} cm. Work out its area.`,k:{t:'num',v:a*b,u:'cm²'},w:['Area = base × perpendicular height',`${a} × ${b} = ${a*b} cm²`]};
 return{q:`A trapezium has parallel sides of ${a} cm and ${c} cm, and a height of ${b} cm. Work out its area.`,k:{t:'num',v:(a+c)*b/2,u:'cm²'},w:['Area = ½ × (a + b) × h',`½ × (${a} + ${c}) × ${b} = ½ × ${a+c} × ${b} = ${N((a+c)*b/2)} cm²`]}}],
['Angles on a line and around a point',R=>{if(R.f()<.5){const a=R.i(20,150),b=R.i(10,170-a);const x=180-a-b;return{q:`Three angles lie together on a straight line. Two of them are ${a}° and ${b}°. Work out the third angle.`,k:{t:'num',v:x,u:'°'},w:['Angles on a straight line add up to 180°',`180 − ${a} − ${b} = ${x}°`]}}
 const a=R.i(60,150),b=R.i(40,130),c=R.i(30,100);const x=360-a-b-c;if(x<10)return F.g[2][1](R);return{q:`Four angles meet at a point. Three of them are ${a}°, ${b}° and ${c}°. Work out the fourth angle.`,k:{t:'num',v:x,u:'°'},w:['Angles around a point add up to 360°',`360 − ${a} − ${b} − ${c} = ${x}°`]}}],
['Angles in triangles',R=>{if(R.f()<.5){const a=R.i(25,100),b=R.i(20,150-a);return{q:`Two angles in a triangle are ${a}° and ${b}°. Work out the third angle.`,k:{t:'num',v:180-a-b,u:'°'},w:['Angles in a triangle add up to 180°',`180 − ${a} − ${b} = ${180-a-b}°`]}}
 const top=R.i(10,80)*2;return{q:`An isosceles triangle has one angle of ${top}° between its two equal sides. Work out the size of each of the other two angles.`,k:{t:'num',v:(180-top)/2,u:'°'},w:['The two base angles are equal and the angles add up to 180°',`180 − ${top} = ${180-top}`,`${180-top} ÷ 2 = ${(180-top)/2}°`]}}],
['Angles in quadrilaterals',R=>{const a=R.i(60,130),b=R.i(50,130),c=R.i(50,120),x=360-a-b-c;if(x<20||x>170)return F.g[4][1](R);
 return{q:`Three angles in a quadrilateral are ${a}°, ${b}° and ${c}°. Work out the fourth angle.`,k:{t:'num',v:x,u:'°'},w:['Angles in a quadrilateral add up to 360°',`360 − ${a} − ${b} − ${c} = ${x}°`]}}],
['Volume of a cuboid',R=>{const a=R.i(2,12),b=R.i(2,9),c=R.i(2,8);if(R.f()<.7)return{q:`A cuboid measures ${a} cm by ${b} cm by ${c} cm. Work out its volume.`,k:{t:'num',v:a*b*c,u:'cm³'},w:['Volume = length × width × height',`${a} × ${b} × ${c} = ${a*b*c} cm³`]};
 return{q:`A cuboid has a volume of ${a*b*c} cm³. Its length is ${a} cm and its width is ${b} cm. Work out its height.`,k:{t:'num',v:c,u:'cm'},w:[`Area of base = ${a} × ${b} = ${a*b} cm²`,`Height = ${a*b*c} ÷ ${a*b} = ${c} cm`]}}],
['Faces, edges and vertices',R=>{const S=R.p([['cube',6,12,8],['cuboid',6,12,8],['triangular prism',5,9,6],['square-based pyramid',5,8,5],['tetrahedron (triangular-based pyramid)',4,6,4],['pentagonal prism',7,15,10],['hexagonal prism',8,18,12]]),t=R.i(1,3),nm=['','faces','edges','vertices'][t];
 return{q:`How many ${nm} does a ${S[0]} have?`,k:{t:'num',v:S[t]},w:[`A ${S[0]} has ${S[1]} faces, ${S[2]} edges and ${S[3]} vertices`,`Check with Euler: faces + vertices − edges = ${S[1]} + ${S[3]} − ${S[2]} = 2`]}}],
['Circumference and area of a circle',R=>{const r=R.i(2,15),dia=R.f()<.4,A=R.f()<.5,v=A?Math.PI*r*r:2*Math.PI*r;
 return{q:`A circle has ${dia?'diameter '+2*r:'radius '+r} cm. Work out its ${A?'area':'circumference'}. Give your answer to 1 decimal place.`,k:{t:'num',v:rd(v,1),dp:1,tol:.051,u:A?'cm²':'cm'},w:dia?[`Radius = ${2*r} ÷ 2 = ${r} cm`].concat(A?[`Area = πr² = π × ${r}² = ${N(rd(v,3))}…`]:[`Circumference = πd = π × ${2*r} = ${N(rd(v,3))}…`]).concat([`≈ ${N(v,1)} ${A?'cm²':'cm'}`]):[A?`Area = πr² = π × ${r}² = ${N(rd(v,3))}…`:`Circumference = 2πr = 2 × π × ${r} = ${N(rd(v,3))}…`,`≈ ${N(v,1)} ${A?'cm²':'cm'}`]}}],
['Sum of interior angles',R=>{const n=R.i(5,12),nm={5:'pentagon',6:'hexagon',7:'heptagon',8:'octagon',9:'nonagon',10:'decagon',11:'11-sided polygon',12:'dodecagon (12 sides)'}[n];
 return{q:`Work out the sum of the interior angles of a ${nm}.`,k:{t:'num',v:(n-2)*180,u:'°'},w:[`A polygon with n sides splits into (n − 2) triangles`,`(${n} − 2) × 180 = ${n-2} × 180 = ${(n-2)*180}°`]}}],
['Symmetry',R=>{const S=R.p([['a square',4,4],['a rectangle',2,2],['an equilateral triangle',3,3],['a regular pentagon',5,5],['a regular hexagon',6,6],['a parallelogram',0,2],['a rhombus',2,2],['an isosceles trapezium',1,1],['a kite',1,1],['a regular octagon',8,8]]),lines=R.f()<.6;
 return lines?{q:`How many lines of symmetry does ${S[0]} have?`,k:{t:'num',v:S[1]},w:[`${S[0][0].toUpperCase()+S[0].slice(1)} has ${S[1]} line${S[1]==1?'':'s'} of symmetry`].concat(S[0].includes('regular')||S[0].includes('equilateral')||S[0].includes('square')?['A regular polygon has as many lines of symmetry as it has sides']:[])}
 :{q:`What is the order of rotational symmetry of ${S[0]}?`,k:{t:'num',v:S[2]},w:[`Count how many times it looks the same in one full turn`,`${S[0][0].toUpperCase()+S[0].slice(1)} has rotational symmetry of order ${S[2]}`]}}],
['Midpoints of line segments',R=>{const x1=R.i(-6,8),y1=R.i(-6,8),x2=x1+2*R.nz(-6,6),y2=y1+2*R.nz(-6,6),m=[(x1+x2)/2,(y1+y2)/2];
 return{q:`Find the midpoint of the line segment joining (${N(x1)}, ${N(y1)}) and (${N(x2)}, ${N(y2)}).`,k:{t:'coord',v:m},w:[`Add the x-coordinates and halve: (${N(x1)} + ${br(x2)}) ÷ 2 = ${N(m[0])}`,`Add the y-coordinates and halve: (${N(y1)} + ${br(y2)}) ÷ 2 = ${N(m[1])}`,`Midpoint = (${N(m[0])}, ${N(m[1])})`]}}],
['Compass bearings',R=>{const B=R.p([['north',0],['east',90],['south',180],['west',270],['north-east',45],['south-east',135],['south-west',225],['north-west',315]]);
 return{q:`What is the three-figure bearing of ${B[0]}?`,k:{t:'num',v:B[1],u:'°'},w:['Bearings are measured clockwise from north',`${B[0][0].toUpperCase()+B[0].slice(1)} is ${B[1]}° clockwise from north, written as ${String(B[1]).padStart(3,'0')}°`]}}],
['Naming polygons and solids',R=>{const S=R.p([['a polygon with 5 sides',['pentagon']],['a polygon with 6 sides',['hexagon']],['a polygon with 8 sides',['octagon']],['a polygon with 7 sides',['heptagon','septagon']],['a polygon with 10 sides',['decagon']],['a quadrilateral with exactly one pair of parallel sides',['trapezium','trapezoid']],['a quadrilateral with four equal sides but no right angles',['rhombus']],['a triangle with all three sides different lengths',['scalene']],['a solid with a circular base that comes to a point',['cone']],['a quadrilateral with two pairs of equal adjacent sides',['kite']]]);
 return{q:`What is the name of ${S[0]}?`,k:{t:'text',acc:S[1]},w:[`This shape is called a ${S[1][0]}`]}}],
['Surface area of a cube or cuboid',R=>{if(R.f()<.5){const s=R.i(2,10);return{q:`A cube has edges of length ${s} cm. Work out its total surface area.`,k:{t:'num',v:6*s*s,u:'cm²'},w:[`Each face has area ${s} × ${s} = ${s*s} cm²`,`A cube has 6 faces: 6 × ${s*s} = ${6*s*s} cm²`]}}
 const a=R.i(2,9),b=R.i(2,8),c=R.i(2,7);return{q:`A cuboid measures ${a} cm by ${b} cm by ${c} cm. Work out its total surface area.`,k:{t:'num',v:2*(a*b+a*c+b*c),u:'cm²'},w:[`Faces come in pairs: ${a}×${b} = ${a*b}, ${a}×${c} = ${a*c}, ${b}×${c} = ${b*c}`,`2 × (${a*b} + ${a*c} + ${b*c}) = ${2*(a*b+a*c+b*c)} cm²`]}}],
['Translations',R=>{const x=R.i(-5,6),y=R.i(-5,6),a=R.nz(-5,5),b=R.nz(-5,5);
 return{q:`The point (${N(x)}, ${N(y)}) is translated by the vector ${cv(a,b)}. Write down the coordinates of its new position.`,k:{t:'coord',v:[x+a,y+b]},w:[`The top number moves ${a>0?'right':'left'} ${Math.abs(a)}: ${N(x)} ${a<0?'−':'+'} ${Math.abs(a)} = ${N(x+a)}`,`The bottom number moves ${b>0?'up':'down'} ${Math.abs(b)}: ${N(y)} ${b<0?'−':'+'} ${Math.abs(b)} = ${N(y+b)}`,`New position: (${N(x+a)}, ${N(y+b)})`]}}],
];
F.s=[
['Mean',R=>{const n=R.i(4,6);let L=Array.from({length:n},()=>R.i(2,20));const s=L.reduce((a,b)=>a+b,0),v=rd(s/n,2);if(Math.abs(v*n-s)>1e-9){L[0]+=n-s%n;}const S=L.reduce((a,b)=>a+b,0);
 return{q:`Work out the mean of ${L.join(', ')}`,k:{t:'num',v:S/n},w:[`Add them up: ${L.join(' + ')} = ${S}`,`Divide by how many there are: ${S} ÷ ${n} = ${N(S/n)}`]}}],
['Median',R=>{const n=R.p([5,7,6,8]),L=Array.from({length:n},()=>R.i(1,30)),S=L.slice().sort((a,b)=>a-b),v=n%2?S[(n-1)/2]:(S[n/2-1]+S[n/2])/2;
 return{q:`Find the median of ${L.join(', ')}`,k:{t:'num',v},w:[`Put them in order: ${S.join(', ')}`,n%2?`The middle value is the ${ord((n+1)/2)}: ${v}`:`The middle two values are ${S[n/2-1]} and ${S[n/2]}`].concat(n%2?[]:[`Halfway between them: ${N(v)}`])}}],
['Mode and range',R=>{let L=Array.from({length:7},()=>R.i(2,25));const m=R.p(L);L.push(m,m);L=R.sh(L);const c={};L.forEach(x=>c[x]=(c[x]||0)+1);const mx=Math.max(...Object.values(c)),modes=Object.keys(c).filter(k=>c[k]==mx);
 if(modes.length>1||R.f()<.5){const r=Math.max(...L)-Math.min(...L);return{q:`Work out the range of ${L.join(', ')}`,k:{t:'num',v:r},w:[`Largest value: ${Math.max(...L)}, smallest value: ${Math.min(...L)}`,`Range = ${Math.max(...L)} − ${Math.min(...L)} = ${r}`]}}
 return{q:`Write down the mode of ${L.join(', ')}`,k:{t:'num',v:+modes[0]},w:['The mode is the value that appears most often',`${modes[0]} appears ${mx} times`]}}],
['Probability of a single event',R=>{const c=[R.i(1,8),R.i(1,8),R.i(1,8)],nm=['red','blue','green'],i=R.i(0,2),T=c[0]+c[1]+c[2];
 return{q:`A bag contains ${c[0]} red, ${c[1]} blue and ${c[2]} green counters. One counter is taken at random. What is the probability that it is ${nm[i]}?`,k:{t:'prob',n:c[i],d:T},w:[`Total counters: ${c[0]} + ${c[1]} + ${c[2]} = ${T}`,`P(${nm[i]}) = ${c[i]} out of ${T} = ${fr(c[i],T)}`]}}],
['Probability of an event not happening',R=>{const p=R.i(5,95)/100*(R.f()<.5?1:1),ev=R.p(['it rains tomorrow','a bus is late','a team wins its next match','a seed germinates']);
 return{q:`The probability that ${ev} is ${N(p)}. What is the probability that this does <i>not</i> happen?`,k:{t:'prob',v:rd(1-p,2)},w:['Probabilities of an event happening and not happening add up to 1',`1 − ${N(p)} = ${N(rd(1-p,2))}`]}}],
['Expected outcomes',R=>{const t=R.i(0,1);if(t==0){const n=R.p([60,120,180,300,90,240]);return{q:`A fair six-sided dice is rolled ${n} times. How many times would you expect it to land on 6?`,k:{t:'num',v:n/6},w:[`P(6) = ${fr(1,6)}`,`Expected number = ${fr(1,6)} × ${n} = ${n/6}`]}}
 const p=R.p([.1,.2,.3,.15,.25,.4,.35]),n=R.p([40,60,80,100,200,120]);return{q:`The probability that a spinner lands on red is ${N(p)}. It is spun ${n} times. How many times would you expect it to land on red?`,k:{t:'num',v:rd(p*n,4)},w:['Expected number = probability × number of trials',`${N(p)} × ${n} = ${N(rd(p*n,4))}`]}}],
['Relative frequency',R=>{const n=R.p([40,50,60,80,100,120,200]),k=R.i(Math.round(n*.1),Math.round(n*.7));
 return{q:`A spinner is spun ${n} times. It lands on blue ${k} times. Work out the relative frequency of landing on blue.`,k:{t:'prob',n:k,d:n},w:['Relative frequency = number of times it happened ÷ number of trials',`${k} ÷ ${n} = ${fr(k,n)}${gcd(k,n)>1?' = '+frs(k,n):''} = ${N(rd(k/n,4))}`]}}],
['Pie chart angles',R=>{const T=R.p([30,36,40,45,60,72,90,120,180]),k=R.i(1,Math.floor(T*.6)),a=k*360/T;if(!Number.isInteger(a))return F.s[7][1](R);const thing=R.p(['tea','cycling','pizza','football','swimming']);
 return{q:`${T} people were asked their favourite. ${k} chose ${thing}. In a pie chart, what angle should the ${thing} sector have?`,k:{t:'num',v:a,u:'°'},w:[`Each person is worth 360 ÷ ${T} = ${N(360/T)}°`,`${k} × ${N(360/T)} = ${a}°`]}}],
['Listing outcomes',R=>{const t=R.i(0,2);if(t==0)return{q:'A coin is flipped and a fair six-sided dice is rolled. How many different outcomes are possible?',k:{t:'num',v:12},w:['The coin has 2 outcomes and the dice has 6','2 × 6 = 12 outcomes']};
 if(t==1)return{q:'Two fair coins are flipped. What is the probability of getting two heads?',k:{t:'prob',n:1,d:4},w:['Outcomes: HH, HT, TH, TT','1 of the 4 outcomes is HH, so P(two heads) = '+fr(1,4)]};
 const a=R.p([3,4,5]),b=R.p([2,3,4]);return{q:`A café offers ${a} sandwiches and ${b} drinks. How many different sandwich-and-drink combinations can be chosen?`,k:{t:'num',v:a*b},w:[`Each sandwich can go with each drink`,`${a} × ${b} = ${a*b} combinations`]}}],
['Finding a missing value from the mean',R=>{const n=R.i(4,5),m=R.i(5,15),L=Array.from({length:n-1},()=>R.i(2,2*m-2));const x=n*m-L.reduce((a,b)=>a+b,0);if(x<1)return F.s[9][1](R);
 return{q:`The mean of ${n} numbers is ${m}. ${n-1} of the numbers are ${L.join(', ')}. Work out the other number.`,k:{t:'num',v:x},w:[`Total of all ${n} numbers = ${n} × ${m} = ${n*m}`,`Total of the known numbers = ${L.reduce((a,b)=>a+b,0)}`,`Missing number = ${n*m} − ${L.reduce((a,b)=>a+b,0)} = ${x}`]}}],
['Mode from a frequency table',R=>{const vals=[0,1,2,3,4],f=vals.map(()=>R.i(1,12));const mx=Math.max(...f);if(f.filter(x=>x==mx).length>1)return F.s[10][1](R);const m=vals[f.indexOf(mx)];
 return{q:`The table shows the number of pets owned by some students.${tbl([['Pets'].concat(vals),['Frequency'].concat(f)])}Write down the mode.`,k:{t:'num',v:m},w:['The mode has the highest frequency',`The highest frequency is ${mx}, for ${m} pet${m==1?'':'s'}`]}}],
['Missing probabilities',R=>{let p=[R.i(5,30),R.i(5,30),R.i(5,25)];const x=100-p.reduce((a,b)=>a+b,0);
 return{q:`A spinner can land on A, B, C or D.${tbl([['Letter','A','B','C','D'],['Probability',N(p[0]/100),N(p[1]/100),'x',N(p[2]/100)]],true)}Work out the value of x.`,k:{t:'prob',v:x/100},w:['The probabilities add up to 1',`${N(p[0]/100)} + ${N(p[1]/100)} + ${N(p[2]/100)} = ${N(rd((100-x)/100,2))}`,`x = 1 − ${N(rd((100-x)/100,2))} = ${N(x/100)}`]}}],
['Two-way tables',R=>{const a=R.i(5,20),b=R.i(5,20),c=R.i(5,20),d=R.i(5,20),T=a+b+c+d;
 return{q:`The two-way table shows how some students travel to school.${tbl([['','Walk','Bus','Total'],['Boys',a,'?',a+b],['Girls',c,d,c+d],['Total',a+c,b+d,T]],true)}How many boys travel by bus?`,k:{t:'num',v:b},w:[`Boys total = ${a+b}`,`${a+b} − ${a} = ${b}`]}}],
];

/* =====================  INTERMEDIATE: grades 4–6  ===================== */
const I={};
const pfs=n=>{const f={};let m=n;for(let p=2;m>1;p++)while(m%p==0){f[p]=(f[p]||0)+1;m/=p}return f};
const pfStr=(f,plain)=>Object.keys(f).map(p=>f[p]>1?(plain?p+'^'+f[p]:p+(f[p]==2?'²':f[p]==3?'³':'<sup>'+f[p]+'</sup>')):p).join(plain?' x ':' × ');
I.n=[
['Prime factor decomposition',R=>{let n;do{n=R.p([2,2,2,3,3,5,7])*R.p([2,3,5,2,3])*R.p([2,3,5,7,2])*R.p([1,2,3,5])}while(n<24||n>600||Object.keys(pfs(n)).length<2||!Object.values(pfs(n)).some(e=>e>1));const f=pfs(n);
 return{q:`Write ${n} as a product of its prime factors. Give your answer in index form.`,k:{t:'pf',v:n,s:pfStr(f,1)},w:[`Divide by primes repeatedly: ${(()=>{let m=n,s=[];for(const p of Object.keys(f))for(let i=0;i<f[p];i++){s.push(m+' ÷ '+p+' = '+m/p);m/=p}return s.join(', ')})()}`,`${n} = ${pfStr(f)}`]}}],
['HCF and LCM using prime factors',R=>{const h=R.p([4,6,8,12,15,18]);let a=h*R.p([2,3,5,7]),b=h*R.p([3,5,7,11]);if(a==b)b=h*13;const H=gcd(a,b),L=lcm(a,b),hc=R.f()<.5;
 return{q:`Find the ${hc?'highest common factor':'lowest common multiple'} of ${a} and ${b}.`,k:{t:'num',v:hc?H:L},w:[`${a} = ${pfStr(pfs(a))}`,`${b} = ${pfStr(pfs(b))}`,hc?`Multiply the primes they share: HCF = ${pfStr(pfs(H))} = ${H}`:`Take the highest power of every prime: LCM = ${pfStr(pfs(L))} = ${L}`]}}],
['Laws of indices',R=>{const b=R.i(2,9),x=R.i(2,9),y=R.i(2,9),t=R.i(0,2);let q,v,w;
 if(t==0){const z=R.i(1,x+y-1);v=x+y-z;q=`${b}<sup>${x}</sup> × ${b}<sup>${y}</sup> ÷ ${b}<sup>${z}</sup> = ${b}<sup>n</sup>`;w=['When multiplying, add the powers; when dividing, subtract them',`n = ${x} + ${y} − ${z} = ${v}`]}
 else if(t==1){v=x*y;q=`(${b}<sup>${x}</sup>)<sup>${y}</sup> = ${b}<sup>n</sup>`;w=['A power of a power: multiply the powers',`n = ${x} × ${y} = ${v}`]}
 else{v=x-y-1;q=`${b}<sup>${x}</sup> ÷ ${b}<sup>${y+1}</sup> = ${b}<sup>n</sup>`;w=['When dividing, subtract the powers',`n = ${x} − ${y+1} = ${N(v)}`]}
 return{q:`Find the value of n: ${q}`,k:{t:'num',v},w}}],
['Zero and negative indices',R=>{const t=R.i(0,2);
 if(t==0){const b=R.i(2,99);return{q:`Write down the value of ${b}<sup>0</sup>`,k:{t:'num',v:1},w:['Any non-zero number to the power 0 is 1']}}
 const b=R.i(2,10),e=b<=5?R.i(1,3):R.i(1,2),d=b**e;return{q:`Work out ${b}<sup>−${e}</sup>. Give your answer as a fraction.`,k:{t:'frac',n:1,d,dec:true},w:[`A negative power means the reciprocal: ${b}<sup>−${e}</sup> = ${fr(1,b+(e>1?'<sup>'+e+'</sup>':''))}`,`${b}<sup>${e}</sup> = ${d}, so the answer is ${fr(1,d)}`]}}],
['Standard form',R=>{const t=R.i(0,2),m=rd(R.i(11,99)/10,1),e=R.i(3,7);
 if(t==0){const v=m*10**e;return{q:`Write ${N(v)} in standard form.`,k:{t:'sf',v},w:[`Move the decimal point to make a number between 1 and 10: ${N(m)}`,`It moved ${e} places, so ${N(m)} × 10<sup>${e}</sup>`]}}
 if(t==1){const v=rd(m*10**-e,e+2);return{q:`Write ${v.toFixed(e+1).replace(/0+$/,'')} in standard form.`,k:{t:'sf',v},w:[`Move the decimal point to make a number between 1 and 10: ${N(m)}`,`It moved ${e} places to the right, so ${N(m)} × 10<sup>−${e}</sup>`]}}
 const neg=R.f()<.5,v=neg?rd(m*10**-e,e+2):m*10**e;return{q:`Write ${N(m)} × 10<sup>${neg?'−':''}${e}</sup> as an ordinary number.`,k:{t:'num',v},w:[`Move the decimal point ${e} places to the ${neg?'left':'right'}`,`= ${neg?v.toFixed(e+1).replace(/0+$/,''):N(v)}`]}}],
['Calculating with standard form',R=>{const a=R.i(2,9),b=R.i(2,9),x=R.i(2,8),y=R.i(2,8),mul=R.f()<.6;
 if(mul){const v=a*b*10**(x+y);return{q:`Work out (${a} × 10<sup>${x}</sup>) × (${b} × 10<sup>${y}</sup>). Give your answer in standard form.`,k:{t:'sf',v},w:[`Multiply the numbers: ${a} × ${b} = ${a*b}`,`Add the powers: 10<sup>${x}</sup> × 10<sup>${y}</sup> = 10<sup>${x+y}</sup>`,a*b>=10?`${a*b} × 10<sup>${x+y}</sup> = ${N(a*b/10)} × 10<sup>${x+y+1}</sup>`:`= ${a*b} × 10<sup>${x+y}</sup>`]}}
 const m=a,X=x+y,num=m*b,nm=num>=10?num/10:num,ne=num>=10?X+1:X,v=m*10**(X-x);
 return{q:`Work out (${N(nm)} × 10<sup>${ne}</sup>) ÷ (${b} × 10<sup>${x}</sup>). Give your answer in standard form.`,k:{t:'sf',v},w:num>=10?[`Write the first number as ${num} × 10<sup>${X}</sup>`,`Divide the numbers: ${num} ÷ ${b} = ${m}`,`Subtract the powers: 10<sup>${X}</sup> ÷ 10<sup>${x}</sup> = 10<sup>${X-x}</sup>`,`Answer: ${m} × 10<sup>${X-x}</sup>`]:[`Divide the numbers: ${num} ÷ ${b} = ${m}`,`Subtract the powers: 10<sup>${X}</sup> ÷ 10<sup>${x}</sup> = 10<sup>${X-x}</sup>`,`Answer: ${m} × 10<sup>${X-x}</sup>`]}}],
['Multiplying and dividing fractions',R=>{const w1=R.i(1,3),n1=R.i(1,3),d1=R.p([2,3,4,5]),w2=R.i(1,2),n2=R.i(1,3),d2=R.p([2,3,4,5,6]);if(n1>=d1||n2>=d2)return I.n[6][1](R);
 const A=w1*d1+n1,B=w2*d2+n2,mul=R.f()<.5,[n,d]=mul?simp(A*B,d1*d2):simp(A*d2,d1*B);
 return{q:`Work out ${w1}${fr(n1,d1)} ${mul?'×':'÷'} ${w2}${fr(n2,d2)}. Give your answer as a mixed number in its simplest form.`,k:{t:'frac',n,d,mixed:1},w:[`Change to improper fractions: ${fr(A,d1)} ${mul?'×':'÷'} ${fr(B,d2)}`,mul?`Multiply tops and bottoms: ${fr(A*B,d1*d2)}`:`Flip the second fraction and multiply: ${fr(A,d1)} × ${fr(d2,B)} = ${fr(A*d2,d1*B)}`,`Simplify: ${fr(n,d)}${d!=1&&n>d?' = '+Math.floor(n/d)+fr(n%d,d):''}`]}}],
['Rounding to significant figures',R=>{const n=R.i(1,3),big=R.f()<.5,x=big?R.i(10000,999999)+R.i(1,9)/10:R.i(1001,9999)/10**R.i(5,6),v=sf(x,n);
 const sx=big?N(x):x.toFixed(String(x).split('.')[1].length);
 return{q:`Round ${sx} to ${n} significant figure${n>1?'s':''}`,k:{t:'num',v},w:[big?'The first significant figure is the first digit':'The first significant figure is the first non-zero digit',`Look at the digit after the ${ord(n)} significant figure to decide whether to round up`,`${sx} ≈ ${N(v)}`]}}],
['Error intervals',R=>{const t=R.i(0,1);
 if(t==0){const dp=R.i(1,2),x=rd(R.i(10,999)/10**dp,dp),h=0.5/10**dp,lo=rd(x-h,dp+1),hi=rd(x+h,dp+1);
  return{q:`A length, <i>x</i> cm, is ${x.toFixed(dp)} cm correct to ${dp} decimal place${dp>1?'s':''}. Write down the error interval for <i>x</i>.`,k:{t:'ineq',s:`${P(lo)} <= x < ${P(hi)}`},w:[`Half of ${dp==1?'0.1':'0.01'} is ${N(h)}`,`Lower bound ${x.toFixed(dp)} − ${N(h)} = ${N(lo)}; upper bound ${x.toFixed(dp)} + ${N(h)} = ${N(hi)}`,`${N(lo)} ≤ x &lt; ${N(hi)}`]}}
 const u=R.p([10,100]),x=R.i(3,90)*u,lo=x-u/2,hi=x+u/2;return{q:`The number of people at a concert, <i>n</i>, is ${N(x)} to the nearest ${u==10?'ten':'hundred'}. Write down the error interval for <i>n</i>.`,k:{t:'ineq',s:`${lo} <= n < ${hi}`},w:[`Half of ${u} is ${u/2}`,`${N(lo)} ≤ n &lt; ${N(hi)}`]}}],
['Simplifying surds',R=>{const k=R.i(2,7),r=R.p([2,3,5,6,7]),n=k*k*r;
 return{q:`Write √${n} in the form a√b, where a and b are integers and b is as small as possible.`,k:{t:'surd',s:`${k}sqrt${r}`},w:[`Find the largest square factor of ${n}: ${n} = ${k*k} × ${r}`,`√${n} = √${k*k} × √${r} = ${k}√${r}`]}}],
['The product rule for counting',R=>{const t=R.i(0,2);
 if(t==0){const a=R.i(3,6),b=R.i(4,8),c=R.i(2,5);return{q:`A menu has ${a} starters, ${b} mains and ${c} desserts. How many different three-course meals are possible?`,k:{t:'num',v:a*b*c},w:['Multiply the number of choices for each course',`${a} × ${b} × ${c} = ${a*b*c}`]}}
 if(t==1){const n=R.i(3,4);return{q:`A code is made of ${n} digits, each from 0 to 9. Digits can be repeated. How many different codes are possible?`,k:{t:'num',v:10**n},w:[`Each digit has 10 choices`,`10${n==3?'³':'⁴'} = ${N(10**n)}`]}}
 const n=R.i(4,6);return{q:`In how many different orders can ${n} different books be arranged on a shelf?`,k:{t:'num',v:fac(n)},w:[`${n} choices for the first place, ${n-1} for the next, and so on`,`${Array.from({length:n},(_,i)=>n-i).join(' × ')} = ${fac(n)}`]}}],
['Fractional indices',R=>{if(R.f()<.5){const[b,r]=R.p([[25,2],[36,2],[49,2],[64,2],[81,2],[100,2],[144,2],[8,3],[27,3],[64,3],[125,3],[1000,3],[16,4],[81,4]]),v=Math.round(b**(1/r));
  return{q:`Work out ${b}<sup>1/${r}</sup>`,k:{t:'num',v},w:[`A power of 1/${r} means the ${r==2?'square':r==3?'cube':'fourth'} root`,`${r==2?'√':r==3?'∛':'⁴√'}${b} = ${v}`]}}
 const[b,r,p]=R.p([[8,3,2],[27,3,2],[16,2,3],[4,2,3],[9,2,3],[25,2,3],[64,3,2],[16,4,3]]),root=Math.round(b**(1/r)),v=root**p;
 return{q:`Work out ${b}<sup>${p}/${r}</sup>`,k:{t:'num',v},w:[`Take the ${r==2?'square':r==3?'cube':'fourth'} root first: ${root}`,`Then raise to the power ${p}: ${root}<sup>${p}</sup> = ${v}`]}}],
['Reciprocals',R=>{if(R.f()<.5){let n=R.i(1,7),d=R.i(2,9);while(gcd(n,d)>1||n==d)n=R.i(1,8);return{q:`Write down the reciprocal of ${fr(n,d)}`,k:{t:'frac',n:d,d:n},w:['The reciprocal of a fraction is found by turning it upside down',`Reciprocal of ${fr(n,d)} = ${fr(d,n)}`]}}
 const x=R.p([0.5,0.25,0.2,0.125,0.4,0.8,2.5]),v=1/x;return{q:`Work out the reciprocal of ${N(x)}`,k:{t:'num',v},w:[`Reciprocal = 1 ÷ ${N(x)}`,`= ${N(v)}`]}}],
];
I.a=[
['Expanding double brackets',R=>{const a=R.nz(-9,9),b=R.nz(-9,9),k=R.f()<.25?R.i(2,3):1;const S=quad(k,k*b+a,a*b);
 return{q:`Expand and simplify (${D(lin(k,a))})(${D(lin(1,b))})`,k:{t:'expr',s:S,noBr:1,maxT:3},w:[`Multiply each term in the first bracket by each term in the second`,`${D(ex([[k,'x']]))} × x = ${D(ex([[k,'x^2']]))}, ${D(ex([[k,'x']]))} × ${br(b)} = ${D(ex([[k*b,'x']]))}, ${N(a)} × x = ${D(ex([[a,'x']]))}, ${N(a)} × ${br(b)} = ${N(a*b)}`,`Collect like terms: ${D(S)}`]}}],
['Factorising quadratics',R=>{const p=R.nz(-9,9),q=R.nz(-9,9),S=`(x ${p<0?'-':'+'} ${Math.abs(p)})(x ${q<0?'-':'+'} ${Math.abs(q)})`;
 return{q:`Factorise ${D(quad(1,p+q,p*q))}`,k:{t:'expr',s:S,br:1},w:[`Find two numbers that multiply to ${N(p*q)} and add to ${N(p+q)}`,`They are ${N(p)} and ${N(q)}`,`Answer: ${D(S)}`]}}],
['Equations with unknowns on both sides',R=>{const x=R.i(-5,10),a=R.i(3,9),c=R.i(1,a-1),b=R.nz(-12,12),d=(a-c)*x+b;
 return{q:`Solve ${D(lin(a,b))} = ${D(lin(c,d))}`,k:{t:'num',v:x},w:[`Subtract ${D(ex([[c,'x']]))} from both sides: ${D(lin(a-c,b))} = ${N(d)}`,`${b>0?'Subtract':'Add'} ${Math.abs(b)}: ${D(ex([[a-c,'x']]))} = ${N(d-b)}`,`Divide by ${a-c}: x = ${N(x)}`]}}],
['Equations with brackets and fractions',R=>{const x=R.i(-4,12);if(R.f()<.5){const k=R.i(2,5),a=R.i(1,4),b=R.nz(-6,6),c=k*(a*x+b);
  return{q:`Solve ${k}(${D(lin(a,b))}) = ${N(c)}`,k:{t:'num',v:x},w:[`Divide both sides by ${k}: ${D(lin(a,b))} = ${N(c/k)}`,`${D(ex([[a,'x']]))} = ${N(c/k-b)}`,`x = ${N(x)}`]}}
 const d=R.i(2,6),b=R.nz(-8,8);if((x+b)%d!=0)return I.a[3][1](R);const c=(x+b)/d;return{q:`Solve ${fr(D(lin(1,b)),d)} = ${N(c)}`,k:{t:'num',v:x},w:[`Multiply both sides by ${d}: ${D(lin(1,b))} = ${N(c*d)}`,`x = ${N(c*d)} ${b>0?'−':'+'} ${Math.abs(b)} = ${N(x)}`]}}],
['Solving linear inequalities',R=>{const a=R.i(2,7),x=R.i(-4,9),b=R.nz(-12,12),c=a*x+b,op=R.p(['>','<','≥','≤']),pl={'>':'>','<':'<','≥':'>=','≤':'<='}[op];
 return{q:`Solve ${D(lin(a,b))} ${op=='<'?'&lt;':op} ${N(c)}`,k:{t:'ineq',s:`x ${pl} ${x}`},w:[`${b>0?'Subtract':'Add'} ${Math.abs(b)} on both sides: ${a}x ${op=='<'?'&lt;':op} ${N(c-b)}`,`Divide by ${a}: x ${op=='<'?'&lt;':op} ${N(x)}`]}}],
['Simultaneous equations',R=>{const x=R.nz(-5,7),y=R.nz(-5,7),a=R.i(1,5),b=R.nz(-4,5),c=R.i(1,4),d=R.nz(-4,4);if(a*d-b*c==0)return I.a[5][1](R);
 const L1=ex([[a,'x'],[b,'y']]),L2=ex([[c,'x'],[d,'y']]),r1=a*x+b*y,r2=c*x+d*y;
 return{q:`Solve the simultaneous equations<br>${D(L1)} = ${N(r1)}<br>${D(L2)} = ${N(r2)}`,k:{t:'xy',x,y},w:[`Multiply to match a coefficient, e.g. the first × ${c} and the second × ${a}: ${D(ex([[a*c,'x'],[b*c,'y']]))} = ${N(r1*c)} and ${D(ex([[a*c,'x'],[a*d,'y']]))} = ${N(r2*a)}`,`Subtract to eliminate x: ${D(ex([[b*c-a*d,'y']]))} = ${N(r1*c-r2*a)}, so y = ${N(y)}`,`Substitute into the first equation: ${D(ex([[a,'x']]))}${sgn(b*y)} = ${N(r1)}, so x = ${N(x)}`]}}],
['Gradient and y-intercept',R=>{const m=R.nz(-6,6),c=R.nz(-9,9),k=R.p([1,2,3]),G=R.f()<.5;if(k==1){return{q:`Write down the ${G?'gradient':'y-intercept'} of the line y = ${D(lin(m,c))}`,k:{t:'num',v:G?m:c},w:[`In y = mx + c, m is the gradient and c is the y-intercept`,`${G?'Gradient':'y-intercept'} = ${N(G?m:c)}`]}}
 return{q:`Find the ${G?'gradient':'y-intercept'} of the line ${k}y = ${D(lin(k*m,k*c))}`,k:{t:'num',v:G?m:c},w:[`Divide everything by ${k}: y = ${D(lin(m,c))}`,`${G?'Gradient':'y-intercept'} = ${N(G?m:c)}`]}}],
['Equation of a line through two points',R=>{const m=R.nz(-5,5),c=R.nz(-8,8),x1=R.i(-3,3),x2=x1+R.i(1,4),y1=m*x1+c,y2=m*x2+c,S=`y = ${lin(m,c)}`;
 return{q:`Find the equation of the straight line through (${N(x1)}, ${N(y1)}) and (${N(x2)}, ${N(y2)}). Give it in the form y = mx + c.`,k:{t:'expr',s:S,vars:['x']},w:[`Gradient = change in y ÷ change in x = (${N(y2)} − ${br(y1)}) ÷ (${N(x2)} − ${br(x1)}) = ${N(y2-y1)} ÷ ${x2-x1} = ${N(m)}`,`Substitute (${N(x1)}, ${N(y1)}): ${N(y1)} = ${N(m)} × ${br(x1)} + c, so c = ${N(c)}`,D(S)]}}],
['Changing the subject of a formula',R=>{const F_=R.p([
  ['v = u + at','t','(v - u)/a',['Subtract u from both sides: v − u = at','Divide by a: t = (v − u) ÷ a']],
  ['y = mx + c','x','(y - c)/m',['Subtract c: y − c = mx','Divide by m: x = (y − c) ÷ m']],
  ['A = (1/2)bh','h','2A/b',['Multiply by 2: 2A = bh','Divide by b: h = 2A ÷ b']],
  ['P = 2l + 2w','l','(P - 2w)/2',['Subtract 2w: P − 2w = 2l','Divide by 2: l = (P − 2w) ÷ 2']],
  ['s = d/t','d','st',['Multiply both sides by t: d = st']],
  ['V = r^2h','h','V/r^2',['Divide both sides by r²: h = V ÷ r²']],
  ['y = 3x - 5k','x','(y + 5k)/3',['Add 5k: y + 5k = 3x','Divide by 3: x = (y + 5k) ÷ 3']],
  ['E = mc^2','c','sqrt(E/m)',['Divide by m: E ÷ m = c²','Square root: c = √(E ÷ m)']]]);
 return{q:`Make <i>${F_[1]}</i> the subject of ${D(F_[0]).replace('(1/2)','½')}`,k:{t:'expr',s:F_[2],vars:varsIn(F_[0]).filter(v=>v!=F_[1])},w:F_[3]}}],
['Algebraic index laws',R=>{const t=R.i(0,2),a=R.i(2,5),p=R.i(2,6),q=R.i(2,5);
 if(t==0)return{q:`Simplify (${a}x<sup>${p}</sup>y)<sup>${q}</sup>`,k:{t:'expr',s:`${a**q}x^${p*q}y^${q}`,maxT:1},w:[`Raise each part to the power ${q}: ${a}<sup>${q}</sup> = ${a**q}`,`(x<sup>${p}</sup>)<sup>${q}</sup> = x<sup>${p*q}</sup> and y<sup>${q}</sup>`,`Answer: ${D(`${a**q}x^${p*q}y^${q}`)}`]};
 if(t==1){const b=R.i(2,6);return{q:`Simplify ${a}x<sup>${p}</sup> × ${b}x<sup>${q}</sup>`,k:{t:'expr',s:`${a*b}x^${p+q}`,maxT:1},w:[`${a} × ${b} = ${a*b}`,`Add the powers: x<sup>${p}+${q}</sup> = x<sup>${p+q}</sup>`,`Answer: ${D(`${a*b}x^${p+q}`)}`]}}
 const b=a*R.i(2,4),hi=p+q;return{q:`Simplify ${b}x<sup>${hi}</sup> ÷ ${a}x<sup>${q}</sup>`,k:{t:'expr',s:`${b/a}x^${p}`,maxT:1},w:[`${b} ÷ ${a} = ${b/a}`,`Subtract the powers: x<sup>${hi}−${q}</sup> = x<sup>${p}</sup>`,`Answer: ${D(`${b/a}x^${p}`)}`]}}],
['Solving quadratics by factorising',R=>{let p=R.nz(-8,8),q=R.nz(-8,8);if(p==q)q=-p||3;
 return{q:`Solve ${D(quad(1,-(p+q),p*q))} = 0`,k:{t:'set',v:[p,q]},w:[`Factorise: (x ${p<0?'+':'−'} ${Math.abs(p)})(x ${q<0?'+':'−'} ${Math.abs(q)}) = 0`,`One of the brackets must equal 0`,`x = ${N(p)} or x = ${N(q)}`]}}],
['nth term of linear sequences',R=>{const d=-R.i(2,7),b=R.i(15,40),T=[1,2,3,4].map(n=>d*n+b),S=lin(d,b,'n'),ask=R.f()<.5;
 if(ask)return{q:`Find an expression for the nth term of ${T.map(x=>N(x)).join(', ')}, …`,k:{t:'expr',s:S,vars:['n']},w:[`The terms go down by ${-d}, so the nth term includes ${D(ex([[d,'n']]))}`,`When n = 1: ${N(d)} + ${b} = ${T[0]}`,`nth term = ${D(S)}`]};
 const k=R.i(10,40);return{q:`The nth term of a sequence is ${D(lin(-d,b-40,'n'))}. Work out the ${ord(k)} term.`,k:{t:'num',v:-d*k+b-40},w:[`Substitute n = ${k}: ${-d} × ${k}${sgn(b-40)}`,`= ${N(-d*k+b-40)}`]}}],
['Equation of a parallel line',R=>{const m=R.nz(-5,5),c=R.nz(-6,6),x=R.i(-4,5),y=R.i(-8,10),c2=y-m*x,S=`y = ${lin(m,c2)}`;
 return{q:`Find the equation of the line parallel to y = ${D(lin(m,c))} that passes through (${N(x)}, ${N(y)}).`,k:{t:'expr',s:S,vars:['x']},w:[`Parallel lines have the same gradient: m = ${N(m)}`,`Substitute (${N(x)}, ${N(y)}): ${N(y)} = ${N(m)} × ${br(x)} + c, so c = ${N(c2)}`,D(S)]}}],
['Substituting into formulae',R=>{const u=R.i(1,8),a=R.p([2,3,4,5]);let s;for(let i=0;i<50;i++){s=R.i(1,20);if(Number.isInteger(Math.sqrt(u*u+2*a*s)))break}const v2=u*u+2*a*s,v=Math.sqrt(v2);
 if(!Number.isInteger(v))return{q:`Use the formula v² = u² + 2as to work out v when u = ${u}, a = ${a} and s = ${s}. Give v to 1 decimal place.`,k:{t:'num',v:rd(v,1),dp:1,tol:.051},w:[`v² = ${u}² + 2 × ${a} × ${s} = ${u*u} + ${2*a*s} = ${v2}`,`v = √${v2} = ${N(rd(v,3))}…`,`v ≈ ${N(v,1)}`]};
 return{q:`Use the formula v² = u² + 2as to work out v when u = ${u}, a = ${a} and s = ${s}. (v is positive.)`,k:{t:'num',v},w:[`v² = ${u}² + 2 × ${a} × ${s} = ${u*u} + ${2*a*s} = ${v2}`,`v = √${v2} = ${v}`]}}],
['Expanding and simplifying brackets',R=>{const a=R.i(2,6),b=R.nz(-6,6),c=R.i(2,5),d=R.nz(-6,6),e=R.i(1,4),f=R.s();const X=a*e+f*c*1,Y=a*b+f*c*d;
 return{q:`Expand and simplify ${a}(${D(lin(e,b))}) ${f<0?'−':'+'} ${c}(${D(lin(1,d))})`,k:{t:'expr',s:lin(a*e+f*c,a*b+f*c*d),noBr:1,maxT:2},w:[`${a}(${D(lin(e,b))}) = ${D(lin(a*e,a*b))}`,`${f<0?'−':'+'}${c}(${D(lin(1,d))}) = ${D(lin(f*c,f*c*d))}`,`Collect like terms: ${D(lin(a*e+f*c,a*b+f*c*d))}`]}}],
['Difference of two squares',R=>{const k=R.i(2,12),a=R.f()<.3?R.i(2,5):1,S=`(${a>1?a:''}x + ${k})(${a>1?a:''}x - ${k})`;
 return{q:`Factorise ${D(ex([[a*a,'x^2'],[-k*k,'']]))}`,k:{t:'expr',s:S,br:1},w:[`This is a difference of two squares: (${a>1?a:''}x)² − ${k}²`,`a² − b² = (a + b)(a − b)`,`Answer: ${D(S)}`]}}],
];
I.r=[
['Percentage change',R=>{const o=R.p([40,50,80,120,150,200,250,400,60]),p=R.p([5,10,12,15,20,25,30,35,40,8]),up=R.f()<.5,n=up?o*(1+p/100):o*(1-p/100);
 return{q:`The price of a ${R.p(['jacket','bike','game','ticket'])} changes from £${o} to ${money(n)}. Work out the percentage ${up?'increase':'decrease'}.`,k:{t:'num',v:p,u:'%'},w:[`Change = ${money(Math.abs(n-o))}`,`Percentage change = change ÷ original × 100`,`${N(rd(Math.abs(n-o),2))} ÷ ${o} × 100 = ${p}%`]}}],
['Reverse percentages',R=>{const o=R.p([40,60,80,120,150,200,250,300,450]),p=R.p([10,20,25,15,30,40]),up=R.f()<.4,n=up?o*(1+p/100):o*(1-p/100),m=up?1+p/100:1-p/100;
 return{q:`After a ${p}% ${up?'increase':'reduction'}, the price of an item is ${money(n)}. Work out the original price.`,k:{t:'num',v:o,pre:'£'},w:[`${money(n)} is ${up?100+p:100-p}% of the original, so the multiplier is ${N(m)}`,`Original = ${money(n)} ÷ ${N(m)} = £${o}`]}}],
['Compound interest',R=>{const P0=R.p([500,1000,1500,2000,2500,3000,5000]),r=R.p([2,3,4,5,1.5,2.5]),y=R.i(2,5),v=P0*(1+r/100)**y;
 return{q:`£${N(P0)} is invested at ${N(r)}% compound interest per year. Work out the value of the investment after ${y} years. Give your answer to the nearest penny.`,k:{t:'num',v:rd(v,2),dp:2,tol:.011,pre:'£'},w:[`Multiplier = 1 + ${N(r)}/100 = ${N(1+r/100)}`,`£${N(P0)} × ${N(1+r/100)}<sup>${y}</sup> = ${N(rd(v,4))}…`,`≈ ${money(rd(v,2))}`]}}],
['Depreciation',R=>{const P0=R.p([8000,12000,15000,20000,9500,18000]),r=R.p([8,10,12,15,20]),y=R.i(2,4),v=P0*(1-r/100)**y;
 return{q:`A car is worth £${N(P0)}. Its value decreases by ${r}% each year. Work out its value after ${y} years, to the nearest pound.`,k:{t:'num',v:Math.round(v),tol:1.01,pre:'£'},w:[`Multiplier = 1 − ${r}/100 = ${N(1-r/100)}`,`£${N(P0)} × ${N(1-r/100)}<sup>${y}</sup> = ${N(rd(v,2))}`,`≈ £${N(Math.round(v))}`]}}],
['Speed with unit changes',R=>{const t=R.p([15,20,30,40,45,50,90]),s=R.p([36,48,60,72,30,54,42]),d=s*t/60;if(!Number.isInteger(d*2))return I.r[4][1](R);
 return R.f()<.5?{q:`A cyclist travels ${N(d)} km in ${t} minutes. Work out the average speed in km/h.`,k:{t:'num',v:s,u:'km/h'},w:[`${t} minutes = ${t} ÷ 60 = ${N(rd(t/60,4))} hours`,`Speed = ${N(d)} ÷ ${N(rd(t/60,4))} = ${s} km/h`]}
 :{q:`A car travels at ${s} km/h for ${t} minutes. How far does it travel?`,k:{t:'num',v:d,u:'km'},w:[`${t} minutes = ${N(rd(t/60,4))} hours`,`Distance = ${s} × ${N(rd(t/60,4))} = ${N(d)} km`]}}],
['Density and pressure',R=>{const t=R.i(0,2);
 if(t==0){const dn=R.p([2.5,7.8,8.5,11.3,0.8,1.2,19.3]),V=R.p([10,20,25,40,50,15]),m=rd(dn*V,2);return{q:`A metal has a density of ${N(dn)} g/cm³. Work out the mass of ${V} cm³ of the metal.`,k:{t:'num',v:m,u:'g'},w:['Mass = density × volume',`${N(dn)} × ${V} = ${N(m)} g`]}}
 if(t==1){const m=R.p([120,240,450,600,90,360]),V=R.p([15,20,30,40,60,12]);return{q:`An object has mass ${m} g and volume ${V} cm³. Work out its density.`,k:{t:'num',v:rd(m/V,4),u:'g/cm³'},w:['Density = mass ÷ volume',`${m} ÷ ${V} = ${N(rd(m/V,4))} g/cm³`]}}
 const Fo=R.p([300,450,600,900,1200,240]),A=R.p([1.5,2,3,4,0.5,6]);return{q:`A force of ${Fo} N acts on an area of ${N(A)} m². Work out the pressure.`,k:{t:'num',v:rd(Fo/A,4),u:'N/m²'},w:['Pressure = force ÷ area',`${Fo} ÷ ${N(A)} = ${N(rd(Fo/A,4))} N/m²`]}}],
['Direct proportion',R=>{const k=R.p([2,3,4,5,1.5,2.5,6]),x1=R.i(2,10),x2=R.i(3,15);if(x1==x2)return I.r[6][1](R);
 return{q:`<i>y</i> is directly proportional to <i>x</i>. When x = ${x1}, y = ${N(k*x1)}. Work out y when x = ${x2}.`,k:{t:'num',v:rd(k*x2,4)},w:['y = kx',`${N(k*x1)} = k × ${x1}, so k = ${N(k)}`,`y = ${N(k)} × ${x2} = ${N(rd(k*x2,4))}`]}}],
['Inverse proportion',R=>{const w1=R.p([3,4,5,6,8,10,12]),d1=R.p([6,8,10,12,15,18,20,24]),T=w1*d1,ds=[];for(let w=2;w<=20;w++)if(T%w==0&&w!=w1)ds.push(w);const w2=R.p(ds);
 return{q:`It takes ${w1} builders ${d1} days to build a wall. How many days would it take ${w2} builders working at the same rate?`,k:{t:'num',v:T/w2,u:'days'},w:[`Total work = ${w1} × ${d1} = ${T} builder-days`,`${T} ÷ ${w2} = ${T/w2} days`]}}],
['Ratio problems with a difference',R=>{let a=R.i(1,6),b=R.i(2,9);while(b<=a)b=R.i(2,9);const u=R.i(2,12);
 return{q:`The ratio of red beads to blue beads in a jar is ${a} : ${b}. There are ${(b-a)*u} more blue beads than red beads. How many red beads are there?`,k:{t:'num',v:a*u},w:[`The difference in parts is ${b} − ${a} = ${b-a}`,`${b-a} parts = ${(b-a)*u}, so 1 part = ${u}`,`Red = ${a} × ${u} = ${a*u}`]}}],
['Combining ratios',R=>{let a=R.i(1,5),b=R.i(2,6),c=R.i(2,6),d=R.i(1,7);while(gcd(a,b)>1)b++;while(gcd(c,d)>1)d++;const L=lcm(b,c),A=a*L/b,C=d*L/c,g=gcd(A,C);
 return{q:`a : b = ${a} : ${b} and b : c = ${c} : ${d}. Find a : c in its simplest form.`,k:{t:'ratio',r:[A/g,C/g]},w:[`Make b the same in both: b = ${L}`,`a : b = ${A} : ${L} and b : c = ${L} : ${C}`,`a : c = ${A} : ${C}${g>1?' = '+A/g+' : '+C/g:''}`]}}],
['Converting area units',R=>{const t=R.p([['m²','cm²',10000],['cm²','mm²',100],['km²','m²',1000000]]),x=R.p([1.5,2.4,3.2,0.6,4.75,0.35,2]),big=R.f()<.6,v=big?x*t[2]:x;
 return big?{q:`Convert ${N(x)} ${t[0]} to ${t[1]}.`,k:{t:'num',v:rd(x*t[2],4),u:t[1]},w:[`1 ${t[0]} = ${Math.sqrt(t[2])} × ${Math.sqrt(t[2])} = ${N(t[2])} ${t[1]}`,`${N(x)} × ${N(t[2])} = ${N(rd(x*t[2],4))} ${t[1]}`]}
 :{q:`Convert ${N(rd(x*t[2],4))} ${t[1]} to ${t[0]}.`,k:{t:'num',v:x,u:t[0]},w:[`1 ${t[0]} = ${N(t[2])} ${t[1]}`,`${N(rd(x*t[2],4))} ÷ ${N(t[2])} = ${N(x)} ${t[0]}`]}}],
['Percentage multipliers',R=>{const p=R.p([3,4,7,12,15,17.5,2.5,35,60]),up=R.f()<.5,m=rd(up?1+p/100:1-p/100,4);
 return{q:`Write down the single decimal multiplier that ${up?'increases':'decreases'} an amount by ${N(p)}%.`,k:{t:'num',v:m},w:[`${up?'Increase':'Decrease'}: 100% ${up?'+':'−'} ${N(p)}% = ${N(up?100+p:100-p)}%`,`${N(up?100+p:100-p)}% as a decimal = ${N(m)}`]}}],
['Ratios in the form 1 : n',R=>{const a=R.p([2,4,5,8,2.5,0.5]),n=R.p([3,5,6,7,1.5,4.5,2.5]),b=rd(a*n,3);
 return{q:`Write the ratio ${N(a)} : ${N(b)} in the form 1 : n.`,k:{t:'ratio',r:[1,n],one:1},w:[`Divide both parts by ${N(a)}`,`1 : ${N(b)} ÷ ${N(a)} = 1 : ${N(n)}`]}}],
];
I.g=[
['Pythagoras: finding the hypotenuse',R=>{const a=R.i(3,15),b=R.i(4,16),c=Math.sqrt(a*a+b*b);
 return{q:`${tri({s:[a+' cm','x',b+' cm'],r:1})}A right-angled triangle has shorter sides of ${a} cm and ${b} cm. Work out the length of the hypotenuse, x. Give your answer to 1 decimal place.`,k:{t:'num',v:rd(c,1),dp:1,tol:.051,u:'cm'},w:['c² = a² + b²',`x² = ${a}² + ${b}² = ${a*a} + ${b*b} = ${a*a+b*b}`,`x = √${a*a+b*b} = ${N(rd(c,3))}… ≈ ${N(c,1)} cm`]}}],
['Pythagoras: finding a shorter side',R=>{const a=R.i(3,12),c=a+R.i(2,10),b=Math.sqrt(c*c-a*a);
 return{q:`${tri({s:['x',c+' cm',a+' cm'],r:1,pts:[[30,150],[225,150],[225,35]]})}The hypotenuse of a right-angled triangle is ${c} cm and one of the other sides is ${a} cm. Work out the length of the third side, x, to 1 decimal place.`,k:{t:'num',v:rd(b,1),dp:1,tol:.051,u:'cm'},w:['For a shorter side: a² = c² − b²',`x² = ${c}² − ${a}² = ${c*c} − ${a*a} = ${c*c-a*a}`,`x = √${c*c-a*a} = ${N(rd(b,3))}… ≈ ${N(b,1)} cm`]}}],
['Trigonometry: finding a side',R=>{const th=R.i(20,70),h=R.i(5,20),t=R.i(0,2);let q,v,w;
 if(t==0){v=h*Math.sin(th*deg);q=tri({s:['x',h+' cm',''],a:[th+'°','',''],r:1});w=['The side opposite the angle and the hypotenuse: use sin',`sin ${th}° = x ÷ ${h}`,`x = ${h} × sin ${th}° = ${N(rd(v,3))}… ≈ ${N(v,1)} cm`]}
 else if(t==1){v=h*Math.cos(th*deg);q=tri({s:['',h+' cm','x'],a:[th+'°','',''],r:1});w=['The side next to the angle and the hypotenuse: use cos',`cos ${th}° = x ÷ ${h}`,`x = ${h} × cos ${th}° = ${N(rd(v,3))}… ≈ ${N(v,1)} cm`]}
 else{v=h*Math.tan(th*deg);q=tri({s:['x','',h+' cm'],a:[th+'°','',''],r:1});w=['Opposite and adjacent sides: use tan',`tan ${th}° = x ÷ ${h}`,`x = ${h} × tan ${th}° = ${N(rd(v,3))}… ≈ ${N(v,1)} cm`]}
 return{q:q+'Work out the length x. Give your answer to 1 decimal place.',k:{t:'num',v:rd(v,1),dp:1,tol:.051,u:'cm'},w}}],
['Trigonometry: finding an angle',R=>{const o=R.i(3,12),hy=o+R.i(2,9),a=R.i(3,12),t=R.i(0,1);let v,q,w;
 if(t==0){v=Math.asin(o/hy)/deg;q=tri({s:[o+' cm',hy+' cm',''],a:['x','',''],r:1});w=['Opposite and hypotenuse: use sin',`sin x = ${o} ÷ ${hy}`,`x = sin<sup>−1</sup>(${o} ÷ ${hy}) = ${N(rd(v,3))}… ≈ ${N(v,1)}°`]}
 else{v=Math.atan(o/a)/deg;q=tri({s:[o+' cm','',a+' cm'],a:['x','',''],r:1});w=['Opposite and adjacent: use tan',`tan x = ${o} ÷ ${a}`,`x = tan<sup>−1</sup>(${o} ÷ ${a}) = ${N(rd(v,3))}… ≈ ${N(v,1)}°`]}
 return{q:q+'Work out the size of angle x. Give your answer to 1 decimal place.',k:{t:'num',v:rd(v,1),dp:1,tol:.051,u:'°'},w}}],
['Area and circumference in terms of π',R=>{const r=R.i(2,12),A=R.f()<.5,dia=R.f()<.5;
 return{q:`A circle has ${dia?'diameter '+2*r:'radius '+r} cm. Work out its ${A?'area':'circumference'}. Leave your answer in terms of π.`,k:{t:'expr',s:A?`${r*r}pi`:`${2*r}pi`,pi:1,vars:[],u:A?'cm²':'cm'},w:(dia?[`r = ${r} cm`]:[]).concat(A?[`Area = πr² = π × ${r}²`,`= ${r*r}π cm²`]:[`Circumference = πd = π × ${2*r}`,`= ${2*r}π cm`])}}],
['Arcs and sectors',R=>{const r=R.i(3,15),a=R.p([30,40,45,60,72,80,100,120,135,150,210,240,270]),A=R.f()<.5,v=A?a/360*Math.PI*r*r:a/360*2*Math.PI*r;
 return{q:`A sector of a circle has radius ${r} cm and angle ${a}°. Work out the ${A?'area of the sector':'arc length'}. Give your answer to 1 decimal place.`,k:{t:'num',v:rd(v,1),dp:1,tol:.051,u:A?'cm²':'cm'},w:[A?`Area = ${fr(a,360)} × πr²`:`Arc length = ${fr(a,360)} × 2πr`,A?`= ${fr(a,360)} × π × ${r}² = ${N(rd(v,3))}…`:`= ${fr(a,360)} × 2 × π × ${r} = ${N(rd(v,3))}…`,`≈ ${N(v,1)} ${A?'cm²':'cm'}`]}}],
['Volume of prisms and cylinders',R=>{if(R.f()<.5){const r=R.i(2,10),h=R.i(3,20),v=Math.PI*r*r*h;return{q:`A cylinder has radius ${r} cm and height ${h} cm. Work out its volume to 1 decimal place.`,k:{t:'num',v:rd(v,1),dp:1,tol:.051,u:'cm³'},w:['Volume = πr²h',`= π × ${r}² × ${h} = ${N(rd(v,3))}…`,`≈ ${N(v,1)} cm³`]}}
 const b=R.i(3,12),h=R.i(2,10),l=R.i(5,20),A=b*h/2;return{q:`A triangular prism has a cross-section that is a triangle with base ${b} cm and height ${h} cm. The prism is ${l} cm long. Work out its volume.`,k:{t:'num',v:A*l,u:'cm³'},w:[`Area of cross-section = ½ × ${b} × ${h} = ${N(A)} cm²`,`Volume = ${N(A)} × ${l} = ${N(A*l)} cm³`]}}],
['Surface area of cylinders',R=>{const r=R.i(2,9),h=R.i(3,15),cv_=2*Math.PI*r*h,v=cv_+2*Math.PI*r*r;
 return{q:`A closed cylinder has radius ${r} cm and height ${h} cm. Work out its total surface area to 1 decimal place.`,k:{t:'num',v:rd(v,1),dp:1,tol:.051,u:'cm²'},w:[`Curved surface = 2πrh = 2 × π × ${r} × ${h} = ${N(rd(cv_,3))}…`,`Two circles = 2πr² = 2 × π × ${r}² = ${N(rd(2*Math.PI*r*r,3))}…`,`Total ≈ ${N(v,1)} cm²`]}}],
['Interior and exterior angles of polygons',R=>{const n=R.p([5,6,8,9,10,12,15,18,20,24,30,36]),ex_=360/n,t=R.i(0,2);
 if(t==0)return{q:`Work out the size of each exterior angle of a regular polygon with ${n} sides.`,k:{t:'num',v:ex_,u:'°'},w:['Exterior angles add up to 360°',`360 ÷ ${n} = ${N(ex_)}°`]};
 if(t==1)return{q:`Work out the size of each interior angle of a regular polygon with ${n} sides.`,k:{t:'num',v:180-ex_,u:'°'},w:[`Exterior angle = 360 ÷ ${n} = ${N(ex_)}°`,`Interior angle = 180 − ${N(ex_)} = ${N(180-ex_)}°`]};
 return{q:`Each exterior angle of a regular polygon is ${N(ex_)}°. How many sides does it have?`,k:{t:'num',v:n},w:['Exterior angles add up to 360°',`360 ÷ ${N(ex_)} = ${n} sides`]}}],
['Angles in parallel lines',R=>{const a=R.i(35,145),t=R.i(0,2),nm=['alternate','corresponding','co-interior'][t],v=t==2?180-a:a;
 return{q:`Two parallel lines are crossed by a straight line. One angle is ${a}°. What is the size of the angle that is ${nm} to it?`,k:{t:'num',v,u:'°'},w:t==2?['Co-interior angles add up to 180°',`180 − ${a} = ${v}°`]:[`${nm[0].toUpperCase()+nm.slice(1)} angles are equal`,`The angle is ${a}°`]}}],
['Similar shapes: lengths',R=>{const a=R.i(3,8),k=R.p([1.5,2,2.5,3,4]),b=R.i(2,9),A=rd(a*k,2);
 return{q:`Triangles P and Q are similar. A side of P is ${a} cm and the matching side of Q is ${N(A)} cm. Another side of P is ${b} cm. Work out the length of the matching side of Q.`,k:{t:'num',v:rd(b*k,3),u:'cm'},w:[`Scale factor = ${N(A)} ÷ ${a} = ${N(k)}`,`${b} × ${N(k)} = ${N(rd(b*k,3))} cm`]}}],
['Bearings',R=>{const b=R.i(10,350);if(b==180)return I.g[11][1](R);const back=(b+180)%360;
 return{q:`The bearing of B from A is ${String(b).padStart(3,'0')}°. Work out the bearing of A from B.`,k:{t:'num',v:back,u:'°'},w:[b<180?'The bearing is less than 180°, so add 180°':'The bearing is more than 180°, so subtract 180°',`${b} ${b<180?'+':'−'} 180 = ${String(back).padStart(3,'0')}°`]}}],
['Exact trigonometric values',R=>{const E=R.p([['sin 30°','1/2'],['cos 60°','1/2'],['tan 45°','1'],['sin 60°','sqrt3/2'],['cos 30°','sqrt3/2'],['tan 60°','sqrt3'],['tan 30°','sqrt3/3'],['sin 45°','sqrt2/2'],['cos 45°','sqrt2/2'],['sin 90°','1'],['cos 90°','0'],['tan 0°','0'],['sin 0°','0'],['cos 0°','1']]);
 return{q:`Write down the exact value of ${E[0]}.`,k:{t:'exact',s:E[1],vars:[]},w:['Use the exact values from the special triangles (or the table you learn)',`${E[0]} = ${D(E[1])}${E[0]=='tan 30°'?' (which is the same as 1/√3)':E[1]=='sqrt2/2'?' (which is the same as 1/√2)':''}`]}}],
['Volume of cones, spheres and pyramids',R=>{const t=R.i(0,2);
 if(t==0){const r=R.i(2,9),v=4/3*Math.PI*r**3;return{q:`Work out the volume of a sphere with radius ${r} cm. Give your answer to 1 decimal place. (Volume of a sphere = ${fr(4,3)}πr³)`,k:{t:'num',v:rd(v,1),dp:1,tol:.051,u:'cm³'},w:[`${fr(4,3)} × π × ${r}³ = ${N(rd(v,3))}…`,`≈ ${N(v,1)} cm³`]}}
 if(t==1){const r=R.i(2,8),h=R.i(4,15),v=Math.PI*r*r*h/3;return{q:`Work out the volume of a cone with radius ${r} cm and height ${h} cm, to 1 decimal place. (Volume of a cone = ${fr(1,3)}πr²h)`,k:{t:'num',v:rd(v,1),dp:1,tol:.051,u:'cm³'},w:[`${fr(1,3)} × π × ${r}² × ${h} = ${N(rd(v,3))}…`,`≈ ${N(v,1)} cm³`]}}
 const s=R.i(3,10),h=R.i(3,12);return{q:`A pyramid has a square base of side ${s} cm and a height of ${h} cm. Work out its volume. (Volume of a pyramid = ${fr(1,3)} × base area × height)`,k:{t:'num',v:rd(s*s*h/3,3),u:'cm³'},w:[`Base area = ${s}² = ${s*s} cm²`,`${fr(1,3)} × ${s*s} × ${h} = ${N(rd(s*s*h/3,3))} cm³`]}}],
['Column vectors',R=>{const a=[R.nz(-5,5),R.nz(-5,5)],b=[R.nz(-5,5),R.nz(-5,5)],k=R.i(2,3),s=R.s(),v=[k*a[0]+s*b[0],k*a[1]+s*b[1]];
 return{q:`<b>a</b> = ${cv(a[0],a[1])} and <b>b</b> = ${cv(b[0],b[1])}. Work out ${k}<b>a</b> ${s<0?'−':'+'} <b>b</b>. Write it as (x, y).`,k:{t:'coord',v},w:[`${k}<b>a</b> = ${cv(k*a[0],k*a[1])}`,`${cv(k*a[0],k*a[1])} ${s<0?'−':'+'} ${cv(b[0],b[1])} = ${cv(v[0],v[1])}`]}}],
];
I.s=[
['Mean from a frequency table',R=>{const x=[0,1,2,3,4],f=x.map(()=>R.i(1,12)),T=f.reduce((a,b)=>a+b,0),S=x.reduce((a,v,i)=>a+v*f[i],0),m=S/T,ex_=Number.isInteger(m*100);
 return{q:`The table shows the number of goals scored in some matches.${tbl([['Goals'].concat(x),['Frequency'].concat(f)])}Work out the mean number of goals${ex_?'':', to 2 decimal places'}.`,k:{t:'num',v:ex_?m:rd(m,2),dp:ex_?null:2,tol:ex_?null:.0051},w:[`Total goals = ${x.map((v,i)=>v+'×'+f[i]).join(' + ')} = ${S}`,`Total matches = ${T}`,`Mean = ${S} ÷ ${T} = ${N(rd(m,4))}${ex_?'':'… ≈ '+N(m,2)}`]}}],
['Estimated mean from grouped data',R=>{const w=R.p([10,5,20]),g=[0,1,2,3].map(i=>[i*w,(i+1)*w]),f=g.map(()=>R.i(2,15)),mid=g.map(a=>(a[0]+a[1])/2),T=f.reduce((a,b)=>a+b,0),S=mid.reduce((a,v,i)=>a+v*f[i],0),m=S/T;
 return{q:`The table shows the times, <i>t</i> minutes, some students took to finish a puzzle.${tbl([['Time (t)','Frequency']].concat(g.map((a,i)=>[`${a[0]} &lt; t ≤ ${a[1]}`,f[i]])),true)}Work out an estimate of the mean time, to 1 decimal place.`,k:{t:'num',v:rd(m,1),dp:1,tol:.051,u:'minutes'},w:[`Use the midpoints: ${mid.join(', ')}`,`Σ(midpoint × frequency) = ${mid.map((v,i)=>v+'×'+f[i]).join(' + ')} = ${N(S)}`,`Estimate = ${N(S)} ÷ ${T} = ${N(rd(m,3))}… ≈ ${N(m,1)}`]}}],
['Independent events (and)',R=>{if(R.f()<.5){const p=R.p([.2,.3,.4,.6,.7,.8,.25,.35]),q=R.p([.1,.2,.3,.5,.4,.6]);return{q:`The probability a bus is late is ${N(p)}. The probability a train is late is ${N(q)}. The events are independent. Work out the probability that both are late.`,k:{t:'prob',v:rd(p*q,4)},w:['For independent events, P(A and B) = P(A) × P(B)',`${N(p)} × ${N(q)} = ${N(rd(p*q,4))}`]}}
 const n=R.p([[1,6,'a six'],[1,2,'heads'],[1,4,'red on a fair 4-colour spinner']]);return{q:`A fair coin is flipped and a fair six-sided dice is rolled. Work out the probability of getting heads and a number greater than ${R.p([2,4])}.`.replace(/greater than (\d)/,(m,d)=>'greater than '+d),k:null,w:[]}}],
['At least one / either-or probability',R=>{if(R.f()<.5){const p=R.p([.1,.2,.3,.4]),n=R.p([2,3]);return{q:`The probability that a machine breaks down on any day is ${N(p)}, independently. Work out the probability that it breaks down on at least one of the next ${n} days.`,k:{t:'prob',v:rd(1-(1-p)**n,6)},w:[`P(no breakdown on a day) = ${N(1-p)}`,`P(none in ${n} days) = ${N(1-p)}<sup>${n}</sup> = ${N(rd((1-p)**n,6))}`,`P(at least one) = 1 − ${N(rd((1-p)**n,6))} = ${N(rd(1-(1-p)**n,6))}`]}}
 const a=R.p([.15,.2,.25,.3,.35]),b=R.p([.1,.2,.3,.4]);return{q:`A spinner can land on red, blue or green. P(red) = ${N(a)} and P(blue) = ${N(b)}. Work out the probability it lands on red or blue.`,k:{t:'prob',v:rd(a+b,4)},w:['The outcomes are mutually exclusive, so add',`${N(a)} + ${N(b)} = ${N(rd(a+b,4))}`]}}],
['Venn diagrams',R=>{const T=R.p([30,32,40,50,60]),both=R.i(3,10),A=both+R.i(4,15),B=both+R.i(3,12),nei=T-(A+B-both);if(nei<0)return I.s[4][1](R);const [x,y]=R.p([['football','tennis'],['French','Spanish'],['a cat','a dog']]);
 return{q:`In a group of ${T} people, ${A} like ${x}, ${B} like ${y} and ${both} like both. How many like neither?`,k:{t:'num',v:nei},w:[`Only ${x}: ${A} − ${both} = ${A-both}; only ${y}: ${B} − ${both} = ${B-both}`,`In at least one: ${A-both} + ${both} + ${B-both} = ${A+B-both}`,`Neither: ${T} − ${A+B-both} = ${nei}`]}}],
['Sample space diagrams',R=>{const t=R.i(0,2);if(t==0){const s=R.i(3,11),c=6-Math.abs(7-s);return{q:`Two fair six-sided dice are rolled and their scores are added. What is the probability of a total of ${s}?`,k:{t:'prob',n:c,d:36},w:['There are 6 × 6 = 36 equally likely outcomes',`Ways to make ${s}: ${c}`,`P = ${fr(c,36)}${gcd(c,36)>1?' = '+frs(c,36):''}`]}}
 if(t==1){return{q:'Two fair six-sided dice are rolled. What is the probability that both show the same number?',k:{t:'prob',n:1,d:6},w:['36 equally likely outcomes','Doubles: (1,1), (2,2), … (6,6) — 6 outcomes',`P = ${fr(6,36)} = ${fr(1,6)}`]}}
 const k=R.i(6,12);let c=0;for(let a=1;a<=6;a++)for(let b=1;b<=6;b++)if(a*b>=k)c++;return{q:`Two fair six-sided dice are rolled and their scores are multiplied. What is the probability the product is at least ${k}?`,k:{t:'prob',n:c,d:36},w:['Draw a 6 × 6 grid of products — 36 outcomes',`${c} products are ${k} or more`,`P = ${fr(c,36)}${gcd(c,36)>1?' = '+frs(c,36):''}`]}}],
['Interquartile range',R=>{const L=Array.from({length:11},()=>R.i(5,60)).sort((a,b)=>a-b),q1=L[2],q3=L[8];
 return{q:`Here are 11 numbers in order:<br>${L.join(', ')}<br>Work out the interquartile range.`,k:{t:'num',v:q3-q1},w:['For 11 values, the lower quartile is the 3rd value and the upper quartile is the 9th',`Lower quartile = ${q1}, upper quartile = ${q3}`,`IQR = ${q3} − ${q1} = ${q3-q1}`]}}],
['Median from a frequency table',R=>{const x=[1,2,3,4,5],f=x.map(()=>R.i(2,9)),T=f.reduce((a,b)=>a+b,0);if(T%2==0)return I.s[7][1](R);const pos=(T+1)/2;let c=0,m=0;for(let i=0;i<5;i++){c+=f[i];if(c>=pos){m=x[i];break}}
 return{q:`The table shows how many people live in some houses.${tbl([['People'].concat(x),['Frequency'].concat(f)])}Find the median.`,k:{t:'num',v:m},w:[`There are ${T} houses, so the median is the ${ord(pos)} value`,`Running totals: ${f.reduce((a,v)=>(a.push((a[a.length-1]||0)+v),a),[]).join(', ')}`,`The ${ord(pos)} value is in the group for ${m}`]}}],
['Relative frequency and expected results',R=>{const n=R.p([50,80,100,120,200]),k=R.i(Math.round(n*.2),Math.round(n*.6)),N2=n*R.p([2,3,4,5,10]);
 return{q:`A drawing pin is dropped ${n} times and lands point up ${k} times. Estimate how many times it will land point up if it is dropped ${N2} times.`,k:{t:'num',v:rd(k/n*N2,4)},w:[`Relative frequency = ${k} ÷ ${n} = ${N(rd(k/n,4))}`,`${N(rd(k/n,4))} × ${N2} = ${N(rd(k/n*N2,4))}`]}}],
['Capture–recapture',R=>{const M=R.p([20,30,40,50,60]),n=R.p([25,30,40,50,60]),m=R.p([2,3,4,5,6,8,10]);const P_=M*n/m;if(!Number.isInteger(P_)||m>Math.min(M,n))return I.s[9][1](R);
 return{q:`${M} fish in a lake are caught, tagged and released. Later, ${n} fish are caught and ${m} of these are tagged. Estimate the number of fish in the lake.`,k:{t:'num',v:P_},w:[`Assume the proportion tagged is the same: ${m} out of ${n} = ${M} out of N`,`N = ${M} × ${n} ÷ ${m} = ${N(P_)}`]}}],
['Types of correlation',R=>{const S=R.p([['the temperature and ice cream sales','positive'],['the age of a car and its value','negative'],['shoe size and test score','none'],['hours of revision and test mark','positive'],['outside temperature and heating bills','negative'],['height and house number','none']]);
 return{q:`What type of correlation would you expect between ${S[0]}? Type positive, negative or none.`,k:{t:'text',acc:S[1]=='none'?['none','no correlation','no']:[S[1]],no:S[1]=='positive'?['negative','none']:S[1]=='negative'?['positive','none']:['positive','negative'],show:S[1]=='none'?'No correlation':S[1][0].toUpperCase()+S[1].slice(1)},w:[S[1]=='positive'?'As one increases, the other tends to increase':S[1]=='negative'?'As one increases, the other tends to decrease':'There is no reason for one to affect the other']}}],
['Probability from ratios',R=>{let a=R.i(1,7),b=R.i(1,7);while(a==b)b=R.i(1,8);
 return{q:`A bag contains red and blue counters in the ratio ${a} : ${b}. A counter is taken at random. What is the probability that it is red?`,k:{t:'prob',n:a,d:a+b},w:[`Total parts: ${a} + ${b} = ${a+b}`,`P(red) = ${fr(a,a+b)}`]}}],
['Combined means',R=>{const n1=R.i(8,20),n2=R.i(8,20),m1=R.i(50,80),m2=R.i(50,80),T=n1*m1+n2*m2,m=T/(n1+n2);
 return{q:`Class A has ${n1} students with a mean score of ${m1}. Class B has ${n2} students with a mean score of ${m2}. Work out the mean score of all ${n1+n2} students${Number.isInteger(m*10)?'':', to 1 decimal place'}.`,k:{t:'num',v:Number.isInteger(m*10)?m:rd(m,1),dp:Number.isInteger(m*10)?null:1,tol:Number.isInteger(m*10)?null:.051},w:[`Total for A = ${n1} × ${m1} = ${n1*m1}; total for B = ${n2} × ${m2} = ${n2*m2}`,`Overall mean = ${T} ÷ ${n1+n2} = ${N(rd(m,3))}`]}}],
];
/* fix the dice-and-coin question */
I.s[2]=['Independent events (and)',R=>{if(R.f()<.5){const p=R.p([.2,.3,.4,.6,.7,.8,.25,.35]),q=R.p([.1,.2,.3,.5,.4,.6]);return{q:`The probability a bus is late is ${N(p)}. The probability a train is late is ${N(q)}. The events are independent. Work out the probability that both are late.`,k:{t:'prob',v:rd(p*q,4)},w:['For independent events, P(A and B) = P(A) × P(B)',`${N(p)} × ${N(q)} = ${N(rd(p*q,4))}`]}}
 const g=R.i(2,4),c=6-g;return{q:`A fair coin is flipped and a fair six-sided dice is rolled. Work out the probability of getting heads and a number greater than ${g}.`,k:{t:'prob',n:c,d:12},w:[`P(heads) = ${fr(1,2)}`,`P(greater than ${g}) = ${fr(c,6)}`,`${fr(1,2)} × ${fr(c,6)} = ${fr(c,12)}${gcd(c,12)>1?' = '+frs(c,12):''}`]}}];

/* =====================  HIGHER: grades 7–9  ===================== */
const H={};
const rec=(s,k)=>s.split('').map((c,i)=>i>=s.length-k?c+'\u0307':c).join('');   // dot over recurring digits
H.n=[
['Negative and fractional indices',R=>{const[b,r,p]=R.p([[8,3,2],[27,3,2],[16,4,3],[25,2,3],[4,2,3],[9,2,3],[64,3,2],[32,5,2],[125,3,2],[81,4,3]]),root=Math.round(b**(1/r)),v=root**p;
 if(R.f()<.5)return{q:`Work out ${b}<sup>−${p}/${r}</sup>. Give your answer as a fraction.`,k:{t:'frac',n:1,d:v,dec:true},w:[`The negative sign means take the reciprocal: ${fr(1,b+'<sup>'+p+'/'+r+'</sup>')}`,`${b}<sup>1/${r}</sup> = ${root}, then ${root}<sup>${p}</sup> = ${v}`,`Answer: ${fr(1,v)}`]};
 const[n,d]=R.p([[4,9],[9,16],[16,25],[1,4],[25,36],[8,27],[27,64],[1,8]]),r2=Math.round(Math.cbrt(n))**3==n&&Math.round(Math.cbrt(d))**3==d?3:2,rn=Math.round(n**(1/r2)),rd_=Math.round(d**(1/r2));
 return{q:`Work out (${fr(n,d)})<sup>−${r2==2?'3/2':'2/3'}</sup>. Give your answer as a fraction.`,k:{t:'frac',n:(rd_**(r2==2?3:2)),d:(rn**(r2==2?3:2)),dec:true},w:[`The negative power flips the fraction: (${fr(d,n)})<sup>${r2==2?'3/2':'2/3'}</sup>`,`Take the ${r2==2?'square':'cube'} root: ${fr(rd_,rn)}`,`Raise to the power ${r2==2?3:2}: ${fr(rd_**(r2==2?3:2),rn**(r2==2?3:2))}`]}}],
['Rationalising denominators',R=>{const r=R.p([2,3,5,6,7]),k=R.i(1,5)*r,g=gcd(k,r),S=(k/r==1?'':k/r)+'sqrt'+r;
 if(R.f()<.6)return{q:`Rationalise the denominator of ${fr(k,'√'+r)}. Simplify your answer.`,k:{t:'surd',s:S,rat:1},w:[`Multiply top and bottom by √${r}: ${fr(k+'√'+r,r)}`,`Simplify: ${D(S)}`]};
 let a=R.i(2,5),b=R.p([2,3,5,7]);while(b>=a*a)b=R.p([2,3]);const c=a*a-b,num=R.i(1,4)*c,m=num/c;   // num/(a+√b) = m(a−√b)
 const S2=`${m*a} - ${m==1?'':m}sqrt${b}`;return{q:`Rationalise the denominator of ${fr(num,a+' + √'+b)}. Simplify your answer.`,k:{t:'surd',s:S2,rat:1},w:[`Multiply top and bottom by ${a} − √${b}`,`Denominator: (${a} + √${b})(${a} − √${b}) = ${a*a} − ${b} = ${c}`,`${fr(num+'('+a+' − √'+b+')',c)} = ${D(S2)}`]}}],
['Expanding brackets with surds',R=>{const a=R.i(1,6),b=R.p([2,3,5,6,7]),t=R.i(0,1);
 if(t==0)return{q:`Expand and simplify (${a} + √${b})(${a} − √${b})`,k:{t:'num',v:a*a-b},w:[`Difference of two squares: ${a}² − (√${b})²`,`= ${a*a} − ${b} = ${N(a*a-b)}`]};
 const S=`${a*a+b} + ${2*a}sqrt${b}`;return{q:`Expand and simplify (${a} + √${b})². Give your answer in the form p + q√${b}.`,k:{t:'surd',s:S},w:[`(${a} + √${b})(${a} + √${b}) = ${a*a} + ${a}√${b} + ${a}√${b} + ${b}`,`= ${D(S)}`]}}],
['Recurring decimals to fractions',R=>{if(R.f()<.5){let ab=R.i(1,98);while(ab%11==0)ab=R.i(1,98);const s=String(ab).padStart(2,'0'),[n,d]=simp(ab,99);
  return{q:`Write 0.${rec(s,2)} as a fraction in its simplest form.`,k:{t:'frac',n,d},w:[`Let x = 0.${s}${s}${s}…`,`100x = ${s}.${s}${s}…`,`Subtract: 99x = ${ab}, so x = ${fr(ab,99)}${n!=ab?' = '+fr(n,d):''}`]}}
 const a=R.i(1,9),b=R.i(1,9);if(a==b)return H.n[3][1](R);const num=10*a+b-a,[n,d]=simp(num,90);
 return{q:`Write 0.${a}${rec(String(b),1)} as a fraction in its simplest form.`,k:{t:'frac',n,d},w:[`Let x = 0.${a}${b}${b}${b}…`,`100x = ${a}${b}.${b}${b}… and 10x = ${a}.${b}${b}…`,`Subtract: 90x = ${a}${b} − ${a} = ${num}, so x = ${fr(num,90)}${n!=num?' = '+fr(n,d):''}`]}}],
['Upper and lower bounds',R=>{const a=rd(R.i(50,99)/10,1),b=rd(R.i(11,49)/10,1),t=R.i(0,2),au=a+.05,al=a-.05,bu=b+.05,bl=b-.05;
 if(t==0)return{q:`a = ${a.toFixed(1)} and b = ${b.toFixed(1)}, both correct to 1 decimal place. Work out the upper bound of a − b.`,k:{t:'num',v:rd(au-bl,4)},w:['For the largest difference, use the upper bound of a and the lower bound of b',`${N(rd(au,2))} − ${N(rd(bl,2))} = ${N(rd(au-bl,4))}`]};
 if(t==1)return{q:`a = ${a.toFixed(1)} and b = ${b.toFixed(1)}, both correct to 1 decimal place. Work out the lower bound of a ÷ b. Give your answer to 3 decimal places.`,k:{t:'num',v:rd(al/bu,3),tol:.0011},w:['Smallest quotient: lower bound of a ÷ upper bound of b',`${N(rd(al,2))} ÷ ${N(rd(bu,2))} = ${N(rd(al/bu,5))}…`,`≈ ${N(al/bu,3)}`]};
 const l=R.i(5,15),w=R.i(3,9);return{q:`A rectangle measures ${l} cm by ${w} cm, both to the nearest centimetre. Work out the upper bound of its area.`,k:{t:'num',v:rd((l+.5)*(w+.5),4),u:'cm²'},w:[`Upper bounds: ${N(l+.5)} cm and ${N(w+.5)} cm`,`${N(l+.5)} × ${N(w+.5)} = ${N(rd((l+.5)*(w+.5),4))} cm²`]}}],
['Harder standard form',R=>{const a=R.p([1.2,2.4,3.6,4.8,6.3,7.2,8.1,5.6]),b=R.p([2,3,4,6,8,9,7]),x=R.i(-6,6),y=R.i(-6,6),v=a/b*10**(x-y);if(!Number.isInteger(rd(a/b*1000,6)))return H.n[5][1](R);
 return{q:`Work out (${N(a)} × 10<sup>${N(x)}</sup>) ÷ (${b} × 10<sup>${N(y)}</sup>). Give your answer in standard form.`,k:{t:'sf',v},w:[`${N(a)} ÷ ${b} = ${N(a/b)}`,`10<sup>${N(x)}</sup> ÷ 10<sup>${N(y)}</sup> = 10<sup>${N(x-y)}</sup>`,a/b<1?`${N(a/b)} × 10<sup>${N(x-y)}</sup> = ${N(a/b*10)} × 10<sup>${N(x-y-1)}</sup>`:`= ${N(a/b)} × 10<sup>${N(x-y)}</sup>`]}}],
['Adding and subtracting surds',R=>{const r=R.p([2,3,5]),a=R.i(2,5),b=R.i(2,5);if(a==b)return H.n[6][1](R);const s=R.f()<.6?1:-1,c=a+s*b;if(c<=0)return H.n[6][1](R);
 return{q:`Simplify √${a*a*r} ${s>0?'+':'−'} √${b*b*r}. Give your answer in the form k√${r}.`,k:{t:'surd',s:(c==1?'':c)+'sqrt'+r},w:[`√${a*a*r} = √${a*a} × √${r} = ${a}√${r}`,`√${b*b*r} = ${b}√${r}`,`${a}√${r} ${s>0?'+':'−'} ${b}√${r} = ${c==1?'':c}√${r}`]}}],
['Solving index equations',R=>{const t=R.i(0,2);
 if(t==0){const b=R.p([2,3,5]),e=R.i(2,b==2?6:4),neg=R.f()<.5;return{q:`Solve ${b}<sup>x</sup> = ${neg?fr(1,b**e):b**e}`,k:{t:'num',v:neg?-e:e},w:[`${b**e} = ${b}<sup>${e}</sup>`,neg?`${fr(1,b**e)} = ${b}<sup>−${e}</sup>, so x = −${e}`:`So x = ${e}`]}}
 if(t==1){const[a,b,B,p,q]=R.p([[9,27,3,2,3],[4,8,2,2,3],[8,4,2,3,2],[25,125,5,2,3],[16,8,2,4,3],[27,9,3,3,2],[8,16,2,3,4]]),[n,d]=simp(q,p);return{q:`Solve ${a}<sup>x</sup> = ${b}`,k:{t:'frac',n,d,dec:true},w:[`${a} = ${B}<sup>${p}</sup> and ${b} = ${B}<sup>${q}</sup>`,`So ${B}<sup>${p}x</sup> = ${B}<sup>${q}</sup>, giving ${p}x = ${q}`,`x = ${fr(n,d)}${d>1?' = '+N(n/d):''}`]}}
 const b=R.p([2,3]),p=R.i(1,3),q=R.i(1,3);return{q:`Solve ${b}<sup>${p}x</sup> × ${b}<sup>${q}</sup> = ${b**(p*2+q)}`,k:{t:'num',v:2},w:[`${b**(p*2+q)} = ${b}<sup>${p*2+q}</sup>`,`So ${p}x + ${q} = ${p*2+q}`,'x = 2']}}],
['Counting strategies',R=>{const t=R.i(0,2);
 if(t==0){const n=R.i(4,5),r=R.i(3,4);const v=Array.from({length:r},(_,i)=>10-i).reduce((a,b)=>a*b,1);return{q:`A ${r}-digit code uses the digits 0 to 9. No digit can be used more than once. How many codes are possible?`,k:{t:'num',v},w:[`${Array.from({length:r},(_,i)=>10-i).join(' × ')}`,`= ${N(v)}`]}}
 if(t==1)return{q:'How many three-digit numbers (100 to 999) are odd?',k:{t:'num',v:450},w:['First digit: 9 choices (1–9); second: 10; third: 5 (1, 3, 5, 7, 9)','9 × 10 × 5 = 450']};
 const n=R.i(5,9);return{q:`${n} teams each play every other team once. How many matches are played?`,k:{t:'num',v:n*(n-1)/2},w:[`Each team plays ${n-1} others: ${n} × ${n-1} = ${n*(n-1)}`,`Each match is counted twice: ${n*(n-1)} ÷ 2 = ${n*(n-1)/2}`]}}],
['Surds in exact calculations',R=>{const a=R.i(1,6),b=R.i(2,7),hyp2=a*a+b*b;let k=1,r=hyp2;for(let i=2;i*i<=r;i++)while(r%(i*i)==0){r/=i*i;k*=i}
 if(r==1)return H.n[9][1](R);const S=(k==1?'':k)+'sqrt'+r;
 return{q:`A right-angled triangle has shorter sides ${a} cm and ${b} cm. Find the exact length of the hypotenuse, as a simplified surd.`,k:{t:'surd',s:S,u:'cm'},w:[`h² = ${a}² + ${b}² = ${hyp2}`,`h = √${hyp2}`].concat(k>1?[`√${hyp2} = √${k*k} × √${r} = ${D(S)}`]:[])}}],
];
H.a=[
['Factorising harder quadratics',R=>{const a=R.p([2,3,5]),p=R.nz(-7,7),q=R.nz(-7,7);if(gcd(a,p)!=1)return H.a[0][1](R);
 const S=`(${a}x ${p<0?'-':'+'} ${Math.abs(p)})(x ${q<0?'-':'+'} ${Math.abs(q)})`;
 return{q:`Factorise ${D(quad(a,a*q+p,p*q))}`,k:{t:'expr',s:S,br:1},w:[`Multiply a × c: ${a} × ${br(p*q)} = ${a*p*q}. Find two numbers that multiply to this and add to ${N(a*q+p)}: ${N(a*q)} and ${N(p)}`,`Split the middle term: ${D(ex([[a,'x^2'],[a*q,'x'],[p,'x'],[p*q,'']]))}`,`Factorise in pairs: ${D(S)}`]}}],
['The quadratic formula',R=>{let a,b,c,dsc;do{a=R.p([1,1,2,3]);b=R.nz(-9,9);c=R.nz(-9,9);dsc=b*b-4*a*c}while(dsc<=0||Number.isInteger(Math.sqrt(dsc)));
 const x1=(-b+Math.sqrt(dsc))/(2*a),x2=(-b-Math.sqrt(dsc))/(2*a);
 return{q:`Solve ${D(quad(a,b,c))} = 0. Give your answers to 2 decimal places.`,k:{t:'set',v:[rd(x1,2),rd(x2,2)],tol:.0101},w:[`x = (−b ± √(b² − 4ac)) ÷ 2a with a = ${a}, b = ${N(b)}, c = ${N(c)}`,`b² − 4ac = ${b*b} − ${br(4*a*c)} = ${dsc}`,`x = (${N(-b)} ± √${dsc}) ÷ ${2*a}`,`x = ${N(x1,2)} or x = ${N(x2,2)}`]}}],
['Completing the square',R=>{const h=R.nz(-6,6),k=R.nz(-15,15),S=`(x ${h<0?'-':'+'} ${Math.abs(h)})^2 ${k<0?'-':'+'} ${Math.abs(k)}`;
 return{q:`Write ${D(quad(1,2*h,h*h+k))} in the form (x + a)² + b.`,k:{t:'expr',s:S,br:1,vars:['x']},w:[`Halve the x coefficient: ${N(2*h)} ÷ 2 = ${N(h)}, so start with (x ${h<0?'−':'+'} ${Math.abs(h)})²`,`(x ${h<0?'−':'+'} ${Math.abs(h)})² = ${D(quad(1,2*h,h*h))}, so adjust the constant: ${N(h*h+k)} − ${h*h} = ${N(k)}`,`Answer: ${D(S)}`]}}],
['Turning points',R=>{const h=R.nz(-6,6),k=R.nz(-12,12);
 return{q:`Find the coordinates of the turning point of y = ${D(quad(1,-2*h,h*h+k))}.`,k:{t:'coord',v:[h,k]},w:[`Complete the square: y = (x ${h<0?'+':'−'} ${Math.abs(h)})² ${k<0?'−':'+'} ${Math.abs(k)}`,`The minimum is when the bracket is 0: x = ${N(h)}, y = ${N(k)}`,`Turning point (${N(h)}, ${N(k)})`]}}],
['Simplifying algebraic fractions',R=>{const p=R.nz(-6,6),q=R.nz(-6,6),r=R.nz(-6,6);if(p==q||p==r||q==r)return H.a[4][1](R);
 const S=`(x ${q<0?'-':'+'} ${Math.abs(q)})/(x ${r<0?'-':'+'} ${Math.abs(r)})`;
 return{q:`Simplify fully ${fr(D(quad(1,p+q,p*q)),D(quad(1,p+r,p*r)))}`,k:{t:'expr',s:S,noSq:1},w:[`Factorise the top: (x ${p<0?'−':'+'} ${Math.abs(p)})(x ${q<0?'−':'+'} ${Math.abs(q)})`,`Factorise the bottom: (x ${p<0?'−':'+'} ${Math.abs(p)})(x ${r<0?'−':'+'} ${Math.abs(r)})`,`Cancel (x ${p<0?'−':'+'} ${Math.abs(p)}): ${fr(D(lin(1,q)),D(lin(1,r)))}`]}}],
['Adding algebraic fractions',R=>{const a=R.i(1,5),b=R.i(1,5),p=R.nz(-5,5),q=R.nz(-5,5);if(p==q)return H.a[5][1](R);
 const nx=a+b,nc=a*q+b*p,S=`(${lin(nx,nc)})/((x ${p<0?'-':'+'} ${Math.abs(p)})(x ${q<0?'-':'+'} ${Math.abs(q)}))`;
 return{q:`Write ${fr(a,D(lin(1,p)))} + ${fr(b,D(lin(1,q)))} as a single fraction.`,k:{t:'expr',s:S,one:1},w:[`Common denominator: (x ${p<0?'−':'+'} ${Math.abs(p)})(x ${q<0?'−':'+'} ${Math.abs(q)})`,`Numerator: ${a}(x ${q<0?'−':'+'} ${Math.abs(q)}) + ${b}(x ${p<0?'−':'+'} ${Math.abs(p)}) = ${D(lin(nx,nc))}`,`Answer: ${fr(D(lin(nx,nc)),D(`(x ${p<0?'-':'+'} ${Math.abs(p)})(x ${q<0?'-':'+'} ${Math.abs(q)})`))}`]}}],
['nth term of a quadratic sequence',R=>{const a=R.p([1,2,3,-1]),b=R.i(-5,5),c=R.i(-6,8),T=[1,2,3,4,5].map(n=>a*n*n+b*n+c),S=quad(a,b,c,'n');
 const d1=T.slice(1).map((v,i)=>v-T[i]);
 return{q:`Find the nth term of the quadratic sequence ${T.map(x=>N(x)).join(', ')}, …`,k:{t:'expr',s:S,vars:['n']},w:[`First differences: ${d1.map(x=>N(x)).join(', ')}; second difference: ${2*a}`,`Half the second difference gives ${D(ex([[a,'n^2']]))}`,`Subtract ${D(ex([[a,'n^2']]))} from each term: ${[1,2,3].map(n=>N(b*n+c)).join(', ')} — this is ${D(lin(b,c,'n'))}`,`nth term = ${D(S)}`]}}],
['Composite functions',R=>{const a=R.nz(-4,5),b=R.nz(-6,6),c=R.i(1,3),t=R.i(0,1);
 if(t==0){const x=R.i(-3,4),gx=x*x+c,v=a*gx+b;return{q:`f(x) = ${D(lin(a,b))} and g(x) = x² + ${c}. Work out fg(${N(x)}).`,k:{t:'num',v},w:[`Work out g first: g(${N(x)}) = ${br(x)}² + ${c} = ${gx}`,`Then f(${gx}) = ${a} × ${gx} ${sgn(b)} = ${N(v)}`]}}
 const S=`${a==1?'':a==-1?'-':a}(x^2 + ${c})${b<0?' - ':' + '}${Math.abs(b)}`;const S2=quad(a,0,a*c+b);
 return{q:`f(x) = ${D(lin(a,b))} and g(x) = x² + ${c}. Find fg(x). Simplify your answer.`,k:{t:'expr',s:S2,noBr:1,vars:['x']},w:[`fg(x) = f(g(x)) = f(x² + ${c})`,`= ${D(S)}`,`= ${D(S2)}`]}}],
['Inverse functions',R=>{const a=R.i(2,7),b=R.nz(-9,9),d=R.p([1,1,2,3,4]);const fx=d==1?lin(a,b):`(${lin(a,b)})/${d}`,S=d==1?`(x ${b<0?'+':'-'} ${Math.abs(b)})/${a}`:`(${d}x ${b<0?'+':'-'} ${Math.abs(b)})/${a}`;
 return{q:`f(x) = ${d==1?D(fx):fr(D(lin(a,b)),d)}. Find f<sup>−1</sup>(x).`,k:{t:'expr',s:S,vars:['x']},w:[`Write y = ${d==1?D(fx):fr(D(lin(a,b)),d)} and swap x and y: x = ${d==1?D(lin(a,b,'y')):fr(D(lin(a,b,'y')),d)}`,d==1?`Rearrange: ${a}y = x ${b<0?'+':'−'} ${Math.abs(b)}`:`Multiply by ${d}: ${d}x = ${D(lin(a,b,'y'))}, so ${a}y = ${d}x ${b<0?'+':'−'} ${Math.abs(b)}`,`f<sup>−1</sup>(x) = ${D(S)}`]}}],
['Linear and quadratic simultaneous equations',R=>{const P=R.p([[5,[3,4]],[5,[4,3]],[13,[5,12]],[10,[6,8]],[5,[0,5]],[10,[8,6]]]),r=P[0];
 // y = x + c through two lattice points on the circle
 let pts=[];for(let x=-r;x<=r;x++){const y2=r*r-x*x,y=Math.round(Math.sqrt(y2));if(y*y==y2){pts.push([x,y]);if(y)pts.push([x,-y])}}
 let pr;for(let k=0;k<80&&!pr;k++){const A=R.p(pts),B=R.p(pts);if(A[0]!=B[0]&&(B[1]-A[1])%(B[0]-A[0])==0){const m=(B[1]-A[1])/(B[0]-A[0]);if(Math.abs(m)<=3&&m!=0){const c=A[1]-m*A[0];const on=pts.filter(p=>p[1]==m*p[0]+c);if(on.length==2)pr=[m,c,on]}}}
 if(!pr)return H.a[9][1](R);const[m,c,on]=pr;
 return{q:`Solve the simultaneous equations<br>x² + y² = ${r*r}<br>y = ${D(lin(m,c))}<br>Give your answers as coordinates.`,k:{t:'coord',vs:on},w:[`Substitute: x² + (${D(lin(m,c))})² = ${r*r}`,`Expand and simplify: ${D(quad(1+m*m,2*m*c,c*c-r*r))} = 0`,`Solve to get x = ${N(on[0][0])} or x = ${N(on[1][0])}`,`Substitute back: (${N(on[0][0])}, ${N(on[0][1])}) and (${N(on[1][0])}, ${N(on[1][1])})`]}}],
['Equation of a perpendicular line',R=>{const m=R.p([2,-2,4,-4,.5,-.5,1,-1,.25]),x=R.i(-4,6)*(Math.abs(m)<1?1:Math.abs(m)),y=R.i(-6,8),pm=-1/m,c=y-pm*x;if(!Number.isInteger(c*2))return H.a[10][1](R);
 const S=`y = ${ex([[pm,'x'],[c,'']])}`;
 return{q:`Find the equation of the line perpendicular to y = ${D(ex([[m,'x'],[R.nz(-5,5),'']]))} that passes through (${N(x)}, ${N(y)}).`,k:{t:'expr',s:S,vars:['x']},w:[`Perpendicular gradient = −1 ÷ ${N(m)} = ${N(pm)}`,`${N(y)} = ${N(pm)} × ${br(x)} + c, so c = ${N(c)}`,D(S)]}}],
['Iteration',R=>{const[F_,x0,lbl,step]=R.p([[x=>Math.cbrt(5-x),1.5,'∛(5 − x<sub>n</sub>)'],[x=>Math.cbrt(10-2*x),2,'∛(10 − 2x<sub>n</sub>)'],[x=>Math.sqrt(3*x+4)-1,2,'√(3x<sub>n</sub> + 4) − 1'],[x=>2+1/x,2,'2 + 1/x<sub>n</sub>'],[x=>Math.cbrt(x+7),2,'∛(x<sub>n</sub> + 7)']]);
 let x=x0;const L=[];for(let i=0;i<3;i++){x=F_(x);L.push(x)}
 return{q:`Use the iteration formula x<sub>n+1</sub> = ${lbl} with x<sub>0</sub> = ${x0} to find x<sub>3</sub>. Give your answer to 4 decimal places.`,k:{t:'num',v:rd(L[2],4),tol:.00011},w:L.map((v,i)=>`x<sub>${i+1}</sub> = ${N(rd(v,6))}…`).concat([`x<sub>3</sub> ≈ ${N(L[2],4)}`])}}],
['Quadratic inequalities',R=>{let p=R.i(-7,4),q=R.i(-3,8);if(q<=p)q=p+R.i(1,6);const inside=R.f()<.5,strict=R.f()<.6,op=inside?(strict?'<':'≤'):(strict?'>':'≥'),pl=strict?'':'=';
 const S=inside?`${p} <${pl} x <${pl} ${q}`:`x <${pl} ${p} or x >${pl} ${q}`;
 return{q:`Solve ${D(quad(1,-(p+q),p*q))} ${op=='<'?'&lt;':op} 0`,k:{t:'ineq',s:S},w:[`Factorise: (x ${p<0?'+':'−'} ${Math.abs(p)})(x ${q<0?'+':'−'} ${Math.abs(q)}) ${op=='<'?'&lt;':op} 0`,`Critical values: x = ${N(p)} and x = ${N(q)}`,`The graph is a ∪ shape, so it is ${inside?'below':'above'} the x-axis ${inside?'between':'outside'} the roots`,ID(S)]}}],
['Tangents to circles',R=>{const[r,pt]=R.p([[5,[3,4]],[5,[4,-3]],[5,[-3,4]],[10,[6,8]],[13,[5,12]],[13,[-12,5]],[5,[-4,-3]],[10,[-8,6]]]),[x,y]=pt,[n,d]=simp(-x,y);
 return{q:`The point (${N(x)}, ${N(y)}) lies on the circle x² + y² = ${r*r}. Find the gradient of the tangent to the circle at this point.`,k:{t:'frac',n,d,dec:true},w:[`Gradient of the radius = ${N(y)} ÷ ${N(x)} = ${frs(y,x)}`,'The tangent is perpendicular to the radius',`Tangent gradient = ${d==1?N(n):fr(n,d)}`]}}],
['Expanding triple brackets',R=>{const a=R.nz(-5,5),b=R.nz(-5,5),c=R.nz(-4,4),S=ex([[1,'x^3'],[a+b+c,'x^2'],[a*b+a*c+b*c,'x'],[a*b*c,'']]);
 return{q:`Expand and simplify (x ${a<0?'−':'+'} ${Math.abs(a)})(x ${b<0?'−':'+'} ${Math.abs(b)})(x ${c<0?'−':'+'} ${Math.abs(c)})`,k:{t:'expr',s:S,noBr:1,maxT:4},w:[`Expand the first two: ${D(quad(1,a+b,a*b))}`,`Multiply by (x ${c<0?'−':'+'} ${Math.abs(c)}) and collect like terms`,`= ${D(S)}`]}}],
['Rearranging harder formulae',R=>{const F_=R.p([
  ['ax + b = cx + d','x','(d - b)/(a - c)',['Collect x terms on one side: ax − cx = d − b','Factorise: x(a − c) = d − b','x = (d − b) ÷ (a − c)'],['a','b','c','d']],
  ['y = (x + a)/(x - b)','x','(a + by)/(y - 1)',['Multiply up: y(x − b) = x + a','yx − by = x + a, so yx − x = a + by','x(y − 1) = a + by, so x = (a + by) ÷ (y − 1)'],['a','b','y']],
  ['T = 2sqrt(L/g)','L','gT^2/4',['Divide by 2: T ÷ 2 = √(L ÷ g)','Square: T² ÷ 4 = L ÷ g','L = gT² ÷ 4'],['g','T']],
  ['p = (3q + r)/q','q','r/(p - 3)',['Multiply by q: pq = 3q + r','pq − 3q = r, so q(p − 3) = r','q = r ÷ (p − 3)'],['p','r']]]);
 return{q:`Make <i>${F_[1]}</i> the subject of ${D(F_[0])}`,k:{t:'expr',s:F_[2],vars:F_[4]},w:F_[3]}}],
];
H.r=[
['Proportion to a square or cube',R=>{const k=R.p([2,3,4,5,.5,1.5]),pw=R.p([2,3]),x1=R.i(2,5),x2=R.i(2,7);if(x1==x2)return H.r[0][1](R);const y1=k*x1**pw,y2=k*x2**pw;
 return{q:`<i>y</i> is directly proportional to the ${pw==2?'square':'cube'} of <i>x</i>. When x = ${x1}, y = ${N(y1)}. Find y when x = ${x2}.`,k:{t:'num',v:rd(y2,4)},w:[`y = kx${pw==2?'²':'³'}`,`${N(y1)} = k × ${x1}${pw==2?'²':'³'}, so k = ${N(k)}`,`y = ${N(k)} × ${x2}${pw==2?'²':'³'} = ${N(rd(y2,4))}`]}}],
['Inverse proportion to a square',R=>{const d1=R.i(2,6),d2=R.p([d1*2,d1*3,d1/2]),Fv=R.p([20,36,45,60,80,90,100,180]),k=Fv*d1*d1,v=k/(d2*d2);if(!Number.isInteger(d2))return H.r[1][1](R);
 return{q:`<i>F</i> is inversely proportional to the square of <i>d</i>. When d = ${d1}, F = ${Fv}. Find F when d = ${d2}.`,k:{t:'num',v:rd(v,4)},w:[`F = k ÷ d²`,`${Fv} = k ÷ ${d1}², so k = ${N(k)}`,`F = ${N(k)} ÷ ${d2}² = ${N(rd(v,4))}`]}}],
['Reverse compound percentages',R=>{const P0=R.p([2000,2500,4000,5000,8000,1200]),r=R.p([2,3,4,5]),y=R.i(2,4),V=rd(P0*(1+r/100)**y,2);
 return{q:`An investment earns ${r}% compound interest per year. After ${y} years it is worth ${money(V)}. Work out the original amount invested, to the nearest pound.`,k:{t:'num',v:P0,tol:.6,pre:'£'},w:[`Multiplier after ${y} years: ${N(1+r/100)}<sup>${y}</sup>`,`Original = ${money(V)} ÷ ${N(1+r/100)}<sup>${y}</sup> = ${N(rd(V/(1+r/100)**y,2))}`,`≈ £${N(P0)}`]}}],
['Finding a growth rate',R=>{const P0=R.p([2000,5000,1000,4000,800]),r=R.p([5,10,20,4,8,15]),V=rd(P0*(1+r/100)**2,2);
 return{q:`A population grows from ${N(P0)} to ${N(V)} in 2 years. It grows by the same percentage each year. Work out this percentage.`,k:{t:'num',v:r,tol:.01,u:'%'},w:[`Multiplier over 2 years = ${N(V)} ÷ ${N(P0)} = ${N(rd(V/P0,6))}`,`Yearly multiplier = √${N(rd(V/P0,6))} = ${N(1+r/100)}`,`Percentage = ${r}%`]}}],
['Compound growth: how many years?',R=>{const P0=R.p([1000,2000,3000,5000]),r=R.p([3,4,5,6,8]),T=P0*R.p([1.25,1.4,1.5,1.3]);let n=0,v=P0;while(v<=T){v*=1+r/100;n++}
 return{q:`£${N(P0)} is invested at ${r}% compound interest per year. After how many whole years will it first be worth more than £${N(T)}?`,k:{t:'num',v:n,u:'years'},w:[`Multiply by ${N(1+r/100)} each year`,`After ${n-1} years: ${money(rd(P0*(1+r/100)**(n-1),2))} (not enough)`,`After ${n} years: ${money(rd(P0*(1+r/100)**n,2))}, so ${n} years`]}}],
['Converting volume units',R=>{const t=R.p([['m³','cm³',1e6],['cm³','mm³',1000],['litres','cm³',1000]]),x=R.p([2.5,0.4,1.2,3.75,0.08,0.6]),big=R.f()<.6;
 return big?{q:`Convert ${N(x)} ${t[0]} to ${t[1]}.`,k:{t:'num',v:rd(x*t[2],4),u:t[1]},w:[t[0]=='litres'?'1 litre = 1000 cm³':`1 ${t[0]} = ${Math.round(Math.cbrt(t[2]))}³ = ${N(t[2])} ${t[1]}`,`${N(x)} × ${N(t[2])} = ${N(rd(x*t[2],4))} ${t[1]}`]}
 :{q:`Convert ${N(rd(x*t[2],4))} ${t[1]} to ${t[0]}.`,k:{t:'num',v:x,u:t[0]},w:[t[0]=='litres'?'1 litre = 1000 cm³':`1 ${t[0]} = ${N(t[2])} ${t[1]}`,`${N(rd(x*t[2],4))} ÷ ${N(t[2])} = ${N(x)} ${t[0]}`]}}],
['Ratio with algebra',R=>{const a=R.i(1,4),b=R.i(a+1,7),x=R.i(2,12);
 const m=R.i(2,6),A=a*m,B=b*m;const c1=A-x,c2=B-2*x;if(c2==0||c1==0)return H.r[6][1](R);
 return{q:`(x ${c1<0?'−':'+'} ${Math.abs(c1)}) : (2x ${c2<0?'−':'+'} ${Math.abs(c2)}) = ${a} : ${b}. Find the value of x.`,k:{t:'num',v:x},w:[`${b}(x ${c1<0?'−':'+'} ${Math.abs(c1)}) = ${a}(2x ${c2<0?'−':'+'} ${Math.abs(c2)})`,`${D(lin(b,b*c1))} = ${D(lin(2*a,a*c2))}`,`${D(ex([[b-2*a,'x']]))} = ${N(a*c2-b*c1)}, so x = ${x}`]}}],
['Average speed over a journey',R=>{const s1=R.p([30,40,60,50]),s2=R.p([20,60,40,75,30]),d1=R.p([30,60,120,15]),d2=R.p([30,60,90,20]);const t=d1/s1+d2/s2,v=(d1+d2)/t;
 return{q:`A car travels ${d1} km at ${s1} km/h, then ${d2} km at ${s2} km/h. Work out its average speed for the whole journey${Number.isInteger(v*10)?'':', to 1 decimal place'}.`,k:{t:'num',v:Number.isInteger(v*10)?v:rd(v,1),tol:.051,u:'km/h'},w:[`Time for part 1: ${d1} ÷ ${s1} = ${N(rd(d1/s1,4))} h; part 2: ${d2} ÷ ${s2} = ${N(rd(d2/s2,4))} h`,`Total distance ${d1+d2} km, total time ${N(rd(t,4))} h`,`Average speed = ${d1+d2} ÷ ${N(rd(t,4))} = ${N(rd(v,3))} km/h`]}}],
['Proportion with roots',R=>{const k=R.p([2,3,4,5,6]),x1=R.p([4,9,16,25,36]),y1=k*Math.sqrt(x1),x2=R.p([49,64,81,100,144]),v=k*Math.sqrt(x2),ask=R.f()<.5;
 return ask?{q:`<i>y</i> is directly proportional to the square root of <i>x</i>. When x = ${x1}, y = ${y1}. Find y when x = ${x2}.`,k:{t:'num',v},w:['y = k√x',`${y1} = k × √${x1} = k × ${Math.sqrt(x1)}, so k = ${k}`,`y = ${k} × √${x2} = ${v}`]}
 :{q:`<i>y</i> is directly proportional to the square root of <i>x</i>. When x = ${x1}, y = ${y1}. Find x when y = ${v}.`,k:{t:'num',v:x2},w:['y = k√x',`k = ${y1} ÷ ${Math.sqrt(x1)} = ${k}`,`${v} = ${k}√x, so √x = ${v/k} and x = ${x2}`]}}],
['Mixing densities',R=>{const v1=R.p([10,20,30,40]),v2=R.p([10,20,30,50]),d1=R.p([8,9,10.5,11]),d2=R.p([2.5,5,6,7]),m=v1*d1+v2*d2,dn=m/(v1+v2);
 return{q:`${v1} cm³ of metal A (density ${N(d1)} g/cm³) is mixed with ${v2} cm³ of metal B (density ${N(d2)} g/cm³). Work out the density of the alloy${Number.isInteger(dn*100)?'':', to 2 decimal places'}.`,k:{t:'num',v:rd(dn,2),tol:.0051,u:'g/cm³'},w:[`Mass of A = ${v1} × ${N(d1)} = ${N(v1*d1)} g; mass of B = ${v2} × ${N(d2)} = ${N(v2*d2)} g`,`Total mass ${N(m)} g, total volume ${v1+v2} cm³`,`Density = ${N(m)} ÷ ${v1+v2} = ${N(rd(dn,4))} g/cm³`]}}],
['Successive percentage changes',R=>{const a=R.p([10,20,25,30,40,50]),b=R.p([10,20,25,30,40]),m=(1+a/100)*(1-b/100),ch=rd((m-1)*100,4);
 return{q:`A price increases by ${a}% and then decreases by ${b}%. Work out the overall percentage change. (Use a negative number for a decrease.)`,k:{t:'num',v:ch,u:'%'},w:[`Multipliers: ${N(1+a/100)} and ${N(1-b/100)}`,`Overall multiplier = ${N(1+a/100)} × ${N(1-b/100)} = ${N(rd(m,4))}`,`${ch>=0?'Increase':'Decrease'} of ${N(Math.abs(ch))}%`]}}],
['Three-part ratios',R=>{let a=R.i(1,5),b=R.i(2,6),c=R.i(2,6),d=R.i(1,7);while(gcd(a,b)>1)b++;while(gcd(c,d)>1)d++;const L=lcm(b,c),A=a*L/b,C=d*L/c,g=[A,L,C].reduce(gcd);
 return{q:`a : b = ${a} : ${b} and b : c = ${c} : ${d}. Write a : b : c in its simplest form.`,k:{t:'ratio',r:[A/g,L/g,C/g]},w:[`Make b the same: b = ${L}`,`a : b = ${A} : ${L} and b : c = ${L} : ${C}`,`a : b : c = ${A/g} : ${L/g} : ${C/g}`]}}],
];
const GEN={pts:[[25,150],[235,150],[95,30]]};
H.g=[
['The sine rule: finding a side',R=>{const A=R.i(30,75),B=R.i(35,80),a=R.i(6,15),b=a*Math.sin(B*deg)/Math.sin(A*deg);
 return{q:tri({...GEN,v:['A','B','C'],a:[A+'°',B+'°',''],s:[a+' cm','x','']})+`Work out the length x. Give your answer to 1 decimal place.`,k:{t:'num',v:rd(b,1),dp:1,tol:.051,u:'cm'},w:['Sine rule: a ÷ sin A = b ÷ sin B',`x = ${a} × sin ${B}° ÷ sin ${A}°`,`= ${N(rd(b,3))}… ≈ ${N(b,1)} cm`]}}],
['The sine rule: finding an angle',R=>{const A=R.i(40,80),a=R.i(9,16),b=R.i(5,a-1),B=Math.asin(b*Math.sin(A*deg)/a)/deg;
 return{q:tri({...GEN,v:['A','B','C'],a:[A+'°','x',''],s:[a+' cm',b+' cm','']})+`Angle x is acute. Work out x to 1 decimal place.`,k:{t:'num',v:rd(B,1),dp:1,tol:.051,u:'°'},w:['Sine rule: sin B ÷ b = sin A ÷ a',`sin x = ${b} × sin ${A}° ÷ ${a} = ${N(rd(Math.sin(B*deg),4))}…`,`x = ${N(rd(B,3))}… ≈ ${N(B,1)}°`]}}],
['The cosine rule: finding a side',R=>{const b=R.i(5,14),c=R.i(5,14),A=R.i(35,130),a=Math.sqrt(b*b+c*c-2*b*c*Math.cos(A*deg));
 return{q:tri({...GEN,v:['A','B','C'],a:[A+'°','',''],s:['x',b+' cm',c+' cm']})+`Work out x to 1 decimal place.`,k:{t:'num',v:rd(a,1),dp:1,tol:.051,u:'cm'},w:['Cosine rule: a² = b² + c² − 2bc cos A',`x² = ${b}² + ${c}² − 2 × ${b} × ${c} × cos ${A}° = ${N(rd(a*a,3))}…`,`x = ${N(rd(a,3))}… ≈ ${N(a,1)} cm`]}}],
['The cosine rule: finding an angle',R=>{const a=R.i(5,12),b=R.i(5,12),c=R.i(Math.abs(a-b)+2,a+b-2),C=Math.acos((a*a+b*b-c*c)/(2*a*b))/deg;
 return{q:`A triangle has sides ${a} cm, ${b} cm and ${c} cm. Work out the angle opposite the ${c} cm side, to 1 decimal place.`,k:{t:'num',v:rd(C,1),dp:1,tol:.051,u:'°'},w:['cos C = (a² + b² − c²) ÷ 2ab',`cos C = (${a*a} + ${b*b} − ${c*c}) ÷ ${2*a*b} = ${N(rd((a*a+b*b-c*c)/(2*a*b),4))}…`,`C = ${N(rd(C,3))}… ≈ ${N(C,1)}°`]}}],
['Area of a triangle using ½ab sin C',R=>{const a=R.i(4,15),b=R.i(4,15),C=R.i(25,150),A=a*b*Math.sin(C*deg)/2;
 return{q:`Two sides of a triangle are ${a} cm and ${b} cm, and the angle between them is ${C}°. Work out the area of the triangle to 1 decimal place.`,k:{t:'num',v:rd(A,1),dp:1,tol:.051,u:'cm²'},w:['Area = ½ab sin C',`½ × ${a} × ${b} × sin ${C}° = ${N(rd(A,3))}…`,`≈ ${N(A,1)} cm²`]}}],
['Pythagoras in 3D',R=>{const a=R.i(3,12),b=R.i(3,10),c=R.i(2,9),d=Math.sqrt(a*a+b*b+c*c);
 return{q:`A cuboid measures ${a} cm by ${b} cm by ${c} cm. Work out the length of the diagonal from one corner to the opposite corner, to 1 decimal place.`,k:{t:'num',v:rd(d,1),dp:1,tol:.051,u:'cm'},w:['d² = a² + b² + c²',`d² = ${a*a} + ${b*b} + ${c*c} = ${a*a+b*b+c*c}`,`d = √${a*a+b*b+c*c} = ${N(rd(d,3))}… ≈ ${N(d,1)} cm`]}}],
['Trigonometry in 3D',R=>{const a=R.i(4,12),b=R.i(3,10),c=R.i(3,10),base=Math.sqrt(a*a+b*b),th=Math.atan(c/base)/deg;
 return{q:`A cuboid has a base ${a} cm by ${b} cm and a height of ${c} cm. Work out the angle between the space diagonal and the base, to 1 decimal place.`,k:{t:'num',v:rd(th,1),dp:1,tol:.051,u:'°'},w:[`Diagonal of the base = √(${a}² + ${b}²) = ${N(rd(base,4))}…`,`tan θ = ${c} ÷ ${N(rd(base,4))}…`,`θ = ${N(rd(th,3))}… ≈ ${N(th,1)}°`]}}],
['Circle theorems',R=>{const t=R.i(0,4),a=R.i(25,80);
 if(t==0)return{q:`Points A, B and C lie on a circle with centre O. Angle AOB at the centre is ${2*a}°. Work out angle ACB at the circumference.`,k:{t:'num',v:a,u:'°'},w:['The angle at the centre is twice the angle at the circumference',`${2*a} ÷ 2 = ${a}°`]};
 if(t==1){const b=R.i(60,130);return{q:`ABCD is a cyclic quadrilateral. Angle ABC = ${b}°. Work out angle ADC.`,k:{t:'num',v:180-b,u:'°'},w:['Opposite angles in a cyclic quadrilateral add up to 180°',`180 − ${b} = ${180-b}°`]}}
 if(t==2)return{q:`A tangent touches a circle with centre O at point T. P is a point on the tangent. Angle TOP = ${a}°. Work out angle OPT.`,k:{t:'num',v:90-a,u:'°'},w:['A tangent meets a radius at 90°, so angle OTP = 90°',`Angle OPT = 180 − 90 − ${a} = ${90-a}°`]};
 if(t==3)return{q:`AB is a diameter of a circle and C is another point on the circle. Angle CAB = ${a}°. Work out angle CBA.`,k:{t:'num',v:90-a,u:'°'},w:['The angle in a semicircle is 90°, so angle ACB = 90°',`Angle CBA = 180 − 90 − ${a} = ${90-a}°`]};
 return{q:`A tangent to a circle at A makes an angle of ${a}° with the chord AB. C is a point on the circle in the alternate segment. Work out angle ACB.`,k:{t:'num',v:a,u:'°'},w:['Alternate segment theorem: the angle between a tangent and a chord equals the angle in the alternate segment',`Angle ACB = ${a}°`]}}],
['Similar shapes: area and volume',R=>{const k=R.p([2,3,1.5,4,2.5]),t=R.i(0,1);
 if(t==0){const A=R.p([8,12,20,15,6]),V=R.p([24,40,48,30,16]);return{q:`Two solids are mathematically similar. Their surface areas are ${A} cm² and ${N(rd(A*k*k,4))} cm². The volume of the smaller solid is ${V} cm³. Work out the volume of the larger solid.`,k:{t:'num',v:rd(V*k**3,4),u:'cm³'},w:[`Area scale factor = ${N(rd(A*k*k,4))} ÷ ${A} = ${N(k*k)}`,`Length scale factor = √${N(k*k)} = ${N(k)}`,`Volume scale factor = ${N(k)}³ = ${N(k**3)}, so volume = ${V} × ${N(k**3)} = ${N(rd(V*k**3,4))} cm³`]}}
 const V1=R.p([16,24,40,54,10]),A1=R.p([20,30,12,18]);return{q:`Two similar containers have volumes ${V1} cm³ and ${N(rd(V1*k**3,4))} cm³. The smaller has a surface area of ${A1} cm². Work out the surface area of the larger.`,k:{t:'num',v:rd(A1*k*k,4),u:'cm²'},w:[`Volume scale factor = ${N(k**3)}, so length scale factor = ∛${N(k**3)} = ${N(k)}`,`Area scale factor = ${N(k)}² = ${N(k*k)}`,`${A1} × ${N(k*k)} = ${N(rd(A1*k*k,4))} cm²`]}}],
['Exact arcs and sectors',R=>{const r=R.p([3,4,6,8,9,10,12]),a=R.p([30,45,60,90,120,135,150,240,270,40,80]),Ar=R.f()<.5;const [n,d]=simp(Ar?a*r*r:a*2*r,360);
 const S=(d==1?(n==1?'':n)+'pi':`${n}pi/${d}`);
 return{q:`A sector has radius ${r} cm and angle ${a}°. Find the exact ${Ar?'area':'arc length'}, in terms of π.`,k:{t:'expr',s:S,pi:1,vars:[],u:Ar?'cm²':'cm'},w:[Ar?`Area = ${fr(a,360)} × π × ${r}² = ${fr(a*r*r,360)}π`:`Arc = ${fr(a,360)} × 2π × ${r} = ${fr(a*2*r,360)}π`,`= ${D(S)} ${Ar?'cm²':'cm'}`]}}],
['Frustums',R=>{const R_=R.p([6,8,10,12]),H_=R.p([12,16,20,24]),hh=H_/2,r=R_/2,V=Math.PI/3*(R_*R_*H_-r*r*hh);
 return{q:`A cone has base radius ${R_} cm and height ${H_} cm. The top ${hh} cm is cut off, parallel to the base, leaving a frustum. Work out the volume of the frustum to 1 decimal place. (Cone volume = ${fr(1,3)}πr²h)`,k:{t:'num',v:rd(V,1),dp:1,tol:.051,u:'cm³'},w:[`The small cone is similar with scale factor ½: radius ${r} cm, height ${hh} cm`,`Large cone: ${fr(1,3)}π × ${R_}² × ${H_} = ${N(rd(Math.PI/3*R_*R_*H_,2))}; small cone: ${fr(1,3)}π × ${r}² × ${hh} = ${N(rd(Math.PI/3*r*r*hh,2))}`,`Frustum = difference ≈ ${N(V,1)} cm³`]}}],
['Magnitude of vectors',R=>{const[a,b]=R.p([[3,4],[5,12],[6,8],[8,15],[7,24],[2,3],[1,4],[5,7]]),s1=R.s(),s2=R.s(),m=Math.sqrt(a*a+b*b),ex_=Number.isInteger(m);
 return{q:`Work out the magnitude of the vector ${cv(s1*a,s2*b)}${ex_?'':', to 1 decimal place'}.`,k:{t:'num',v:ex_?m:rd(m,1),dp:ex_?null:1,tol:ex_?null:.051},w:['Magnitude = √(x² + y²)',`√(${a*a} + ${b*b}) = √${a*a+b*b}`,ex_?`= ${m}`:`= ${N(rd(m,3))}… ≈ ${N(m,1)}`]}}],
['Area of a segment',R=>{const r=R.i(4,12),a=R.p([60,80,90,100,120]),sec=a/360*Math.PI*r*r,trA=r*r*Math.sin(a*deg)/2,v=sec-trA;
 return{q:`A chord cuts off a sector of a circle with radius ${r} cm and angle ${a}° at the centre. Work out the area of the minor segment, to 1 decimal place.`,k:{t:'num',v:rd(v,1),dp:1,tol:.051,u:'cm²'},w:[`Sector area = ${fr(a,360)} × π × ${r}² = ${N(rd(sec,3))}…`,`Triangle area = ½ × ${r} × ${r} × sin ${a}° = ${N(rd(trA,3))}…`,`Segment = ${N(rd(sec,3))} − ${N(rd(trA,3))} ≈ ${N(v,1)} cm²`]}}],
['Working backwards from volume',R=>{const r=R.i(2,9),t=R.i(0,1);
 if(t==0)return{q:`A sphere has a volume of ${fr(4*r**3,3)}π cm³. Work out its radius.`,k:{t:'num',v:r,u:'cm'},w:[`${fr(4,3)}πr³ = ${fr(4*r**3,3)}π`,`r³ = ${r**3}`,`r = ${r} cm`]};
 const h=R.i(3,10);return{q:`A cylinder has height ${h} cm and volume ${r*r*h}π cm³. Work out its radius.`,k:{t:'num',v:r,u:'cm'},w:[`πr² × ${h} = ${r*r*h}π`,`r² = ${r*r}`,`r = ${r} cm`]}}],
['Solving trigonometric equations',R=>{const[f,val,sol]=R.p([['sin',.5,[30,150]],['cos',.5,[60,300]],['sin',-.5,[210,330]],['cos',-.5,[120,240]],['tan',1,[45,225]],['tan',-1,[135,315]]]);
 return{q:`Solve ${f} x = ${N(val)} for 0° ≤ x ≤ 360°.`,k:{t:'set',v:sol},w:[`Calculator value: ${f}<sup>−1</sup>(${N(val)}) = ${N(f=='sin'?Math.asin(val)/deg:f=='cos'?Math.acos(val)/deg:Math.atan(val)/deg)}°`,`Use the symmetry of the ${f} graph to find the other solution in range`,`x = ${sol.join('° or x = ')}°`]}}],
];
H.s=[
['Probability without replacement',R=>{const r=R.i(3,8),b=R.i(3,8),T=r+b,same=R.f()<.5;const pr=r*(r-1),pb=b*(b-1),dd=T*(T-1);
 if(same){const[n,d]=simp(pr+pb,dd);return{q:`A bag contains ${r} red and ${b} blue sweets. Two are taken at random without replacement. Work out the probability that they are the same colour.`,k:{t:'prob',n,d},w:[`P(both red) = ${fr(r,T)} × ${fr(r-1,T-1)} = ${fr(pr,dd)}`,`P(both blue) = ${fr(b,T)} × ${fr(b-1,T-1)} = ${fr(pb,dd)}`,`Add: ${fr(pr+pb,dd)} = ${fr(n,d)}`]}}
 const[n,d]=simp(2*r*b,dd);return{q:`A bag contains ${r} red and ${b} blue sweets. Two are taken at random without replacement. Work out the probability of getting one of each colour.`,k:{t:'prob',n,d},w:[`P(red then blue) = ${fr(r,T)} × ${fr(b,T-1)} = ${fr(r*b,dd)}`,`P(blue then red) = ${fr(b,T)} × ${fr(r,T-1)} = ${fr(r*b,dd)}`,`Add: ${fr(2*r*b,dd)} = ${fr(n,d)}`]}}],
['Conditional probability from tables',R=>{const a=R.i(5,25),b=R.i(5,25),c=R.i(5,25),d=R.i(5,25);
 return{q:`The table shows whether students passed a test.${tbl([['','Passed','Failed'],['Year 10',a,b],['Year 11',c,d]],true)}A student who passed is chosen at random. Work out the probability that they are in Year 11.`,k:{t:'prob',n:c,d:a+c},w:[`Number who passed: ${a} + ${c} = ${a+c}`,`Of these, ${c} are in Year 11`,`P = ${fr(c,a+c)}${gcd(c,a+c)>1?' = '+frs(c,a+c):''}`]}}],
['Histograms: frequency density',R=>{const w=R.p([5,10,15,20,25,40]),fd=R.p([.4,.8,1.2,1.6,2,2.4,3,3.6,4]),f=rd(fd*w,4),lo=R.p([0,10,20,30,40]),t=R.f()<.5;
 return t?{q:`In a histogram, the class ${lo} &lt; t ≤ ${lo+w} has a frequency of ${N(f)}. Work out the frequency density for this class.`,k:{t:'num',v:fd},w:['Frequency density = frequency ÷ class width',`${N(f)} ÷ ${w} = ${N(fd)}`]}
 :{q:`In a histogram, the bar for the class ${lo} &lt; t ≤ ${lo+w} has a frequency density of ${N(fd)}. Work out the frequency for this class.`,k:{t:'num',v:f},w:['Frequency = frequency density × class width',`${N(fd)} × ${w} = ${N(f)}`]}}],
['Histograms: estimating within a class',R=>{const lo=R.p([10,20,30]),w=R.p([10,20]),fd=R.p([1.5,2,2.5,3,4]),part=w/2,f=fd*part;
 return{q:`A histogram shows a bar for ${lo} &lt; t ≤ ${lo+w} with frequency density ${N(fd)}. Estimate how many values lie between ${lo} and ${lo+part}.`,k:{t:'num',v:f},w:[`Assume values are spread evenly across the class`,`Frequency in that part = ${N(fd)} × ${part} = ${N(f)}`]}}],
['Set notation and Venn diagrams',R=>{const n=12,m=R.p([3,4]),e=R.p([2,5]),A=[],B=[];for(let i=1;i<=n;i++){if(i%m==0)A.push(i);if(i%e==0&&e!=m)B.push(i)}
 const t=R.i(0,2),I_=A.filter(x=>B.includes(x)),U=[...new Set(A.concat(B))].sort((a,b)=>a-b),Bc=[];for(let i=1;i<=n;i++)if(!B.includes(i))Bc.push(i);const AnBc=A.filter(x=>!B.includes(x));
 const nm=e==2?'even numbers':'multiples of 5';
 if(t==0)return{q:`ξ = {1, 2, 3, …, 12}, A = {multiples of ${m}} and B = {${nm}}. Work out n(A ∪ B).`,k:{t:'num',v:U.length},w:[`A = {${A.join(', ')}}, B = {${B.join(', ')}}`,`A ∪ B means in A or B (or both): {${U.join(', ')}}`,`n(A ∪ B) = ${U.length}`]};
 if(t==1&&I_.length)return{q:`ξ = {1, 2, 3, …, 12}, A = {multiples of ${m}} and B = {${nm}}. List the members of A ∩ B.`,k:{t:'set',v:I_},w:[`A = {${A.join(', ')}}, B = {${B.join(', ')}}`,`A ∩ B means in both: {${I_.join(', ')}}`]};
 return{q:`ξ = {1, 2, 3, …, 12}, A = {multiples of ${m}} and B = {${nm}}. A number is chosen at random from ξ. Work out P(A ∩ B′).`,k:{t:'prob',n:AnBc.length,d:12},w:[`B′ means not in B. A ∩ B′ = in A but not in B: {${AnBc.join(', ')}}`,`P = ${fr(AnBc.length,12)}${gcd(AnBc.length,12)>1&&AnBc.length?' = '+frs(AnBc.length,12):''}`]}}],
['The addition rule',R=>{const a=R.p([.4,.5,.6,.7,.35,.45]),b=R.p([.3,.4,.5,.25,.55]),i=rd(R.p([.1,.15,.2,.25]),2);if(i>Math.min(a,b))return H.s[5][1](R);const u=rd(a+b-i,2);
 return R.f()<.5?{q:`P(A) = ${N(a)}, P(B) = ${N(b)} and P(A ∪ B) = ${N(u)}. Work out P(A ∩ B).`,k:{t:'prob',v:i},w:['P(A ∪ B) = P(A) + P(B) − P(A ∩ B)',`P(A ∩ B) = ${N(a)} + ${N(b)} − ${N(u)} = ${N(i)}`]}
 :{q:`P(A) = ${N(a)}, P(B) = ${N(b)} and P(A ∩ B) = ${N(i)}. Work out P(A ∪ B).`,k:{t:'prob',v:u},w:['P(A ∪ B) = P(A) + P(B) − P(A ∩ B)',`${N(a)} + ${N(b)} − ${N(i)} = ${N(u)}`]}}],
['Conditional probability in tree diagrams',R=>{const pr=R.p([.2,.3,.4,.25]),plr=R.p([.3,.4,.5,.6]),pld=R.p([.1,.15,.2]),tot=rd(pr*plr+(1-pr)*pld,6);
 return R.f()<.5?{q:`The probability that it rains is ${N(pr)}. If it rains, the probability Mia is late is ${N(plr)}. If it does not rain, the probability she is late is ${N(pld)}. Work out the probability that Mia is late.`,k:{t:'prob',v:tot},w:[`Rain and late: ${N(pr)} × ${N(plr)} = ${N(rd(pr*plr,4))}`,`No rain and late: ${N(1-pr)} × ${N(pld)} = ${N(rd((1-pr)*pld,4))}`,`Total = ${N(tot)}`]}
 :{q:`The probability that it rains is ${N(pr)}. If it rains, the probability Mia is late is ${N(plr)}. If it does not rain, the probability she is late is ${N(pld)}. Given that Mia is late, work out the probability that it rained. Give your answer to 3 decimal places.`,k:{t:'prob',v:rd(pr*plr/tot,3),tol:.0011},w:[`P(late) = ${N(pr)} × ${N(plr)} + ${N(1-pr)} × ${N(pld)} = ${N(tot)}`,`P(rain | late) = P(rain and late) ÷ P(late) = ${N(rd(pr*plr,4))} ÷ ${N(tot)}`,`= ${N(rd(pr*plr/tot,5))}… ≈ ${N(pr*plr/tot,3)}`]}}],
['Capture–recapture with assumptions',R=>{const M=R.p([40,60,80,120]),n=R.p([50,60,75,90]),m=R.p([5,6,10,12,15]),P_=M*n/m;if(!Number.isInteger(P_))return H.s[7][1](R);
 return{q:`A scientist tags ${M} birds and releases them. A week later she catches ${n} birds and ${m} are tagged. Estimate the size of the population.`,k:{t:'num',v:P_},w:[`${m} ÷ ${n} of the second sample are tagged, so assume ${M} is the same fraction of the population`,`N = ${M} × ${n} ÷ ${m} = ${N(P_)}`,'This assumes the tagged birds mix evenly and the population does not change']}}],
['Probability with algebra',R=>{const tries=[];for(let n=2;n<=12;n++)for(const b of [2,3,4,5,6]){const[nn,dd]=simp(n*(n-1),(n+b)*(n+b-1));let uniq=true;for(let k=2;k<=80;k++)if(k!=n&&k*(k-1)*dd==nn*(k+b)*(k+b-1))uniq=false;if(dd<=60&&uniq)tries.push([n,b,nn,dd])}const[n,b,nn,dd]=R.p(tries);
 return{q:`A bag has <i>n</i> red counters and ${b} blue counters. Two are taken at random without replacement. The probability that both are red is ${fr(nn,dd)}. Work out n.`,k:{t:'num',v:n},w:[`P(both red) = ${fr('n','n + '+b)} × ${fr('n − 1','n + '+(b-1))} = ${fr(nn,dd)}`,`Cross-multiply and rearrange into a quadratic in n`,`Solve: the positive whole-number solution is n = ${n}`,`Check: ${fr(n,n+b)} × ${fr(n-1,n+b-1)} = ${fr(n*(n-1),(n+b)*(n+b-1))} = ${fr(nn,dd)}`]}}],
['At least one in repeated trials',R=>{const p=R.p([.1,.2,.25,.3,.4]),n=R.i(3,5);
 return{q:`The probability a light bulb is faulty is ${N(p)}. ${n} bulbs are chosen at random. Work out the probability that at least one is faulty, to 3 decimal places.`,k:{t:'prob',v:rd(1-(1-p)**n,3),tol:.0011},w:[`P(none faulty) = ${N(1-p)}<sup>${n}</sup> = ${N(rd((1-p)**n,5))}`,`P(at least one) = 1 − ${N(rd((1-p)**n,5))} = ${N(rd(1-(1-p)**n,5))}`,`≈ ${N(1-(1-p)**n,3)}`]}}],
['Conditional probability from Venn diagrams',R=>{const a=R.i(4,15),b=R.i(2,10),c=R.i(4,15),n=R.i(2,10);
 return{q:`In a Venn diagram, ${a} people are in A only, ${b} are in both A and B, ${c} are in B only and ${n} are in neither. A person is chosen at random from those in B. Work out the probability that they are also in A.`,k:{t:'prob',n:b,d:b+c},w:[`Total in B = ${b} + ${c} = ${b+c}`,`Of these, ${b} are also in A`,`P(A | B) = ${fr(b,b+c)}${gcd(b,b+c)>1?' = '+frs(b,b+c):''}`]}}],
['Quartiles and interquartile range',R=>{const n=R.p([15,19,23]),L=Array.from({length:n},()=>R.i(10,99)).sort((a,b)=>a-b),q1=L[(n+1)/4-1],q3=L[3*(n+1)/4-1];
 return{q:`Here are ${n} values in order:<br>${L.join(', ')}<br>Work out the interquartile range.`,k:{t:'num',v:q3-q1},w:[`Lower quartile is the ${ord((n+1)/4)} value: ${q1}`,`Upper quartile is the ${ord(3*(n+1)/4)} value: ${q3}`,`IQR = ${q3} − ${q1} = ${q3-q1}`]}}],
];

/* =====================  schedule  ===================== */
const LV={F:{name:'Foundation',g:'Grades 1–3',B:F},I:{name:'Intermediate',g:'Grades 4–6',B:I},H:{name:'Higher',g:'Grades 7–9',B:H}};
const ST=[['n','Number','cn'],['a','Algebra','ca'],['r','Ratio, proportion and rates of change','cr'],['g','Geometry and measures','cg'],['s','Probability and statistics','cs']];
const dayN=(y,m,d)=>Math.round((Date.UTC(y,m,d)-Date.UTC(START[0],START[1],START[2]))/864e5);
const LAST=dayN(...EXAMEND),FIRST=dayN(...EXAM1);
const dkey=n=>{const t=new Date(Date.UTC(START[0],START[1],START[2])+n*864e5);return t.toISOString().slice(0,10)};
function order(L,s,c){const n=LV[L].B[s].length;return rng(`order|${L}|${s}|${c}`).sh([...Array(n).keys()])}
/* every topic comes up once in each cycle, so the whole list is covered within the first n days */
function topicIdx(L,s,day){const n=LV[L].B[s].length,c=Math.floor(day/n),p=((day%n)+n)%n,o=order(L,s,c);
 if(c!==0){const pv=order(L,s,c-1);if(o[0]==pv[n-1])[o[0],o[1]]=[o[1],o[0]]}return o[p]}
function make(L,s,day,extra){const ti=topicIdx(L,s,day),[name,g]=LV[L].B[s][ti],R=rng(`${dkey(day)}|${L}|${s}|${extra||'q'}`);let o=null;
 for(let i=0;i<6&&!(o&&o.k);i++){try{o=g(R)}catch(e){o=null}}return Object.assign({},o,{topic:name,s,ti})}

/* =====================  storage  ===================== */
const SK='gcse-daily5';let store={};try{store=JSON.parse(localStorage.getItem(SK)||'{}')}catch(e){}
store.d=store.d||{};store.dr=store.dr||{};
const saveS=()=>{try{localStorage.setItem(SK,JSON.stringify(store))}catch(e){}};

/* =====================  view  ===================== */
const esc=x=>String(x).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const CSS=`
#d5v{max-width:840px;margin:0 auto;padding:22px 16px 90px;font:16px/1.55 Georgia,serif;color:var(--ink)}
#d5v .fr{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;font-size:.92em;line-height:1.12;margin:0 .15em}
#d5v .fr i{font-style:normal;padding:0 .2em}#d5v .fr i:first-child{border-bottom:1px solid currentColor}
#d5v .cv{display:inline-flex;flex-direction:column;border:solid currentColor;border-width:0 1.5px;border-radius:.45em;padding:0 .35em;line-height:1.15;text-align:center;vertical-align:middle}#d5v .cv i{font-style:normal}
#d5v table.t{border-collapse:collapse;margin:8px 0;font:14px system-ui,sans-serif}#d5v table.t td,#d5v table.t th{border:1px solid var(--line);padding:4px 10px;text-align:center}#d5v table.t th{color:var(--mut);font-weight:600}
#d5v .bx{display:inline-block;border:1.5px solid var(--mut);border-radius:4px;padding:0 8px;font-family:system-ui,sans-serif}
#d5v svg.dg{display:block;width:240px;max-width:100%;color:var(--ink);margin:4px 0 0}#d5v svg.dg text{fill:currentColor;font:14px system-ui,sans-serif}#d5v svg.dg .ang{fill:var(--sc,var(--acc))}#d5v svg.dg .vx{font-weight:600;fill:var(--mut)}
#d5v .nda{font:11px system-ui,sans-serif;color:var(--mut);margin:-2px 0 8px}
.d5-top{display:flex;justify-content:space-between;align-items:flex-end;gap:14px 24px;flex-wrap:wrap}
.d5-date{font:500 14px system-ui,sans-serif;color:var(--mut)}
.d5-h{font:400 34px/1.1 Georgia,serif;margin:2px 0 0;letter-spacing:.01em}
.d5-cd{text-align:right;font:13px/1.35 system-ui,sans-serif;color:var(--mut)}
.d5-cd b{display:block;font:400 44px/1 Georgia,serif;color:var(--ink);font-variant-numeric:lining-nums}
.d5-run{position:relative;height:44px;margin:16px 0 22px}
.d5-run .ln{position:absolute;left:0;right:0;top:12px;height:4px;border-radius:2px;background:var(--line)}
.d5-run .dn{position:absolute;left:0;top:12px;height:4px;border-radius:2px;background:var(--acc)}
.d5-run .ex{position:absolute;top:8px;height:12px;border-radius:3px;background:repeating-linear-gradient(135deg,var(--h) 0 3px,transparent 3px 6px);opacity:.85}
.d5-run .nw{position:absolute;top:6px;width:16px;height:16px;margin-left:-8px;border-radius:50%;background:var(--bg);border:3px solid var(--acc)}
.d5-run .tk{position:absolute;top:24px;font:11px system-ui,sans-serif;color:var(--mut);transform:translateX(-50%);white-space:nowrap}
.d5-run .tk.x{color:var(--h);font-weight:600}
.d5-lv{display:grid;grid-template-columns:repeat(3,1fr);border:1px solid var(--line);border-radius:10px;overflow:hidden;margin:0 0 10px}
.d5-lv button{background:none;border:0;border-left:1px solid var(--line);padding:11px 12px;color:var(--mut);font:600 15px system-ui,sans-serif;cursor:pointer;text-align:left}
.d5-lv button:first-child{border-left:0}.d5-lv button small{display:block;font-weight:400;font-size:12.5px;margin-top:1px}
.d5-lv button .sc{float:right;font-weight:600;color:var(--e);font-size:13px}
.d5-lv button.on{background:var(--card);color:var(--ink);box-shadow:inset 0 -3px 0 var(--acc)}
.d5-lv button:focus-visible,.d5-go:focus-visible,#d5v button:focus-visible{outline:2px solid var(--acc);outline-offset:2px}
.d5-nav{margin:0 0 14px}
.d5-strip{display:grid;grid-template-columns:repeat(14,minmax(0,1fr));gap:4px;margin-bottom:8px}
.d5-strip .dy{background:none;border:1px solid var(--line);border-radius:6px;padding:4px 0 3px;color:var(--ink);font:600 14px system-ui,sans-serif;cursor:pointer;line-height:1.15;min-width:0}
.d5-strip .dy small{display:block;font-weight:400;font-size:10.5px;color:var(--mut)}
.d5-strip .dy i{display:block;font-style:normal;font-weight:500;font-size:10px;color:var(--mut);white-space:nowrap;overflow:hidden}
.d5-strip .dy.done{border-color:var(--e)}.d5-strip .dy.done i{color:var(--e)}
.d5-strip .dy.miss{border-style:dashed}.d5-strip .dy.miss i{color:var(--m)}
.d5-strip .dy.on{background:var(--card);box-shadow:inset 0 -3px 0 var(--acc);border-color:var(--acc)}
.d5-pick{display:flex;align-items:center;gap:8px;flex-wrap:wrap;font:13px system-ui,sans-serif;color:var(--mut)}
.d5-pick input{font:14px system-ui,sans-serif;padding:5px 8px;margin-left:6px;border-radius:6px;border:1px solid var(--line);background:var(--bg);color:var(--ink);color-scheme:dark}
.d5-pick .d5-sm:disabled{opacity:.35;cursor:default}
.d5-stats{font:13px system-ui,sans-serif;color:var(--mut);margin:0 2px 20px;display:flex;gap:18px;flex-wrap:wrap}.d5-stats b{color:var(--ink)}
.d5-lead{font:14.5px/1.5 system-ui,sans-serif;color:var(--mut);margin:0 0 14px;max-width:62ch}
.d5-q{--sc:var(--acc);background:var(--card);border:1px solid var(--line);border-left:5px solid var(--sc);border-radius:6px;padding:14px 16px 16px;margin-bottom:14px}
.d5-q.cn{--sc:var(--cn)}.d5-q.ca{--sc:var(--ca)}.d5-q.cr{--sc:var(--cr)}.d5-q.cg{--sc:var(--cg)}.d5-q.cs{--sc:var(--cs)}
.d5-st{font:600 13px system-ui,sans-serif;color:var(--sc)}.d5-st span{color:var(--mut);font-weight:400;margin-left:8px}
.d5-qt{font-size:18px;margin:8px 0 12px;line-height:1.6}
.d5-in{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.d5-in input{flex:1 1 200px;max-width:360px;font:18px system-ui,sans-serif;padding:9px 12px;border-radius:6px;border:1.5px solid var(--line);background:var(--bg);color:var(--ink)}
.d5-in input:focus{outline:none;border-color:var(--sc);box-shadow:0 0 0 3px color-mix(in srgb,var(--sc) 25%,transparent)}
.d5-in .u{font:15px system-ui,sans-serif;color:var(--mut)}
.d5-fh{font:12.5px system-ui,sans-serif;color:var(--mut);margin-top:6px}
.d5-sub{display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin-top:20px}
.d5-go{font:600 16px system-ui,sans-serif;padding:12px 22px;border:0;border-radius:8px;background:var(--acc);color:var(--bg);cursor:pointer}
.d5-sub span{font:13px system-ui,sans-serif;color:var(--mut)}
.d5-res{display:flex;align-items:center;gap:18px;flex-wrap:wrap;background:var(--card);border:1px solid var(--line);border-radius:10px;padding:16px 18px;margin-bottom:18px}
.d5-res .big{font:400 40px/1 Georgia,serif}.d5-res .big small{font-size:20px;color:var(--mut)}
.d5-res .msg{font:15px/1.4 system-ui,sans-serif;flex:1 1 220px}
.d5-res .pips{display:flex;gap:6px}.d5-res .pips i{width:26px;height:26px;border-radius:50%;display:grid;place-items:center;font:700 14px system-ui;font-style:normal;color:var(--bg)}
.d5-yours,.d5-ans{font:15px/1.5 system-ui,sans-serif;margin:4px 0}
.d5-yours b,.d5-ans b{font:600 17px Georgia,serif}.d5-yours em{display:block;font-style:normal;color:var(--m);font-size:13.5px}
.d5-mk{display:inline-block;width:22px;font-weight:700}.d5-mk.ok{color:var(--e)}.d5-mk.no{color:var(--h)}
#d5v details{margin-top:10px;border-top:1px solid var(--line);padding-top:8px}
#d5v summary{cursor:pointer;font:600 14px system-ui,sans-serif;color:var(--sc);padding:3px 0}
#d5v ol.ws{margin:8px 0 4px;padding-left:24px;font-size:16px}#d5v ol.ws li{margin:4px 0;padding-left:4px}#d5v ol.ws li::marker{color:var(--mut);font:13px system-ui}
.d5-more{margin-top:14px;padding-top:12px;border-top:1px dashed var(--line)}
.d5-more h4{margin:0 0 8px;font:600 14px system-ui,sans-serif;color:var(--ink)}
.d5-pq{padding:10px 0;border-bottom:1px solid var(--line)}.d5-pq:last-child{border-bottom:0}
.d5-pq .d5-qt{font-size:16.5px;margin:0 0 8px}
.d5-pq .d5-in input{font-size:16px;padding:7px 10px;max-width:260px}
.d5-sm{font:600 13px system-ui,sans-serif;padding:7px 12px;border-radius:6px;border:1px solid var(--line);background:var(--bg);color:var(--ink);cursor:pointer}
.d5-sm.p{background:var(--sc);border-color:var(--sc);color:var(--bg)}
.d5-fb{font:600 14px system-ui,sans-serif}.d5-fb.ok{color:var(--e)}.d5-fb.no{color:var(--h)}.d5-fb small{display:block;font-weight:400;color:var(--m)}
.d5-sol{display:none;margin-top:8px;font-size:15px}.d5-pq.open .d5-sol{display:block}
.d5-msg{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:22px;font:15px/1.6 system-ui,sans-serif}
.d5-kp{position:fixed;left:0;right:0;bottom:0;z-index:80;display:none;justify-content:center;gap:6px;flex-wrap:wrap;padding:8px 8px calc(8px + env(safe-area-inset-bottom,0px));background:var(--card);border-top:1px solid var(--line)}
.d5-kp.on{display:flex}.d5-kp button{min-width:42px;font:600 16px system-ui,sans-serif;padding:8px 10px;border-radius:6px;border:1px solid var(--line);background:var(--bg);color:var(--ink);cursor:pointer}
.d5-link{background:none;border:0;padding:0;font:600 13px system-ui,sans-serif;color:var(--acc);cursor:pointer;text-decoration:underline;text-underline-offset:3px}
.d5-more h4{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.d5-crumb{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin:4px 0 14px;font:14px system-ui,sans-serif;color:var(--mut)}.d5-crumb b{display:block;color:var(--ink);font:400 22px/1.2 Georgia,serif}
.d5-chs{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:8px;margin-bottom:26px}
.d5-ch{display:flex;align-items:center;gap:12px;text-align:left;background:var(--card);border:1px solid var(--line);border-radius:8px;padding:10px 12px;color:var(--ink);cursor:pointer;font:15px/1.3 Georgia,serif}
.d5-ch:hover{border-color:var(--acc)}.d5-ch .no{font:600 13px system-ui,sans-serif;color:var(--mut);min-width:22px}.d5-ch .nm{flex:1}.d5-ch .nm small{display:block;font:12px system-ui,sans-serif;color:var(--mut);margin-top:2px}
.pb{display:inline-block;font:700 11.5px system-ui,sans-serif;padding:2px 7px;border-radius:10px;margin-left:6px;color:var(--bg)}.pb.weak{background:var(--h)}.pb.mid{background:var(--m)}.pb.strong{background:var(--e)}
.d5-skills{display:flex;flex-wrap:wrap;gap:6px}
.d5-skill{--sc:var(--acc);font:14px system-ui,sans-serif;padding:7px 12px;border-radius:16px;border:1.5px solid var(--sc);background:none;color:var(--ink);cursor:pointer;text-align:left}
.d5-skill small{color:var(--mut);margin-left:4px}.d5-skill.cn{--sc:var(--cn)}.d5-skill.ca{--sc:var(--ca)}.d5-skill.cr{--sc:var(--cr)}.d5-skill.cg{--sc:var(--cg)}.d5-skill.cs{--sc:var(--cs)}
.d5-skill.on{background:var(--sc);color:var(--bg)}.d5-skill.on small{color:var(--bg)}
.d5-chp{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:14px 16px;margin-bottom:24px}
.d5-prog{border-top:1px solid var(--line);padding-top:18px;margin-top:8px}.d5-prog h3{font:400 24px Georgia,serif;margin:0 0 4px}.d5-prog h3 small{font:13px system-ui,sans-serif;color:var(--mut);margin-left:6px}
.d5-prog .pg{margin:14px 0}.d5-prog h4{font:600 14px system-ui,sans-serif;margin:0 0 6px}.d5-prog h4 span{color:var(--mut);font-weight:400}
.d5-prog .pg.weak h4{color:var(--h)}.d5-prog .pg.mid h4{color:var(--m)}.d5-prog .pg.strong h4{color:var(--e)}
.d5-prog .pr{display:grid;grid-template-columns:minmax(0,1fr) 120px 64px auto;align-items:center;gap:12px;padding:8px 0;border-bottom:1px solid var(--line)}
.d5-prog .pn b{font:600 14.5px system-ui,sans-serif}.d5-prog .pn small{display:block;font:12px system-ui,sans-serif;color:var(--mut)}
.d5-prog .pbar{height:8px;border-radius:4px;background:var(--line);overflow:hidden}.d5-prog .pbar i{display:block;height:100%}.d5-prog .pbar i.weak{background:var(--h)}.d5-prog .pbar i.mid{background:var(--m)}.d5-prog .pbar i.strong{background:var(--e)}
.d5-prog .pc{font:600 14px system-ui,sans-serif;text-align:right}.d5-prog .pc small{display:block;font-weight:400;font-size:11px;color:var(--mut)}
.d5-sub .d5-sm{padding:11px 16px;font-size:14px}
@media (max-width:600px){.d5-prog .pr{grid-template-columns:minmax(0,1fr) 54px auto}.d5-prog .pbar{display:none}}
.d5-foot{font:12.5px/1.5 system-ui,sans-serif;color:var(--mut);margin-top:28px;max-width:66ch}
@media (max-width:600px){.d5-strip{grid-template-columns:repeat(7,minmax(0,1fr))}#d5v{padding:14px 10px 100px}.d5-h{font-size:27px}.d5-cd{text-align:left}.d5-cd b{font-size:36px;display:inline;margin-right:6px}
 .d5-lv button{padding:9px 8px;font-size:14px}.d5-lv button .sc{float:none;display:block}.d5-qt{font-size:17px}.d5-run .tk{font-size:10px}}
@media (prefers-reduced-motion:no-preference){.d5-res{animation:d5in .35s ease-out}@keyframes d5in{from{opacity:0;transform:translateY(6px)}}}
`;
let root,kp,lastIn=null,PR={};
function mount(){if(root)return;const st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
 root=document.createElement('div');root.id='d5v';root.hidden=true;const w=document.querySelector('.wrap');(w?w.parentNode:document.body).insertBefore(root,w?w.nextSibling:null);
 kp=document.createElement('div');kp.className='d5-kp';kp.setAttribute('aria-label','Maths symbols');
 kp.innerHTML=[['²','²'],['³','³'],['^','^'],['√','√'],['π','π'],['/','/'],[':',':'],['−','-'],['≤','≤'],['≥','≥'],['×10^','×10^']].map(([l,v])=>`<button type="button" data-k="${esc(v)}" tabindex="-1">${l}</button>`).join('');
 document.body.appendChild(kp);
 kp.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-k]');if(!b||!lastIn)return;e.preventDefault();const v=b.dataset.k,s=lastIn.selectionStart??lastIn.value.length,en=lastIn.selectionEnd??s;
  lastIn.value=lastIn.value.slice(0,s)+v+lastIn.value.slice(en);lastIn.setSelectionRange(s+v.length,s+v.length);lastIn.dispatchEvent(new Event('input',{bubbles:true}))});
 root.addEventListener('focusin',e=>{if(e.target.matches('input')){lastIn=e.target;kp.classList.add('on')}});
 root.addEventListener('focusout',()=>setTimeout(()=>{if(!root.contains(document.activeElement)||!document.activeElement.matches('input'))kp.classList.remove('on')},120));
 root.addEventListener('change',e=>{const i=e.target;if(i.dataset.date!=null&&i.value){const[y,m,d]=i.value.split('-').map(Number);go(dayN(y,m-1,d))}});
 root.addEventListener('input',e=>{const i=e.target;if((i.dataset.q!=null||i.dataset.p!=null)&&i.dataset.t!=='text'&&/pi/i.test(i.value)){const pos=i.selectionStart??i.value.length,a=i.value.slice(0,pos).replace(/pi/gi,'π');i.value=a+i.value.slice(pos).replace(/pi/gi,'π');try{i.setSelectionRange(a.length,a.length)}catch(er){}}
  if(i.dataset.q!=null&&MODE==='t'){TP.dr=TP.dr||[];TP.dr[+i.dataset.q]=i.value;saveS()}
  else if(i.dataset.q!=null){const k=dk()+'|'+lv();store.dr[k]=store.dr[k]||[];store.dr[k][+i.dataset.q]=i.value;saveS()}});
 root.addEventListener('keydown',e=>{if(e.key!=='Enter'||!e.target.matches('input'))return;e.preventDefault();
  if(e.target.dataset.p!=null){const b=e.target.closest('.d5-pq').querySelector('[data-chk]');b&&b.click();return}
  const all=[...root.querySelectorAll('input[data-q]')],i=all.indexOf(e.target);if(i<all.length-1)all[i+1].focus();else root.querySelector('.d5-go').focus()});
 root.addEventListener('click',onClick)}
let LVL=null;const lv=()=>LVL||store.lv||'F';
function now(){const t=new Date();return dayN(t.getFullYear(),t.getMonth(),t.getDate())}
let VIEW=null;const BACK=365;
const vday=()=>{const t=now();if(VIEW==null||VIEW>t||VIEW<t-BACK)VIEW=null;return VIEW==null?t:VIEW};
const dk=()=>dkey(vday());
function todays(L,day){return ST.map(([s])=>make(L,s,day))}
function practice(L,day,i){return[1,2,3].map(j=>make(L,ST[i][0],day,'p'+j))}
function streak(){const done=n=>{const r=store.d[dkey(n)];return r&&Object.values(r).some(x=>x.o!==0)};let n=now();if(!done(n))n--;let c=0;while(n>now()-BACK-1&&done(n)){c++;n--}return c}
function fmtDay(n){const t=new Date(Date.UTC(START[0],START[1],START[2])+n*864e5);return t.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',timeZone:'UTC'})}
function header(day){const toE=FIRST-day,toL=LAST-day;
 const cd=day<FIRST?`<b>${toE}</b>${toE==1?'day':'days'} until your first GCSE maths exam<br>Friday 14 May 2027`:day==FIRST?`<b>Today</b>your first GCSE maths exam. Good luck.`:day<=LAST?`<b>${toL}</b>${toL==1?'day':'days'} until the last maths exam<br>Monday 14 June 2027`:'';
 const pc=x=>Math.max(0,Math.min(100,x/LAST*100)).toFixed(2)+'%';
 const ticks=[];for(let y=2026,m=11;y<2027||m<=5;m++){if(m>11){m=0;y++}const n=dayN(y,m,1);if(n>0&&n<LAST)ticks.push(`<span class="tk" style="left:${pc(n)}">${new Date(Date.UTC(y,m,1)).toLocaleDateString('en-GB',{month:'short',timeZone:'UTC'})}</span>`)}
 return`<div class="d5-top"><div><div class="d5-date">${fmtDay(Math.min(Math.max(day,0),LAST))}</div><h2 class="d5-h">Daily 5</h2></div><div class="d5-cd" aria-live="polite">${cd}</div></div>
 <div class="d5-run" role="img" aria-label="Revision timeline from 30 November 2026 to 14 June 2027"><div class="ln"></div><div class="dn" style="width:${pc(day)}"></div><div class="ex" style="left:${pc(FIRST)};width:${(100-FIRST/LAST*100).toFixed(2)}%"></div>${ticks.join('')}<span class="tk x" style="left:${pc(FIRST)}">Exams</span><div class="nw" style="left:${pc(day)}" title="Today"></div></div>`}
function levelBar(day){const k=dkey(day);return`<div class="d5-lv" role="tablist" aria-label="Choose a level">${Object.keys(LV).map(L=>{const r=(store.d[k]||{})[L];const s=r?r.r.filter(Boolean).length:null;
 return`<button role="tab" aria-selected="${L==lv()}" class="${L==lv()?'on':''}" data-lv="${L}">${s!=null?`<span class="sc">✓ ${s}/5</span>`:''}${LV[L].name}<small>${LV[L].g}</small></button>`}).join('')}</div>`}
function card(o,i,L,res,prac,dr,inTopic){const st=ST.find(x=>x[0]==o.s)||ST[i];dr=dr||'';
 const top=`<div class="d5-st">${st[1]}<span>${esc(o.topic)}</span></div><div class="d5-qt">${o.q}</div>`;
 if(!res){const u=o.k.u?`<span class="u">${o.k.u}</span>`:'',pre=o.k.pre?`<span class="u">${o.k.pre}</span>`:'';
  return`<div class="d5-q ${st[2]}">${top}<div class="d5-in">${pre}<input data-q="${i}" data-t="${o.k.t}" value="${esc(dr)}" aria-label="Answer to question ${i+1}" autocomplete="off" autocapitalize="off" spellcheck="false" inputmode="text" placeholder="Your answer">${u}</div>${o.k.pi?'<div class="d5-fh">Type pi and it becomes π, e.g. 25π</div>':HINT[o.k.t]?`<div class="d5-fh">${HINT[o.k.t]}</div>`:''}</div>`}
 const ok=res.r[i],ms=res.m[i];
 return`<div class="d5-q ${st[2]}">${top}
 <div class="d5-yours"><span class="d5-mk ${ok?'ok':'no'}" aria-hidden="true">${ok?'✓':'✗'}</span>Your answer: <b>${res.a[i]?esc(res.a[i]):'<span style="color:var(--mut)">no answer</span>'}</b>${ms&&!ok?`<em>${esc(ms)}</em>`:''}<span class="sr-only" style="position:absolute;left:-9999px">${ok?'correct':'incorrect'}</span></div>
 <div class="d5-ans"><span class="d5-mk" aria-hidden="true"></span>Answer: <b>${show(o.k)}</b></div>
 <details ${ok?'':'open'}><summary>Worked solution</summary><ol class="ws">${o.w.map(s=>`<li>${s}</li>`).join('')}</ol></details>
 ${ok?'':`<div class="d5-more"><h4>Three more on ${esc(o.topic.toLowerCase())}${inTopic?'':`<button class="d5-sm" data-gotopic="${L}|${o.s}|${o.ti}">Practise this topic</button>`}</h4>${prac.map((p,j)=>`<div class="d5-pq" data-i="${i}" data-j="${j}"><div class="d5-qt">${p.q}</div><div class="d5-in">${p.k.pre?`<span class="u">${p.k.pre}</span>`:''}<input data-p="${i}-${j}" data-t="${p.k.t}" aria-label="Practice ${j+1}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Your answer">${p.k.u?`<span class="u">${p.k.u}</span>`:''}<button class="d5-sm p" data-chk>Check</button><button class="d5-sm" data-sol>Show solution</button><span class="d5-fb" aria-live="polite"></span></div><div class="d5-sol"><div class="d5-ans">Answer: <b>${show(p.k)}</b></div><ol class="ws">${p.w.map(s=>`<li>${s}</li>`).join('')}</ol></div></div>`).join('')}</div>`}</div>`}
function navBar(day){const t=now(),min=t-BACK,L=lv(),days=[];for(let n=t-13;n<=t;n++)days.push(n);
 const cell=n=>{const r=(store.d[dkey(n)]||{})[L],dt=new Date(Date.UTC(START[0],START[1],START[2])+n*864e5),wd=dt.toLocaleDateString('en-GB',{weekday:'short',timeZone:'UTC'}).slice(0,2);
  const sc=r?r.r.filter(Boolean).length:null;return`<button class="dy${n==day?' on':''}${r?' done':n<t?' miss':''}" data-day="${n}" aria-label="${fmtDay(n)}${r?', scored '+sc+' out of 5':n<t?', not done':''}" aria-pressed="${n==day}"><small>${wd}</small>${dt.getUTCDate()}<i>${sc!=null?sc+'/5':n<t?'to do':n==t?'today':''}</i></button>`};
 return`<div class="d5-nav"><div class="d5-strip" role="group" aria-label="Recent days">${days.map(cell).join('')}</div>
 <div class="d5-pick"><button class="d5-sm" data-nav="-1" ${day<=min?'disabled':''} aria-label="Previous day">‹</button><label>Go to a day <input type="date" data-date min="${dkey(min)}" max="${dkey(t)}" value="${dkey(day)}"></label><button class="d5-sm" data-nav="1" ${day>=t?'disabled':''} aria-label="Next day">›</button>${day!=t?'<button class="d5-sm p" data-nav="0">Back to today</button>':''}</div></div>`}
let MODE='d',CURP=[];
function render(){if(!root)mount();if(MODE==='t')return renderTopics();return renderDaily()}
function renderDaily(){const t=now(),day=vday(),L=lv(),past=day<t;let h=header(t);
 h=h.replace(/<div class="d5-date">[^<]*<\/div>/,`<div class="d5-date">${past?'Past day: ':''}${fmtDay(day)}</div>`);
 const k=dkey(day),res=(store.d[k]||{})[L],Q=todays(L,day);CURP=res?Q.map((o,i)=>practice(L,day,i)):[];const sk=streak(),tot=Object.values(store.d).reduce((a,x)=>a+Object.keys(x).length,0);
 h+=navBar(day)+levelBar(day)+`<div class="d5-stats"><span>Streak <b>${sk} ${sk==1?'day':'days'}</b></span><span>Quizzes completed <b>${tot}</b></span><button class="d5-link" data-prog>Your strong and weak topics</button></div>`;
 if(!res){h+=`<p class="d5-lead">${past?`This is the Daily 5 from ${fmtDay(day)}. You haven't done it yet, so you can still have one attempt.`:"One question from each part of the course. Type your answers and submit when you're ready. You get one attempt at each level per day, so check your work first."}</p>`
  +Q.map((o,i)=>card(o,i,L,null,null,(store.dr[k+'|'+L]||[])[i])).join('')+`<div class="d5-sub"><button class="d5-go" data-go>Submit answers</button><span>Answers can't be changed after you submit.</span></div>`}
 else{const sc=res.r.filter(Boolean).length,msg=['A tough set. Work through each solution below, then try the practice questions.','A start. Use the worked solutions to see where the marks went, then try the practice questions.','Some good work. Look at the ones you missed and try the practice questions on those topics.','More than half right. Check the worked solutions and practice questions for the others.','Very nearly perfect. One to look at below.','Full marks. Try a different level, or catch up on a day you missed.'][sc];
  const when=new Date(res.t);
  h+=`<div class="d5-res"><div class="big">${sc}<small>/5</small></div><div class="pips">${res.r.map((r,i)=>`<i style="background:var(--${ST[i][2]})" title="${ST[i][1]}: ${r?'correct':'incorrect'}">${r?'✓':'✗'}</i>`).join('')}</div><div class="msg">${msg}${past?`<br><small style="color:var(--mut)">Answered ${when.toLocaleDateString('en-GB',{day:'numeric',month:'long'})}${res.o===0?' (catch-up)':''}</small>`:''}</div></div>`
  +Q.map((o,i)=>card(o,i,L,res,CURP[i])).join('')+`<div class="d5-sub"><span>${past?'Use the days above to catch up on any you missed.':'A new Daily 5 appears tomorrow. '+(Object.keys(LV).filter(x=>!(store.d[k]||{})[x]).length?'You can still try the other levels today.':'You have done every level today.')}</span></div>`}
 h+=`<p class="d5-foot">Everyone who chooses the same level on the same day gets the same five questions. Every topic at each level comes up before 14 May, then again for revision until the exams finish. You can go back up to 12 months to see your answers or catch up on days you missed; catch-up days don't count towards your streak. Your attempts are saved on this device only.</p>`;
 root.innerHTML=h}
function go(n){const t=now();n=Math.max(t-BACK,Math.min(t,n));VIEW=n==t?null:n;kp.classList.remove('on');render();const nv=root.querySelector('.d5-nav');if(nv&&nv.scrollIntoView&&window.scrollY>nv.offsetTop)nv.scrollIntoView({block:'start'})}
function onClick(e){const b=e.target.closest('button');if(!b)return;
 if(topicClick(b))return;
 if(b.dataset.lv){LVL=b.dataset.lv;store.lv=LVL;saveS();render();return}
 if(b.dataset.day!=null){go(+b.dataset.day);return}
 if(b.dataset.nav!=null){const n=+b.dataset.nav;go(n===0?now():vday()+n);return}
 if(b.dataset.go!=null){const day=vday(),L=lv(),k=dkey(day);if((store.d[k]||{})[L]){render();return}
  const ins=[...root.querySelectorAll('input[data-q]')],a=ins.map(x=>x.value.trim()),blank=a.filter(x=>!x).length;
  if(blank&&!confirm(`You have left ${blank} question${blank>1?'s':''} blank. Submit anyway? You only get one attempt.`))return;
  const Q=todays(L,day),c=Q.map((o,i)=>a[i]?check(o.k,a[i]):{ok:false});
  store.d[k]=store.d[k]||{};store.d[k][L]={a,r:c.map(x=>!!x.ok),m:c.map(x=>x.msg||''),t:Date.now(),o:day===now()?1:0};Q.forEach((o,i)=>recAns(L,o.s,o.ti,c[i].ok,'d'));delete store.dr[k+'|'+L];saveS();kp.classList.remove('on');render();if(root.scrollIntoView)root.scrollIntoView({block:'start'});return}
 const pq=b.closest('.d5-pq');if(!pq)return;const i=+pq.dataset.i,j=+pq.dataset.j,p=CURP[i][j];
 if(b.dataset.chk!=null){const v=pq.querySelector('input').value,fb=pq.querySelector('.d5-fb');if(!v.trim()){fb.className='d5-fb no';fb.textContent='Type an answer first';return}
  const r=check(p.k,v);fb.className='d5-fb '+(r.ok?'ok':'no');fb.innerHTML=r.ok?'✓ Correct':'✗ Not quite'+(r.msg?`<small>${esc(r.msg)}</small>`:'');return}
 if(b.dataset.sol!=null){const o=pq.classList.toggle('open');b.textContent=o?'Hide solution':'Show solution'}}

/* =====================  TOPIC PRACTICE  ===================== */
/* Collins GCSE textbook chapters: Foundation level uses the Foundation book, Intermediate and Higher use the Higher book */
const BKN={F:['Basic number','Measures and scale drawings','Charts, tables and averages','Angles','Number properties','Approximations','Decimals and fractions','Linear graphs','Expressions and formulae','Ratio, speed and proportion','Perimeter and area','Transformations','Probability and events','Volumes and surface areas of prisms','Linear equations','Percentages and compound measures','Percentages and variation','Representation and interpretation','Constructions and loci','Curved shapes and pyramids','Number and sequences','Right-angled triangles','Congruency and similarity','Combined events','Powers and standard form','Simultaneous equations and linear inequalities','Non-linear graphs'],
 H:['Basic number','Fractions, ratio and proportion','Statistical diagrams and averages','Number and sequences','Ratio and proportion','Angles','Transformations, constructions and loci','Algebraic manipulation','Length, area and volume','Linear graphs','Right-angled triangles','Similarity','Exploring and applying probability','Powers and standard form','Equations and inequalities','Counting, accuracy, powers and surds','Quadratic equations','Sampling and more complex diagrams','Combined events','Properties of circles','Variation','Triangles','Graphs','Algebraic fractions and functions','Vector geometry']};
/* chapter number for every skill, in the same order as the question generators */
const CH={
 F:{n:[1,1,1,6,6,5,5,5,7,7,7,16,1,7,5,6],a:[9,9,9,9,15,21,21,9,9,9,26,15],r:[10,10,16,16,2,10,10,10,10,2,2,16,16,2],g:[11,11,4,4,4,14,14,11,4,12,8,4,4,14,12],s:[3,3,3,13,13,13,13,18,13,3,3,13,24]},
 I:{n:[1,1,14,14,14,14,2,1,16,16,16,16,16],a:[8,8,15,15,15,15,10,10,8,14,17,4,10,8,8,8],r:[2,5,5,5,5,5,21,21,5,5,9,2,5],g:[11,11,11,11,9,9,9,9,6,6,12,6,11,9,25],s:[3,3,19,19,13,13,3,3,13,18,3,13,3]},
 H:{n:[16,16,16,16,16,14,16,14,16,16],a:[8,17,17,17,24,24,4,24,24,17,10,24,17,23,8,24],r:[21,21,5,5,5,9,5,5,21,5,5,5],g:[22,22,22,22,22,11,22,20,12,9,9,25,9,9,22],s:[19,13,18,18,13,19,19,18,19,19,13,3]}};
const bookOf=L=>L=='F'?'F':'H';
const BOOKNAME={F:'Collins GCSE Foundation book',H:'Collins GCSE Higher book'};
function skillsFor(L,ch){const o=[];ST.forEach(([s])=>CH[L][s].forEach((c,i)=>{if(c==ch)o.push([s,i])}));return o}
function chapters(L){return BKN[bookOf(L)].map((n,i)=>[i+1,n]).filter(([c])=>skillsFor(L,c).length)}
const skName=(L,s,i)=>LV[L].B[s][i][0];
function genQ(L,s,i,seed){const g=LV[L].B[s][i][1],R=rng(seed);let o=null;for(let k=0;k<6&&!(o&&o.k);k++){try{o=g(R)}catch(e){o=null}}return Object.assign({},o,{topic:LV[L].B[s][i][0],s,ti:i})}

/* ---------- record of strong and weak topics (both tabs) ---------- */
store.h=store.h||[];
function recAns(L,s,i,ok,src){store.h.push([L,s,i,ok?1:0,Date.now(),src]);if(store.h.length>6000)store.h.splice(0,store.h.length-6000)}
function migrate(){if(store.hv)return;Object.keys(store.d).forEach(k=>{const[y,m,d]=k.split('-').map(Number),day=dayN(y,m-1,d);
 Object.entries(store.d[k]).forEach(([L,r])=>ST.forEach(([s],j)=>{const o=make(L,s,day);store.h.push([L,s,o.ti,r.r[j]?1:0,r.t||0,'d'])}))});store.hv=1;saveS()}
const RECENT=10;
function stats(L){migrate();const m={};store.h.forEach(([l,s,i,ok,t])=>{if(l!==L||!LV[l].B[s]||!LV[l].B[s][i])return;const k=s+'|'+i;(m[k]=m[k]||{s,i,all:[]}).all.push(ok)});
 Object.values(m).forEach(x=>{const r=x.all.slice(-RECENT);x.n=r.length;x.c=r.reduce((a,b)=>a+b,0);x.p=x.c/x.n;x.tot=x.all.length;x.name=skName(L,x.s,x.i);x.ch=CH[L][x.s][x.i];
  x.band=x.n>=3&&x.p>=.8?'strong':x.p<.5?'weak':'mid'});return m}
const bandName={weak:'Needs work',mid:'Getting there',strong:'Strong'};
function pctBadge(x){if(!x)return'';return`<span class="pb ${x.band}" title="${x.c} of your last ${x.n} right">${Math.round(x.p*100)}%</span>`}
function progressPanel(L,compact){const m=stats(L),all=Object.values(m);
 if(!all.length)return`<div class="d5-prog"><h3>Strong and weak topics</h3><p class="d5-lead" style="margin:0">Nothing here yet for ${LV[L].name}. Answer some Daily 5 or topic practice questions at this level and your strongest and weakest topics will show up here.</p></div>`;
 const grp=b=>all.filter(x=>x.band==b).sort((a,c)=>b=='strong'?c.p-a.p||c.n-a.n:a.p-c.p||c.n-a.n);
 const row=x=>`<div class="pr"><div class="pn"><b>${esc(x.name)}</b><small>Chapter ${x.ch}: ${esc(BKN[bookOf(L)][x.ch-1])}</small></div><div class="pbar" aria-hidden="true"><i class="${x.band}" style="width:${Math.max(4,Math.round(x.p*100))}%"></i></div><div class="pc">${x.c}/${x.n}<small>${x.tot>x.n?'last '+x.n:x.n==1?'question':'questions'}</small></div><button class="d5-sm" data-gotopic="${L}|${x.s}|${x.i}">Practise</button></div>`;
 const sec=b=>{const g=grp(b);if(!g.length)return'';const lim=compact?4:99;return`<div class="pg ${b}"><h4>${bandName[b]} <span>${g.length}</span></h4>${g.slice(0,lim).map(row).join('')}${g.length>lim?`<div class="d5-fh">and ${g.length-lim} more</div>`:''}</div>`};
 return`<div class="d5-prog"><h3>Strong and weak topics <small>${LV[L].name}</small></h3><p class="d5-fh" style="margin:0 0 10px">Based on your last ${RECENT} answers on each topic, from the Daily 5 and topic practice. Strong means at least 80% right over 3 or more questions; needs work means under half right.</p>${sec('weak')}${sec('mid')}${sec('strong')}</div>`}

/* ---------- topic practice state ---------- */
store.tp=store.tp||{};const TP=store.tp;
const tlv=()=>TP.L||store.lv||'F';
function newSet(L,ch,sk){const seed=Date.now().toString(36)+Math.floor(Math.random()*1e9).toString(36),R=rng(seed);let pool;
 if(sk){const[s,i]=sk.split('|');pool=[[s,+i]]}else pool=R.sh(skillsFor(L,ch));
 const items=[0,1,2,3,4].map(j=>{const[s,i]=pool[j%pool.length];return[s,i,seed+'|'+j]});
 Object.assign(TP,{L,ch,sk:sk||null,items,dr:[],res:null});saveS()}
const tpQs=()=>TP.items.map(([s,i,sd])=>genQ(TP.L,s,i,sd));
const tpPrac=()=>TP.items.map(([s,i,sd])=>[1,2,3].map(k=>genQ(TP.L,s,i,sd+'|p'+k)));
function topicHeader(){const t=now(),toE=FIRST-t;
 return`<div class="d5-top"><div><div class="d5-date">Practise one textbook chapter at a time</div><h2 class="d5-h">Topic practice</h2></div><div class="d5-cd">${t<FIRST?`<b>${toE}</b>${toE==1?'day':'days'} until your first GCSE maths exam`:t<=LAST?`<b>${LAST-t}</b>days until the last maths exam`:''}</div></div>`}
function renderTopics(){const L=tlv();let h=topicHeader();CURP=[];
 if(TP.items&&TP.L){const Q=tpQs(),chn=BKN[bookOf(TP.L)][TP.ch-1],sub=TP.sk?skName(TP.L,...TP.sk.split('|').map((x,j)=>j?+x:x)):'Mixed skills';
  h+=`<div class="d5-crumb"><button class="d5-sm" data-tback>‹ Topics</button><span>${LV[TP.L].name}: Chapter ${TP.ch}, ${esc(chn)}<b>${esc(sub)}</b></span></div>`;
  if(!TP.res){h+=`<p class="d5-lead">Five questions. Type your answers, then mark them. You can do as many sets as you like.</p>`+Q.map((o,i)=>card(o,i,TP.L,null,null,(TP.dr||[])[i]||'')).join('')
   +`<div class="d5-sub"><button class="d5-go" data-tgo>Mark my answers</button></div>`}
  else{const res=TP.res,sc=res.r.filter(Boolean).length;CURP=tpPrac();
   h+=`<div class="d5-res"><div class="big">${sc}<small>/5</small></div><div class="pips">${res.r.map((r,i)=>`<i style="background:var(--${ST.find(x=>x[0]==Q[i].s)[2]})">${r?'✓':'✗'}</i>`).join('')}</div><div class="msg">${sc==5?'Full marks on this topic.':sc>=3?'Good. Have a look at the ones you missed and try the practice questions.':'Work through the solutions, then try the practice questions under each one you missed.'}</div></div>`
    +Q.map((o,i)=>card(o,i,TP.L,res,CURP[i],'',true)).join('')
    +`<div class="d5-sub"><button class="d5-go" data-tagain>Another 5 on this topic</button><button class="d5-sm" data-tback>Choose another topic</button></div>`}
  root.innerHTML=h;return}
 h+=`<div class="d5-lv" role="tablist" aria-label="Choose a level">${Object.keys(LV).map(l=>`<button role="tab" aria-selected="${l==L}" class="${l==L?'on':''}" data-tlv="${l}">${LV[l].name}<small>${LV[l].g}</small></button>`).join('')}</div>`;
 const m=stats(L),chs=chapters(L),sel=TP.L==L?TP.selCh:null;
 const chStat=c=>{const xs=skillsFor(L,c).map(([s,i])=>m[s+'|'+i]).filter(Boolean);if(!xs.length)return null;const n=xs.reduce((a,x)=>a+x.n,0),cc=xs.reduce((a,x)=>a+x.c,0),p=cc/n;return{n,c:cc,p,band:n>=3&&p>=.8?'strong':p<.5?'weak':'mid'}};
 if(sel){const sk=skillsFor(L,sel),cur=TP.selSk||'';
  h+=`<div class="d5-chp"><div class="d5-crumb"><button class="d5-sm" data-tch="0">‹ All chapters</button><span>Chapter ${sel}<b>${esc(BKN[bookOf(L)][sel-1])}</b></span></div>
  <p class="d5-fh" style="margin:6px 0 8px">Choose one skill, or a mix of everything in this chapter.</p><div class="d5-skills">
  <button class="d5-skill${!cur?' on':''}" data-tsk="">Mixed skills <small>${sk.length} skill${sk.length>1?'s':''}</small></button>${sk.map(([s,i])=>{const k=s+'|'+i;return`<button class="d5-skill ${ST.find(x=>x[0]==s)[2]}${cur==k?' on':''}" data-tsk="${k}">${esc(skName(L,s,i))}${pctBadge(m[k])}</button>`}).join('')}</div>
  <div class="d5-sub"><button class="d5-go" data-tstart>Start 5 questions</button></div></div>`}
 else{h+=`<p class="d5-lead">Pick a chapter from the ${BOOKNAME[bookOf(L)]}. Only chapters with ${LV[L].name.toLowerCase()} skills questions are shown.</p><div class="d5-chs">${chs.map(([c,n])=>{const x=chStat(c);return`<button class="d5-ch" data-tch="${c}"><span class="no">${c}</span><span class="nm">${esc(n)}<small>${skillsFor(L,c).length} skill${skillsFor(L,c).length>1?'s':''}</small></span>${x?`<span class="pb ${x.band}">${Math.round(x.p*100)}%</span>`:''}</button>`}).join('')}</div>`}
 h+=progressPanel(L)+`<p class="d5-foot">Your answers here and in the Daily 5 build up the record of strong and weak topics. It is saved on this device only.</p>`;
 root.innerHTML=h}
function topicClick(b){
 if(b.dataset.tlv){TP.L=b.dataset.tlv;TP.selCh=null;TP.selSk='';saveS();render();return true}
 if(b.dataset.tch!=null){TP.L=tlv();TP.selCh=+b.dataset.tch||null;TP.selSk='';saveS();render();window.scrollTo&&root.scrollIntoView&&root.scrollIntoView({block:'start'});return true}
 if(b.dataset.tsk!=null){TP.selSk=b.dataset.tsk;saveS();render();return true}
 if(b.dataset.tstart!=null){newSet(tlv(),TP.selCh,TP.selSk||null);render();root.scrollIntoView&&root.scrollIntoView({block:'start'});return true}
 if(b.dataset.tagain!=null){newSet(TP.L,TP.ch,TP.sk);render();root.scrollIntoView&&root.scrollIntoView({block:'start'});return true}
 if(b.dataset.tback!=null){TP.selCh=TP.ch;TP.selSk=TP.sk||'';TP.items=null;TP.res=null;saveS();render();return true}
 if(b.dataset.tgo!=null){const ins=[...root.querySelectorAll('input[data-q]')],a=ins.map(x=>x.value.trim()),blank=a.filter(x=>!x).length;
  if(blank&&!confirm(`You have left ${blank} question${blank>1?'s':''} blank. Mark anyway?`))return true;
  const Q=tpQs(),c=Q.map((o,i)=>a[i]?check(o.k,a[i]):{ok:false});TP.res={a,r:c.map(x=>!!x.ok),m:c.map(x=>x.msg||'')};Q.forEach((o,i)=>recAns(TP.L,o.s,o.ti,c[i].ok,'t'));
  saveS();kp.classList.remove('on');render();root.scrollIntoView&&root.scrollIntoView({block:'start'});return true}
 if(b.dataset.gotopic){const[L,s,i]=b.dataset.gotopic.split('|');TP.L=L;newSet(L,CH[L][s][+i],s+'|'+i);if(MODE!=='t')openV('t');else{render();root.scrollIntoView&&root.scrollIntoView({block:'start'})}return true}
 if(b.dataset.prog!=null){openV('t');const p=root.querySelector('.d5-prog');p&&p.scrollIntoView&&p.scrollIntoView({block:'start'});return true}
 return false}
const HASH={d:'#daily',t:'#topics'};
function openV(m){mount();MODE=m==='t'?'t':'d';window.D5ON=MODE;const w=document.querySelector('.wrap');if(w)w.style.display='none';root.hidden=false;render();
 if(location.hash!==HASH[MODE])try{history.replaceState(null,'',HASH[MODE])}catch(e){}if(typeof window.build=='function')try{window.build()}catch(e){}if(root.scrollIntoView&&window.scrollY>root.offsetTop)root.scrollIntoView({block:'start'})}
function closeV(){window.D5ON=false;if(!root)return;root.hidden=true;kp.classList.remove('on');const w=document.querySelector('.wrap');if(w)w.style.display='';
 if(location.hash==='#daily'||location.hash==='#topics')try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}}
/* refresh at midnight if the page is left open */
let lastDay=now();setInterval(()=>{if(now()!==lastDay){lastDay=now();if(window.D5ON==='d'&&VIEW==null)render()}},60000);
window.D5={open:openV,close:closeV,render,_t:{LV,ST,make,check,typed,show,topicIdx,dkey,FIRST,LAST,CH,BKN,skillsFor,chapters,genQ,stats}};
})();
