(function(){'use strict';
/* ayar her açılışta tazesinden okunur: sistem kapatılınca eski kopya açılmasın */
var s=document.createElement('script');s.src='ayar.js?'+(location.protocol=='file:'?'':Date.now());s.onload=basla;s.onerror=function(){window.AYAR={durum:'kapali',odalar:[],yerler:[],istekler:[]};basla()};document.head.appendChild(s);
function basla(){
var A=window.AYAR,$=function(i){return document.getElementById(i)},q=new URLSearchParams(location.search),ana=$('ana'),pen=$('pencere');
var sakla={al:function(k){try{return sessionStorage.getItem(k)}catch(e){return null}},koy:function(k,v){try{sessionStorage.setItem(k,v)}catch(e){}}};
var temizNo=function(x){return String(x||'').replace(/[^0-9A-Za-z-]/g,'').slice(0,6)};
var masa=temizNo(q.get('masa')),oda=masa?'':temizNo(q.get('oda'))||temizNo(sakla.al('oda'));
var ilkDil=(navigator.language||'tr').slice(0,2),dil=sakla.al('dil')||q.get('dil')||ilkDil;if(!METIN[dil])dil='en';
var t,L=function(o){return typeof o=='string'?o:o?(o[dil]||o.tr):''},T=function(o){return typeof o=='string'?o:o.tr};
var kac=function(x){return String(x).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var sepet={},gorus={tur:'sikayet',yazi:''},notu='';try{sepet=JSON.parse(sakla.al('sepet'))||{}}catch(e){}
var DIL={tr:'Türkçe',en:'İngilizce',de:'Almanca',ru:'Rusça'};
var IK={y_bar:'M5 4h14l-7 8zM12 12v7M8 20h8M15 4l2-3',y_kafe:'M5 9h11v6a4 4 0 01-4 4H9a4 4 0 01-4-4zM16 10h2a2.500 2.500 0 010 5h-2M8 3v3M12 3v3',havlu:'M3 5h18M6 5v15h9V5M15 8h3V5M6 16h9',yastik:'M4 7c5 2 11 2 16 0-1.500 4-1.500 6 0 10-5-2-11-2-16 0 1.500-4 1.500-6 0-10z',su:'M9 3h6M10 3v4l-2 3v11h8V10l-2-3V3M8 14h8',temizlik:'M14 3l-3 9M7 12h9l2 9H4l3-9zM9 17v4M13 17v4',utu:'M4 18h17l-2-9H9M4 18c0-5 3-6 7-6h8.500',uyandirma:'M12 6a7 7 0 100 14 7 7 0 000-14zM12 9.500V13l2.500 2M4 6l3-3M20 6l-3-3',ariza:'M20 7.500a5 5 0 01-6.600 5.600L7 19.500A1.800 1.800 0 014.500 17l6.400-6.400A5 5 0 0116.500 4l-2.700 2.700 3.500 3.500z'};
var ik=function(d){return'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>'},ART=ik('M5 12h14M12 5v14'),EKS=ik('M5 12h14');
var tumu={};A.istekler.forEach(function(i){tumu[i.id]={v:i,istek:1}});A.yerler.forEach(function(y){y.urunler.forEach(function(u){tumu[u.id]={v:u,yer:y}})});
Object.keys(sepet).forEach(function(k){if(!tumu[k]||tumu[k].v.yas)delete sepet[k]});
var tl=function(n){return n.toLocaleString('tr-TR')+' TL'};
function simdi(){return new Date().toLocaleTimeString('tr-TR',{timeZone:'Europe/Istanbul',hour:'2-digit',minute:'2-digit',hour12:false})}
function acikMi(y){if(!y.acilis||!y.kapanis)return true;var n=simdi();return y.acilis<=y.kapanis?n>=y.acilis&&n<y.kapanis:n>=y.acilis||n<y.kapanis}
function odaVar(o){return o&&(!A.odalar.length||A.odalar.indexOf(o)>-1)}
function adet(){return Object.keys(sepet).length}
function kaydet(){sakla.koy('sepet',JSON.stringify(sepet));var n=adet();$('cubuk').hidden=!n;document.body.classList.toggle('dolu',!!n);$('sayi').textContent=t.parca(n)}

function satirSag(id,v){var x=sepet[id];
 if(v.tur&&v.tur!='adet')return'<button type="button" class="ekle'+(x?' var':'')+'" data-tek="'+id+'" aria-pressed="'+!!x+'" aria-label="'+kac(L(v.ad))+': '+(x?t.cikar:t.ekle)+'">'+(x?t.ekli:t.ekle)+'</button>';
 var n=x?x.n:0;return'<span class="adet">'+(n?'<button type="button" data-ek="-1" data-id="'+id+'" aria-label="'+kac(L(v.ad))+', '+t.eksi+'">'+EKS+'</button><output>'+n+'</output>':'')+'<button type="button" data-ek="1" data-id="'+id+'" aria-label="'+kac(L(v.ad))+', '+t.arti+'">'+ART+'</button></span>'}
function ekAlan(id,v){var x=sepet[id];if(!x)return'';
 if(v.tur=='saat')return'<label class="ek">'+t.saat+'<input type="time" data-saat="'+id+'" value="'+(x.saat||'')+'"></label>';
 if(v.tur=='yazi')return'<label class="ek">'+t.ariza+'<textarea rows="2" maxlength="300" data-yazi="'+id+'">'+kac(x.yazi||'')+'</textarea></label>';return''}

var sekme=sakla.al('sekme')||(masa?'menu':'istek');if(masa&&sekme=='istek')sekme='menu';
function istekler(){return'<ul class="liste">'+A.istekler.map(function(i){return'<li><i class="ikon">'+ik(IK[i.id]||'M5 12h14')+'</i><h3>'+kac(L(i.ad))+'</h3>'+satirSag(i.id,i)+ekAlan(i.id,i)+'</li>'}).join('')+'</ul>'}
function menu(){var ilk=q.get('yer');var l=A.yerler.slice().sort(function(a,b){return(b.id==ilk)-(a.id==ilk)});
 return l.map(function(y){var ac=acikMi(y);return'<section><div class="yerb"><h2>'+kac(L(y.ad))+'</h2>'+(y.acilis?'<p>'+(ac?t.saatler+' '+y.acilis+'–'+y.kapanis:t.kapaliYer+', '+y.acilis+'–'+y.kapanis)+'</p>':'')+'</div><ul class="liste urunler">'+y.urunler.map(function(u){return'<li>'+(u.gorsel?'<img src="'+kac(u.gorsel)+'" alt="" loading="lazy" width="72" height="72">':A.ornek?'<i class="fyer">'+ik(IK['y_'+y.id]||IK.y_kafe)+'</i>':'')+'<div><h3>'+kac(L(u.ad))+'</h3>'+(u.ac?'<p>'+kac(L(u.ac))+'</p>':'')+(u.fiyat?'<p class="fiyat">'+tl(u.fiyat)+'</p>':A.ornek?'<p>'+t.fiyatyok+'</p>':'')+(u.yas?'<p class="yas">'+t.yas+'</p>':'')+'</div>'+(u.yas||!ac?'':satirSag(u.id,u))+'</li>'}).join('')+'</ul></section>'}).join('')}
function gorusler(){return'<form id="gform" class="gorus" novalidate><h2>'+t.gB+'</h2><p>'+t.gA+'</p><div class="turler" role="radiogroup" aria-label="'+t.gB+'">'+['sikayet','oneri'].map(function(k){return'<label><input type="radio" name="tur" value="'+k+'"'+(gorus.tur==k?' checked':'')+'><span>'+t[k]+'</span></label>'}).join('')+'</div><label class="ek" for="gy">'+t.gYer+'</label><textarea id="gy" rows="5" maxlength="600" aria-describedby="gh">'+kac(gorus.yazi)+'</textarea><p class="hata" id="gh" role="alert"></p><button class="dugme">'+t.gonder+'</button></form>'+(A.yorum||A.ornek?'<section class="yorum"><h2>'+t.yB+'</h2><p>'+(A.yorum?t.yA:t.yYok)+'</p>'+(A.yorum?'<a class="ekle" target="_blank" rel="noopener" href="'+kac(A.yorum)+'">'+t.yD+'</a>':'')+'</section>':'')}

function ciz(){
 t=METIN[dil];document.documentElement.lang=dil;$('dil').value=dil;
 if(A.durum!='acik'){document.body.className='kapali';$('nerede').textContent=t.kapB;$('alt').textContent=t.kapA;ana.innerHTML='<p class="imza">EL Digital Design</p>';$('cubuk').hidden=true;return}
 if(!masa&&!odaVar(oda)){$('nerede').textContent=t.odaSor;$('alt').textContent='';$('cubuk').hidden=true;
  ana.innerHTML='<form id="oform" class="odasor" novalidate><label for="ono" class="gizli">'+t.odaSor+'</label><input id="ono" inputmode="numeric" autocomplete="off" maxlength="6" value="'+oda+'" aria-describedby="oh"><button class="dugme">'+t.devam+'</button><p class="hata" id="oh" role="alert">'+(oda?t.odaYanlis:'')+'</p></form>';return}
 $('nerede').textContent=masa?t.masa+' '+masa:t.oda+' '+oda;$('alt').textContent=masa?t.selamM:t.selam;document.title='OLA Hotel | '+$('nerede').textContent;$('bak').textContent=t.bak;
 var sk=masa?['menu','gorus']:['istek','menu','gorus'];
 var w='';
 ana.innerHTML=takipYaz()+'<div class="sekmeler" role="tablist">'+sk.map(function(k){return'<button type="button" role="tab" id="s-'+k+'" aria-controls="icerik" aria-selected="'+(k==sekme)+'" tabindex="'+(k==sekme?0:-1)+'" data-sekme="'+k+'">'+t['s_'+k]+'</button>'}).join('')+'</div><div id="icerik" role="tabpanel" aria-labelledby="s-'+sekme+'">'+(sekme=='istek'?istekler():sekme=='menu'?menu():gorusler())+'</div>'+w+(A.resepsiyon?'<p class="ara"><a class="ekle" href="tel:'+A.resepsiyon+'">'+t.ara+'</a></p>':'')+(A.ornek?'<p class="ornek">'+t.ornek+'</p>':'')+'<p class="imza">EL Digital Design</p>';
 kaydet()}
function yenile(sec){ciz();var e=sec&&ana.querySelector(sec);if(e)e.focus({preventScroll:true})}

/* otele giden mesaj hep Türkçe: misafir hangi dilde seçerse seçsin görevli anlar */
function mesaj(){var b='*'+(masa?'MASA '+masa:'ODA '+oda)+'*\n'+(masa?'Sipariş':'Oda servisi')+', saat '+simdi()+'\n',top=0,tam=true,son='';
 Object.keys(sepet).sort(function(a,c){return(tumu[c].istek||0)-(tumu[a].istek||0)}).forEach(function(k){var x=sepet[k],u=tumu[k],bas=u.istek?'İstekler':T(u.yer.ad);if(bas!=son){b+='\n'+bas+'\n';son=bas}
  b+='• '+(x.n?x.n+' x ':'')+T(u.v.ad)+(x.saat?': '+x.saat:'')+(x.yazi?': '+x.yazi:'')+(u.v.fiyat?' ('+tl(u.v.fiyat*x.n)+')':'')+'\n';if(!u.istek){if(u.v.fiyat)top+=u.v.fiyat*x.n;else tam=false}});
 if(top&&tam)b+='\nToplam: '+tl(top)+'\n';if(notu.trim())b+='\nNot: '+notu.trim()+'\n';return b+'\nMisafirin dili: '+DIL[dil]}
function gorusMesaj(){return'*'+{sikayet:'ŞİKÂYET',oneri:'ÖNERİ'}[gorus.tur]+'*\n'+(masa?'Masa '+masa:'Oda '+oda)+', saat '+simdi()+'\n\n'+gorus.yazi.trim()+'\n\nMisafirin dili: '+DIL[dil]}
function ac(b,i){$('p-b').textContent=b;$('p-i').innerHTML=i;if(!pen.open)pen.showModal();pen.scrollTop=0}
var KAPAT='<button type="button" class="dugme" data-kapat>',takip=[];try{takip=JSON.parse(sakla.al('takip'))||[]}catch(e){}
function noYap(){return crypto.randomUUID?crypto.randomUUID():[].map.call(crypto.getRandomValues(new Uint8Array(16)),function(x){return('0'+x.toString(16)).slice(-2)}).join('')}
/* Aynı istek yeniden denenirse aynı numarayla gider, otele iki kez düşmez */
function yolla(g,wp,bitti,tekrar){g.no=g.no||noYap();g.yer=masa?'masa':'oda';g.yerno=masa||oda;g.dil=dil;
 ac(t.gidiyor,'<p class="bekle"></p>');
 BAG.sor('istek',g).then(function(y){if(g.tur=='istek'){takip.push({id:y.id,tk:y.tk,ad:g.kalem.map(function(x){return x.k}),durum:y.durum});takip=takip.slice(-6);sakla.koy('takip',JSON.stringify(takip))}bitti();ciz();ac(g.tur=='istek'?t.alindi:t.gAlindi,(BAG.yerelMi()?'<p class="hata">'+t.deneme+'</p>':'<p>'+(g.tur=='istek'?t.alindi2:t.gAlindi2)+'</p>')+KAPAT+t.tamam+'</button>')},
 function(e){ac(t.olmadi,'<p>'+(e.kod=='bekle'?t.cok:e.kod=='oda'?t.odaYanlis:t.olmadi2)+'</p><button type="button" class="dugme" id="yine">'+t.yeniden+'</button>'+(A.whatsapp?'<a class="ekle" target="_blank" rel="noopener" href="https://wa.me/'+A.whatsapp+'?text='+kac(encodeURIComponent(wp))+'">'+t.wpyaz+'</a>':'')+(A.resepsiyon?'<a class="ekle" href="tel:'+kac(A.resepsiyon)+'">'+t.ara+'</a>':'')+'<button type="button" class="ekle" data-kapat>'+t.don+'</button>');$('yine').onclick=function(){yolla(g,wp,bitti)}})}
function kalemler(){return Object.keys(sepet).sort(function(a,c){return(tumu[c].istek||0)-(tumu[a].istek||0)}).map(function(k){var x=sepet[k],v=tumu[k];return{k:k,ad:T(v.v.ad),grup:v.istek?'':T(v.yer.ad),n:x.n||0,ek:x.saat||(x.yazi||'').trim(),f:v.v.fiyat||0}})}
function takipYaz(){return takip.length?'<section class="takip" aria-live="polite"><h2>'+t.istekleriniz+'</h2><ul>'+takip.slice().reverse().map(function(x){return'<li><span>'+x.ad.map(function(k){return tumu[k]?kac(L(tumu[k].v.ad)):''}).filter(Boolean).join(', ')+'</span><b class="d-'+x.durum+'">'+t['d_'+x.durum]+'</b></li>'}).join('')+'</ul></section>':''}
function takipBak(){var l=takip.filter(function(x){return x.durum=='yeni'||x.durum=='hazir'});if(!l.length||document.hidden)return;BAG.sor('takip',{liste:l.map(function(x){return{id:x.id,tk:x.tk}})}).then(function(y){var d=0;takip.forEach(function(x){if(y.durum[x.id]&&y.durum[x.id]!=x.durum){x.durum=y.durum[x.id];d=1}});if(d){sakla.koy('takip',JSON.stringify(takip));var e=ana.querySelector('.takip');if(e)e.outerHTML=takipYaz()}},function(){})}
setInterval(takipBak,BAG.yerelMi()?2000:20000);document.addEventListener('visibilitychange',takipBak);
function kontrol(){var top=0,tam=true,h=Object.keys(sepet).map(function(k){var x=sepet[k],u=tumu[k];if(!u.istek){if(u.v.fiyat)top+=u.v.fiyat*x.n;else tam=false}return'<li><span>'+(x.n?x.n+' × ':'')+kac(L(u.v.ad))+(x.saat?', '+x.saat:'')+(x.yazi?': '+kac(x.yazi):'')+'</span>'+(u.v.fiyat?'<b>'+tl(u.v.fiyat*x.n)+'</b>':'')+'</li>'}).join('');
 ac(t.kontrol+', '+$('nerede').textContent,'<ul class="ozet">'+h+(top&&tam?'<li class="top"><span>'+t.toplam+'</span><b>'+tl(top)+'</b></li>':'')+'</ul>'+(A.odeme?'<p>'+kac(L(A.odeme))+'</p>':'')+'<label class="ek">'+t.not+'<textarea id="not" rows="2" maxlength="300">'+kac(notu)+'</textarea></label><p>'+t.wpnot+'</p><button type="button" class="dugme" id="yolla">'+t.gonder+'</button><button type="button" class="ekle" data-kapat>'+t.don+'</button>');
 $('not').oninput=function(){notu=this.value};$('yolla').onclick=function(){yolla({tur:'istek',kalem:kalemler(),not:notu.trim()},mesaj(),function(){sepet={};notu=''})}}

$('dil').onchange=function(){dil=this.value;sakla.koy('dil',dil);ciz()};
$('bak').onclick=function(){var b=Object.keys(sepet).filter(function(k){var v=tumu[k].v;return v.tur=='saat'&&!sepet[k].saat||v.tur=='yazi'&&!(sepet[k].yazi||'').trim()})[0];
 if(b){sekme='istek';ciz();var e=ana.querySelector('[data-saat="'+b+'"],[data-yazi="'+b+'"]');e.setAttribute('aria-invalid','true');var h=document.createElement('p');h.className='hata';h.setAttribute('role','alert');h.textContent=tumu[b].v.tur=='saat'?t.saat:t.arizaBos;e.parentNode.appendChild(h);e.scrollIntoView({block:'center'});e.focus();return}kontrol()};
pen.addEventListener('click',function(e){if(e.target==pen||e.target.closest('[data-kapat]'))pen.close()});
ana.addEventListener('click',function(e){var x=e.target.closest('button');if(!x)return;var d=x.dataset;
 if(d.sekme){sekme=d.sekme;sakla.koy('sekme',sekme);yenile('#s-'+sekme)}
 else if(d.id){var n=(sepet[d.id]?sepet[d.id].n:0)+ +d.ek;if(n>20)n=20;if(n<1)delete sepet[d.id];else sepet[d.id]={n:n};yenile('[data-id="'+d.id+'"][data-ek="'+(n<1?1:d.ek)+'"]')}
 else if(d.tek){if(sepet[d.tek])delete sepet[d.tek];else sepet[d.tek]={};yenile(sepet[d.tek]&&tumu[d.tek].v.tur!='tek'?'[data-saat="'+d.tek+'"],[data-yazi="'+d.tek+'"]':'[data-tek="'+d.tek+'"]')}
 });
ana.addEventListener('input',function(e){var d=e.target.dataset;if(d.saat){sepet[d.saat].saat=e.target.value}else if(d.yazi){sepet[d.yazi].yazi=e.target.value}else if(e.target.id=='gy'){gorus.yazi=e.target.value;$('gh').textContent=''}else if(e.target.name=='tur'){gorus.tur=e.target.value}else return;if(d.saat||d.yazi){e.target.removeAttribute('aria-invalid');var h=e.target.parentNode.querySelector('.hata');if(h)h.remove();kaydet()}});
ana.addEventListener('keydown',function(e){if(e.target.getAttribute('role')!='tab'||!/^Arrow(Left|Right)$/.test(e.key))return;var l=[].slice.call(ana.querySelectorAll('[role=tab]')),i=l.indexOf(e.target)+(e.key=='ArrowRight'?1:-1);l[(i+l.length)%l.length].click()});
ana.addEventListener('submit',function(e){e.preventDefault();if(e.target.id=='oform'){var o=temizNo($('ono').value);if(!odaVar(o)){$('oh').textContent=t.odaYanlis;$('ono').focus();return}oda=o;sakla.koy('oda',o);ciz();return}
 if(gorus.yazi.trim().length<3){$('gh').textContent=t.gBos;$('gy').focus();return}yolla({tur:gorus.tur,not:gorus.yazi.trim()},gorusMesaj(),function(){gorus.yazi=''})});
ciz();window.__ok=1}
})();
