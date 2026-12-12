'use strict';
var KEY='tousi-007-realestate-favs-v1';
var LISTINGS=[
{id:1,title:'Sunrise 2BHK Apartment',area:'Hebbal',city:'Bengaluru',type:'Apartment',beds:2,baths:2,areaSqft:1050,price:6800000,hue:96,desc:'East-facing sample apartment near a lake road, with balcony and covered parking.'},
{id:2,title:'Palm Grove Villa',area:'Whitefield',city:'Bengaluru',type:'Villa',beds:4,baths:4,areaSqft:2800,price:24500000,hue:140,desc:'Sample gated-community villa with private garden and home-office room.'},
{id:3,title:'Corner Residential Plot',area:'Devanahalli',city:'Bengaluru',type:'Plot',beds:0,baths:0,areaSqft:2400,price:7200000,hue:42,desc:'Sample corner plot on a 40-ft road, suitable for a future independent house.'},
{id:4,title:'Lakeview 3BHK',area:'Hitech City',city:'Hyderabad',type:'Apartment',beds:3,baths:3,areaSqft:1650,price:11800000,hue:200,desc:'Sample high-rise flat with lake view, clubhouse and two parking slots.'},
{id:5,title:'Heritage Independent House',area:'Mylapore',city:'Chennai',type:'Independent House',beds:3,baths:2,areaSqft:1900,price:16500000,hue:18,desc:'Sample older independent house with courtyard, near temple streets.'},
{id:6,title:'Budget 1BHK Starter Flat',area:'Hinjewadi',city:'Pune',type:'Apartment',beds:1,baths:1,areaSqft:620,price:4200000,hue:265,desc:'Sample compact starter flat near IT parks, ideal first-home example.'},
{id:7,title:'Hillcrest 3BHK Villa',area:'Kondapur',city:'Hyderabad',type:'Villa',beds:3,baths:3,areaSqft:2200,price:17800000,hue:120,desc:'Sample duplex villa with terrace sit-out and community pool.'},
{id:8,title:'Metro Line 2BHK',area:'Andheri West',city:'Mumbai',type:'Apartment',beds:2,baths:2,areaSqft:880,price:19500000,hue:340,desc:'Sample apartment a short walk from a metro station.'},
{id:9,title:'Garden Plot near Highway',area:'Tadipatri Road',city:'Anantapur',type:'Plot',beds:0,baths:0,areaSqft:3600,price:2700000,hue:70,desc:'Sample larger plot example for a farmhouse-style build.'},
{id:10,title:'Family 4BHK House',area:'RS Puram',city:'Coimbatore',type:'Independent House',beds:4,baths:3,areaSqft:2600,price:14200000,hue:160,desc:'Sample two-storey family house with puja room and car porch.'},
{id:11,title:'Studio near University',area:'Koramangala',city:'Bengaluru',type:'Apartment',beds:1,baths:1,areaSqft:480,price:3900000,hue:220,desc:'Sample studio example aimed at young professionals.'},
{id:12,title:'Premium 3BHK Sky Flat',area:'Powai',city:'Mumbai',type:'Apartment',beds:3,baths:3,areaSqft:1750,price:32000000,hue:285,desc:'Sample premium high-floor flat with city view.'}];
var favs=[];
function $(id){return document.getElementById(id)}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function inr(n){if(n>=10000000)return '₹'+(n/10000000).toFixed(2).replace(/\.00$/,'')+' Crore';return '₹'+(n/100000).toFixed(1).replace(/\.0$/,'')+' Lakh'}
function art(l){
 var roof=l.type==='Plot'?'<rect x="30" y="105" width="240" height="10" fill="hsl('+l.hue+',35%,38%)"/><path d="M50 105 V70 M250 105 V70" stroke="hsl('+l.hue+',35%,38%)" stroke-width="6"/>'
 :'<path d="M60 78 L150 28 L240 78 Z" fill="hsl('+l.hue+',42%,34%)"/><rect x="82" y="78" width="136" height="62" fill="hsl('+l.hue+',45%,78%)"/><rect x="136" y="102" width="28" height="38" fill="hsl('+l.hue+',42%,30%)"/><rect x="96" y="92" width="24" height="22" fill="#fff8dc"/><rect x="180" y="92" width="24" height="22" fill="#fff8dc"/>';
 return '<svg viewBox="0 0 300 150" role="img" aria-label="Illustration of '+esc(l.type)+'"><rect width="300" height="150" fill="hsl('+l.hue+',40%,88%)"/><circle cx="258" cy="32" r="17" fill="#e8c96a"/><rect y="128" width="300" height="22" fill="hsl('+l.hue+',35%,62%)"/>'+roof+'</svg>';
}
function loadFavs(){try{favs=JSON.parse(localStorage.getItem(KEY))||[]}catch(e){favs=[]}}
function saveFavs(){try{localStorage.setItem(KEY,JSON.stringify(favs))}catch(e){}}
function filtered(){
 var q=$('q').value.trim().toLowerCase(),city=$('city').value,type=$('type').value,beds=Number($('beds').value),max=Number($('maxPrice').value),favOnly=$('favOnly').checked;
 var list=LISTINGS.filter(function(l){
  return(!q||(l.title+' '+l.area+' '+l.city).toLowerCase().includes(q))&&(!city||l.city===city)&&(!type||l.type===type)&&l.beds>=beds&&(!max||l.price<=max)&&(!favOnly||favs.includes(l.id));});
 var s=$('sort').value;
 list.sort(function(a,b){return s==='priceDesc'?b.price-a.price:s==='areaDesc'?b.areaSqft-a.areaSqft:s==='bedsDesc'?b.beds-a.beds:a.price-b.price});
 return list;
}
function render(){
 $('favCount').textContent=favs.length;
 var list=filtered();
 $('resultCount').textContent=list.length+' sample listing'+(list.length===1?'':'s')+' found';
 if(!list.length){$('grid').innerHTML='<div class="empty"><h3>No listings match</h3><p>Loosen a filter — for example raise the max price or clear favourites-only.</p></div>';return}
 $('grid').innerHTML=list.map(function(l){
  var fav=favs.includes(l.id);
  return '<article class="card"><div class="art">'+art(l)+'</div><div class="body"><span class="tag">'+esc(l.type)+'</span><span class="tag">SAMPLE</span>'+
  '<h3 style="margin:8px 0 4px">'+esc(l.title)+'</h3><div class="price">'+inr(l.price)+'</div>'+
  '<div class="meta">'+esc(l.area)+', '+esc(l.city)+'<br>'+(l.beds?l.beds+' bed · '+l.baths+' bath · ':'')+l.areaSqft.toLocaleString('en-IN')+' sq ft<br>'+inr(Math.round(l.price/l.areaSqft))+' per sq ft (approx)</div></div>'+
  '<div class="actions"><button data-act="detail" data-id="'+l.id+'">View details</button>'+
  '<button class="ghost'+(fav?' fav-on':'')+'" data-act="fav" data-id="'+l.id+'">'+(fav?'★ Favourited':'☆ Favourite')+'</button></div></article>'}).join('');
}
function openDetail(l){
 $('detailBody').innerHTML='<h2>'+esc(l.title)+'</h2><p class="meta">'+esc(l.area)+', '+esc(l.city)+' · '+esc(l.type)+' · SAMPLE LISTING</p>'+
 '<div class="art">'+art(l)+'</div><p>'+esc(l.desc)+'</p>'+
 '<p><strong>Price:</strong> '+inr(l.price)+' &nbsp; <strong>Area:</strong> '+l.areaSqft.toLocaleString('en-IN')+' sq ft'+(l.beds?' &nbsp; <strong>'+l.beds+' bed / '+l.baths+' bath</strong>':'')+'</p>'+
 '<h3>Home-loan EMI estimator</h3><div class="row">'+
 '<div><label for="loanAmt">Loan amount (₹)</label><input id="loanAmt" type="number" min="0" value="'+Math.round(l.price*0.8)+'"></div>'+
 '<div><label for="loanRate">Interest % / year</label><input id="loanRate" type="number" min="0" step="0.1" value="8.5"></div>'+
 '<div><label for="loanYears">Years</label><input id="loanYears" type="number" min="1" max="30" value="20"></div></div>'+
 '<div id="msg"></div><button id="emiBtn">Calculate EMI</button> <button class="ghost" id="closeBtn">Close</button><div id="emiOut" hidden></div>'+
 '<p class="meta">EMI is an estimate only, not a loan offer. Sample listing — not a real property.</p>';
 var dlg=$('detail');
 if(typeof dlg.showModal==='function'){if(!dlg.open)dlg.showModal()}else dlg.setAttribute('open','');
 $('closeBtn').addEventListener('click',function(){if(dlg.close)dlg.close();dlg.removeAttribute('open')});
 $('emiBtn').addEventListener('click',function(){
  var P=Number($('loanAmt').value),annual=Number($('loanRate').value),years=Number($('loanYears').value);
  if(!(P>0)||isNaN(annual)||annual<0||!(years>=1&&years<=30)){$('msg').textContent='Error: enter a loan amount above 0, interest 0% or more, and 1–30 years.';$('emiOut').hidden=true;return}
  $('msg').textContent='';
  var r=annual/1200,n=Math.round(years*12);
  var emi=r===0?P/n:P*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1);
  $('emiOut').hidden=false;
  $('emiOut').innerHTML='Estimated EMI: <strong>₹'+Math.round(emi).toLocaleString('en-IN')+' / month</strong> for '+n+' months. Total payable approx ₹'+Math.round(emi*n).toLocaleString('en-IN')+'.';
 });
}
$('grid').addEventListener('click',function(e){
 var b=e.target.closest('button[data-act]');if(!b)return;
 var l=LISTINGS.find(function(x){return x.id===Number(b.dataset.id)});if(!l)return;
 if(b.dataset.act==='fav'){favs=favs.includes(l.id)?favs.filter(function(id){return id!==l.id}):favs.concat(l.id);saveFavs();render()}
 if(b.dataset.act==='detail')openDetail(l);
});
var cities=[...new Set(LISTINGS.map(function(l){return l.city}))].sort();
$('city').innerHTML='<option value="">All cities</option>'+cities.map(function(c){return '<option>'+esc(c)+'</option>'}).join('');
['q','city','type','beds','maxPrice','sort','favOnly'].forEach(function(id){$(id).addEventListener('input',render);$(id).addEventListener('change',render)});
loadFavs();render();
