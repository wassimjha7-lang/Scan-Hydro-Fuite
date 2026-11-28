/* Scan Hydro Fuite – app.js */
(function(){
'use strict';
var MAIL='contact@scan-hydro-fuite.fr';
var W3F='1bf56865-c79c-4fe9-be91-835a0ef5df50';
var HOOK='https://script.google.com/macros/s/AKfycbzcDepZLtKwKny5em1SHZ9WHH1gfKmIrmWBitXWbesGECSMDBfmr1ukB7h7hBZ-LAya/exec';
var SERVED=['75','77','78','91','92','93','94','95','45','28'];
var ZONES=[{"d":"75","n":"Paris","s":"paris-75","u":"arrondissements","c":[["Paris 1er arrondissement","75001"],["Paris 2e arrondissement","75002"],["Paris 3e arrondissement","75003"],["Paris 4e arrondissement","75004"],["Paris 5e arrondissement","75005"],["Paris 6e arrondissement","75006"],["Paris 7e arrondissement","75007"],["Paris 8e arrondissement","75008"],["Paris 9e arrondissement","75009"],["Paris 10e arrondissement","75010"],["Paris 11e arrondissement","75011"],["Paris 12e arrondissement","75012"],["Paris 13e arrondissement","75013"],["Paris 14e arrondissement","75014"],["Paris 15e arrondissement","75015"],["Paris 16e arrondissement","75016"],["Paris 17e arrondissement","75017"],["Paris 18e arrondissement","75018"],["Paris 19e arrondissement","75019"],["Paris 20e arrondissement","75020"]]},{"d":"92","n":"Hauts-de-Seine","s":"hauts-de-seine-92","u":"communes","c":[["Antony","92160"],["Asnières-sur-Seine","92600"],["Bagneux","92220"],["Bois-Colombes","92270"],["Boulogne-Billancourt","92100"],["Bourg-la-Reine","92340"],["Châtenay-Malabry","92290"],["Châtillon","92320"],["Chaville","92370"],["Clamart","92140"],["Clichy","92110"],["Colombes","92700"],["Courbevoie","92400"],["Fontenay-aux-Roses","92260"],["Garches","92380"],["La Garenne-Colombes","92250"],["Gennevilliers","92230"],["Issy-les-Moulineaux","92130"],["Levallois-Perret","92300"],["Malakoff","92240"],["Marnes-la-Coquette","92430"],["Meudon","92190"],["Montrouge","92120"],["Nanterre","92000"],["Neuilly-sur-Seine","92200"],["Le Plessis-Robinson","92350"],["Puteaux","92800"],["Rueil-Malmaison","92500"],["Saint-Cloud","92210"],["Sceaux","92330"],["Sèvres","92310"],["Suresnes","92150"],["Vanves","92170"],["Vaucresson","92420"],["Ville-d’Avray","92410"],["Villeneuve-la-Garenne","92390"]]},{"d":"93","n":"Seine-Saint-Denis","s":"seine-saint-denis-93","u":"communes","c":[["Aubervilliers","93300"],["Aulnay-sous-Bois","93600"],["Bagnolet","93170"],["Le Blanc-Mesnil","93150"],["Bobigny","93000"],["Bondy","93140"],["Le Bourget","93350"],["Clichy-sous-Bois","93390"],["Coubron","93470"],["La Courneuve","93120"],["Drancy","93700"],["Dugny","93440"],["Épinay-sur-Seine","93800"],["Gagny","93220"],["Gournay-sur-Marne","93460"],["L’Île-Saint-Denis","93450"],["Les Lilas","93260"],["Livry-Gargan","93190"],["Montfermeil","93370"],["Montreuil","93100"],["Neuilly-Plaisance","93360"],["Neuilly-sur-Marne","93330"],["Noisy-le-Grand","93160"],["Noisy-le-Sec","93130"],["Pantin","93500"],["Les Pavillons-sous-Bois","93320"],["Pierrefitte-sur-Seine","93380"],["Le Pré-Saint-Gervais","93310"],["Le Raincy","93340"],["Romainville","93230"],["Rosny-sous-Bois","93110"],["Saint-Denis","93200"],["Saint-Ouen-sur-Seine","93400"],["Sevran","93270"],["Stains","93240"],["Tremblay-en-France","93290"],["Vaujours","93410"],["Villemomble","93250"],["Villepinte","93420"],["Villetaneuse","93430"]]},{"d":"94","n":"Val-de-Marne","s":"val-de-marne-94","u":"communes","c":[["Ablon-sur-Seine","94480"],["Alfortville","94140"],["Arcueil","94110"],["Boissy-Saint-Léger","94470"],["Bonneuil-sur-Marne","94380"],["Bry-sur-Marne","94360"],["Cachan","94230"],["Champigny-sur-Marne","94500"],["Charenton-le-Pont","94220"],["Chennevières-sur-Marne","94430"],["Chevilly-Larue","94550"],["Choisy-le-Roi","94600"],["Créteil","94000"],["Fontenay-sous-Bois","94120"],["Fresnes","94260"],["Gentilly","94250"],["L’Haÿ-les-Roses","94240"],["Ivry-sur-Seine","94200"],["Joinville-le-Pont","94340"],["Le Kremlin-Bicêtre","94270"],["Limeil-Brévannes","94450"],["Maisons-Alfort","94700"],["Mandres-les-Roses","94520"],["Marolles-en-Brie","94440"],["Noiseau","94880"],["Nogent-sur-Marne","94130"],["Orly","94310"],["Ormesson-sur-Marne","94490"],["Périgny","94520"],["Le Perreux-sur-Marne","94170"],["Le Plessis-Trévise","94420"],["La Queue-en-Brie","94510"],["Rungis","94150"],["Saint-Mandé","94160"],["Saint-Maur-des-Fossés","94100"],["Saint-Maurice","94410"],["Santeny","94440"],["Sucy-en-Brie","94370"],["Thiais","94320"],["Valenton","94460"],["Villecresnes","94440"],["Villejuif","94800"],["Villeneuve-le-Roi","94290"],["Villeneuve-Saint-Georges","94190"],["Villiers-sur-Marne","94350"],["Vincennes","94300"],["Vitry-sur-Seine","94400"]]},{"d":"77","n":"Seine-et-Marne","s":"seine-et-marne-77","u":"communes","c":[["Meaux","77100"],["Melun","77000"],["Chelles","77500"],["Pontault-Combault","77340"],["Savigny-le-Temple","77176"],["Champs-sur-Marne","77420"],["Torcy","77200"],["Roissy-en-Brie","77680"],["Combs-la-Ville","77380"],["Lagny-sur-Marne","77400"],["Montereau-Fault-Yonne","77130"],["Fontainebleau","77300"],["Dammarie-les-Lys","77190"],["Le Mée-sur-Seine","77350"],["Mitry-Mory","77290"],["Villeparisis","77270"],["Bussy-Saint-Georges","77600"],["Ozoir-la-Ferrière","77330"],["Nemours","77140"],["Provins","77160"],["Coulommiers","77120"],["Serris","77700"],["Brie-Comte-Robert","77170"],["Claye-Souilly","77410"],["Lognes","77185"],["Noisiel","77186"],["Vaires-sur-Marne","77360"]]},{"d":"78","n":"Yvelines","s":"yvelines-78","u":"communes","c":[["Versailles","78000"],["Sartrouville","78500"],["Mantes-la-Jolie","78200"],["Saint-Germain-en-Laye","78100 78112"],["Poissy","78300"],["Conflans-Sainte-Honorine","78700"],["Les Mureaux","78130"],["Plaisir","78370"],["Trappes","78190"],["Montigny-le-Bretonneux","78180"],["Guyancourt","78280"],["Élancourt","78990"],["Rambouillet","78120"],["Houilles","78800"],["Chatou","78400"],["Le Chesnay-Rocquencourt","78150"],["Maisons-Laffitte","78600"],["Le Vésinet","78110"],["Vélizy-Villacoublay","78140"],["Carrières-sur-Seine","78420"],["Montesson","78360"],["Viroflay","78220"],["Mantes-la-Ville","78711"],["Achères","78260"],["Maurepas","78310"],["Verneuil-sur-Seine","78480"],["Les Clayes-sous-Bois","78340"],["Saint-Cyr-l’École","78210"],["Fontenay-le-Fleury","78330"],["Villepreux","78450"]]},{"d":"91","n":"Essonne","s":"essonne-91","u":"communes","c":[["Évry-Courcouronnes","91000 91080"],["Corbeil-Essonnes","91100"],["Massy","91300"],["Savigny-sur-Orge","91600"],["Sainte-Geneviève-des-Bois","91700"],["Palaiseau","91120"],["Viry-Châtillon","91170"],["Athis-Mons","91200"],["Juvisy-sur-Orge","91260"],["Les Ulis","91940"],["Brétigny-sur-Orge","91220"],["Grigny","91350"],["Yerres","91330"],["Draveil","91210"],["Montgeron","91230"],["Vigneux-sur-Seine","91270"],["Longjumeau","91160"],["Chilly-Mazarin","91380"],["Orsay","91400"],["Gif-sur-Yvette","91190"],["Étampes","91150"],["Arpajon","91290"],["Épinay-sur-Orge","91360"],["Villebon-sur-Yvette","91140"],["Morsang-sur-Orge","91390"],["Saint-Michel-sur-Orge","91240"],["Ris-Orangis","91130"],["Bondoufle","91070"],["Dourdan","91410"],["Mennecy","91540"],["Wissous","91320"],["Verrières-le-Buisson","91370"],["Igny","91430"],["Bièvres","91570"]]},{"d":"95","n":"Val-d’Oise","s":"val-d-oise-95","u":"communes","c":[["Argenteuil","95100"],["Cergy","95000"],["Sarcelles","95200"],["Garges-lès-Gonesse","95140"],["Franconville","95130"],["Pontoise","95000"],["Goussainville","95190"],["Bezons","95870"],["Ermont","95120"],["Villiers-le-Bel","95400"],["Sannois","95110"],["Saint-Ouen-l’Aumône","95310"],["Montmorency","95160"],["Gonesse","95500"],["Eaubonne","95600"],["Herblay-sur-Seine","95220"],["Taverny","95150"],["Domont","95330"],["Osny","95520"],["Deuil-la-Barre","95170"],["Montigny-lès-Cormeilles","95370"],["Cormeilles-en-Parisis","95240"],["Soisy-sous-Montmorency","95230"],["Arnouville","95400"],["Groslay","95410"],["Saint-Gratien","95210"],["Louvres","95380"],["Fosses","95470"],["L’Isle-Adam","95290"],["Enghien-les-Bains","95880"],["Beauchamp","95250"],["Éragny","95610"]]},{"d":"45","n":"Loiret","s":"loiret-45","u":"communes","c":[["Orléans","45000 45100"],["Olivet","45160"],["Saint-Jean-de-Braye","45800"],["Fleury-les-Aubrais","45400"],["Saint-Jean-de-la-Ruelle","45140"],["Montargis","45200"],["Saran","45770"],["Gien","45500"],["Pithiviers","45300"],["Briare","45250"],["Amilly","45200"],["Châlette-sur-Loing","45120"],["Meung-sur-Loire","45130"],["Sully-sur-Loire","45600"],["Beaugency","45190"],["Ingré","45140"],["Saint-Denis-en-Val","45560"],["Saint-Pryvé-Saint-Mesmin","45750"],["Chécy","45430"],["La Chapelle-Saint-Mesmin","45380"],["Ormes","45140"],["Malesherbes","45300 45330"],["Châteauneuf-sur-Loire","45110"],["Ferrières-en-Gâtinais","45210"],["Lorris","45260"],["Neuville-aux-Bois","45170"],["Artenay","45410"],["Jargeau","45150"]]},{"d":"28","n":"Eure-et-Loir","s":"eure-et-loir-28","u":"communes","c":[["Chartres","28000"],["Dreux","28100"],["Lucé","28110"],["Vernouillet","28500"],["Mainvilliers","28300"],["Nogent-le-Rotrou","28400"],["Châteaudun","28200"],["Luisant","28600"],["Épernon","28230"],["Maintenon","28130"],["Illiers-Combray","28120"],["Brou","28160"],["Auneau-Bleury-Saint-Symphorien","28700"],["Saint-Rémy-sur-Avre","28380"],["Gallardon","28320"],["Voves","28150"],["Lèves","28300"],["Champhol","28300"],["Anet","28260"],["Bonneval","28800"],["Janville","28310"],["Cloyes-les-Trois-Rivières","28220"],["Châteauneuf-en-Thymerais","28170"]]},{"d":"+7","n":"Autres grandes villes","s":null,"u":"villes","c":[["Lyon","69000"],["Marseille","13000"],["Toulouse","31000"],["Bordeaux","33000"],["Lille","59000"],["Nantes","44000"],["Strasbourg","67000"]]}];
var T0=Date.now();

function $(s,c){return (c||document).querySelector(s)}
function $$(s,c){return [].slice.call((c||document).querySelectorAll(s))}
function on(el,ev,fn,o){if(el)el.addEventListener(ev,fn,o)}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function norm(s){return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[’'\-]/g,' ').replace(/\s+/g,' ').trim()}
function clean(s,max){return String(s||'').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g,'').trim().slice(0,max||200)}
function toast(msg){var t=$('#toast');if(!t){t=document.createElement('div');t.id='toast';t.setAttribute('role','status');document.body.appendChild(t)}t.textContent=msg;t.classList.add('on');clearTimeout(t._h);t._h=setTimeout(function(){t.classList.remove('on')},3200)}

/* header, menu, dock */
var dock=$('#dock');
if(dock){
  on(window,'scroll',function(){dock.classList.toggle('on',scrollY>500)},{passive:true});
  if('IntersectionObserver' in window){var dv=new Set();var dio=new IntersectionObserver(function(es){es.forEach(function(e){e.isIntersecting?dv.add(e.target):dv.delete(e.target)});dock.classList.toggle('off',dv.size>0)},{threshold:.15});['#contact .call','#qf','footer'].forEach(function(s){var el=$(s);if(el)dio.observe(el)})}
}
$$('[data-mn]').forEach(function(b){on(b,'click',function(){var m=$('#mn');var o=m.classList.toggle('on');$$('[data-mn]').forEach(function(x){x.setAttribute('aria-expanded',o)})})});
$$('#mn a').forEach(function(a){on(a,'click',function(){$('#mn').classList.remove('on')})});

/* email links: mailto + copy fallback (in-app browsers often block mailto) */
$$('a[data-mail]').forEach(function(a){on(a,'click',function(){
  toast('Notre email : '+MAIL);
  try{if(navigator.clipboard)navigator.clipboard.writeText(MAIL).then(function(){toast('Adresse copiée : '+MAIL)}).catch(function(){})}catch(e){}
})});

/* hero video */
var hv=$('#hv');
if(hv){
  var caps=$$('#vcap li'),bs=$('#vsnd'),bf=$('#vfs');
  on(hv,'timeupdate',function(){var t=hv.currentTime;caps.forEach(function(li){var a=+li.dataset.a,b=+li.dataset.b,p=Math.max(0,Math.min(1,(t-a)/(b-a)));li.querySelector('b').style.setProperty('--p',p);li.classList.toggle('on',t>=a)})});
  if('IntersectionObserver' in window){new IntersectionObserver(function(e){if(document.fullscreenElement||document.webkitFullscreenElement)return;e[0].isIntersecting?hv.play().catch(function(){}):hv.pause()},{threshold:.25}).observe(hv)}
  function setSnd(){bs.classList.toggle('on',!hv.muted);bs.setAttribute('aria-label',hv.muted?'Activer le son':'Couper le son');bs.setAttribute('aria-pressed',!hv.muted)}
  on(bs,'click',function(){hv.muted=!hv.muted;if(!hv.muted){hv.currentTime=0;hv.play().catch(function(){})}setSnd()});
  on(bf,'click',function(){
    var el=hv;
    if(el.requestFullscreen){el.requestFullscreen().catch(function(){})}
    else if(el.webkitRequestFullscreen){el.webkitRequestFullscreen()}
    else if(el.webkitEnterFullscreen){el.webkitEnterFullscreen()}
    hv.play().catch(function(){});
  });
  function fsChange(){var f=document.fullscreenElement||document.webkitFullscreenElement;hv.controls=!!f}
  on(document,'fullscreenchange',fsChange);on(document,'webkitfullscreenchange',fsChange);
  on(hv,'webkitendfullscreen',function(){hv.controls=false;hv.play().catch(function(){})});
  setSnd();
}

/* dialogs */
var cb=$('#cb');
$$('[data-cb]').forEach(function(b){on(b,'click',function(){if(cb&&cb.showModal)cb.showModal()})});
$$('[data-x]').forEach(function(x){on(x,'click',function(){x.closest('dialog').close()})});
$$('dialog').forEach(function(d){on(d,'click',function(e){if(e.target===d)d.close()})});

/* leads: Web3Forms (email) + Google Sheet / WhatsApp webhook */
var PHONE=/^[+0-9][0-9 .()\-]{7,19}$/;
function sheetSafe(v){v=String(v);return /^[=+\-@]/.test(v)||/^0\d/.test(v)?"'"+v:v}
function throttled(){try{var t=+localStorage.getItem('shf_last')||0;if(Date.now()-t<45000)return true;localStorage.setItem('shf_last',Date.now())}catch(e){}return false}
function isBot(form){var h=form.querySelector('[name=botcheck]');return (h&&h.checked)||Date.now()-T0<2500}
function sendLead(f,subject){
  var p=new URLSearchParams();p.append('subject',subject);p.append('source','Scan Hydro Fuite');
  for(var k in f)p.append(k,sheetSafe(f[k]));
  try{fetch(HOOK,{method:'POST',mode:'no-cors',body:p}).catch(function(){})}catch(e){}
  var fd=new FormData();fd.append('access_key',W3F);fd.append('subject',subject);fd.append('from_name','Site Scan Hydro Fuite');fd.append('botcheck','');
  for(var k2 in f)fd.append(k2,f[k2]);
  return fetch('https://api.web3forms.com/submit',{method:'POST',headers:{Accept:'application/json'},body:fd})
    .then(function(r){return r.json()}).then(function(j){if(!j||!j.success)throw new Error('fail');return j})}
function mailHref(subject,body){return 'mailto:'+MAIL+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)}

var cf=$('#cf');
on(cf,'submit',function(e){e.preventDefault();var f=this,b=$('button',f),tel=clean(new FormData(f).get('t'),20);
  if(!PHONE.test(tel)){var i=f.t;i.setCustomValidity('Numéro de téléphone invalide');i.reportValidity();setTimeout(function(){i.setCustomValidity('')},2500);return}
  if(isBot(f)){f.innerHTML='<p class="okm">Merci, c’est noté.</p>';return}
  b.disabled=true;b.textContent='Envoi…';
  sendLead({name:'',phone:tel,city:'',issue:'Demande de rappel',message:''},'Demande de rappel - Scan Hydro Fuite')
  .then(function(){f.innerHTML='<p class="okm">Merci, c’est noté. Un technicien vous rappelle au '+esc(tel)+' au plus vite.</p>'})
  .catch(function(){b.disabled=false;b.textContent='Être rappelé';location.href=mailHref('Demande de rappel','Merci de me rappeler au '+tel)})});

var qf=$('#qf');
on(qf,'submit',function(e){e.preventDefault();var f=this,d=new FormData(f),b=$('button[type=submit]',f),ok=$('#qok');
  var lead={name:clean(d.get('n'),80),phone:clean(d.get('t'),20),city:clean(d.get('v'),80),issue:clean(d.get('p'),80),message:clean('Profil : '+d.get('q')+(d.get('m')?'\n'+d.get('m'):''),1500)};
  if(!PHONE.test(lead.phone)){f.t.setCustomValidity('Numéro de téléphone invalide');f.t.reportValidity();setTimeout(function(){f.t.setCustomValidity('')},2500);return}
  function done(){ok.className='ok';ok.textContent='Merci '+lead.name+', votre demande est bien envoyée. Un technicien vous rappelle rapidement.';ok.hidden=false;f.reset();b.disabled=false;b.firstChild.textContent='Envoyer ma demande'}
  if(isBot(f))return done();
  if(throttled()){ok.className='ok';ok.textContent='Votre demande a déjà été envoyée. Pour une urgence : 07 74 44 48 20.';ok.hidden=false;return}
  b.disabled=true;b.firstChild.textContent='Envoi en cours… ';ok.hidden=true;
  sendLead(lead,'Nouvelle demande de devis - Scan Hydro Fuite').then(done)
  .catch(function(){try{localStorage.removeItem('shf_last')}catch(x){}ok.className='ok err';ok.innerHTML='L’envoi n’a pas abouti. Appelez-nous au <a href="tel:+33774444820">07 74 44 48 20</a> ou <a href="'+esc(mailHref('Demande de devis – '+lead.city,['Nom : '+lead.name,'Téléphone : '+lead.phone,'Ville : '+lead.city,'Problème : '+lead.issue,lead.message].join('\n')))+'">envoyez-la par email</a>.';ok.hidden=false;b.disabled=false;b.firstChild.textContent='Envoyer ma demande'})});

/* gallery */
var gal=$('#gal');
if(gal){
  var gim=$$('.stage img',gal),gli=$$('.gl li',gal),gi=0,gt;
  var gshow=function(n,user){gi=(n+gim.length)%gim.length;gim.forEach(function(m,k){m.classList.toggle('on',k===gi)});
    gli.forEach(function(l,k){l.classList.remove('on');if(k===gi){void l.offsetWidth;l.classList.add('on')}});
    $('#gn').textContent=('0'+(gi+1)).slice(-2);
    if(user&&matchMedia('(max-width:900px)').matches){var L=gli[gi];L.parentNode.scrollTo({left:L.offsetLeft-8,behavior:'smooth'})}
    clearTimeout(gt);gt=setTimeout(function(){gshow(gi+1)},5500)};
  gli.forEach(function(l,k){on($('button',l),'click',function(){gshow(k,true)})});
  $$('[data-g]',gal).forEach(function(b){on(b,'click',function(){gshow(gi+ +b.dataset.g,true)})});
  on(gal,'mouseenter',function(){clearTimeout(gt);gal.classList.add('paused')});
  on(gal,'mouseleave',function(){gal.classList.remove('paused');gshow(gi)});
  var sx0=null;on($('.stage',gal),'touchstart',function(e){sx0=e.touches[0].clientX},{passive:true});
  on($('.stage',gal),'touchend',function(e){if(sx0===null)return;var d=e.changedTouches[0].clientX-sx0;if(Math.abs(d)>40)gshow(gi+(d<0?1:-1),true);sx0=null});
  gshow(0);if(matchMedia('(prefers-reduced-motion:reduce)').matches)clearTimeout(gt);
}

/* insurer helper */
var WA=[['Votre assureur habitation','En tant qu’occupant, c’est votre assureur qui gère le dossier.'],['Votre assureur habitation','Vous occupez le logement : votre contrat multirisque habitation.'],['L’assureur du propriétaire','Logement inoccupé : c’est l’assurance propriétaire non occupant.'],['L’assureur de l’immeuble','Prévenez le syndic, qui déclare auprès de l’assurance de la copropriété.'],['L’assureur du propriétaire','Pour un meublé ou une location saisonnière, l’assurance du propriétaire gère.']];
var wb=$$('.who .seg button');
if(wb.length){var sw=function(i){wb.forEach(function(b,k){b.classList.toggle('on',k===i);b.setAttribute('aria-selected',k===i)});$('#wa').innerHTML='<b>'+WA[i][0]+'</b>'+WA[i][1]};wb.forEach(function(b,i){on(b,'click',function(){sw(i)})});sw(0)}

/* zones */
var dg=$('#dg'),cl=$('#cl');
var ALL=[];ZONES.forEach(function(z,zi){z.c.forEach(function(c){ALL.push({c:c[0],cp:c[1],z:zi,d:z.d,dn:z.n,n:norm(c[0])})})});
function zlabel(z){return z.d==='+7'?z.n:z.n+' ('+z.d+')'}
function setZ(i,hl){if(!dg)return;$$('.dp',dg).forEach(function(b,k){b.classList.toggle('on',k===i);b.setAttribute('aria-pressed',k===i)});var z=ZONES[i];
  cl.innerHTML='<h3>'+esc(zlabel(z))+'<small>'+z.c.length+' '+z.u+'</small></h3><ul>'+z.c.map(function(c){var h=hl&&c[0]===hl;return '<li'+(h?' class="hl"':'')+'>'+esc(c[0].replace('arrondissement','arr.'))+'</li>'}).join('')+'</ul>'+(z.s?'<a class="zl" href="/recherche-fuite/'+z.s+'">Voir la page '+esc(z.n)+' ('+esc(z.d)+') →</a>':'');
  var h=$('li.hl',cl);if(h){var ul=$('ul',cl);ul.scrollTop=h.offsetTop-ul.offsetTop-40}}
if(dg){
  dg.innerHTML=ZONES.map(function(z,i){return '<button type="button" class="dp'+(z.d==='+7'?' wide':'')+'" data-z="'+i+'" aria-pressed="false"><span class="c">'+esc(z.d)+'</span><span><b>'+esc(z.n)+'</b><small>'+z.c.length+' '+z.u+'</small></span></button>'}).join('');
  $$('.dp',dg).forEach(function(b){on(b,'click',function(){setZ(+b.dataset.z)})});setZ(0);
}

/* commune search: local list (name + postal code) + national API for any commune */
var cs=$('#cs'),cr=$('#cr'),sl=$('#sl');
if(cs){
  var timer,cur=-1,items=[],reqId=0;
  var localSearch=function(q){var nq=norm(q),digits=/^\d{2,5}$/.test(q.trim());
    return ALL.filter(function(x){return digits?x.cp.split(' ').some(function(p){return p.indexOf(q.trim())===0}):x.n.indexOf(nq)>-1})
      .sort(function(a,b){return (a.n.indexOf(nq)===0?0:1)-(b.n.indexOf(nq)===0?0:1)||a.n.length-b.n.length}).slice(0,6)
      .map(function(x){return {name:x.c,cp:x.cp.split(' ')[0],d:x.d,dn:x.dn,z:x.z,ok:true}})};
  var render=function(){cur=-1;cs.setAttribute('aria-expanded',items.length>0);
    sl.innerHTML=items.map(function(it,i){return '<li role="option" id="so'+i+'" data-i="'+i+'"><span><b>'+esc(it.name)+'</b><small>'+esc(it.cp||'')+(it.d&&it.d!=='+7'?' · '+esc(it.d):'')+'</small></span><em class="'+(it.ok?'y':'n')+'">'+(it.ok?'Desservie':'Nous contacter')+'</em></li>'}).join('');
    sl.hidden=!items.length};
  var choose=function(it){items=[];render();cs.value=it.name;
    if(it.ok){cr.innerHTML='<div class="hit"><span><b>Oui, on intervient à '+esc(it.name)+'</b><br><small>'+esc(it.cp?it.cp+' · ':'')+esc(it.dn||'')+'</small></span><a class="b b-or" href="#contact" data-city="'+esc(it.name+(it.cp?' ('+it.cp+')':''))+'">Demander un devis</a></div>';if(it.z!=null)setZ(it.z,it.name)}
    else{cr.innerHTML='<div class="miss"><b>'+esc(it.name)+'</b> est hors de nos zones habituelles. <a href="tel:+33774444820">Appelez-nous</a> : selon le chantier, nous pouvons intervenir.</div>'}};
  var remote=function(q,id){var t=q.trim(),url=/^\d{5}$/.test(t)?'https://geo.api.gouv.fr/communes?codePostal='+t:'https://geo.api.gouv.fr/communes?nom='+encodeURIComponent(t)+'&boost=population&limit=6';
    fetch(url+(url.indexOf('?')>-1?'&':'?')+'fields=nom,codesPostaux,codeDepartement,departement').then(function(r){return r.json()}).then(function(list){
      if(id!==reqId||!Array.isArray(list))return;var seen={};items.forEach(function(i){seen[norm(i.name)]=1});
      list.forEach(function(c){if(seen[norm(c.nom)]||items.length>=7)return;seen[norm(c.nom)]=1;var z=-1;ZONES.forEach(function(Z,k){if(Z.d===c.codeDepartement)z=k});
        items.push({name:c.nom,cp:(c.codesPostaux||[])[0]||'',d:c.codeDepartement,dn:c.departement?c.departement.nom+' ('+c.codeDepartement+')':'',z:z>-1?z:null,ok:SERVED.indexOf(c.codeDepartement)>-1})});
      if(!items.length){cr.innerHTML='<div class="miss">Aucune commune trouvée. <a href="tel:+33774444820">Appelez-nous</a>, on vous répond tout de suite.</div>'}
      render()}).catch(function(){if(!items.length&&id===reqId)cr.innerHTML='<div class="miss">Commune introuvable dans notre liste. <a href="tel:+33774444820">Appelez-nous</a> : nous couvrons souvent les villes voisines.</div>'})};
  on(cs,'input',function(){var q=cs.value;cr.innerHTML='';clearTimeout(timer);var id=++reqId;
    if(norm(q).length<2&&!/^\d{2,}/.test(q.trim())){items=[];render();return}
    items=localSearch(q);render();
    if(items.length<6&&(norm(q).length>=3||/^\d{5}$/.test(q.trim())))timer=setTimeout(function(){remote(q,id)},220)});
  on(cs,'keydown',function(e){if(sl.hidden)return;var li=$$('li',sl);
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();cur=(cur+(e.key==='ArrowDown'?1:-1)+li.length)%li.length;li.forEach(function(l,k){l.classList.toggle('act',k===cur)});cs.setAttribute('aria-activedescendant','so'+cur)}
    else if(e.key==='Enter'){e.preventDefault();choose(items[cur>-1?cur:0])}
    else if(e.key==='Escape'){items=[];render()}});
  on(sl,'mousedown',function(e){var li=e.target.closest('li');if(li){e.preventDefault();choose(items[+li.dataset.i])}});
  on(document,'click',function(e){if(!e.target.closest('.srch')){items=[];render()}});
  on(cr,'click',function(e){var a=e.target.closest('[data-city]');if(a&&qf)qf.v.value=a.dataset.city});
}

/* reveal */
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -40px'});
$$('.rv').forEach(function(el,i){el.style.transitionDelay=(i%4)*70+'ms';io.observe(el)})}else{$$('.rv').forEach(function(el){el.classList.add('in')})}
})();
