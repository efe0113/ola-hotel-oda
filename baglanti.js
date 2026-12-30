/* Sunucu varsa ona, yoksa bu tarayıcıdaki deneme kaydına konuşur */
window.BAG=(function(){'use strict';
var ANAHTAR='ola-oda-deneme',hata=function(k){var x=new Error(k);x.kod=k;return x};
var oku=function(){try{return JSON.parse(localStorage.getItem(ANAHTAR))||[]}catch(e){return[]}},yaz=function(l){localStorage.setItem(ANAHTAR,JSON.stringify(l.slice(-200)))};
var yerel={
 istek:function(g){var l=oku(),k=l.filter(function(x){return x.id=='i-'+g.no})[0];if(!k){k={id:'i-'+g.no,durum:'yeni',tur:g.tur,yer:g.yer,yerno:g.yerno,dil:g.dil,not:g.not||'',kalem:g.kalem||[],geldi:Date.now()};l.push(k);yaz(l)}return{id:k.id,tk:'d',durum:k.durum}},
 takip:function(g){var h={};oku().forEach(function(k){g.liste.forEach(function(x){if(x.id==k.id)h[k.id]=k.durum})});return{durum:h}},
 liste:function(){return{liste:oku()}},
 isaretle:function(g){var l=oku(),k=l.filter(function(x){return x.id==g.id})[0];if(!k)throw hata('yok');k.durum=g.durum;k.t=Date.now();yaz(l);return{kayit:k}}};
return{yerelMi:function(){return!window.AYAR.sunucu},
 sor:function(eylem,g){if(!window.AYAR.sunucu)return new Promise(function(c){c(yerel[eylem](g||{}))});
  var c=new AbortController(),z=setTimeout(function(){c.abort()},25000),b={eylem:eylem};for(var k in g||{})b[k]=g[k];
  return fetch(window.AYAR.sunucu,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(b),signal:c.signal}).then(function(r){return r.json()}).catch(function(){throw hata('ag')}).then(function(y){clearTimeout(z);if(y.hata)throw hata(y.hata);return y},function(e){clearTimeout(z);throw e})}};
})();
