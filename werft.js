/* Schiffswerft: Bauteile, Bauplan und Schiffsphysik. Reine Rechnung ohne Anzeige.
   Ein Plan hat 5 Ebenen mit je 14 Reihen (Reihe 0 = Bug) und 7 Spalten (links = Backbord). Jedes Feld ist 1,15 m breit und 1,75 m lang.
   Ebene 0 unterer Rumpf, 1 oberer Rumpf, 2 Deck, 3 Aufbauten auf dem Deck, 4 Aufbauten auf dem Kajütdach.
   Gewichte in Tonnen, Längen in Metern. Texte sind deutsch und werden bei der Anzeige übersetzt (sprachen.js). */
(()=>{
const C=7,R=14,N=C*R,CX=1.15,CZ=1.75,A=CX*CZ,H0=1.2,H1=1.5,HULL=H0+H1,EMPTY='.'.repeat(N);
/* l Ebenen, t Art, w Gewicht, hp Rumpfpunkte, st Festigkeit als Auflager, tr Tragkraft, sp größte Spannweite in Feldern,
   ld Last, cg Höhe des Schwerpunkts, pw Segelkraft, dmg Schaden, cr Schlafplätze, c Kosten */
const PT={
 a:{l:[0,1],t:'wall',n:'Leichte Planken',w:.35,hp:1.5,st:2,c:{wood:.6}},
 b:{l:[0,1],t:'wall',n:'Starke Planken',w:.6,hp:3.2,st:4,c:{wood:1.1}},
 c:{l:[0,1],t:'wall',n:'Kupferbeschlag',w:.75,hp:5,st:6,c:{wood:1.1,stone:.5,gold:1}},
 d:{l:[0],t:'floor',n:'Bodenplanken',w:.3,hp:.8,c:{wood:.4}},
 e:{l:[0],t:'floor',n:'Kiel',w:.6,hp:2,keel:1,c:{wood:.8}},
 f:{l:[0],t:'floor',n:'Ballast',w:1.7,hp:.6,c:{wood:.3,stone:1.5}},
 g:{l:[1],t:'post',n:'Holzstütze',w:.15,hp:.5,st:3,c:{wood:.4}},
 h:{l:[1],t:'post',n:'Schott',w:.45,hp:3,st:6,c:{wood:1}},
 i:{l:[2],t:'deck',n:'Leichtes Deck',w:.15,hp:.4,tr:2,sp:1,c:{wood:.3}},
 j:{l:[2],t:'deck',n:'Starkes Deck',w:.3,hp:.9,tr:4.5,sp:2,c:{wood:.6}},
 k:{l:[2],t:'deck',n:'Ladeluke',w:.08,hp:.2,tr:0,sp:1,c:{wood:.2}},
 m:{l:[3],t:'mast',n:'Kleiner Mast',w:.7,cg:4.6,pw:1,c:{wood:4,cloth:2}},
 n:{l:[3],t:'mast',n:'Großer Mast',w:1.6,cg:6.2,pw:2.1,c:{wood:9,cloth:5}},
 o:{l:[3],t:'mast',n:'Lateinermast',w:.8,cg:4,pw:1.05,lat:1,c:{wood:5,cloth:3}},
 p:{l:[3,4],t:'gun',n:'Drehbasse',w:.25,ld:1,cg:.6,dmg:5,c:{stone:3,gold:1}},
 q:{l:[3,4],t:'gun',n:'Kanone',w:.9,ld:2,cg:.5,dmg:9.5,c:{wood:1,stone:6,gold:4}},
 r:{l:[3,4],t:'gun',n:'Schwere Kanone',w:1.7,ld:3.5,cg:.5,dmg:14,c:{wood:2,stone:10,gold:10}},
 s:{l:[3],t:'cabin',n:'Kajüte',w:.45,ld:1,cg:.95,tr:1,cr:1,hp:1.5,c:{wood:2}},
 t:{l:[3],t:'cabin',n:'Offizierskajüte',w:.8,ld:1.5,cg:.95,tr:2.5,cr:2,hp:3,c:{wood:3,cloth:1,gold:2}},
 u:{l:[3,4],t:'helm',n:'Pinne',w:.1,ld:.3,cg:.5,ag:.85,c:{wood:1}},
 v:{l:[3,4],t:'helm',n:'Steuerrad',w:.25,ld:.6,cg:.8,ag:1.08,c:{wood:3,gold:2}},
 w:{l:[3,4],t:'extra',n:'Vorratsfass',w:.35,ld:.8,cg:.5,food:1,c:{wood:1}},
 x:{l:[3,4],t:'extra',n:'Laterne',w:.05,ld:.2,cg:1,c:{wood:1,gold:1}}};
const GRP={wall:'Bordwand',floor:'Boden',post:'Stützen',deck:'Deck',mast:'Masten',gun:'Kanonen',cabin:'Kajüten',helm:'Ruderanlage',extra:'Zubehör'};
const LAY=['Unterer Rumpf','Oberer Rumpf','Deck','Auf dem Deck','Auf dem Kajütdach'],BOW=['Spitzer Bug','Runder Bug','Platter Bug'],STERN=['Glattes Heck','Rundes Heck'],PAINT=6;
const blank=()=>({bow:0,st:0,col:0,g:Array.from({length:5},()=>EMPTY)});
const enc=d=>'1'+d.bow+d.st+d.col+d.g.join('');
const dec=s=>{if(typeof s!=='string'||s.length!==4+5*N||!/^1[0-2][01][0-5][.a-km-x]+$/.test(s))return null;const g=[0,1,2,3,4].map(l=>s.slice(4+l*N,4+(l+1)*N));for(let l=0;l<5;l++)for(const q of g[l])if(q!=='.'&&!PT[q].l.includes(l))return null;return{bow:+s[1],st:+s[2],col:+s[3],g}};
const put=(d,l,i,q)=>{d.g[l]=d.g[l].slice(0,i)+q+d.g[l].slice(i+1)};
const nb4=i=>{const c=i%C,r=(i-c)/C,o=[];if(c)o.push(i-1);if(c<C-1)o.push(i+1);if(r)o.push(i-C);if(r<R-1)o.push(i+C);return o};
const edge=i=>{const c=i%C;return !c||c===C-1||i<C||i>=N-C};
const nb8=i=>{const c=i%C,r=(i-c)/C,o=[];for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)if((a||b)&&c+a>=0&&c+a<C&&r+b>=0&&r+b<R)o.push(i+a+b*C);return o};
/* Wasser sucht sich seinen Weg: von außen durch alle Felder, die pass erlaubt */
const flood=pass=>{const s=new Set,q=[];for(let i=0;i<N;i++)if(edge(i)&&pass(i)){s.add(i);q.push(i)}while(q.length)for(const j of nb4(q.pop()))if(!s.has(j)&&pass(j)){s.add(j);q.push(j)}return s};
/* Undichte Stellen je Rumpfebene: breach = Wasser von der Seite, hole = Loch nach unten */
function leaks(d){const[a,b]=d.g,wall=(g,i)=>g[i]!=='.'&&PT[g[i]].t==='wall',o0=flood(i=>a[i]==='.'),o1=flood(i=>!wall(b,i)&&a[i]==='.'),br0=[],br1=[],h0=[],h1=[];
 for(let i=0;i<N;i++){if(a[i]==='.'){if(!o0.has(i))h0.push(i)}else if(!wall(a,i)&&(edge(i)||nb4(i).some(j=>o0.has(j))))br0.push(i);
  if(wall(b,i))continue;if(a[i]!=='.'){if(edge(i)||nb4(i).some(j=>o1.has(j)))br1.push(i)}else if(!o1.has(i)&&!h0.includes(i))h1.push(i)}
 return{br0,br1,h0,h1,o0,o1}}
/* Auflager unter dem Deck: Bordwände und Stützen. Liefert je Feld Abstand und Festigkeit des besten Auflagers */
function support(d,i){const b=d.g[1],r=(i/C)|0,c=i%C;let best={n:99,st:0};for(let j=0;j<N;j++){const q=PT[b[j]];if(!q||!q.st||q.t==='post'&&d.g[0][j]==='.')continue;const n=Math.max(Math.abs(((j/C)|0)-r),Math.abs(j%C-c));if(n>2)continue;if(n<best.n||n===best.n&&q.st>best.st)best={n,st:q.st}}return best}
const carry=(d,i)=>{const k=PT[d.g[2][i]];if(!k)return 0;const s=support(d,i);return Math.max(0,Math.min(k.tr,s.st)-s.n)};
/* Alles prüfen und ausrechnen */
function check(d){const errs=[],E=(k,cells=[],a=[])=>errs.push({k,cells,a}),[a,b,dk,o3,o4]=d.g,H=[],all=(g,f)=>{const o=[];for(let i=0;i<N;i++)if(g[i]!=='.'&&f(PT[g[i]],i))o.push(i);return o},at=(l,x)=>x.map(i=>[l,i]),col=i=>i%C,row=i=>(i/C)|0;
 for(let i=0;i<N;i++)if(a[i]!=='.'||b[i]!=='.')H.push(i);
 const L0=all(a,()=>1);if(!L0.length){E('Zeichne zuerst den unteren Rumpf.');return{ok:false,errs,st:null,cost:cost(d)}}
 // Ein Stück?
 {const s=new Set([L0[0]]),q=[L0[0]];while(q.length)for(const j of nb4(q.pop()))if(a[j]!=='.'&&!s.has(j)){s.add(j);q.push(j)}const x=L0.filter(i=>!s.has(i));if(x.length)E('Der Rumpf besteht aus mehreren Teilen.',at(0,x))}
 const rows=[...new Set(L0.map(row))],len=Math.max(...rows)-Math.min(...rows)+1,wid=Math.max(...H.map(col))-Math.min(...H.map(col))+1;
 if(len<4||wid<3)E('Der Rumpf ist zu klein: mindestens 4 Felder lang und 3 breit.');
 const lk=leaks(d);
 if(lk.br0.length)E('Hier läuft seitlich Wasser in den unteren Rumpf. Bordwand fehlt.',at(0,lk.br0));if(lk.h0.length)E('Loch im Boden: Hier fehlen Planken.',at(0,lk.h0));
 if(lk.br1.length)E('Im oberen Rumpf fehlt Bordwand, Wellen schlagen hinein.',at(1,lk.br1));if(lk.h1.length)E('Loch im Boden: Hier fehlen Planken.',at(1,lk.h1));
 {const x=all(b,(q,i)=>q.t==='wall'&&a[i]==='.'&&!nb8(i).some(j=>a[j]!=='.'));if(x.length)E('Die Bordwand ragt zu weit hinaus und bricht ab.',at(1,x))}
 {const x=all(b,(q,i)=>q.t==='post'&&a[i]==='.');if(x.length)E('Eine Stütze steht nicht auf dem Boden.',at(1,x))}
 // Kiel
 if(len>7){let m=0;for(let c=0;c<C;c++){let n=0;for(let r=0;r<R;r++){n=PT[a[r*C+c]]?.keel?n+1:0;m=Math.max(m,n)}}if(m<len*.6)E('Der Rumpf bricht im Seegang durch. Leg einen Kiel über mindestens {0} Felder am Stück.',[],[Math.ceil(len*.6)])}
 // Deck
 {const x=H.filter(i=>dk[i]==='.'&&(a[i]!=='.'||b[i]!=='.'));if(x.length)E('Das Deck hat Lücken, Gischt läuft in den Rumpf.',at(2,x));const y=all(dk,(q,i)=>!H.includes(i));if(y.length&&!lk.br0.length&&!lk.h0.length&&!lk.br1.length&&!lk.h1.length)E('Dieses Deck hängt in der Luft.',at(2,y));
  const z=all(dk,(q,i)=>H.includes(i)&&support(d,i).n>q.sp);if(z.length)E('Das Deck biegt sich durch. Setz eine Stütze darunter oder nimm starkes Deck.',at(2,z))}
 // Aufbauten
 {const x=all(o3,(q,i)=>dk[i]==='.');if(x.length)E('Hier fehlt das Deck darunter.',at(3,x));const y=all(o4,(q,i)=>PT[o3[i]]?.t!=='cabin');if(y.length)E('Hier fehlt die Kajüte darunter.',at(4,y));
  const z=all(o3,(q,i)=>dk[i]!=='.'&&q.t!=='mast'&&q.ld+(PT[o4[i]]?.ld||0)>carry(d,i)+1e-9);if(z.length)E('Zu schwer für das Deck. Nimm stärkeres Deck, stärkere Bordwand oder eine Stütze.',at(3,z));
  const w=all(o4,(q,i)=>PT[o3[i]]?.t==='cabin'&&q.ld>PT[o3[i]].tr);if(w.length)E('Zu schwer für das Kajütdach.',at(4,w))}
 // Masten
 const ms=all(o3,q=>q.t==='mast');{if(!ms.length)E('Ohne Mast kein Segel.');const x=ms.filter(i=>!PT[a[i]]?.keel);if(x.length)E('Ein Mast muss auf dem Kiel stehen.',at(3,x));const y=ms.filter(i=>PT[b[i]]?.t==='wall'||dk[i]==='k');if(y.length)E('Hier passt der Mast nicht durch den Rumpf.',at(3,y));
  const z=ms.filter(i=>ms.some(j=>j!==i&&Math.abs(row(j)-row(i))<3));if(z.length)E('Die Masten stehen zu eng, die Segel stoßen aneinander.',at(3,z))}
 // Kanonen: ganz außen, sonst schießen sie ins eigene Schiff
 const HD=[...Array(N).keys()].filter(i=>dk[i]!=='.'||H.includes(i)),ext=r=>{const x=HD.filter(i=>row(i)===r).map(col);return x.length?[Math.min(...x),Math.max(...x)]:[0,0]},guns=[[],[]];
 {const bad=[[],[]];[o3,o4].forEach((g,k)=>all(g,q=>q.t==='gun').forEach(i=>{const[l,r]=ext(row(i)),c=col(i);if(c===l&&(l!==r||guns[0].length<=guns[1].length))guns[0].push([i,k,PT[g[i]].dmg]);else if(c===r)guns[1].push([i,k,PT[g[i]].dmg]);else bad[k].push(i)}));if(bad[0].length+bad[1].length)E('Kanonen gehören an die Bordwand, sonst treffen sie das eigene Schiff.',[...at(3,bad[0]),...at(4,bad[1])])}
 if(Math.max(guns[0].length,guns[1].length)>12)E('Höchstens 12 Kanonen je Seite.');
 // Ruder
 const hl=[...all(o3,q=>q.t==='helm').map(i=>[3,i]),...all(o4,q=>q.t==='helm').map(i=>[4,i])];if(!hl.length)E('Es fehlt eine Pinne oder ein Steuerrad.');else if(hl.length>1)E('Ein Schiff braucht genau ein Ruder.',hl);
 // Gewicht und Schwerpunkt. x nach Backbord, z nach vorn, y ab Unterkante Kiel
 let W=0,mx=0,my=0,mz=0,hp=0,cr=0,food=0,pw=0,lat=0;const add=(w,x,y,z)=>{W+=w;mx+=w*x;my+=w*y;mz+=w*z},X=i=>(3-col(i))*CX,Z=i=>-row(i)*CZ,YB=[.45,H0+H1/2,HULL,HULL,HULL+1.95];
 d.g.forEach((g,l)=>{for(let i=0;i<N;i++){const q=PT[g[i]];if(!q)continue;add(q.w,X(i),l===0&&q.t==='floor'?.2:YB[l]+(q.cg||0),Z(i));hp+=q.hp||0;cr+=q.cr||0;food+=q.food||0;if(q.pw){pw+=q.pw;if(q.lat)lat+=q.pw}}});
 cr=Math.min(13,2+Math.floor(H.length/12)+cr);
 // Auftrieb
 const n0=L0.length,n1=H.length,mean=(l,f)=>l.reduce((s,i)=>s+f(i),0)/l.length;add(1.5+cr*.1,mean(L0,X),.7,mean(L0,Z));
 const V0=n0*A*.8*H0;let dr,xB=mean(L0,X),zB=mean(L0,Z),yB;if(W<=V0){dr=W/(n0*A*.8);yB=dr*.55}else{const v=W-V0;dr=H0+v/(n1*A*.95);yB=(V0*H0*.55+v*(H0+dr)/2)/W;xB=(V0*xB+v*mean(H,X))/W;zB=(V0*zB+v*mean(H,Z))/W}
 const wl=W<=V0?L0:H,fl=Math.min(1,dr/H0)*.75,rn=(l,r)=>l.filter(i=>row(i)===r).length*CX,I=(()=>{let s=0;for(let r=0;r<R;r++){const p=rn(L0,r),x=p?p+(rn(H,r)-p)*fl:0;s+=CZ*x**3/12*.85}return s})(),IL=wl.reduce((s,i)=>s+A*(Z(i)-zB)**2+A*CZ*CZ/12,0)*.85;
 const yG=my/W,gm=yB+I/W-yG,gml=yB+IL/W-yG,heel=Math.atan((mx/W-xB)/Math.max(.05,gm))*57.3,trim=Math.atan((mz/W-zB)/Math.max(.05,gml))*57.3,fb=HULL-dr;
 if(fb<.6)E('Zu schwer: Das Schiff liegt zu tief, Wellen laufen über das Deck.');if(gm<.45)E('Das Schiff kentert. Bau breiter, leichter nach oben oder leg Ballast in den Boden.');else if(Math.abs(heel)>5)E(heel>0?'Das Schiff liegt schief nach Backbord. Verteile das Gewicht.':'Das Schiff liegt schief nach Steuerbord. Verteile das Gewicht.');if(gml>.45&&Math.abs(trim)>3)E(trim>0?'Das Schiff ist buglastig. Verteile das Gewicht.':'Das Schiff ist hecklastig. Verteile das Gewicht.');
 // Fahrwerte: lange, schlanke Rümpfe laufen schneller, Segelfläche muss zum Gewicht passen
 const Lm=len*CZ,Bm=Math.max(...rows.map(r=>L0.filter(i=>row(i)===r).length))*CX,cu=all(a,q=>q===PT.c).length/n0,spd=Math.min(37,8*Math.sqrt(Lm)*(1-Math.exp(-27*pw/W**.6667*.55))*Math.min(1.08,Math.max(.88,.88+.045*(Lm/Bm-1.5)))*[1.04,1,.93][d.bow]*(1+.08*cu)),sum=g=>g.reduce((s,q)=>s+q[2],0);
 const ag=(hl[0]?PT[d.g[hl[0][0]][hl[0][1]]].ag:.5)*Math.min(1.25,Math.max(.72,1.42-.028*Lm))*(1+.12*(pw?lat/pw:0));
 return{ok:!errs.length,errs,cost:cost(d),st:{max:Math.round(Math.min(560,42+hp*[1,1.04,1.1][d.bow])),guns,dmgs:guns.map(sum),spd:Math.round(spd*10)/10,ag,crew:cr,lat:pw?lat/pw:0,food:Math.min(.45,food*.09),len,wid,wt:W,dr,fb,gm,heel,trim,yG,yB,zG:mz/W,zB,cover:H,ext}}}
const cnt=d=>{const n={};for(const g of d.g)for(const q of g)if(q!=='.')n[q]=(n[q]||0)+1;return n};
const cost=d=>{const n=cnt(d),o={};for(const q in n)for(const r in PT[q].c)o[r]=(o[r]||0)+n[q]*PT[q].c[r];for(const r in o)o[r]=Math.ceil(o[r]-1e-9);return o};
/* Umbau: neue Teile kosten voll, übrige Teile bringen die Hälfte zurück */
const diff=(d,old)=>{if(!old)return cost(d);const n=cnt(d),m=cnt(old),o={};for(const q of new Set([...Object.keys(n),...Object.keys(m)])){const k=(n[q]||0)-(m[q]||0);for(const r in PT[q].c)o[r]=(o[r]||0)+k*PT[q].c[r]*(k<0?.5:1)}for(const r in o)o[r]=Math.ceil(o[r]-1e-9);return o};
/* Lücken schließen: Bordwände, Boden, Deck und Stützen ergänzen */
function close(d,use={}){const w=use.wall||'a',f=use.floor||'d',k=use.deck&&use.deck!=='k'?use.deck:'i',p=use.post||'g';if(d.g[0]===EMPTY)return 0;const o=enc(d);
 for(let n=0;n<6;n++){const l=leaks(d);if(!l.br0.length&&!l.h0.length)break;for(const i of l.h0)put(d,0,i,f);for(const i of l.br0){if(edge(i))put(d,0,i,w);for(const j of nb4(i))if(l.o0.has(j)&&d.g[0][j]==='.')put(d,0,j,w)}}
 for(let n=0;n<6;n++){const l=leaks(d);if(!l.br1.length&&!l.h1.length)break;for(const i of[...l.br1,...l.h1])put(d,1,i,w)}
 for(let i=0;i<N;i++)if((d.g[0][i]!=='.'||d.g[1][i]!=='.')&&d.g[2][i]==='.')put(d,2,i,k);
 for(let n=0;n<20;n++){let b=-1,m=0;const bad=[];for(let i=0;i<N;i++){const q=PT[d.g[2][i]];if(q&&support(d,i).n>q.sp)bad.push(i)}if(!bad.length)break;for(let i=0;i<N;i++){if(d.g[1][i]!=='.'||d.g[0][i]==='.'||PT[d.g[3][i]]?.t==='mast')continue;const c=bad.filter(j=>Math.max(Math.abs((j/C|0)-(i/C|0)),Math.abs(j%C-i%C))<=1).length;if(c>m||c===m&&c&&i%C===3&&b%C!==3){m=c;b=i}}if(b<0)break;put(d,1,b,p)}
 return enc(d)!==o}
/* Vorlagen: Breite je Reihe ab Bug für oberen und unteren Rumpf, dazu die Aufbauten */
function tpl(k){const T=[
 {n:'Kutter',r:3,w1:[1,3,5,5,5,5,3],w0:[0,1,3,3,3,3,3],wall:'a',deck:'i',o:[[3,3,3,'m'],[3,2,1,'p'],[3,2,5,'p'],[3,4,1,'q'],[3,4,5,'q'],[3,5,3,'u']]},
 {n:'Brigg',r:1,w1:[1,3,5,5,5,5,5,5,5,5,3],w0:[0,1,3,3,3,3,3,3,3,3,3],wall:'b',deck:'j',ball:[3,5,7],o:[[3,2,3,'m'],[3,6,3,'n'],...[3,4,5,6,7].flatMap(r=>[[3,r,1,'q'],[3,r,5,'q']]),...[8,9].flatMap(r=>[2,3,4].map(c=>[3,r,c,'s'])),[4,8,3,'v'],[3,5,2,'w']]},
 {n:'Galeone',r:0,col:2,w1:[1,3,5,7,7,7,7,7,7,7,7,7,7,5],w0:[0,1,3,5,5,5,5,5,5,5,5,5,5,3],wall:'b',deck:'j',ball:[4,6,8,10],o:[[3,2,3,'m'],[3,6,3,'n'],[3,10,3,'o'],...[3,5,7,9].flatMap(r=>[[3,r,0,'r'],[3,r,6,'r']]),...[4,6,8].flatMap(r=>[[3,r,0,'q'],[3,r,6,'q']]),...[11,12].flatMap(r=>[1,2,3,4,5].map(c=>[3,r,c,'t'])),[1,11,3,'h'],[4,11,3,'v'],[4,12,1,'x'],[4,12,5,'x'],[3,8,2,'w'],[3,8,4,'w']]}][k],d=blank();d.col=T.col||0;
 const rowOf=(w,l,fl)=>w.forEach((n,r)=>{for(let j=0;j<n;j++)put(d,l,(r+T.r)*C+3-(n>>1)+j,fl)});rowOf(T.w0,0,'d');rowOf(T.w1,2,T.deck);
 const g0=d.g[0],bnd=(g,i)=>edge(i)||nb4(i).some(j=>g[j]==='.');for(let i=0;i<N;i++){if(g0[i]!=='.'){put(d,0,i,bnd(g0,i)?T.wall:i%C===3?'e':'d')}if(d.g[2][i]!=='.'&&bnd(d.g[2],i))put(d,1,i,T.wall)}
 for(const r of T.ball||[])for(const c of[2,4])if(PT[d.g[0][(r+T.r)*C+c]]?.t==='floor')put(d,0,(r+T.r)*C+c,'f');for(const[l,r,c,q]of T.o)put(d,l,(r+T.r)*C+c,q);close(d,{wall:T.wall,deck:T.deck});return{n:T.n,d}}
const W={C,R,N,CX,CZ,H0,H1,HULL,PT,GRP,LAY,BOW,STERN,PAINT,blank,enc,dec,put,check,cost,diff,close,tpl,carry,support,leaks};
if(typeof window!=='undefined')window.WERFT=W;else module.exports=W;
})();
