(function(){
var $=function(s){return document.querySelector(s)},P=window.P,mem={};
function lire(k){try{return localStorage.getItem(k)}catch(e){return mem[k]||null}}
function ecrire(k,v){try{localStorage.setItem(k,v)}catch(e){mem[k]=v}}
function txt(s){var d=document.createElement('i');d.textContent=s;return d.innerHTML}
var pan;try{pan=JSON.parse(lire('zoe-panier'))||[]}catch(e){pan=[]}
pan=pan.filter(function(l){return P[l.i]});
var tiroir=$('#tiroir'),noms=document.querySelectorAll('.nom'),champ=$('#pre');
function ajuste(){noms.forEach(function(n){n.style.fontSize='';var m=n.parentNode.clientWidth*.86,w=n.scrollWidth;if(w>m)n.style.fontSize=parseFloat(getComputedStyle(n).fontSize)*m/w+'px'})}
function brode(anime){if(!noms.length)return;var v=(champ&&champ.value.trim())||'Zoé';noms.forEach(function(n){n.textContent=v;if(anime){n.classList.remove('coud');void n.offsetWidth;n.classList.add('coud')}});ajuste()}
if(champ){champ.value=lire('zoe-prenom')||'';champ.addEventListener('input',function(){ecrire('zoe-prenom',champ.value.trim());brode()})}
document.addEventListener('change',function(e){var t=e.target;
  if(t.name==='fil')noms.forEach(function(n){n.dataset.fil=t.value});
  if(t.name==='tissu')document.querySelectorAll('.tambour,.hero,.bande').forEach(function(z){z.dataset.tissu=t.value});
  if(t.name==='broder'){$('.perso').hidden=!t.checked;$('.bande .nom').hidden=!t.checked}});
document.querySelectorAll('[data-essai]').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();
  if(!f.dataset.achat){location.href='trousse-prenom.html';return}
  var d=[],fil=f.querySelector('[name=fil]:checked'),pr=f.querySelector('[name=prenom]'),ta=f.querySelector('[name=taille]'),ti=f.querySelector('[name=tissu]:checked'),br=f.querySelector('[name=broder]');
  if(ti)d.push('Tissu '+ti.parentNode.textContent.trim().toLowerCase());
  if(pr&&(!br||br.checked)&&pr.value.trim())d.push('Prénom : '+pr.value.trim()+', fil '+fil.parentNode.textContent.trim().toLowerCase());
  if(ta&&ta.value.trim())d.push('Taille : '+ta.value.trim());
  d=d.join(', ');var l=pan.find(function(x){return x.i===f.dataset.achat&&x.d===d});
  if(l)l.q++;else pan.push({i:f.dataset.achat,d:d,q:1});dessine();tiroir.showModal()})});
function dessine(){var n=0;
  $('#lignes').innerHTML=pan.map(function(l,k){n+=l.q;return '<div class="ligne"><img src="img/'+l.i+'.webp" alt=""><div><b>'+P[l.i]+'</b><small>'+txt(l.d)+'</small></div><div class="qte"><button data-q="-1" data-k="'+k+'" aria-label="En retirer un">−</button><span>'+l.q+'</span><button data-q="1" data-k="'+k+'" aria-label="En ajouter un">+</button></div></div>'}).join('')||'<p class="nt">Votre panier est vide. Choisissez une création pour commencer.</p>';
  $('#t-b').innerHTML=n?'<p class="nt">Les prix et les frais d’envoi s’afficheront ici.</p><button class="btn" id="cmd">Commander</button><p class="nt" id="cn" role="status"></p>':'';
  $('.nb').textContent=n;ecrire('zoe-panier',JSON.stringify(pan))}
document.addEventListener('click',function(e){var b=e.target.closest('button');
  if(e.target===tiroir&&e.clientX<tiroir.getBoundingClientRect().left)return tiroir.close();
  if(!b)return;
  if('panier' in b.dataset){dessine();tiroir.showModal()}
  else if(b.className==='fermer')tiroir.close();
  else if(b.dataset.q){var l=pan[b.dataset.k];l.q+=+b.dataset.q;if(l.q<1)pan.splice(b.dataset.k,1);dessine()}
  else if(b.id==='cmd')$('#cn').textContent='Ceci est un aperçu : sur le vrai site, la commande arrive directement chez vous.'});
var f=$('#form');if(f)f.addEventListener('submit',function(e){e.preventDefault();$('#merci').hidden=false});
dessine();brode(true);setTimeout(function(){noms.forEach(function(n){n.classList.remove('coud')})},2400);addEventListener('resize',ajuste);if(document.fonts)document.fonts.ready.then(ajuste);
})();
