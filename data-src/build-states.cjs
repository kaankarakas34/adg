const fs=require('fs');
const csv=fs.readFileSync('fluoridation-2022.csv','utf8').trim().split('\n').slice(1).map(l=>l.split(','));
const pick=(q,y,ab)=>{const r=require('./cdi-'+q+'.json').find(r=>r.locationabbr==ab&&r.yearstart==y&&r.datavaluetypeid=='CRDPREV');return r&&r.datavalue!=null?+r.datavalue:null};
const names={};require('./cdi-ORH06.json').forEach(r=>names[r.locationdesc]=r.locationabbr);
const out=csv.map(([state,pct,cws,fl,rank])=>{const ab=names[state];if(!ab)throw state;
 let visit=pick('ORH06','2022',ab),visitYear=2022;
 if(ab==='MS'){visit=pick('ORH06','2020',ab);visitYear=2020;}
 return {state,abbr:ab,slug:state.toLowerCase().replace(/ /g,'-'),
 fluoridationPct:+pct,cwsPopulation:+cws,fluoridatedPopulation:+fl,fluoridationRank:+rank,
 adultDentalVisitPct:visit,adultDentalVisitYear:visitYear,
 noTeethLost18to64Pct:pick('ORH01','2022',ab),allTeethLost65PlusPct:pick('ORH03','2022',ab),
 childDentalVisitPct:pick('ORH04','2020',ab)}});
const us={fluoridationPct:72.3,adultDentalVisitPct:pick('ORH06','2022','US'),noTeethLost18to64Pct:pick('ORH01','2022','US'),allTeethLost65PlusPct:pick('ORH03','2022','US'),childDentalVisitPct:pick('ORH04','2020','US')};
fs.writeFileSync('states.json',JSON.stringify({us,states:out},null,1));
console.log(out.length, JSON.stringify(us)); console.log(out.filter(s=>Object.values(s).some(v=>v===null)).map(s=>s.abbr));
const ex=['adultDentalVisitPct','noTeethLost18to64Pct','allTeethLost65PlusPct','childDentalVisitPct'];ex.forEach(k=>{const v=out.map(s=>s[k]).sort((a,b)=>a-b);console.log(k,v[0],v[1],v[v.length-1])});
