const HOME=[12.96746,77.70272], END=[12.86982,74.84301];
const gm=(wp)=>`https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent('Doddanekkundi, Bengaluru')}&destination=${encodeURIComponent('Mangaluru, Karnataka')}&travelmode=driving&waypoints=${encodeURIComponent(wp.join('|'))}`;
const META={
  charmadi:{name:'Charmadi Ghat',via:'Hassan, Belur, Mudigere',c:'#1d6b48',traffic:1.2,total:'8–9 hrs',totalVia:'8½–9½ hrs',
    text:'The better drive of the two: coffee estates, then hairpins down through rainforest. The ghat is narrow, so do it in daylight.',
    roads:'NH75 to Hassan, SH110 to Belur, then NH73 to Mangaluru.',
    way:['Belur, Karnataka','Kottigehara, Karnataka']},
  shiradi:{name:'Shiradi Ghat',via:'Hassan, Sakleshpur',c:'#2459b8',traffic:1.2,total:'7–8 hrs',totalVia:'7½–8½ hrs',
    text:'The quicker and easier one. Mostly four-lane, apart from a 26 km two-lane ghat section shared with trucks.',
    roads:'NH75 to BC Road, then NH73 for the last stretch.',
    way:['Sakleshpur, Karnataka','Gundya, Karnataka']}
};
const KN={Nelamangala:'ನೆಲಮಂಗಲ',Kunigal:'ಕುಣಿಗಲ್',Yediyur:'ಎಡಿಯೂರು','Bellur Cross':'ಬೆಳ್ಳೂರು ಕ್ರಾಸ್',Channarayapatna:'ಚನ್ನರಾಯಪಟ್ಟಣ',Hassan:'ಹಾಸನ',Belur:'ಬೇಲೂರು',Mudigere:'ಮೂಡಿಗೆರೆ',Kottigehara:'ಕೊಟ್ಟಿಗೆಹಾರ',Charmadi:'ಚಾರ್ಮಾಡಿ',Ujire:'ಉಜಿರೆ',Belthangady:'ಬೆಳ್ತಂಗಡಿ','BC Road':'ಬಿ.ಸಿ. ರೋಡ್',Sakleshpur:'ಸಕಲೇಶಪುರ',Gundya:'ಗುಂಡ್ಯ',Uppinangady:'ಉಪ್ಪಿನಂಗಡಿ',Doddanekkundi:'ದೊಡ್ಡನೆಕ್ಕುಂದಿ',Mangaluru:'ಮಂಗಳೂರು'};
const NOTE={Nelamangala:'You leave the city here. Turn onto NH75.',Hassan:{charmadi:'Last big town, so fill up. Turn off NH75 for Belur.',shiradi:'Last big town before the ghat, so fill up.'},Belur:'The 12th-century Chennakeshava temple is in town.',Kottigehara:'Top of the ghat. Check the road is open before you start down.',Charmadi:'Bottom of the ghat.',Ujire:'Dharmasthala is a short detour south.',Sakleshpur:'The bypass skirts the town. The ghat starts soon after.',Gundya:'You’re through the ghat.','BC Road':{all:'Join NH73 for the last stretch into the city.',charmadi:'NH75 from Shiradi joins here for the last stretch.'},Yediyur:'The best breakfast stretch is just around here.',};
const note=(s,r)=>{const n=NOTE[s];return !n?'':typeof n==='string'?n:(n[r]||n.all||'')};
const BIG=['Hassan','Kottigehara','Sakleshpur','Belur','Nelamangala','BC Road','Gundya'];
/* Ratings, review counts and opening times checked on Google Maps, 26 December 2026. */
const FOOD={
  paakashala:{name:'Paakashala',dish:'Idli, dosa, filter coffee',rating:4.3,n:'13,524',open:6,close:23,q:'Paakashala Yediyur NH75'},
  swathi:{name:'Swathi Delicacy',dish:'Big vegetarian highway stop',rating:4.3,n:'32,184',open:6.5,close:22,q:'Swathi Delicacy Yediyur Kunigal'},
  mayura:{name:'Hotel Mayura',dish:'Khara bath, idli-vada, dosa',rating:4.2,n:'11,012',open:6,close:22.5,q:'Hotel Mayura Bellur Cross'},
  ossoor:{name:'The Ossoor',dish:'Vegetarian meals, snacks, coffee',rating:3.9,n:'7,221',open:6.5,close:23,q:'The Ossoor Sakleshpur',warn:'It’s on the old road just before the bypass, so watch for the turn.'}
};
/* Optional city breakfasts. meal = queue plus eating time in hours, an estimate. */
const VIA={
  ctr:{name:'CTR',full:'CTR (Shri Sagar), Malleshwaram',dish:'Benne masala dosa',rating:4.3,n:'38,025',open:7,close:12.5,meal:5/6,q:'CTR Shri Sagar Malleshwaram',way:'Central Tiffin Room, Malleshwaram, Bengaluru'},
  vb:{name:'Vidyarthi Bhavan',full:'Vidyarthi Bhavan, Basavanagudi',dish:'Masala dosa',rating:4.2,n:'59,298',open:6.5,close:12,meal:1,q:'Vidyarthi Bhavan Basavanagudi',way:'Vidyarthi Bhavan, Basavanagudi, Bengaluru'}
};
/* Named highlights: [symbol, name, stretch start km, stretch end km, pin km, note]. No stretch means a single spot. */
const EARLY=[['boulder','Granite hills',56,96,76,'Bare rock hills rise out of dry farmland.'],['palm','Coconut groves',128,166,146,'Long, open stretches lined with coconut palms.']];
const HL={
  charmadi:[...EARLY,['temple','Belur temple',0,0,246.3,'12th-century Hoysala temple, right in town.'],['coffee','Coffee estates',252,293,272,'Shaded coffee slopes around Mudigere.'],['ghat','Charmadi Ghat hairpins',295,319,302,'The best driving of the trip. Narrow and twisty, so take it slowly.'],['forest','Rainforest',0,0,313,'Dense Western Ghats forest on the lower half of the descent.'],['areca','Arecanut plantations',321,350,338,'Tall, thin arecanut palms on both sides.'],['lake','Netravati river',0,0,370,'The river keeps you company towards the coast.'],['boat','Arabian Sea',0,0,397,'You’ve reached the coast.']],
  shiradi:[...EARLY,['coffee','Coffee estates',212,250,226,'Coffee slopes on the way to Sakleshpur.'],['fort','Manjarabad Fort',0,0,246,'Star-shaped fort just past Sakleshpur.'],['ghat','Shiradi Ghat',252,278,260,'The two-lane descent, shared with trucks.'],['forest','Rainforest and streams',0,0,272,'Dense Western Ghats forest along the lower ghat.'],['areca','Arecanut and rubber',280,317,300,'Plantations on both sides.'],['lake','Netravati river',0,0,334,'The river keeps you company towards the coast.'],['boat','Arabian Sea',0,0,366,'You’ve reached the coast.']]
};
const BAND={boulder:'#b98a4e',palm:'#7fae3f',coffee:'#8a4b2a',ghat:'#0f4a35',areca:'#4f9a4a'};

