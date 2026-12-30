/* OLA HOTEL ODA SİSTEMİ: otelden gelen her bilgi YALNIZ bu dosyaya yazılır.
   Yazı alanları {tr:'',en:'',de:'',ru:''} biçimindedir. Eksik dil varsa Türkçesi görünür.
   Bu dosyayı herkes açabilir: şifre YAZILMAZ. İnternet şifresi ODA-KARTLARI/internet.js içine yazılır. */
(function(){
var urun=function(yer,n,ek){var u={id:yer+n,ad:{tr:'Ürün '+n,en:'Item '+n,de:'Artikel '+n,ru:'Позиция '+n},fiyat:null};for(var k in ek)u[k]=ek[k];return u};

window.AYAR={
  durum:'acik',          /* 'kapali' yazılırsa bütün karekodlar "kullanımda değil" sayfasını açar */
  ornek:true,            /* otel onaylayınca false: "Örnek" yazıları kalkar */
  adres:'https://efe0113.github.io/ola-hotel-oda/',  /* karttaki karekod buraya gider */

  sunucu:'https://script.google.com/macros/s/AKfycbwDktIf2Fpk6nxf9m6goRpwkrUt_62zV7Ljm4nqBa7ia3Ydaz_JGmtoEjYlsiVDvxRsmw/exec',             /* istekler panele düşsün: Google betiğinin /exec adresi. Boşsa yalnız bu tarayıcıda deneme */
  odalar:[],             /* ['101','102'] gibi. Boşsa her numara kabul edilir */
  whatsapp:'',           /* yedek yol: panele ulaşılamazsa misafir buradan yazar. 905xxxxxxxxx */
  yorum:'https://search.google.com/local/writereview?placeid=ChIJ3XOW17GbwxQRn7cAaOidxhs',              /* Google yorum bağlantısı. Düğme HERKESE görünür, memnun olmayana saklanmaz (Google kuralı) */
  resepsiyon:'',         /* odadan aranacak dahili numara */
  odeme:null,            /* {tr:'Tutar oda hesabınıza yazılır.',en:'...',de:'...',ru:'...'} */

  /* Bar, kafe, restoran. acilis/kapanis '10:00' gibi, boşsa hep açık sayılır.
     yas:true olan ürün (alkol) yalnız görünür, telefondan istenemez. */
  yerler:[
    {id:'bar',ad:{tr:'Bar',en:'Bar',de:'Bar',ru:'Бар'},acilis:'',kapanis:'',urunler:[urun('bar',1),urun('bar',2),urun('bar',3),urun('bar',4,{yas:true})]},
    {id:'kafe',ad:{tr:'Kafe',en:'Café',de:'Café',ru:'Кафе'},acilis:'',kapanis:'',urunler:[urun('kafe',1),urun('kafe',2),urun('kafe',3)]}
  ],

  /* tur: adet (sayılır), tek (bir kez), saat (saat sorar), yazi (açıklama ister) */
  istekler:[
    {id:'havlu',tur:'adet',ad:{tr:'Havlu',en:'Towel',de:'Handtuch',ru:'Полотенце'}},
    {id:'yastik',tur:'adet',ad:{tr:'Yastık',en:'Pillow',de:'Kissen',ru:'Подушка'}},
    {id:'su',tur:'adet',ad:{tr:'İçme suyu',en:'Drinking water',de:'Trinkwasser',ru:'Питьевая вода'}},
    {id:'temizlik',tur:'tek',ad:{tr:'Oda temizliği',en:'Room cleaning',de:'Zimmerreinigung',ru:'Уборка номера'}},
    {id:'utu',tur:'tek',ad:{tr:'Ütü',en:'Iron',de:'Bügeleisen',ru:'Утюг'}},
    {id:'uyandirma',tur:'saat',ad:{tr:'Uyandırma',en:'Wake-up call',de:'Weckruf',ru:'Звонок-будильник'}},
    {id:'ariza',tur:'yazi',ad:{tr:'Arıza bildir',en:'Report a fault',de:'Defekt melden',ru:'Сообщить о неисправности'}}
  ]
};
})();
