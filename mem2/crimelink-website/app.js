/* CrimeLink frontend prototype. Built-in records below are illustrative demo data only. */
const demoAreas = [
 {name:'Whitefield',sub:'East Bengaluru',incidents:286,change:'+12.4%',risk:'High',score:82,lat:12.9698,lng:77.7500,type:'Theft'},
 {name:'Marathahalli',sub:'East Bengaluru',incidents:241,change:'+6.8%',risk:'High',score:76,lat:12.9591,lng:77.6974,type:'Vehicle theft'},
 {name:'Koramangala',sub:'South-East Bengaluru',incidents:218,change:'+3.1%',risk:'High',score:72,lat:12.9352,lng:77.6245,type:'Assault'},
 {name:'Majestic',sub:'Central Bengaluru',incidents:194,change:'−4.2%',risk:'High',score:69,lat:12.9767,lng:77.5713,type:'Theft'},
 {name:'Indiranagar',sub:'East Bengaluru',incidents:173,change:'−2.6%',risk:'Moderate',score:56,lat:12.9784,lng:77.6408,type:'Burglary'},
 {name:'Jayanagar',sub:'South Bengaluru',incidents:132,change:'−8.1%',risk:'Low',score:31,lat:12.9250,lng:77.5838,type:'Theft'},
 {name:'Yelahanka',sub:'North Bengaluru',incidents:108,change:'−5.3%',risk:'Low',score:26,lat:13.1007,lng:77.5963,type:'Vehicle theft'},
 {name:'Electronic City',sub:'South Bengaluru',incidents:156,change:'+1.9%',risk:'Moderate',score:49,lat:12.8452,lng:77.6602,type:'Burglary'}
];
const predictions = [
 {area:'Whitefield',level:'High',score:81,note:'Elevated sample risk indicator for property-related incidents.'},
 {area:'Marathahalli',level:'High',score:74,note:'Illustrative activity pattern suggests increased attention.'},
 {area:'Koramangala',level:'Moderate',score:61,note:'Sample outlook indicates a moderate risk band.'},
 {area:'Majestic',level:'Moderate',score:57,note:'Transit and public-space monitoring scenario.'},
 {area:'Indiranagar',level:'Moderate',score:48,note:'Stable sample outlook with periodic fluctuations.'},
 {area:'Jayanagar',level:'Low',score:29,note:'Lower illustrative risk score for this period.'}
];
const months6=['Jul','Aug','Sep','Oct','Nov','Dec'];
const trend6=[312,348,331,389,402,426];
const trend12=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const trend12Data=[278,294,306,289,321,335,312,348,331,389,402,426];
let map, zoneLayer, markerLayer, trendChart, categoryChart;
const $=s=>document.querySelector(s);
function toast(msg){const el=$('#toastMessage');el.textContent=msg;el.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove('show'),2800)}
function riskColor(level){return level==='High'?'#e6656b':level==='Moderate'?'#e9b33f':'#25b883'}
function renderTable(filter=''){
 const rows=demoAreas.filter(a=>a.name.toLowerCase().includes(filter.toLowerCase()));
 $('#areaTableBody').innerHTML=rows.map(a=>`<tr><td class="area-name">${a.name}<span class="area-sub">${a.sub}</span></td><td><strong>${a.incidents.toLocaleString('en-IN')}</strong></td><td class="${a.change.startsWith('+')?'change-positive':'change-negative'}">${a.change}</td><td><span class="risk-level ${a.risk.toLowerCase()}"><i></i>${a.risk}</span></td><td><div class="score-cell"><strong>${a.score}</strong><span class="score-track"><i style="width:${a.score}%;background:${riskColor(a.risk)}"></i></span></div></td></tr>`).join('')||'<tr><td colspan="5" class="text-center py-4">No matching areas found.</td></tr>';
 $('#tableCount').textContent=`Showing ${rows.length} of ${demoAreas.length} areas`;
}
function initMap(){
 map=L.map('crimeMap',{scrollWheelZoom:false}).setView([12.9716,77.5946],11);
 L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; OpenStreetMap contributors'}).addTo(map);
 zoneLayer=L.layerGroup().addTo(map);markerLayer=L.layerGroup().addTo(map);drawMap();
}
function drawMap(){
 zoneLayer.clearLayers();markerLayer.clearLayers();const filter=$('#crimeFilter').value;
 demoAreas.filter(a=>filter==='all'||a.type===filter).forEach(a=>{
  const color=riskColor(a.risk);L.circle([a.lat,a.lng],{radius:a.score*23,color,weight:1.5,fillColor:color,fillOpacity:.17}).addTo(zoneLayer).bindPopup(`<div class="map-popup"><strong>${a.name}</strong><br><span>${a.risk} illustrative risk · score ${a.score}/100</span><br>${a.incidents} sample incidents<br><small>Category: ${a.type}</small></div>`);
  const marker=L.circleMarker([a.lat,a.lng],{radius:6,color:'#fff',weight:2,fillColor:color,fillOpacity:1}).addTo(markerLayer);
  marker.bindTooltip(`${a.name} · ${a.risk}`,{direction:'top'}).bindPopup(`<div class="map-popup"><strong>${a.name}</strong><br>${a.incidents} sample incidents<br><span>${a.risk} risk · ${a.score}/100</span></div>`);
 });
}
function initCharts(){
 const axisColor='#97a3b3',gridColor='#eef1f5';
 trendChart=new Chart($('#trendChart'),{type:'line',data:{labels:months6,datasets:[{label:'Incidents',data:trend6,borderColor:'#4a86f5',backgroundColor:'rgba(74,134,245,.10)',fill:true,tension:.38,borderWidth:2.5,pointRadius:3,pointBackgroundColor:'#fff',pointBorderColor:'#4a86f5',pointBorderWidth:2}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false},tooltip:{backgroundColor:'#17263b',padding:10,displayColors:false}},scales:{x:{grid:{display:false},ticks:{color:axisColor,font:{size:9}}},y:{beginAtZero:false,grid:{color:gridColor},ticks:{color:axisColor,font:{size:9},maxTicksLimit:5}}}}});
 const colors=['#4b85ed','#69b8a0','#efb64c','#e87979','#9b8be8'];
 categoryChart=new Chart($('#categoryChart'),{type:'doughnut',data:{labels:['Theft','Vehicle theft','Burglary','Assault','Other'],datasets:[{data:[34,23,18,13,12],backgroundColor:colors,borderWidth:3,borderColor:'#fff',hoverOffset:4}]},options:{responsive:true,maintainAspectRatio:false,cutout:'74%',plugins:{legend:{display:false},tooltip:{backgroundColor:'#17263b',padding:9,callbacks:{label:c=>`${c.label}: ${c.raw}%`}}}}});
 $('#categoryLegend').innerHTML=categoryChart.data.labels.map((l,i)=>`<div class="legend-item"><i style="background:${colors[i]}"></i>${l}<b>${categoryChart.data.datasets[0].data[i]}%</b></div>`).join('');
}
function renderPredictions(){ $('#predictionGrid').innerHTML=predictions.map(p=>`<article class="prediction-card"><div class="prediction-top"><strong>${p.area}</strong><span class="prediction-icon">⌁</span></div><div class="prediction-level"><span>Next 7-day risk indicator</span><b class="${p.level.toLowerCase()}-text">${p.level}</b></div><div class="prediction-bar"><i style="width:${p.score}%;background:${riskColor(p.level)}"></i></div><p class="prediction-note">Risk index: ${p.score}/100 · ${p.note}</p></article>`).join('') }
function exportReport(){const header=['Area','Locality','Sample incidents','Change','Risk level','Risk score'];const lines=[header,...demoAreas.map(a=>[a.name,a.sub,a.incidents,a.change,a.risk,a.score])].map(r=>r.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(',')).join('\n');const blob=new Blob(['CrimeLink — ILLUSTRATIVE DEMO DATA ONLY\n'+lines],{type:'text/csv;charset=utf-8;'});const url=URL.createObjectURL(blob);const link=document.createElement('a');link.href=url;link.download='crimelink-demo-area-report.csv';link.click();URL.revokeObjectURL(url);toast('Demo area report exported as CSV.');}
async function connectApi(){
 const base=$('#apiBase').value.trim().replace(/\/$/,'');if(!base){toast('Enter your backend API base URL first.');return}
 const button=$('#connectApi');button.disabled=true;button.textContent='Connecting…';
 const endpoints=['/dashboard/summary','/crime/areas','/crime/trends','/crime/predictions'];
 try{
  const results=await Promise.all(endpoints.map(async path=>{const response=await fetch(base+path,{headers:{'Accept':'application/json'}});if(!response.ok)throw new Error(`${path}: HTTP ${response.status}`);return response.json()}));
  // Expected response shapes are documented in README. Keep demo view intact if payload shape is not recognized.
  const areaPayload=results[1];const areas=Array.isArray(areaPayload)?areaPayload:areaPayload.areas;
  if(Array.isArray(areas)&&areas.length){demoAreas.splice(0,demoAreas.length,...areas.map(a=>({name:a.name||a.area||'Unknown area',sub:a.sub||a.locality||'Bengaluru',incidents:Number(a.incidents??a.count??0),change:a.change||'—',risk:a.risk||'Moderate',score:Number(a.score??50),lat:Number(a.lat??12.9716),lng:Number(a.lng??77.5946),type:a.type||'Other'})));renderTable($('#areaSearch').value);drawMap();}
  $('#apiBadge').innerHTML='<i></i> Connected';$('#apiBadge').style.color='#168e69';$('#apiBadge').style.background='#eaf8f2';$('#apiTitle').textContent='Backend API connected';$('#apiDescription').textContent='All four endpoints responded successfully. Area records have been loaded when a recognized area payload was returned.';document.querySelectorAll('.api-endpoints i').forEach(i=>i.classList.add('ok'));toast('Backend endpoints responded successfully.');
 }catch(err){$('#apiTitle').textContent='Could not connect to backend';$('#apiDescription').textContent=err.message+' — check that your server is running and CORS is enabled. Demo data remains visible.';toast('API connection failed. Check URL, server and CORS settings.');}
 finally{button.disabled=false;button.textContent='Connect API'}
}
function init(){renderTable();renderPredictions();initMap();initCharts();$('#areaSearch').addEventListener('input',e=>renderTable(e.target.value));$('#crimeFilter').addEventListener('change',drawMap);$('#resetMap').addEventListener('click',()=>{map.setView([12.9716,77.5946],11);$('#crimeFilter').value='all';drawMap()});$('#trendPeriod').addEventListener('change',e=>{const long=e.target.value==='12';trendChart.data.labels=long?trend12:months6;trendChart.data.datasets[0].data=long?trend12Data:trend6;trendChart.update()});$('#exportBtn').addEventListener('click',exportReport);$('#connectApi').addEventListener('click',connectApi);$('#dismissNotice').addEventListener('click',()=>$('.notice').remove());$('#menuToggle').addEventListener('click',()=>$('#sidebar').classList.toggle('open'));document.querySelectorAll('.side-nav a').forEach(a=>a.addEventListener('click',()=>$('#sidebar').classList.remove('open')));setTimeout(()=>map.invalidateSize(),250)}
document.addEventListener('DOMContentLoaded',init);