const $=s=>document.querySelector(s), R=TRIP.routes;
const state={route:'charmadi',via:null,leave:6};
const use=k=>`<svg viewBox="0 0 40 40" aria-hidden="true"><use href="#s-${k}"/></svg>`;
const rnd=n=>{const x=Math.sin(n*127.1+31.7)*43758.5453;return x-Math.floor(x)};
const lerp=(a,b,t)=>a+(b-a)*t;
const clock=h=>{let m=Math.round((((h%24)+24)%24)*60)%1440;const H=Math.floor(m/60);return `${H%12||12}:${String(m%60).padStart(2,'0')} ${H<12?'am':'pm'}`};
const round5=h=>Math.round(h*12)/12;
const baseHours=(r,km)=>{const p=[{km:0,h:0},...R[r].stops,{km:R[r].km,h:R[r].hours}];for(let i=1;i<p.length;i++)if(km<=p[i].km)return lerp(p[i-1].h,p[i].h,(km-p[i-1].km)/((p[i].km-p[i-1].km)||1))*META[r].traffic;return R[r].hours*META[r].traffic};
const zone=(r,km)=>ZONES[r].find(z=>km<=z[0]);
const posAt=(r,km)=>{const L=R[r].line;let a=0,b=L.length-1;while(b-a>1){const m=(a+b)>>1;L[m][2]<=km?a=m:b=m}const t=(km-L[a][2])/((L[b][2]-L[a][2])||1);return[lerp(L[a][0],L[b][0],t),lerp(L[a][1],L[b][1],t)]};
/* A chosen detour shifts every distance and time after the point where it rejoins the route. */
const detour=(r,id)=>{const d=TRIP.detours[id],v=VIA[id],t=META[r].traffic,arrive=state.leave+d.h*t,wait=arrive<v.open?v.open-arrive:0;return{arrive,wait,go:arrive+wait+v.meal,shift:wait+v.meal+d.addH*t,km:d.addKm}};
const past=km=>state.via&&km>=TRIP.detours[state.via].rejoin;
const hoursTo=(r,km)=>baseHours(r,km)+(past(km)?detour(r,state.via).shift:0);
const dist=km=>Math.round(km+(past(km)?TRIP.detours[state.via].addKm:0));
const foods=()=>Object.keys(R[state.route].food).map(id=>{const f=FOOD[id],t=TRIP.food[id],along=R[state.route].food[id][0];return{id,...f,lat:t.lat,lon:t.lon,km:dist(along),eta:state.leave+hoursTo(state.route,along)}});
const openText=f=>{const h=((f.eta%24)+24)%24;return h>=f.open&&h<f.close?`<span class="ok">Listed as open then (from ${clock(f.open)})</span>`:`<span class="no">Listed as closed then (opens ${clock(f.open)})</span>`};
/* 32,184 becomes 32k; 7,221 becomes 7.2k */
const short=n=>{const k=+n.replace(/,/g,'')/1000;return (k<10?k.toFixed(1).replace('.0',''):Math.round(k))+'k'};
const mapLink=f=>`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(f.q)}`;

