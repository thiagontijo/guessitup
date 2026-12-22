// LABORATÓRIO Guessitup (NBA) — rodar no navegador interno (javascript_tool) na aba do app.
// Mede várias fórmulas de pontos de um time contra TODOS os jogos terminados no período,
// com a linha de fechamento da ESPN (summary.pickcenter), e mede as apostas "do público"
// (favorito no handicap, favorito grande, "mais" do jogo, favorito vencedor).
// Uso: definir FROM e TO (AAAA-MM-DD) na 1ª linha e colar o arquivo inteiro.
const FROM='2026-11-21', TO='2026-12-15';
const B='https://site.api.espn.com/apis/site/v2/sports/basketball/nba/';
const av=x=>x.length?x.reduce((s,v)=>s+v,0)/x.length:NaN;
const days=[];for(let d=new Date(FROM+'T12:00:00Z');d<=new Date(TO+'T12:00:00Z');d=new Date(d.getTime()+864e5))days.push(d.toISOString().slice(0,10).replace(/-/g,''));
const games=[];
for(const dd of days){const j=await fetch(B+'scoreboard?dates='+dd).then(r=>r.json());
 for(const e of j.events){const c=e.competitions[0];if(!c.status.type.completed)continue;
  const H=c.competitors.find(t=>t.homeAway=='home'),A=c.competitors.find(t=>t.homeAway=='away');
  games.push({id:e.id,date:e.date,h:H.team.id,a:A.team.id,hs:+H.score,as:+A.score})}}
await Promise.all(games.map(async g=>{try{const s=await fetch(B+'summary?event='+g.id).then(r=>r.json());const p=(s.pickcenter||[])[0];if(p){g.tot=p.overUnder;g.spread=p.spread}}catch(e){}}));
const S={};for(const id of new Set(games.flatMap(g=>[g.h,g.a]))){const j=await fetch(B+'teams/'+id+'/schedule').then(r=>r.json());
 S[id]=j.events.filter(e=>e.competitions[0].status?.type?.completed).map(e=>{const c=e.competitions[0];const me=c.competitors.find(t=>t.id==id),op=c.competitors.find(t=>t.id!=id);
  return{d:e.date,f:+(me.score?.value??me.score?.displayValue),a:+(op.score?.value??op.score?.displayValue),home:me.homeAway=='home'}}).sort((x,y)=>x.d<y.d?-1:1)}
function st(id,before){const g=S[id].filter(x=>x.d<before);if(g.length<8)return null;
 return{pf:av(g.map(x=>x.f)),pa:av(g.map(x=>x.a)),r7:av(g.slice(-7).map(x=>x.f)),r7a:av(g.slice(-7).map(x=>x.a)),b2b:(new Date(before)-new Date(g.at(-1).d))/36e5<30}}
// FÓRMULAS (adicionar novas aqui; cada uma recebe me, op, mkt, home, lg)
const FORMULAS={
 old:(me,op)=>0.6*me.r7+0.4*op.pa,
 cur:(me,op)=>0.6*(0.5*me.r7+0.5*me.pf)+0.4*op.pa,
 cur_m15:(me,op)=>0.6*(0.5*me.r7+0.5*me.pf)+0.4*op.pa-1.5,
 season:(me,op)=>0.6*me.pf+0.4*op.pa,
 def7:(me,op)=>0.6*(0.5*me.r7+0.5*me.pf)+0.4*(0.5*op.r7a+0.5*op.pa),
 add:(me,op,mkt,home,lg)=>me.pf+op.pa-lg,
 mult:(me,op,mkt,home,lg)=>(0.5*me.r7+0.5*me.pf)*op.pa/lg, // 16/12: ataque × (defesa do adversário ÷ média da liga)
 mult_m15:(me,op,mkt,home,lg)=>(0.5*me.r7+0.5*me.pf)*op.pa/lg-1.5,
 lg14:(me,op,mkt,home,lg,lg14)=>0.6*(0.5*me.r7+0.5*me.pf)+0.4*op.pa+(lg14-lg), // 22/12: corrige pela média da liga dos últimos 14 dias
 lg14h:(me,op,mkt,home,lg,lg14)=>0.6*(0.5*me.r7+0.5*me.pf)+0.4*op.pa+0.5*(lg14-lg),
 mix:(me,op,mkt)=>0.5*mkt+0.5*(0.6*(0.5*me.r7+0.5*me.pf)+0.4*op.pa),
};
const rows=[];
for(const g of games){if(g.tot==null||g.spread==null)continue;const h=st(g.h,g.date),a=st(g.a,g.date);if(!h||!a)continue;
 const lg=av(Object.values(S).flat().filter(x=>x.d<g.date).map(x=>x.f));
 const lg14=av(Object.values(S).flat().filter(x=>x.d<g.date&&new Date(g.date)-new Date(x.d)<14*864e5).map(x=>x.f));
 for(const home of [true,false]){const me=home?h:a,op=home?a:h;const mkt=home?(g.tot-g.spread)/2:(g.tot+g.spread)/2;
  const F={};for(const k in FORMULAS)F[k]=FORMULAS[k](me,op,mkt,home,lg,lg14);
  rows.push({mkt,act:home?g.hs:g.as,F,b2b:me.b2b,ob2b:op.b2b})}}
const out={periodo:FROM+' a '+TO,jogos:games.length,times:rows.length,erro_medio_mercado:av(rows.map(r=>Math.abs(r.act-r.mkt))).toFixed(2)};
for(const k in FORMULAS){const res={erro_medio:av(rows.map(r=>Math.abs(r.act-r.F[k]))).toFixed(2),vies:av(rows.map(r=>r.F[k]-r.act)).toFixed(2)};
 for(const T of [3,5,8]){let n=0,w=0,no=0,wo=0,nu=0,wu=0;for(const r of rows){const e=r.F[k]-r.mkt;if(Math.abs(e)<T||r.act==r.mkt)continue;n++;const win=(e>0)==(r.act>r.mkt);w+=win;if(e>0){no++;wo+=win}else{nu++;wu+=win}}
  res['folga'+T]=`${w}/${n} (mais ${wo}/${no}, menos ${wu}/${nu})`}
 out[k]=res}
const b=rows.filter(r=>r.b2b);out.segundo_jogo_seguido={n:b.length,placar_menos_mercado:av(b.map(r=>r.act-r.mkt)).toFixed(2),menos_bateu:(b.filter(r=>r.act<r.mkt).length+'/'+b.length)};
let fav=0,favc=0,ov=0,ovn=0,big=0,bigc=0,ml=0,mln=0;
for(const g of games){if(g.tot==null||g.spread==null)continue;const t=g.hs+g.as;if(t!=g.tot){ovn++;ov+=t>g.tot}
 const m=g.hs-g.as,cov=m+g.spread;if(cov!=0){fav++;const fc=g.spread<0?cov>0:cov<0;favc+=fc;if(Math.abs(g.spread)>=8.5){big++;bigc+=fc}}
 if(g.spread!=0){mln++;ml+=(g.spread<0)==(m>0)}}
out.apostas_do_publico={mais_do_jogo:`${ov}/${ovn}`,favorito_handicap:`${favc}/${fav}`,favorito_8_5_ou_mais_handicap:`${bigc}/${big}`,favorito_vencedor:`${ml}/${mln}`};
JSON.stringify(out,null,1)