/* ---------- side panel ---------- */
function panel(){
  const r=state.route,m=META[r],d=R[r];
  document.documentElement.style.setProperty('--route',m.c);
  $('#tabs').innerHTML=Object.entries(META).map(([k,v])=>`<button type="button" data-r="${k}" style="--c:${v.c}" aria-pressed="${k===r}"><i></i><span><b>${v.name}</b>${v.via}</span><span class="num">${dist(R[k].km)} km<br><span class="hrs">${state.via?v.totalVia:v.total}</span></span></button>`).join('');
  $('#summary').innerHTML=`<p>${m.text}</p><p class="meta">${m.roads}</p><a href="${gm([state.via?VIA[state.via].way:'Yediyur, Kunigal, Karnataka',...m.way])}" target="_blank" rel="noopener">Open this route in Google Maps</a>`;
  lists();
  $('#fine').innerHTML=`Distances follow mapped roads from central Doddanekkundi. Arrival times add ${Math.round((m.traffic-1)*100)}% for traffic and don’t include breaks, except a city breakfast if you choose one; the total under each route does. Ratings are from Google Maps, 26 December 2026. Road data © OpenStreetMap contributors, routing by OSRM.`;
}
function lists(){
  const r=state.route,d=R[r];
  document.querySelectorAll('.seg [data-via]').forEach(b=>b.setAttribute('aria-pressed',(b.dataset.via||null)===state.via));
  let t='';if(state.via){const v=VIA[state.via],x=detour(r,state.via);t=`${x.wait>1/12?`You’d get there around ${clock(round5(x.arrive))} and wait for it to open at ${clock(v.open)}.`:`You’d get there around ${clock(round5(x.arrive))}.`} Back on the road around ${clock(round5(x.go))}, allowing ${Math.round(v.meal*60)} minutes to queue and eat.`}
  $('#via-note').textContent=t;
  const st=[{name:'Doddanekkundi',km:0},...d.stops,{name:'Mangaluru',km:d.km}];
  if(state.via)st.splice(1,0,{name:VIA[state.via].name,via:1});
  $('#stops').innerHTML=st.map(s=>s.via?`<li><button type="button" data-city="1"><b>${s.name}</b><span class="t">${Math.round(TRIP.detours[state.via].km)} km, ${clock(round5(detour(r,state.via).arrive))}</span></button></li>`:`<li><button type="button" data-km="${s.km}"><b>${s.name}<span lang="kn">${KN[s.name]||''}</span></b><span class="t">${dist(s.km)} km, ${clock(round5(state.leave+hoursTo(r,s.km)))}</span></button>${note(s.name,r)?`<p>${note(s.name,r)}</p>`:''}</li>`).join('');
}

/* ---------- map ---------- */
let map,routeLayer,decor;
function initMap(){
  if(!window.L){$('#map').innerHTML='<p class="map-off">The map needs an internet connection. The stop list still works.</p>';return}
  map=L.map('map',{zoomControl:false,zoomSnap:.25,zoomAnimation:true}).setView([12.8,76.2],8).setMaxZoom(15);
  L.control.zoom({position:'topright'}).addTo(map);L.control.scale({imperial:false,position:'bottomright'}).addTo(map);
  const esri=n=>`https://server.arcgisonline.com/ArcGIS/rest/services/${n}/MapServer/tile/{z}/{y}/{x}`;
  L.tileLayer(esri('World_Physical_Map'),{maxZoom:15,maxNativeZoom:8,className:'land',attribution:'Terrain: Esri, US National Park Service. Roads © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'}).addTo(map);
  L.tileLayer(esri('World_Shaded_Relief'),{maxZoom:15,maxNativeZoom:12,className:'relief'}).addTo(map);
  const whole=L.control({position:'topleft'});whole.onAdd=()=>{const b=L.DomUtil.create('button','whole');b.type='button';b.textContent='Whole route';L.DomEvent.disableClickPropagation(b);b.onclick=()=>{map.closePopup();state.moved=false;fit()};return b};whole.addTo(map);
  routeLayer=L.layerGroup().addTo(map);decor=L.layerGroup().addTo(map);
  map.on('moveend zoomend resize',decorate);
  $('#map').addEventListener('pointerdown',()=>state.moved=true);$('#map').addEventListener('wheel',()=>state.moved=true,{passive:true});
  new ResizeObserver(()=>{map.invalidateSize();if(!state.moved)fit()}).observe($('#map'));
}
const fit=()=>{map.invalidateSize();map.fitBounds(L.latLngBounds(R[state.route].line.map(q=>[q[0],q[1]])),{padding:innerWidth>820?[70,60]:[22,40],animate:false})};
const fitCity=()=>{state.moved=true;const b=L.latLngBounds([HOME]);for(const d of Object.values(TRIP.detours))b.extend(d.line);map.fitBounds(b,{padding:innerWidth>820?[90,80]:[30,50],animate:false})};
function drawRoutes(){
  if(!map)return;routeLayer.clearLayers();
  const L0=R[state.route].line,c=META[state.route].c,cutAt=state.via?TRIP.detours[state.via].rejoin:0,ln=(p,o)=>L.polyline(p,{interactive:false,...o}).addTo(routeLayer);
  const main=cutAt?[posAt(state.route,cutAt),...L0.filter(q=>q[2]>cutAt).map(q=>[q[0],q[1]])]:L0.map(q=>[q[0],q[1]]);
  for(const [sym,,a,b] of HL[state.route])if(b)ln([posAt(state.route,a),...L0.filter(q=>q[2]>a&&q[2]<b).map(q=>[q[0],q[1]]),posAt(state.route,b)],{color:BAND[sym],weight:26,opacity:.5,lineCap:'round'});
  if(cutAt){const skip=[...L0.filter(q=>q[2]<cutAt).map(q=>[q[0],q[1]]),posAt(state.route,cutAt)];ln(skip,{color:'#fff',weight:6});ln(skip,{color:c,weight:3,opacity:.4})}
  ln(main,{color:'#fff',weight:10});
  for(const [id,d] of Object.entries(TRIP.detours))if(id!==state.via){ln(d.line,{color:'#fff',weight:6.5});ln(d.line,{color:'#a8480f',weight:3.5,dashArray:'7 6'})}
  if(state.via){ln(TRIP.detours[state.via].line,{color:'#fff',weight:10});ln(TRIP.detours[state.via].line,{color:c,weight:6})}
  ln(main,{color:c,weight:6});
}
const box=(x,y,w,h)=>({x,y,w,h}), hit=(a,b,p=0)=>a.x<b.x+b.w+p&&a.x+a.w+p>b.x&&a.y<b.y+b.h+p&&a.y+a.h+p>b.y;
function decorate(){
  if(!map)return;decor.clearLayers();
  const r=state.route,z=map.getZoom(),ll=p=>map.layerPointToLatLng(p),pt=q=>map.latLngToLayerPoint(q);
  const org=map.containerPointToLayerPoint([0,0]),sz=map.getSize(),small=sz.x<500,view=box(org.x-20,org.y-20,sz.x+40,sz.y+40);
  const inV=p=>p.x>view.x&&p.x<view.x+view.w&&p.y>view.y&&p.y<view.y+view.h;
  /* route resampled every 8 px, inside the view */
  const path=[];let prev=null,acc=0;
  for(const q of R[r].line){const p=pt(q);if(prev){const dx=p.x-prev.p.x,dy=p.y-prev.p.y,L0=Math.hypot(dx,dy);let t=8-acc;
      if(L0<4000||inV(p)||inV(prev.p))while(t<=L0){const x=prev.p.x+dx*t/L0,y=prev.p.y+dy*t/L0;if(inV({x,y}))path.push({x,y,nx:-dy/L0,ny:dx/L0,km:lerp(prev.km,q[2],t/L0)});t+=8}
      acc=(acc+L0)%8}prev={p,km:q[2]}}
  const side=[];for(const d of Object.values(TRIP.detours)){let a=null;for(const q of d.line){const p=pt(q);if(a){const n=Math.ceil(Math.hypot(p.x-a.x,p.y-a.y)/8);for(let i=0;i<n&&n<500;i++){const s={x:lerp(a.x,p.x,i/n),y:lerp(a.y,p.y,i/n)};if(inV(s))side.push(s)}}a=p}}
  const road=[...path,...side],boxes=[box(org.x,org.y,small?112:124,small?48:52),...(small?[]:[box(org.x+sz.x-52,org.y,52,86)])],inside=b=>b.x>org.x+4&&b.x+b.w<org.x+sz.x-4&&b.y>org.y+4&&b.y+b.h<org.y+sz.y-(small?20:18),free=(b,gap,pad=0)=>!boxes.some(o=>hit(b,o,pad))&&!road.some(p=>p.x>b.x-gap&&p.x<b.x+b.w+gap&&p.y>b.y-gap&&p.y<b.y+b.h+gap);
  const icon=(b,cls,html,o={})=>L.marker(ll([b.x,b.y]),{icon:L.divIcon({className:cls,html,iconSize:[b.w,b.h],iconAnchor:[0,0]}),interactive:!!o.click,keyboard:!!o.click,title:o.title||'',alt:o.title||'',zIndexOffset:o.z||0});
  const st=[{name:'Doddanekkundi',lat:HOME[0],lon:HOME[1],km:0,end:1},...R[r].stops,{name:'Mangaluru',lat:END[0],lon:END[1],km:R[r].km,end:1}];
  for(const s of st){const p=pt([s.lat,s.lon]);if(!inV(p))continue;const q=s.end?(s.km?9:20):6;boxes.push(box(p.x-q,p.y-q,q*2,q*2));
    L.circleMarker([s.lat,s.lon],{radius:s.end?9:5.5,color:s.end?'#fff':META[r].c,weight:3,fillColor:s.end?META[r].c:'#fff',fillOpacity:1}).on('click',()=>say([s.lat,s.lon],`<h3>${s.name} <span lang="kn">${KN[s.name]}</span></h3><p>${dist(s.km)} km from home, around ${clock(round5(state.leave+hoursTo(r,s.km)))}</p><p>${note(s.name,r)}</p>`)).addTo(decor)}
  /* food pins with name and rating, fanned out so they never cover each other */
  const pins=[...foods(),...Object.entries(VIA).map(([id,v])=>({id,...v,city:1,lat:TRIP.detours[id].lat,lon:TRIP.detours[id].lon}))];
  for(const f of pins){const p=pt([f.lat,f.lon]);if(!inV(p))continue;let best=null;const w=small?Math.round(52+f.name.length*6.6+short(f.n).length*6.3):Math.round(82+f.name.length*7.3+short(f.n).length*7),h=small?27:30;
    out:for(const gap of [5,1])for(const d of [30,46,62,80,100,125,150,180])for(const a of [-90,90,-60,-120,60,120,-35,-145,35,145,0,180]){const x=p.x+Math.cos(a*Math.PI/180)*(d+w*.35*Math.abs(Math.cos(a*Math.PI/180))),y=p.y+Math.sin(a*Math.PI/180)*d,b=box(x-w/2,y-h/2,w,h);if(inside(b)&&free(b,gap,4)){best={b,x,y};break out}}
    if(!best)best={b:box(p.x-w/2,p.y-50,w,h),x:p.x,y:p.y-35};boxes.push(best.b);
    L.polyline([[f.lat,f.lon],ll([best.x,best.y])],{color:'#2a2000',weight:1.8,interactive:false}).addTo(decor);
    L.circleMarker([f.lat,f.lon],{radius:4,color:'#2a2000',weight:1.5,fillColor:'#f5b82e',fillOpacity:1,interactive:false}).addTo(decor);
    icon(best.b,'pin'+(f.city?' city':'')+(state.via===f.id?' on':''),`${small?'':use('idli')}<span>${f.name}</span><b>${f.rating.toFixed(1)}</b><i>(${short(f.n)})</i>`,{click:1,title:`${f.name}, rated ${f.rating} from ${f.n} reviews${f.city?', optional detour':''}`,z:900}).on('click',()=>f.city?showVia(f.id):showFood(f)).addTo(decor)}
  /* stop names: ends first, then big towns, then the rest where they fit */
  const rank=s=>s.end?0:BIG.includes(s.name)?1:2;
  const names=(lo,hi)=>{for(const s of st.filter(s=>rank(s)>=lo&&rank(s)<=hi).sort((a,b)=>rank(a)-rank(b))){const p=pt([s.lat,s.lon]);if(!inV(p))continue;const w=s.name.length*(small?(s.end?7.6:6.5):(s.end?9:7.4))+4,h=small?(s.end?15:13):(s.end?18:15);
    for(const [x,y] of [...(s.km?[]:[[p.x-w/2,p.y+24],[p.x-w+20,p.y+24],[p.x-w/2,p.y-h-34]]),[p.x+12,p.y-h/2],[p.x-w-12,p.y-h/2],[p.x-w/2,p.y-h-11],[p.x-w/2,p.y+12],[p.x+9,p.y-h-9],[p.x+9,p.y+10],[p.x-w-9,p.y-h-9],[p.x-w-9,p.y+10],[p.x-w/2,p.y-h-24],[p.x-w/2,p.y+25],[p.x-w+14,p.y-h-14],[p.x-14,p.y-h-14]]){const b=box(x,y,w,h);if(x<org.x+4||x+w>org.x+sz.x-4)continue;if(free(b,3,2)||(s.end&&!boxes.some(o=>hit(b,o,1)))){boxes.push(b);icon(b,'lab'+(s.end?' end':''),s.name,{z:700}).addTo(decor);break}}}};
  names(0,1);
  /* highlights: a picture and its name, tied to the spot on the road */
  for(const [sym,name,a,b,km,txt] of [...HL[r]].sort((p,q)=>(q[0]==='ghat')-(p[0]==='ghat'))){const p=pt(posAt(r,km));if(!inV(p))continue;const S=small?32:50,w=Math.max(S,name.length*(small?6.2:6.9)+(small?13:16)),h=S+(small?18:21);
    place:for(const d of small?[44,56,70,86,104,124,146]:[58,74,92,112,136,164,195])for(const g of [-90,90,-65,-115,65,115,-40,-140,40,140]){const x=p.x+Math.cos(g*Math.PI/180)*d,y=p.y+Math.sin(g*Math.PI/180)*d,q=box(x-w/2,y-h/2,w,h);
      if(!inside(q)||!free(q,5,3))continue;boxes.push(q);
      L.polyline([ll(p),ll([x,y])],{color:'#17302a',weight:1.6,dashArray:'2 4',interactive:false}).addTo(decor);
      icon(q,'hl',use(sym)+`<span>${name}</span>`,{click:1,title:name,z:800}).on('click',()=>say(posAt(r,km),`<h3>${name}</h3><p>${txt}</p><p>${b?`${dist(a)} to ${dist(b)} km from home`:`About ${dist(km)} km from home`}, around ${clock(round5(state.leave+hoursTo(r,b?a:km)))}</p>`)).addTo(decor);break place}}
  names(2,2);
  /* scenery on both sides of the road */
  let n=0;
  for(let i=2;i<path.length;i+=3){const p=path[i],zn=zone(r,p.km);const A=path[Math.max(0,i-6)],B=path[Math.min(path.length-1,i+6)],dl=Math.hypot(B.x-A.x,B.y-A.y)||1,nx=-(B.y-A.y)/dl,ny=(B.x-A.x)/dl;for(const side of [-1,1])for(const row of [0,1,2]){
    const seed=Math.round(p.km*7)+side*1000+row*5000,S=[22,26,30][row]+rnd(seed)*7,off=[29,60,98][row]+rnd(seed+1)*12,x=p.x+nx*side*off,y=p.y+ny*side*off,b=box(x-S/2,y-S/2,S,S);
    if((row===2&&rnd(seed+4)<.45)||!free(b,4,0))continue;boxes.push(b);const kind=zn[3][Math.floor(rnd(seed+2)*zn[3].length)];
    if(kind==='boat')continue;
    icon(b,'glyph',use(kind),{z:-800+Math.round(y/10)}).addTo(decor);if(++n>260)return}}
}
/* ---------- actions ---------- */
function say(at,html){return L.popup({offset:[0,-4],maxWidth:Math.min(300,map.getSize().x-60),autoPanPadding:[12,12]}).setLatLng(at).setContent(html).openOn(map)}
const stars=f=>`<p><strong>${f.rating.toFixed(1)}</strong> on Google, ${f.n} reviews</p>`,link=f=>`<a href="${mapLink(f)}" target="_blank" rel="noopener">See it on Google Maps</a>`;
function showFood(f){say([f.lat,f.lon],`<h3>${f.name}</h3><p>${f.dish}</p>${stars(f)}<p>${f.km} km from home, around ${clock(round5(f.eta))}</p><p>${openText(f)}</p>${f.warn?`<p>${f.warn}</p>`:''}${link(f)}`)}
function showVia(id){const v=VIA[id],d=TRIP.detours[id],x=detour(state.route,id),on=state.via===id;
  const p=say([d.lat,d.lon],`<h3>${v.full}</h3><p>${v.dish}</p>${stars(v)}<p>${Math.round(d.km)} km from home, around ${clock(round5(x.arrive))}. Opens at ${clock(v.open)}.</p><p><button type="button" class="act">${on?'Remove this detour':'Add this detour'}</button></p>${link(v)}`);
  p.getElement().querySelector('.act').onclick=()=>setVia(on?null:id)}
function setVia(id){state.via=id;panel();if(!map)return;map.closePopup();drawRoutes();if(id)fitCity();else{state.moved=false;fit()}decorate()}
function pick(r){state.route=r;panel();if(!map)return;map.closePopup();drawRoutes();state.moved=false;fit();decorate()}
$('#tabs').addEventListener('click',e=>{const b=e.target.closest('[data-r]');if(b){const k=b.dataset.r;pick(k);document.querySelector(`[data-r="${k}"]`).focus()}});
document.querySelector('.seg').addEventListener('click',e=>{const b=e.target.closest('[data-via]');if(b)setVia(b.dataset.via||null)});
$('#stops').addEventListener('click',e=>{if(e.target.closest('[data-city]')){if(map)fitCity();return}const b=e.target.closest('[data-km]');if(!b)return;state.moved=true;if(map)map.setView(posAt(state.route,+b.dataset.km),Math.max(map.getZoom(),11))});
$('#leave').addEventListener('input',e=>{if(!e.target.value)return;const[h,m]=e.target.value.split(':').map(Number);state.leave=h+m/60;lists();decorate()});
initMap();panel();drawRoutes();if(map)fit();decorate();
