/* Gizlilik, kullanım şartları ve veri silme sayfalarının metinleri. Dil ve tema işi assets/site.js'te;
   destek sayfasınınki assets/support.js'te. */
(function () {
  var I18N = {
    tr: {
      priv_hero_title:`Gizlilik politikası ve KVKK aydınlatma metni`,
      priv_updated:`Son güncelleme: 29 Aralık 2026`,
      priv_short_h:`Kısaca`,
      priv_short_b:`<ul>
<li>Hesap açmıyorsun. E-posta adresi, telefon numarası ya da şifre istemiyoruz.</li>
<li>Coin, XP, kitap, plan ve alarm kayıtların yeni telefona geçebilsin diye sunucumuza da yazılır.</li>
<li data-version="next"><b>1.6.10'dan sonraki sürümler:</b> Çalışma geçmişin, oturum notların, bilgi kartların, hedeflerin ve ayarların da sunucumuza yazılır. Notlarını ve kartlarını şifreli saklarız, ekip okumaz.</li>
<li data-version="old"><b>1.6.10 ve önceki sürümler:</b> Oturum notların telefonunda kalır.</li>
<li>İlk 10 dakikalık oturumundan sonra lider tablosuna rastgele bir adla girersin. İstediğin an gizlenebilir ya da çıkabilirsin.</li>
<li>Ücretsiz sürümde reklamları Google gösterir. Verini kimseye satmıyoruz.</li>
<li data-version="next"><b>1.6.9'dan sonraki sürümler:</b> Baykuş Kartı'na yazdıkların sunucumuzda da durur, öteki kullanıcılar o kopyayı görmez.</li>
<li data-version="next"><b>1.6.9'dan sonraki sürümler:</b> Uygulamayı nasıl kullandığını yalnız izin verirsen ölçeriz. Reklamlar kişiselleştirilmez.</li>
<li>Sunucudaki verinin kopyasını alabilir, onu uygulamadan silebilirsin.</li>
</ul>`,
      priv_who_h:`Veri sorumlusu kim`,
      priv_who_b:`<p>Study Sprint Timer'ı Harun Doğdu geliştiriyor ve işletiyor. Veri sorumlusu (GDPR'daki adıyla controller) odur. Bireysel geliştiricidir, uygulamanın arkasında bir şirket yoktur.</p>
<p>Gizlilikle ilgili her soru ve başvuru için: <a href="mailto:privacy@studysprinttimer.com">privacy@studysprinttimer.com</a></p>
<p>Bu metin iPhone, iPad, Apple Watch ve Android uygulamasını, uygulamanın bağlandığı sunucularımızı ve bu siteyi kapsar.</p>`,
      priv_device_h:`Telefonunda kalanlar`,
      priv_device_b:`<p>Oturum geçmişin, oturum notların, hedeflerin, istatistiklerin ve ayarların telefonunda durur.</p>
<p data-version="next"><b>1.6.10'dan sonraki sürümler:</b> Bunların bir kopyası sunucumuzda da durur, ayrıntısı aşağıda. Çalışma düzeni seçimin ise yalnız telefonunda kalır.</p>
<p>1.6.9 sürümünden itibaren doldurduğun Baykuş Kartı telefonunda durur. Sonraki sürümlerde bir kopyası sunucumuza da gider, ayrıntısı aşağıda.</p>
<p>Telefonundaki kayıtların bir yedeği senin kendi hesabına yazılır: iPhone ve iPad'de iCloud hesabına, Android'de yedekleme açıksa Google hesabına. Oturum geçmişin bu yedeğin içindedir. Yedeği biz göremeyiz. Telefonunun ayarlarından kapatabilirsin.</p>
<h3>Telefonunun izinleri</h3>
<ul>
<li><b>Apple Sağlık:</b> açarsan biten oturumun süresini Farkındalık dakikası olarak yazarız. Sağlık verini okumayız.</li>
<li><b>Takvim:</b> açarsan biten oturumlarını "Study Sprint" adlı ayrı bir takvime yazarız. Öteki etkinliklerini okumayız.</li>
<li><b>Odak Kalkanı:</b> hangi uygulamaları kapattığın telefonunda kalır, biz göremeyiz.</li>
<li><b>Fotoğraflar:</b> yalnız kaydettiğin kartı albümüne ekleriz. Fotoğraflarını göremeyiz.</li>
<li>Kamera, mikrofon, rehber ve konum izni istemiyoruz.</li>
</ul>`,
      priv_auto_h:`Kendiliğinden işlenenler`,
      priv_auto_b:`<p>Bunlar internet varken sen bir şey yapmadan çalışır. Verini uygulama üzerinden, otomatik yollarla toplarız. "Dayanak" satırı, verini hangi hukuki sebeple işlediğimizi gösterir.</p>
<h3>Profil eşitlemesi</h3>
<p>Uygulama telefonunda iki rastgele numara üretir: profil numarası ve cihaz numarası. Bunlarla birlikte sunucumuza şunlar gider:</p>
<ul>
<li>platformun, uygulama sürümün, ilk ve son kullanım zamanın</li>
<li>coin ve XP kazançların ve harcamaların</li>
<li data-version="next"><b>1.6.9'dan sonraki sürümler:</b> çalışma günlerin, serin, dondurma hakların ve toplamların (dakika, oturum, en iyi gün); kaçan bir günü senin mi yoksa bizim mi tamamladığımız. Serinle ilgili bize yazdığında bunlara bakarız. Baykuş Kartı'nda 12 yaş ve altını seçtiysen bunlar gitmez</li>
<li data-version="next"><b>1.6.9'dan sonraki sürümler:</b> telefonunun modeli, sistem sürümü ve uygulamada kullandığın dil. Bize yazdığında ve hata ararken bunlara bakarız. Baykuş Kartı'nda 12 yaş ve altını seçtiysen bunlar gitmez</li>
<li data-version="next"><b>1.6.9'dan sonraki sürümler:</b> Baykuş Kartı'na yazdıkların: adın, yaş aralığın, cinsiyetin, ülken, hazırlandığın sınav ve hedefin. Kart numaran ve katıldığın gün de gider. Uygulamayı kimlerin kullandığını görmek ve bize yazdığında seni tanımak için bakarız. Bu kopyayı öteki kullanıcılar görmez. Yaşın ve cinsiyetin için Söylemek istemiyorum'u seçebilirsin. Kartta 12 yaş ve altını seçtiysen bunlar gitmez</li>
<li data-version="next"><b>1.6.10'dan sonraki sürümler:</b> çalışma geçmişin, oturum notların, sınavların, bilgi kartların, hedeflerin ve uygulama ayarların. Telefonunu değiştirip profilini bağlayınca geri gelirler. Notlarını ve kartlarını şifreli saklarız, ekip okumaz. Baykuş Kartı'nda 12 yaş ve altını seçtiysen bu kopya gitmez</li>
<li>kitapların, günlük planların, alarmların ve adları, kategorilerin, sınav tarihlerin, deneme sonuçların</li>
<li>baykuşunun eşyaları, odaları ve görünüşü, arkadaşlarına verdiğin takma adlar, varsa davet ve abonelik kodun</li>
<li>bildirimlere izin verdiysen bildirim anahtarın, dilin ve saat dilimin</li>
</ul>
<p data-version="old"><b>1.6.10 ve önceki sürümler:</b> Oturum notlarının metni ve oturum geçmişinin tamamı gitmez.</p>
<p><b>Neden:</b> ilerlemen yeni telefona taşınsın, hediyen ve cevabımız sana ulaşsın.<br><b>Dayanak:</b> kullandığın hizmeti sunmak (KVKK m.5/2-c, GDPR m.6/1-b). Baykuş Kartı'nın kopyası için uygulamayı kullananları tanıma ve onlara destek olma menfaatimiz (KVKK m.5/2-f, GDPR m.6/1-f), itiraz etmek için bize yazabilirsin.<br><b>Süre:</b> sen silene kadar. Değiştirdiğin ya da sildiğin bir kaydın önceki hâlini 30 gün daha tutarız.</p>
<h3>Lider tablosu</h3>
<p>İlk 10 dakikalık oturumunu bitirince lider tablosuna rastgele bir adla eklenirsin. Adı değiştirebilirsin, gerçek adını yazman gerekmez. Sunucuda rastgele bir kullanıcı numarası, profil numaran, adın, platformun, katıldığın ve son etkin olduğun zaman, haftalık, aylık ve toplam odak dakikan, serin, seviyen, sınav ligin, unvanların, Baykuş Pasaportun (seviyesi, odası, kıyafeti ve seçtiğin başarımlar), seçtiysen ülke bayrağın ve süreyi doğrulamak için oturumlarının başlama ve bitiş saati durur.</p>
<p>Adını, dakikalarını, serini, seviyeni, unvanlarını, bayrağını ve Baykuş Pasaportunu sıralamayı açan herkes görebilir. Her haftanın ve ayın ilk üçü, adı ve dakikasıyla Onur tablosu'nda kalır. Oturum saatlerini kimse göremez. Görünmemek için hesap sayfanda Sıralamada görün'ü kapat. Yalnız pasaportunu gizlemek için Baykuş Vitrini › Profilini kimler görebilir › Hiç kimse'yi seç. Çıkmak için Sıralama › Adını değiştir › Beni lider tablosundan çıkar.</p>
<p>Hileyi azaltmak için Apple ya da Google'dan, uygulamanın gerçek bir cihazda çalıştığını gösteren bir işaret alırız (App Attest, Play Integrity). Olağandışı görünen haftaları da inceleriz. Haftayı, sayılan dakikanı, nedenini ve kararımızı kullanıcı numaranla saklarız, kararı bir insan verir. İnceleme sürerken başkalarının listesinde görünmezsin, 14 gün içinde karar çıkmazsa kendiliğinden geri dönersin. Bize yaz'dan itiraz edebilirsin.</p>
<p><b>Neden:</b> sıralama, lig ve hile önleme.<br><b>Dayanak:</b> sıralamayı adil biçimde işletme menfaatimiz (KVKK m.5/2-f, GDPR m.6/1-f). İstediğin an itiraz edip gizlenebilir ya da çıkabilirsin.<br><b>Süre:</b> sen çıkana kadar. 45 gün kullanmazsan listede görünmezsin ama kaydın durur. Rastgele ada dönersen kendi yazdığın ad da sana ayrılmış olarak saklanır. Çıkınca neyin kaldığı <a href="./delete.html">Verini sil</a> sayfasında.</p>
<h3>Ölçüm ve hata kayıtları</h3>
<p>Google Firebase ile uygulamanın nasıl kullanıldığını ve nerede bozulduğunu ölçeriz. Google'a giden bilgiler şunlardır: telefonuna verilen rastgele kurulum numarası, açtığın ekranlar, biten oturumlarının süresi, serin, toplam dakikan, seçtiğin sınav ve çalışma amacın, Premium durumun, dilin, seçtiysen yaş aralığın, telefon modelin, sistem sürümün, IP adresinden çıkan yaklaşık konumun ve hata kayıtları. Adın, notların, kitaplarının adı ve yazdığın mesajlar gitmez.</p>
<p data-version="next"><b>1.6.9'dan sonraki sürümler:</b> Ölçüm kapalı gelir. Birkaç oturumdan sonra bir kez sorarız, yalnız izin verirsen başlar. İznini Ayarlar › Hakkında › Kullanım ölçümü'nden istediğin an geri alabilirsin, ölçüm o anda durur. Önceki kayıtlar aşağıdaki sürelerin sonunda silinir. 16 yaşından küçüklerde ölçüm hep kapalıdır. Yaşını söylemediysen de sormayız.</p>
<p data-version="old"><b>1.6.9 ve önceki sürümler:</b> Ayrı bir soru ya da anahtar yok. Avrupa Ekonomik Alanı, Birleşik Krallık ve İsviçre'de ölçüm, ilk açılışta çıkan Google penceresine cevap verince, öteki ülkelerde uygulamayla birlikte başlar. Sonraki sürüme geçince kapanır.</p>
<p><b>Neden:</b> işe yarayan ekranı ve çöken yeri görmek.<br><b>Dayanak:</b> verdiğin izin (KVKK m.5/1, GDPR m.6/1-a)<span data-version="old">. 1.6.9 ve önceki sürümlerde uygulamayı çalışır tutma ve geliştirme menfaatimiz (KVKK m.5/2-f, GDPR m.6/1-f)</span>.<br><b>Süre:</b> kullanım olayları 2 ay, kullanıcıya bağlı özetler son kullanımdan sonra 14 ay, hata kayıtları 90 gün, hız ölçümleri en çok 60 gün.</p>
<p>Ölçüm kapalıyken de uygulama bazı ayarlarını Google'dan alır (Firebase Remote Config). Böylece bozulan bir özelliği uzaktan kapatabiliriz. Bunun için IP adresin, rastgele kurulum numaran, dilin, ülken, saat dilimin, uygulama sürümün ve telefonunun sistemi gider. Dayanağımız uygulamayı çalışır tutma menfaatimizdir (KVKK m.5/2-f, GDPR m.6/1-f). Uygulamayı yeniden kurunca numara değişir. 270 gün kullanılmayan numarayı Google siler.</p>
<h3>Reklamlar</h3>
<p>Ücretsiz sürümde reklamları Google AdMob gösterir. Google bunun için IP adresini, ondan çıkan yaklaşık konumu, telefon modelini, uygulamayı açtığını, reklamla ne yaptığını, açılış süresi ve çökme gibi teknik kayıtları ve telefonun izin veriyorsa reklam kimliğini işler. Premium'dayken ya da reklamları kaldırdıysan reklam istenmez.</p>
<ul>
<li data-version="next"><b>1.6.9'dan sonraki sürümler:</b> Kimseye kişiselleştirilmiş reklam gösterilmez. Google reklamı önceki davranışlarına göre değil, uygulamanın içeriğine ve yaklaşık konumuna göre seçer. Reklam kimliğini, aynı reklamı sık göstermemek ve toplu sayım yapmak için yine kullanabilir.</li>
<li data-version="old"><b>1.6.9 ve önceki sürümler:</b> Avrupa Ekonomik Alanı, Birleşik Krallık ve İsviçre'de kişiselleştirilmiş reklamı Google penceresinde sen seçersin. Öteki ülkelerde reklam kişiselleştirilebilir. Baykuş Kartı'nda 15 yaş ve altını ya da Söylemek istemiyorum'u seçene ve LGS'ye hazırlanana kişiselleştirilmiş reklam gösterilmez.</li>
<li>Avrupa Ekonomik Alanı, Birleşik Krallık ve İsviçre'de Google, reklam için ilk açılışta izin ister. Cevabını Ayarlar › Hakkında › Reklam onayı'ndan değiştirebilirsin.</li>
<li>iPhone'da takip izni vermediysen Google reklam kimliğini göremez. Verdiğin izni Ayarlar › Gizlilik ve Güvenlik › Takip'ten geri alabilirsin. Android'de kimliği telefonunun Google ayarlarındaki Reklamlar bölümünden silebilirsin.</li>
<li>Baykuş Kartı'nda 15 yaş ve altını ya da Söylemek istemiyorum'u seçene ve LGS'ye hazırlanana yalnız her yaşa uygun reklam gösterilir.</li>
</ul>
<p><b>Neden:</b> uygulamayı ücretsiz sunmak.<br><b>Dayanak:</b> pencerede verdiğin izin (KVKK m.5/1, GDPR m.6/1-a). Pencerenin çıkmadığı ülkelerde uygulamayı ücretsiz sunma menfaatimiz (KVKK m.5/2-f).<br><b>Süre:</b> reklam verisini Google <a href="https://policies.google.com/technologies/ads?hl=tr">kendi kurallarıyla</a> saklar, bizde tutulmaz.</p>
<h3>Satın alma</h3>
<p>Ödemeyi App Store ya da Google Play alır, kart bilgini görmeyiz. Satın aldığın ürünü ve aboneliğinin durumunu bizim için RevenueCat tutar. Ona rastgele lider tablosu numaran gider, adın gitmez. Yeni bir satın almada geliştiricinin telefonuna bir bildirim gelir. Bildirimde lider tablosu adın, ülken, ürün, fiyat ve toplam odak dakikan yazar.</p>
<p><b>Neden:</b> satın aldığını açmak, iade ve destek.<br><b>Dayanak:</b> aramızdaki sözleşme (KVKK m.5/2-c, GDPR m.6/1-b).<br><b>Süre:</b> RevenueCat kaydı 6 yıla kadar tutar. Daha önce silinmesini bizden isteyebilirsin. App Store ve Google Play kendi ödeme kayıtlarını ayrıca saklar.</p>
<h3>İlk açılış sayımı ve sunucu güvenliği</h3>
<p>Uygulamayı ilk açtığında sunucumuz bir kurulum sayar. IP adresinden çıkan ülke, bölge ve şehir yalnız geliştiricinin telefonuna gelen bildirimde yazar, veritabanına kaydedilmez. Sunucularımız aynı cihazı iki kez saymamak ve aşırı isteği durdurmak için IP adresinin geri çevrilemeyen bir özetini en çok 2 gün tutar. IP adresinin kendisini kaydetmeyiz.</p>
<p><b>Dayanak:</b> sunucuyu korumak ve kaç kişinin uygulamayı açtığını bilmek için meşru menfaatimiz (KVKK m.5/2-f, GDPR m.6/1-f).</p>`,
      priv_opt_h:`Yalnız sen kullanırsan işlenenler`,
      priv_opt_b:`<p>Bunları kullanmak ve bu bilgileri vermek zorunda değilsin. Vermezsen yalnız o özellik çalışmaz.</p>
<table>
<thead><tr><th>Özellik</th><th>Ne işlenir, kim görür</th><th>Ne kadar durur</th></tr></thead>
<tbody>
<tr><td>Arkadaşlar</td><td>Arkadaş listen (en çok 50 kişi), isteklerin ve engellediklerin. Arkadaşların oda adını ve baykuşunu görür, açıksa sıralama adını da görür. 18 yaş ve üstünü seçtiysen ve kendi yazdığın bir ad varsa, adını tam yazan biri seni bulup istek gönderebilir. Bunu Gizlilik sayfandan kapatabilirsin.</td><td>Sen çıkarana kadar. Cevapsız istek 30 gün.</td></tr>
<tr><td>Odalar ve Etüt Salonu</td><td>Odadaki adın, baykuşun, konun, hazır durum cümlen ve tepkilerin. Odadakiler görür. Ayarlar'dan açılan Odak İkilisi'nde adın yerine telefonunun modeli ve kısa bir kod görünür. Etüt Salonu'nda, görünüyorsa sıralamadaki adını da görürler. Yazışma yoktur. Oda bağlantısı elinde olan herkes kişi sayısını, süreyi ve ev sahibinin oda adını görebilir. Etüt Salonu'nda her yaştan kişi birlikte oturur. Bazı sürümler girerken yaş grubunu da yollar (13-17 ya da 18+), bunu kimseye göstermeyiz.</td><td>Oda boşalana kadar</td></tr>
<tr><td>Kasaba</td><td>Kasaba'nın adı, üyelerin oda adı, katılma tarihi, haftalık plan ve kattıkları dakika. Üyeler görür. Sahibi birini çıkarırsa o kişinin cihaz numarası, yeniden giremesin diye saklanır.</td><td>Sahibi Kasaba'yı silene kadar</td></tr>
<tr><td>Bildirme ve engelleme</td><td>Senin ve onun numarası, seçtiğin sebep ve zaman. Bildirimi yalnız biz okuruz, karşı taraf kimin bildirdiğini öğrenmez.</td><td>Oda bildirimi 180 gün. Sıralamadaki bildirim ve engel, sen lider tablosundan çıkana kadar.</td></tr>
<tr><td>Arkadaşlarını davet et</td><td>Davet kodun, telefon kimliğinin geri çevrilemeyen özeti, kimin kodunu ne zaman girdiğin, kodunla gelenlerin hangi günler çalıştığı, satın alma numaran ve varsa lider tablosu hesabının geri çevrilemeyen özeti</td><td>Silinmesini isteyene kadar</td></tr>
<tr><td>Aboneliği eşitle</td><td>Eşitleme kodun ve kodu üreten telefondaki anahtarın özeti</td><td>Silinmesini isteyene kadar</td></tr>
<tr><td>Kurtarma</td><td>Apple ya da Google hesabının kullanıcı numarası. Google'dan gelen giriş bilgisinde ad ve e-posta olabilir, ikisini de saklamayız.</td><td>Profilini silene kadar</td></tr>
<tr><td>Bize yaz</td><td>Mesajların, konusu, dilin, platformun, sürümün ve lider tablosu adın. Eklersen teşhis bilgisi (telefon modeli, sistem sürümü, boş alan, son hata). Yalnız biz okuruz. Yeni mesajın ilk satırı geliştiricinin telefonuna bildirim olarak gelir.</td><td>Konuşmayı ya da profilini silene kadar</td></tr>
<tr><td>Fikirler ve Öneri kutusu</td><td>Oyların ve en çok 140 karakterlik önerin, lider tablosu numaranla. Yalnız biz okuruz.</td><td>12 ay. Lider tablosundan çıkarsan hemen silinir.</td></tr>
<tr><td>Odak'taki kısa soru</td><td>Ara verdiysen ya da ilk oturumunu bıraktıysan nedenini bir kez sorabiliriz. Dokunduğun cevap, yazarsan notların (her biri en çok 140 karakter), dilin, platformun ve sürümün. Hesabına ya da numarana bağlanmaz. Yalnız biz okuruz.</td><td>12 ay</td></tr>
<tr><td>Yılbaşı dilekleri</td><td>Dileğin şifreli yedeklenir. Şifreleme anahtarı bizdedir, ama ekip dilekleri okumaz. 18 yaş ve üstüysen bir dileği adsız paylaşmayı ayrıca seçebilirsin. O zaman dileğin metni, yaş aralığın, dilin ve yıl bize gider.</td><td>Yedek: dileği ya da profilini silene kadar. Adsız kopya: en geç 31 Aralık 2028.</td></tr>
<tr><td>Baykuş Vitrini bağlantısı</td><td>Kartında görünenler: ad, seviye, rozetler, oda ve görünüş. Bağlantıyı bilen herkes açabilir.</td><td>30 gün ya da sen kapatana kadar</td></tr>
<tr><td>Kitap arama</td><td>Yazdığın kitap adı ve IP adresin Open Library'ye gider. Bizim sunucumuza gelmez.</td><td>Bizde tutulmaz</td></tr>
<tr><td>Duyuru bildirimleri</td><td>Kapalı gelir. Açarsan dilin Google'ın bildirim hizmetine yazılır.</td><td>Sen kapatana kadar</td></tr>
</tbody>
</table>
<p><b>Dayanak:</b> istediğin özelliği sunmak (KVKK m.5/2-c, GDPR m.6/1-b). Duyuru bildirimlerinde ve dilek paylaşımında verdiğin izne dayanırız (KVKK m.5/1, GDPR m.6/1-a), izni aynı yerden geri alırsın. Bildirimleri herkesin güvenliği için inceleriz (KVKK m.5/2-f, GDPR m.6/1-f).</p>`,
      priv_share_h:`Verin kimlere gidiyor`,
      priv_share_b:`<p>Verini satmayız ve kiralamayız. Uygulamayı çalıştırmak için şu hizmetleri kullanırız:</p>
<table>
<thead><tr><th>Kim</th><th>Ne için</th></tr></thead>
<tbody>
<tr><td>Cloudflare</td><td>Sunucularımız, veritabanlarımız ve gelen e-postaların yönlendirilmesi</td></tr>
<tr><td>Google</td><td>Firebase ile ölçüm, hata kaydı, uzaktan ayar ve bildirim. AdMob ile reklam. Google Play ile ödeme. E-posta kutumuz.</td></tr>
<tr><td>Apple</td><td>App Store ile ödeme, iCloud yedeği, bildirim ve cihaz doğrulaması</td></tr>
<tr><td>RevenueCat</td><td>Abonelik ve satın alma kaydı</td></tr>
<tr><td>Internet Archive</td><td>Open Library ile kitap arama ve kapaklar</td></tr>
<tr><td>Anthropic</td><td>Claude adlı yapay zekâ aracı. Destek mesajlarını ve hata kayıtlarını incelerken yardım alırız.</td></tr>
<tr><td>GitHub</td><td>Bu sitenin dosyaları</td></tr>
</tbody>
</table>
<p>Bir mahkeme ya da yetkili kurum yasaya dayanarak isterse, istediği bilgiyi ona da veririz.</p>`,
      priv_abroad_h:`Yurt dışına aktarım`,
      priv_abroad_b:`<p>Veritabanlarımız Avrupa'da durur. Haftada bir alınan şifreli yedekleri geliştiricinin Türkiye'deki bilgisayarında durur. Yukarıdaki şirketler verini Avrupa Birliği ve ABD dahil başka ülkelerdeki sunucularında da işleyebilir. Türkiye'den kullanıyorsan verin yurt dışına çıkmış olur.</p>
<p>Avrupa'dan yapılan aktarımlarda <a href="https://www.cloudflare.com/cloudflare-customer-dpa/">Cloudflare</a>, <a href="https://firebase.google.com/terms/data-processing-terms">Google</a> ve <a href="https://www.revenuecat.com/dpa">RevenueCat</a> ile aramızdaki veri işleme koşulları Avrupa Komisyonu'nun standart sözleşme maddelerini içerir.</p>`,
      priv_kids_h:`Çocuklar ve gençler`,
      priv_kids_b:`<p>Study Sprint Timer 13 yaş ve üstü öğrenciler için hazırlanıyor. 18 yaşından küçüksen bu metni velinle birlikte oku.</p>
<p>Yaş aralığını 1.6.9 sürümünden itibaren Baykuş Kartı'nda sen seçersin, doğrulamıyoruz. Seçimine göre şunlar değişir:</p>
<table>
<thead><tr><th>Seçtiğin yaş</th><th>Ne değişir</th></tr></thead>
<tbody>
<tr><td>12 ve altı</td><td>Reklam çocuk ayarında ve kişiselleştirilmeden gelir, ödüllü reklam çıkmaz. Etüt Salonu kapalıdır. Adınla bulunmak kapalı gelir. Baykuş Kartı, seri günleri, telefon bilgisi, çalışma geçmişi ve notlar sunucumuza gitmez.</td></tr>
<tr><td>13-15</td><td>Reklam kişiselleştirilmeden gelir. Adınla bulunmak kapalı gelir.</td></tr>
<tr><td>16-17</td><td>Adınla bulunmak kapalı gelir.</td></tr>
<tr><td>Söylemek istemiyorum</td><td>Reklam çocuk ayarında gelir. Adınla bulunmak kapalı gelir.</td></tr>
</tbody>
</table>
<p data-version="next"><b>1.6.9'dan sonraki sürümler:</b> 16 yaşından küçüklerde kullanım ölçümü hep kapalıdır, onlardan ölçüm izni de istemeyiz.</p>
<p>Odalarda ve Etüt Salonu'nda yazışma yoktur, yalnız hazır cümleler ve tepkiler vardır. Etüt Salonu 1.6.9 sürümüyle gelir ve herkese açıktır. Orada her yaştan, tanımadığın kişilerle aynı salonda oturursun.</p>
<p>Veliysen çocuğunun kaydını görmek, düzelttirmek ya da sildirmek için <a href="mailto:privacy@studysprinttimer.com">privacy@studysprinttimer.com</a> adresine yaz. Uygulamanın Ayarlar ekranındaki destek kodunu eklersen kaydı kolayca buluruz.</p>`,
      priv_rights_h:`Hakların`,
      priv_rights_b:`<p>Şunları isteyebilirsin:</p>
<ul>
<li>hangi verini işlediğimizi öğrenmek ve bir kopyasını almak</li>
<li>neden işlediğimizi, kime ve hangi ülkeye gittiğini öğrenmek</li>
<li>yanlış ya da eksik veriyi düzelttirmek</li>
<li>verini sildirmek ve bunu verinin gittiği şirketlere de bildirmemizi istemek</li>
<li>işlemeye itiraz etmek ya da işlemeyi sınırlatmak</li>
<li>verdiğin izni geri almak</li>
<li>yalnız otomatik bir hesapla aleyhine çıkan sonuca itiraz etmek</li>
<li>kanuna aykırı işleme yüzünden zarar gördüysen zararının giderilmesini istemek</li>
</ul>
<p>Bu haklar KVKK'nın 11. maddesinden ve Avrupa'da GDPR'ın 15-22. maddelerinden gelir.</p>
<p><b>Nasıl başvurursun:</b> kopya almayı (Verilerimi dışa aktar) ve silmeyi (Sunucudaki verimi sil) uygulamadan kendin yapabilirsin: Ayarlar › Cihazlar ve veriler › Cihazlar ve eşitleme. Ötekiler için <a href="mailto:privacy@studysprinttimer.com">privacy@studysprinttimer.com</a> adresine yaz ve Ayarlar'daki destek kodunu ekle. En geç 30 gün içinde ücretsiz cevaplarız.</p>
<p><b>Şikâyet:</b> cevabımız yetmezse Türkiye'de <a href="https://www.kvkk.gov.tr">Kişisel Verileri Koruma Kurumu</a>'na, Avrupa'da yaşadığın ülkenin veri koruma kurumuna, Birleşik Krallık'ta <a href="https://ico.org.uk">ICO</a>'ya başvurabilirsin.</p>`,
      priv_delete_h:`Verini silmek`,
      priv_delete_b:`<p>Sunucudaki profilini Ayarlar › Cihazlar ve veriler › Cihazlar ve eşitleme › Sunucudaki verimi sil yolundan silersin. 7 gün içinde vazgeçebilirsin. Telefonundaki kayıtlara dokunulmaz.</p>
<p>Bu adım lider tablosunu, arkadaş listeni, Kasaba'yı, davet kaydını ve RevenueCat'teki satın alma kaydını silmez. Her biri için ne yapacağın ve geriye neyin kaldığı <a href="./delete.html">Verini sil</a> sayfasında.</p>
<p>Sunucularımızdan silinen kayıt, bir arızada veritabanını geri yükleyebilmemiz için Cloudflare'ın tuttuğu yedekte en çok 30 gün daha durur. Sonra oradan da silinir. Haftada bir aldığımız şifreli yedekte ise yaklaşık 8 hafta daha kalabilir, sonra o yedekle birlikte silinir.</p>`,
      priv_sec_h:`Güvenlik`,
      priv_sec_b:`<p>Verin telefonunla sunucularımız arasında şifreli bağlantıyla gider. Sunuculardaki kayıtlara yalnız geliştirici erişebilir. Bir sızıntı olursa Kişisel Verileri Koruma Kurulu'na en geç 72 saat içinde, etkilenen kullanıcılara da gecikmeden haber veririz.</p>`,
      priv_site_h:`Bu site`,
      priv_site_b:`<p>studysprinttimer.com ölçüm ya da reklam çerezi kullanmaz. Seçtiğin dil ve tema yalnız tarayıcında saklanır. Sayfayı sana ulaştırmak için GitHub ve Cloudflare IP adresini işler.</p>`,
      priv_change_h:`Bu metin değişirse`,
      priv_change_b:`<p>Metni değiştirince üstteki tarihi güncelleriz. Daha çok verini işlememize yol açan bir değişikliği yürürlüğe girmeden önce uygulamada duyururuz. İznin gereken bir şey eklersek ayrıca sorarız.</p>`,
      term_hero_title:`Kullanım şartları`,
      term_updated:`Son güncelleme: 23 Aralık 2026`,
      term_parties_h:`Taraflar`,
      term_parties_b:`<p>Bu şartlar seninle uygulamanın geliştiricisi Harun Doğdu arasındadır. Apple ve Google bu sözleşmenin tarafı değildir. Uygulamanın bakımından ve desteğinden geliştirici sorumludur.</p>
<p>App Store'dan indirdiysen <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">Apple'ın standart lisans sözleşmesi</a> de geçerlidir. Google Play'den indirdiysen uygulamayı kendi cihazlarında, kişisel kullanımın için kullanma hakkın vardır. Bu hakkı başkasına devredemez ya da satamazsın.</p>`,
      term_who_h:`Kimler kullanabilir`,
      term_who_b:`<p>Uygulama 13 yaş ve üstü içindir. 18 yaşından küçüksen kullanmak ve satın almak için velinden izin al.</p>
<p>Ülkendeki yasa bir özellik için daha büyük bir yaş istiyorsa o yaş geçerlidir. Bu yüzden bazı özellikleri bazı ülkelerde ya da yaşlarda kapatabiliriz.</p>`,
      term_service_h:`Hizmet`,
      term_service_b:`<p>Sayaç, oturum geçmişi, planlar ve kitaplık internetsiz de çalışır. Lider tablosu, arkadaşlar, odalar, Etüt Salonu, Kasaba, davet, kurtarma, Bize yaz, kitap arama ve satın alma internet ister.</p>
<p>Uygulamayı geliştirmeye devam ediyoruz, bu yüzden özellik ekleyebilir, değiştirebilir ya da kaldırabiliriz. Para ödediğin bir özelliği kaldıracaksak önceden haber veririz. Yasadan gelen iade ve öteki hakların saklı kalır.</p>`,
      term_buy_h:`Abonelik ve satın alma`,
      term_buy_b:`<p>Premium abonelikle satılır. Haftalık, aylık ve yıllık planlardan hangilerinin satışta olduğu uygulamanın sürümüne göre değişir. Aldığın plan satıştan kalksa da senin için geçerli kalır, ömür boyu ve iki kişilik planlar da öyle. Reklamları kaldırma ve bazı baykuş eşyaları tek seferlik satın almadır. Fiyatı ve süreyi ödemeden önce ekranda görürsün.</p>
<ul>
<li>Ödeme App Store ya da Google Play hesabından alınır.</li>
<li>Abonelik, dönemin bitmesine en az 24 saat kala iptal etmezsen aynı süreyle kendiliğinden yenilenir.</li>
<li>İptal için iPhone'da Ayarlar › adın › Abonelikler, Android'de Google Play › profil resmin › Ödemeler ve abonelikler yolunu izle. Uygulamayı silmek aboneliği iptal etmez.</li>
<li>İptal edince ödediğin dönemin sonuna kadar Premium açık kalır.</li>
<li>Hediye ya da deneme olarak verdiğimiz Premium süresi bitince kapanır, senden ödeme alınmaz.</li>
<li>Fiyat değişirse mağaza sana önceden haber verir, gerekiyorsa onayını ister.</li>
</ul>
<p><b>İade:</b> iadeyi ödemeyi alan mağaza yapar. App Store için <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>, Google Play için <a href="https://play.google.com/store/account/orderhistory">sipariş geçmişin</a>. Hemen kullanıma açılan dijital içerikte cayma hakkı, kullanmaya başlayınca sona erebilir. Yaşadığın ülkenin tüketici yasasındaki hakların saklıdır.</p>`,
      term_coins_h:`Coin, XP ve eşyalar`,
      term_coins_b:`<p>Coin ve XP'yi çalışarak, görev ve hediyelerle kazanırsın. Premium ve izlemeyi seçtiğin ödüllü reklamlar da coin kazandırır. Coin'i parayla satmıyoruz.</p>
<p>Coin, XP, eşya, oda ve baykuş görünüşü para değildir. Nakde çevrilemez, satılamaz, başkasına devredilemez. Kazanma miktarlarını ve eşya fiyatlarını değiştirebiliriz, bu sahip olduğun eşyayı geri aldırmaz. Hileyle ya da bir hata yüzünden gelen coin'i geri alabiliriz.</p>`,
      term_invite_h:`Arkadaş daveti`,
      term_invite_b:`<p>Davet ödülü, arkadaşın uygulamayı ilk kez kurup kodunu girince ve davet ekranında yazan şartı yerine getirince verilir. Kendini davet etmek, sahte cihaz ya da otomatik araç kullanmak ödülü geçersiz kılar.</p>
<p>Kötüye kullanım şüphesi varsa ödülü inceleme bitene kadar bekletebiliriz. Ödülü ileriye dönük değiştirebilir ya da durdurabiliriz. Şartını yerine getirip hak ettiğin ödülü vermeye devam ederiz.</p>`,
      term_conduct_h:`Lider tablosu, adlar ve odalar`,
      term_conduct_b:`<p>Başkalarının gördüğü yerlerde şunlar yasak:</p>
<ul>
<li>hakaret, nefret, tehdit, cinsellik, şiddet çağrısı, yasa dışı içerik ve reklam içeren adlar</li>
<li>başka birinin, bir okulun ya da resmî bir kurumun yerine geçmek</li>
<li>ada kendinin ya da başkasının telefonunu, adresini veya okulunu yazmak</li>
<li>süreyi, coin'i ya da sıralamayı hileyle artırmak, sunuculara otomatik araçla bağlanmak</li>
<li>birini rahatsız etmek</li>
</ul>
<p>Rahatsız eden birini uygulamadan bildirebilir ve engelleyebilirsin. Bildirimleri bir insan inceler, hedefimiz 24 saat içinde bakmak. Kurala uymayan adı değiştirtir ya da gizleriz. Tekrarında ad seçmeyi ve sosyal özellikleri kapatabiliriz.</p>
<p>Doğrulayamadığımız ya da gerçek olamayacak kadar uzun süreleri sıralamaya eksik sayabiliriz. Kararımızın yanlış olduğunu düşünüyorsan Bize yaz'dan itiraz et. Bir insan yeniden bakar ve sonucu sana yazar.</p>`,
      term_content_h:`Senin yazdıkların`,
      term_content_b:`<p>Yazdığın ad, plan, öneri ve mesajlar senindir. Uygulamayı çalıştırmak için bunları saklamamıza ve herkese açık olanları uygulamada göstermemize izin verirsin. Bu izin, içeriği sildiğinde biter. Gönderdiğin bir öneriyi uygularsak bunun için ücret ödemeyiz.</p>`,
      term_ip_h:`Uygulamanın hakları`,
      term_ip_b:`<p>Study Sprint Timer'ın adı, baykuşu, çizimleri, metinleri ve kodu Harun Doğdu'ya ya da ona lisans verenlere aittir. Kullandığımız açık kaynak kod, yazı tipi ve sesler kendi lisanslarıyla gelir.</p>
<p>Uygulamayı kopyalayıp dağıtamaz, satamaz, yasanın izin verdiği durumlar dışında kaynak koduna çevirmeye çalışamazsın. Uygulamadan paylaştığın görselleri ve kendi ekran görüntülerini serbestçe paylaşabilirsin.</p>`,
      term_exams_h:`Sınavlar ve kurumlar`,
      term_exams_b:`<p>Study Sprint Timer bağımsız bir uygulamadır. ÖSYM, Millî Eğitim Bakanlığı, College Board, ETS, British Council, IDP, Cambridge ya da başka bir sınav kurumuyla bağlantısı yoktur. Bu kurumlar uygulamayı onaylamamış ya da desteklememiştir. Sınav ve kurum adları yalnız neye hazırlandığını göstermek için geçer ve sahiplerinin markası olabilir.</p>
<p>Sınav tarihlerini kurumların yayımladığı takvimlerden alırız. "Tahmini" yazan tarih henüz açıklanmamıştır. Başvuru ve sınav günü için her zaman kurumun kendi sitesine bak, örneğin <a href="https://www.osym.gov.tr">osym.gov.tr</a> ve <a href="https://www.meb.gov.tr">meb.gov.tr</a>.</p>
<p>Pomodoro Technique, Francesco Cirillo'nun geliştirdiği yöntemin adıdır. Uygulamanın onunla bağlantısı yoktur.</p>`,
      term_health_h:`Sağlık`,
      term_health_b:`<p>Uygulama bir çalışma aracıdır, tıbbi ya da psikolojik danışmanlık vermez. Bir sağlık sorunun varsa doktora danış.</p>`,
      term_liab_h:`Sorumluluk`,
      term_liab_b:`<p>Uygulamanın düzgün çalışması için özen gösteririz. Yine de hiç kesilmeyeceğine, hatasız olacağına ya da sana belli bir sınav sonucu getireceğine söz veremeyiz. Önemli kayıtlarının dışa aktarma ile bir kopyasını al.</p>
<p>Yasanın izin verdiği ölçüde, önceden öngörülemeyen ve dolaylı zararlardan sorumlu değiliz. Kastımızdan ya da ağır kusurumuzdan doğan zararlar, ölüm ve yaralanma ile tüketici olarak yasadan gelen hakların bu sınırın dışındadır.</p>`,
      term_end_h:`Kullanımı bitirmek`,
      term_end_b:`<p>Uygulamayı istediğin an silebilir, sunucudaki kayıtlarını <a href="./delete.html">Verini sil</a> sayfasındaki adımlarla sildirebilirsin.</p>
<p>Bu kuralları ağır biçimde ya da tekrar tekrar çiğneyenin lider tablosu, oda ve arkadaş özelliklerini kapatabiliriz. Nedenini söyler, itirazını dinleriz. Sayaç ve telefonundaki kayıtlar çalışmaya devam eder.</p>`,
      term_law_h:`Hangi hukuk geçerli`,
      term_law_b:`<p>Bu şartlara Türkiye Cumhuriyeti hukuku uygulanır. Yaşadığın ülkenin tüketiciyi koruyan zorunlu kuralları da geçerlidir. Avrupa Birliği'nde ya da Birleşik Krallık'ta yaşıyorsan kendi ülkenin mahkemesine de gidebilirsin.</p>
<p>Türkiye'de tüketici hakem heyetine ya da tüketici mahkemesine başvurabilirsin. Önce bize yazarsan çoğu sorunu hızlıca çözeriz.</p>`,
      term_change_h:`Şartlar değişirse`,
      term_change_b:`<p>Şartları değiştirince üstteki tarihi güncelleriz. Haklarını ya da ödediğin bir şeyi etkileyen değişikliği en az 15 gün önce uygulamada duyururuz. Kabul etmezsen aboneliğini iptal edip uygulamayı bırakabilirsin.</p>`,
      term_contact_h:`İletişim`,
      term_contact_b:`<p>Şartlar ve destek: <a href="mailto:support@studysprinttimer.com">support@studysprinttimer.com</a>. Kişisel veriler: <a href="mailto:privacy@studysprinttimer.com">privacy@studysprinttimer.com</a>.</p>`,
      del_hero_title:`Verini sil`,
      del_updated:`Son güncelleme: 23 Aralık 2026`,
      del_app_h:`Uygulamadan silmek`,
      del_app_b:`<ol>
<li><b>Sunucudaki profilin:</b> Ayarlar › Cihazlar ve veriler › Cihazlar ve eşitleme › Sunucudaki verimi sil. 7 gün içinde vazgeçebilirsin.</li>
<li><b>Lider tablosu:</b> İlerleme › Sıralama › Adını değiştir › Beni lider tablosundan çıkar.</li>
<li><b>Arkadaşlar ve Kasaba:</b> Birlikte ekranında arkadaşını listeden çıkar, Kasaba'dan ayrıl'a dokun. Kasaba senin kurduğunsa onu silebilirsin.</li>
<li><b>Telefonundaki kayıtlar:</b> Ayarlar › Cihazlar ve veriler sayfasının en altındaki Tüm verileri temizle.</li>
</ol>
<p>Silmeden önce aynı ekrandan Verilerimi dışa aktar ile bir kopya alabilirsin.</p>`,
      del_what_h:`Ne silinir, ne kalır`,
      del_what_b:`<table>
<thead><tr><th>Kayıt</th><th>Nasıl silinir</th><th>Sonra ne kalır</th></tr></thead>
<tbody>
<tr><td>Profil: coin, XP, kitaplar, planlar, alarmlar, deneme sonuçları, baykuş, çalışma geçmişin, notların, bilgi kartların, hedeflerin, ayarların, Bize yaz mesajların</td><td>Sunucudaki verimi sil. 7 gün sonra kalıcı olarak silinir.</td><td>Adsız paylaştığın yılbaşı dileği, en geç 31 Aralık 2028'e kadar. Bunu profilini silmeden önce dilek listesinden silebilirsin.</td></tr>
<tr><td>Lider tablosu: ad, dakikalar, seri, unvanlar, Baykuş Pasaportu, oylar ve öneriler</td><td>Beni lider tablosundan çıkar. Hemen silinir.</td><td>Rastgele numarayla duran oturum saatleri, ücretli ad değiştirme kaydı, adın ya da sıralaman için verdiğimiz kararların kaydı ve başkalarının hakkında gönderdiği bildirimler. Hiçbirinde adın yazmaz. Bunları da sildirmek için bize yaz.</td></tr>
<tr><td>Arkadaş listesi ve Kasaba</td><td>Birlikte ekranından ya da bize yazarak</td><td>Oda ve Kasaba bildirimleri 180 gün</td></tr>
<tr><td>Davet kaydı ve abonelik eşitleme kodu</td><td>Bize yazarak</td><td>Hiçbir şey</td></tr>
<tr><td>RevenueCat'teki satın alma kaydı</td><td>Bize yazarak</td><td>App Store ve Google Play kendi ödeme kayıtlarını saklar</td></tr>
<tr><td>Google'daki ölçüm ve hata kayıtları</td><td>Kendiliğinden: olaylar 2 ay, kullanıcıya bağlı özetler 14 ay, hata kayıtları 90 gün</td><td>Bu kayıtlarda adın olmadığı için hangisinin senin olduğunu bulamayız</td></tr>
</tbody>
</table>
<p>Sunucularımızdan silinen kayıt, bir arızada veritabanını geri yükleyebilmemiz için Cloudflare'ın tuttuğu yedekte en çok 30 gün daha durur. Sonra oradan da silinir. Haftada bir aldığımız şifreli yedekte ise yaklaşık 8 hafta daha kalabilir, sonra o yedekle birlikte silinir.</p>`,
      del_mail_h:`E-postayla silmek`,
      del_mail_b:`<p>Uygulama elinde değilse ya da yukarıda "bize yaz" dediğimiz kayıtlar için <a href="mailto:privacy@studysprinttimer.com">privacy@studysprinttimer.com</a> adresine "Verimi sil" yaz. Kaydın sana ait olduğunu anlamamız için Ayarlar'daki destek kodunu ekle. Kodun yoksa lider tablosundaki adını yaz, birkaç soruyla doğrularız. En geç 30 gün içinde siler ve sana haber veririz.</p>`,
      del_sub_h:`Aboneliğin`,
      del_sub_b:`<p>Verini silmek aboneliğini iptal etmez. Önce App Store ya da Google Play'in abonelik ayarlarından iptal et.</p>
<p>Ayrıntılar <a href="./privacy.html">gizlilik politikasında</a>.</p>`
    },
    de: {
      priv_hero_title:`Datenschutzerklärung`,
      priv_updated:`Stand: 29. Dezember 2026`,
      priv_short_h:`Kurz gesagt`,
      priv_short_b:`<ul>
<li>Du legst kein Konto an. Wir fragen nie nach E-Mail-Adresse, Telefonnummer oder Passwort.</li>
<li>Münzen, XP, Bücher, Pläne und Wecker liegen zusätzlich auf unserem Server, damit sie auf ein neues Handy umziehen können.</li>
<li data-version="next"><b>Versionen nach 1.6.10:</b> Auch dein Lernverlauf, deine Sitzungsnotizen, Karteikarten, Ziele und Einstellungen liegen auf unserem Server. Notizen und Karten speichern wir verschlüsselt, unser Team liest sie nicht.</li>
<li data-version="old"><b>Version 1.6.10 und älter:</b> Deine Sitzungsnotizen bleiben auf deinem Handy.</li>
<li>Nach deiner ersten 10-Minuten-Sitzung kommst du mit einem zufälligen Namen in die Bestenliste. Du kannst dich jederzeit verstecken oder austreten.</li>
<li>In der kostenlosen Version zeigt Google die Werbung. Wir verkaufen deine Daten an niemanden.</li>
<li data-version="next"><b>Versionen nach 1.6.9:</b> Was du auf der Eulenkarte einträgst, liegt auch auf unserem Server. Andere Nutzer sehen diese Kopie nicht.</li>
<li data-version="next"><b>Versionen nach 1.6.9:</b> Wie du die App nutzt, messen wir nur, wenn du es erlaubst. Werbung wird nicht personalisiert.</li>
<li>Du kannst dir eine Kopie der Daten auf unserem Server holen und sie in der App löschen.</li>
</ul>`,
      priv_who_h:`Wer verantwortlich ist`,
      priv_who_b:`<p>Harun Doğdu entwickelt und betreibt Study Sprint Timer als Einzelperson in der Türkei und ist im Sinne der DSGVO für die Daten verantwortlich. Hinter der App steht keine Firma.</p>
<p>Für jede Frage und jeden Antrag zum Datenschutz: <a href="mailto:privacy@studysprinttimer.com">privacy@studysprinttimer.com</a></p>
<p>Diese Erklärung gilt für die App auf iPhone, iPad, Apple Watch und Android, für unsere Server, mit denen sie spricht, und für diese Website.</p>`,
      priv_device_h:`Was auf deinem Handy bleibt`,
      priv_device_b:`<p>Dein Sitzungsverlauf, deine Sitzungsnotizen, Ziele, Statistiken und Einstellungen liegen auf deinem Handy.</p>
<p data-version="next"><b>Versionen nach 1.6.10:</b> Eine Kopie davon liegt auch auf unserem Server, Näheres steht weiter unten. Was du unter Lernrhythmus auswählst, bleibt nur auf deinem Handy.</p>
<p>Ab Version 1.6.9 liegt die Eulenkarte, die du ausfüllst, auf deinem Handy. In späteren Versionen geht zusätzlich eine Kopie an unseren Server, mehr dazu weiter unten.</p>
<p>Eine Sicherung der Daten auf deinem Handy geht in dein eigenes Konto: auf iPhone und iPad in iCloud, auf Android in dein Google-Konto, wenn die Sicherung eingeschaltet ist. Dein Sitzungsverlauf ist darin enthalten. Wir können die Sicherung nicht sehen. Abschalten kannst du sie in den Einstellungen deines Handys.</p>
<h3>Berechtigungen</h3>
<ul>
<li><b>Apple Health:</b> Wenn du es einschaltest, tragen wir die Länge jeder beendeten Sitzung als Achtsamkeitsminuten ein. Gesundheitsdaten lesen wir nicht.</li>
<li><b>Kalender:</b> Wenn du es einschaltest, schreiben wir beendete Sitzungen in einen eigenen Kalender namens „Study Sprint“. Deine anderen Termine lesen wir nicht.</li>
<li><b>Fokus-Schild:</b> Welche Apps du sperrst, bleibt auf deinem Handy. Wir können es nicht sehen.</li>
<li><b>Fotos:</b> Wir legen nur die Karte ab, die du speicherst. Deine Fotos können wir nicht sehen.</li>
<li>Nach Kamera, Mikrofon, Kontakten oder Standort fragen wir nicht.</li>
</ul>`,
      priv_auto_h:`Was die App von selbst verarbeitet`,
      priv_auto_b:`<p>Das läuft, sobald du online bist, ohne dass du etwas tust. Wir erheben deine Daten über die App, auf automatisiertem Weg. Die Zeile „Rechtsgrundlage“ sagt, worauf wir uns dabei stützen.</p>
<h3>Profil-Sync</h3>
<p>Die App erzeugt auf deinem Handy zwei zufällige Nummern, eine für dein Profil und eine für das Gerät. Zusammen damit geht Folgendes an unseren Server:</p>
<ul>
<li>deine Plattform, die App-Version und wann du die App zuerst und zuletzt benutzt hast</li>
<li>die Münzen und XP, die du verdienst und ausgibst</li>
<li data-version="next"><b>Versionen nach 1.6.9:</b> deine Lerntage, deine Serie, Serien-Schutz und Summen (Minuten, Sitzungen, bester Tag) und ob du oder wir einen verpassten Tag nachgetragen haben. Wir sehen sie uns an, wenn du uns wegen deiner Serie schreibst. Hast du auf der Eulenkarte 12 oder jünger gewählt, wird nichts davon gesendet</li>
<li data-version="next"><b>Versionen nach 1.6.9:</b> das Modell deines Handys, die Systemversion und die Sprache, die du in der App benutzt. Wir sehen sie uns an, wenn du uns schreibst und wenn wir einen Fehler suchen. Hast du auf der Eulenkarte 12 oder jünger gewählt, wird nichts davon gesendet</li>
<li data-version="next"><b>Versionen nach 1.6.9:</b> was du auf der Eulenkarte einträgst: Name, Altersgruppe, Geschlecht, Land, die Prüfung, auf die du dich vorbereitest, und dein Ziel. Deine Kartennummer und der Tag deines Beitritts gehen mit. Wir sehen es uns an, um zu wissen, wer die App nutzt und mit wem wir sprechen, wenn du uns schreibst. Andere Nutzer sehen diese Kopie nicht. Bei Alter und Geschlecht kannst du „Möchte ich nicht sagen“ wählen. Hast du auf der Karte 12 oder jünger gewählt, wird nichts davon gesendet</li>
<li data-version="next"><b>Versionen nach 1.6.10:</b> dein Lernverlauf, deine Sitzungsnotizen, Prüfungen, Karteikarten, Ziele und App-Einstellungen. Wenn du das Handy wechselst und dein Profil verknüpfst, kommen sie zurück. Notizen und Karten speichern wir verschlüsselt, unser Team liest sie nicht. Hast du auf der Eulenkarte 12 oder jünger gewählt, wird diese Kopie nicht gesendet</li>
<li>deine Bücher, Tagespläne, Wecker samt Namen, Kategorien, Prüfungstermine und Ergebnisse von Probeprüfungen</li>
<li>Gegenstände, Räume und Aussehen deiner Eule, die Spitznamen, die du Freunden gibst, und deine Einladungs- und Abo-Codes, falls vorhanden</li>
<li>dein Mitteilungsschlüssel, deine Sprache und Zeitzone, falls du Mitteilungen erlaubt hast</li>
</ul>
<p data-version="old"><b>Version 1.6.10 und älter:</b> Der Text deiner Sitzungsnotizen und dein vollständiger Sitzungsverlauf werden nicht gesendet.</p>
<p><b>Warum:</b> damit dein Fortschritt auf ein neues Handy umzieht und Geschenke und unsere Antworten bei dir ankommen.<br><b>Rechtsgrundlage:</b> Bereitstellung des Dienstes, den du nutzt (Art. 6 Abs. 1 lit. b DSGVO, Art. 5/2-c des türkischen KVKK). Für die Kopie der Eulenkarte unser berechtigtes Interesse, zu wissen, wer die App nutzt, und dabei zu helfen (Art. 6 Abs. 1 lit. f DSGVO, Art. 5/2-f KVKK). Du kannst widersprechen, indem du uns schreibst.<br><b>Dauer:</b> bis du es löschst. Den vorherigen Stand eines Eintrags, den du änderst oder löschst, behalten wir noch 30 Tage.</p>
<h3>Bestenliste</h3>
<p>Wenn du deine erste 10-Minuten-Sitzung beendest, kommst du mit einem zufälligen Namen in die Bestenliste. Du kannst ihn ändern und musst deinen echten Namen nicht verwenden. Auf dem Server liegen eine zufällige Nutzernummer, deine Profilnummer, dein Name, deine Plattform, wann du beigetreten bist und zuletzt aktiv warst, deine Fokusminuten pro Woche, pro Monat und insgesamt, deine Serie, dein Level, deine Prüfungsliga, deine Titel, dein Eulenpass (Level, Raum und Outfit deiner Eule und die Erfolge, die du ausgewählt hast), deine Landesflagge, falls du eine gewählt hast, und Beginn und Ende deiner Sitzungen, mit denen wir die Minuten überprüfen.</p>
<p>Wer die Bestenliste öffnet, sieht deinen Namen, deine Minuten, Serie, Level, Titel, deine Flagge und deinen Eulenpass. Die ersten drei jeder Woche und jedes Monats bleiben mit Namen und Minuten in der Ehrenliste. Deine Sitzungszeiten sieht niemand. Zum Verstecken schaltest du auf deiner Kontoseite „In der Rangliste zeigen“ aus. Um nur den Eulenpass zu verbergen, wähle Eulen-Vitrine › Wer dein Profil sehen kann › Niemand. Zum Austreten gehst du auf Rangliste › Namen ändern › Mich aus der Bestenliste entfernen.</p>
<p>Um Schummeln zu erschweren, bekommen wir von Apple oder Google ein Signal, dass die App auf einem echten Gerät läuft (App Attest, Play Integrity). Wochen, die ungewöhnlich aussehen, sehen wir uns zusätzlich an. Die Woche, die gezählten Minuten, den Grund und unsere Entscheidung speichern wir unter deiner Nutzernummer, die Entscheidung trifft ein Mensch. Während der Prüfung sehen dich andere nicht in der Bestenliste. Gibt es nach 14 Tagen keine Entscheidung, erscheinst du automatisch wieder. Widersprechen kannst du über Schreib uns.</p>
<p><b>Warum:</b> Rangliste, Ligen und Schutz vor Schummeln.<br><b>Rechtsgrundlage:</b> unser berechtigtes Interesse an einer fairen Bestenliste (Art. 6 Abs. 1 lit. f DSGVO, Art. 5/2-f KVKK). Du kannst jederzeit widersprechen, indem du dich versteckst oder austrittst.<br><b>Dauer:</b> bis du austrittst. Nach 45 Tagen ohne Aktivität erscheinst du nicht mehr in der Liste, der Eintrag bleibt aber bestehen. Wechselst du zu einem zufälligen Namen zurück, bleibt der von dir eingegebene Name für dich reserviert. Was danach übrig bleibt, steht auf der Seite <a href="./delete.html">Daten löschen</a>.</p>
<h3>Nutzungsmessung und Fehlerberichte</h3>
<p>Mit Google Firebase sehen wir, wie die App benutzt wird und wo sie abstürzt. An Google gehen: eine zufällige Installationsnummer deines Handys, die Bildschirme, die du öffnest, die Länge beendeter Sitzungen, deine Serie, deine Gesamtminuten, deine gewählte Prüfung und dein Lernziel, ob du Premium hast, deine Sprache, deine Altersgruppe, falls du eine gewählt hast, Handymodell, Systemversion, der ungefähre Ort aus deiner IP-Adresse und Fehlerberichte. Dein Name, deine Notizen, Buchtitel und Nachrichten werden nicht gesendet.</p>
<p data-version="next"><b>Versionen nach 1.6.9:</b> Die Messung ist von Anfang an aus. Nach ein paar Sitzungen fragen wir einmal, und sie beginnt nur, wenn du es erlaubst. Unter Einstellungen › Über die App › Nutzungsmessung kannst du das jederzeit widerrufen, dann endet sie sofort. Frühere Daten werden nach den unten genannten Fristen gelöscht. Unter 16 Jahren ist die Messung immer aus. Hast du dein Alter nicht angegeben, fragen wir nicht.</p>
<p data-version="old"><b>Version 1.6.9 und älter:</b> Es gibt keine eigene Frage und keinen Schalter. Im Europäischen Wirtschaftsraum, im Vereinigten Königreich und in der Schweiz beginnt die Messung, sobald du das Google-Fenster beim ersten Start beantwortet hast, in anderen Ländern mit der App. Mit der nächsten Version wird sie ausgeschaltet.</p>
<p><b>Warum:</b> um zu sehen, welche Bildschirme helfen und wo die App abstürzt.<br><b>Rechtsgrundlage:</b> deine Einwilligung (Art. 6 Abs. 1 lit. a DSGVO, Art. 5/1 KVKK)<span data-version="old">. In Version 1.6.9 und älter unser berechtigtes Interesse, die App lauffähig zu halten und zu verbessern (Art. 6 Abs. 1 lit. f DSGVO, Art. 5/2-f KVKK)</span>.<br><b>Dauer:</b> Nutzungsereignisse 2 Monate, Zusammenfassungen je Nutzer 14 Monate nach der letzten Nutzung, Fehlerberichte 90 Tage, Geschwindigkeitsmessungen höchstens 60 Tage.</p>
<p>Auch wenn die Messung aus ist, holt die App einige Einstellungen von Google (Firebase Remote Config). So können wir eine defekte Funktion aus der Ferne abschalten. Dafür werden deine IP-Adresse, deine zufällige Installationsnummer, deine Sprache, dein Land, deine Zeitzone, die App-Version und das System deines Handys gesendet. Rechtsgrundlage ist unser berechtigtes Interesse, die App lauffähig zu halten (Art. 6 Abs. 1 lit. f DSGVO, Art. 5/2-f KVKK). Wenn du die App neu installierst, ändert sich die Nummer. Eine Nummer, die 270 Tage nicht genutzt wird, löscht Google.</p>
<h3>Werbung</h3>
<p>In der kostenlosen Version zeigt Google AdMob die Werbung. Dafür verarbeitet Google deine IP-Adresse, den daraus abgeleiteten ungefähren Ort, dein Handymodell, das Öffnen der App, was du mit der Anzeige machst, technische Daten wie Startzeit und Abstürze, und deine Werbe-ID, falls dein Handy das erlaubt. Mit Premium oder nach dem Entfernen der Werbung wird keine Anzeige angefragt.</p>
<ul>
<li data-version="next"><b>Versionen nach 1.6.9:</b> Niemand bekommt personalisierte Werbung. Google wählt Anzeigen nach dem Inhalt der App und deinem ungefähren Ort aus, nicht nach deinem früheren Verhalten. Deine Werbe-ID kann Google weiterhin nutzen, um dieselbe Anzeige nicht zu oft zu zeigen und Anzeigen insgesamt zu zählen.</li>
<li data-version="old"><b>Version 1.6.9 und älter:</b> Im Europäischen Wirtschaftsraum, im Vereinigten Königreich und in der Schweiz entscheidest du im Google-Fenster, ob Werbung personalisiert wird. In anderen Ländern kann Werbung personalisiert sein. Wenn du auf der Eulenkarte 15 Jahre oder jünger wählst, dein Alter nicht angeben möchtest oder dich auf die türkische LGS-Prüfung vorbereitest, bekommst du keine personalisierte Werbung.</li>
<li>Im Europäischen Wirtschaftsraum, im Vereinigten Königreich und in der Schweiz fragt Google beim ersten Start nach deiner Erlaubnis für Werbung. Deine Antwort kannst du unter Einstellungen › Über die App › Werbeeinwilligung ändern.</li>
<li>Auf dem iPhone sieht Google deine Werbe-ID nur, wenn du Tracking erlaubt hast. Widerrufen kannst du das unter Einstellungen › Datenschutz &amp; Sicherheit › Tracking. Auf Android kannst du die ID in den Google-Einstellungen deines Handys unter Werbung löschen.</li>
<li>Wenn du auf der Eulenkarte 15 Jahre oder jünger wählst, dein Alter nicht angeben möchtest oder dich auf die türkische LGS-Prüfung vorbereitest, bekommst du nur Werbung, die für jedes Alter geeignet ist.</li>
</ul>
<p><b>Warum:</b> um die App kostenlos anzubieten.<br><b>Rechtsgrundlage:</b> deine Einwilligung im Fenster (Art. 6 Abs. 1 lit. a DSGVO, Art. 5/1 KVKK). Wo das Fenster nicht erscheint, unser berechtigtes Interesse, die App kostenlos anzubieten (Art. 5/2-f KVKK).<br><b>Dauer:</b> Google speichert Werbedaten <a href="https://policies.google.com/technologies/ads?hl=de">nach eigenen Regeln</a>. Wir speichern sie nicht.</p>
<h3>Käufe</h3>
<p>Die Zahlung läuft über den App Store oder Google Play. Deine Kartendaten sehen wir nie. RevenueCat hält für uns fest, was du gekauft hast und ob dein Abo aktiv ist. Dorthin geht deine zufällige Bestenlisten-Nummer, nicht dein Name. Bei einem neuen Kauf bekommt das Handy des Entwicklers eine Mitteilung mit deinem Bestenlisten-Namen, deinem Land, dem Produkt, dem Preis und deinen gesamten Fokusminuten.</p>
<p><b>Warum:</b> um das Gekaufte freizuschalten, für Erstattungen und Support.<br><b>Rechtsgrundlage:</b> der Vertrag zwischen uns (Art. 6 Abs. 1 lit. b DSGVO, Art. 5/2-c KVKK).<br><b>Dauer:</b> RevenueCat bewahrt den Eintrag bis zu 6 Jahre auf. Du kannst uns bitten, ihn früher zu löschen. App Store und Google Play führen eigene Zahlungsunterlagen.</p>
<h3>Zählung der ersten Starts und Schutz der Server</h3>
<p>Wenn du die App zum ersten Mal öffnest, zählt unser Server eine Installation. Land, Region und Stadt aus deiner IP-Adresse stehen nur in einer Mitteilung an das Handy des Entwicklers und werden nicht in einer Datenbank gespeichert. Damit ein Gerät nicht doppelt zählt und zu viele Anfragen gestoppt werden, halten unsere Server höchstens 2 Tage lang einen nicht umkehrbaren Prüfwert deiner IP-Adresse. Die IP-Adresse selbst speichern wir nicht.</p>
<p><b>Rechtsgrundlage:</b> unser berechtigtes Interesse, die Server zu schützen und zu wissen, wie viele Menschen die App öffnen (Art. 6 Abs. 1 lit. f DSGVO, Art. 5/2-f KVKK).</p>`,
      priv_opt_h:`Was nur verarbeitet wird, wenn du es nutzt`,
      priv_opt_b:`<p>Du musst diese Funktionen nicht nutzen und diese Angaben nicht machen. Ohne sie geht nur die jeweilige Funktion nicht.</p>
<table>
<thead><tr><th>Funktion</th><th>Was verarbeitet wird und wer es sieht</th><th>Wie lange</th></tr></thead>
<tbody>
<tr><td>Freunde</td><td>Deine Freundesliste (bis zu 50 Personen), Anfragen und Blockierungen. Deine Freunde sehen deinen Raumnamen und deine Eule und deinen Bestenlisten-Namen, wenn er sichtbar ist. Wenn du 18 oder älter gewählt und einen eigenen Namen eingetragen hast, kann dich jemand finden, der genau diesen Namen eingibt, und dir eine Anfrage schicken. Das kannst du auf deiner Datenschutzseite abschalten.</td><td>Bis du sie entfernst. Unbeantwortete Anfragen 30 Tage.</td></tr>
<tr><td>Räume und Lernsaal</td><td>Dein Raumname, deine Eule, dein Thema, dein vorgefertigter Statussatz und deine Reaktionen. Das sehen die Personen im Raum. Im Fokus-Duo, das du in den Einstellungen öffnest, stehen statt eines Namens dein Handymodell und ein kurzer Code. Im Lernsaal sehen sie auch deinen Namen aus der Bestenliste, wenn er sichtbar ist. Einen Chat gibt es nicht. Wer den Raumlink hat, sieht die Personenzahl, die Dauer und den Raumnamen des Gastgebers. Im Lernsaal sitzen Menschen jeden Alters zusammen. Manche Versionen senden beim Betreten auch deine Altersgruppe (13-17 oder 18+). Wir zeigen sie niemandem.</td><td>Bis der Raum leer ist</td></tr>
<tr><td>Städtchen</td><td>Der Name des Städtchens, die Raumnamen der Mitglieder, ihr Beitrittsdatum, der Wochenplan und ihre Minuten. Das sehen die Mitglieder. Entfernt der Besitzer jemanden, bleibt die Gerätenummer dieser Person gespeichert, damit sie nicht wieder beitreten kann.</td><td>Bis der Besitzer das Städtchen löscht</td></tr>
<tr><td>Melden und blockieren</td><td>Deine Nummer und die der anderen Person, der gewählte Grund und die Uhrzeit. Nur wir lesen Meldungen. Die andere Person erfährt nie, wer sie gemeldet hat.</td><td>Meldungen aus Räumen 180 Tage. Meldungen und Blockierungen in der Bestenliste, bis du austrittst.</td></tr>
<tr><td>Freunde einladen</td><td>Dein Einladungscode, ein nicht umkehrbarer Prüfwert der Kennung deines Handys, wessen Code du wann eingegeben hast, an welchen Tagen Eingeladene gelernt haben, deine Kaufnummer und, falls vorhanden, ein nicht umkehrbarer Prüfwert deines Ranglisten-Kontos</td><td>Bis du die Löschung verlangst</td></tr>
<tr><td>Abo synchronisieren</td><td>Dein Sync-Code und ein Prüfwert des Schlüssels auf dem Handy, das ihn erzeugt hat</td><td>Bis du die Löschung verlangst</td></tr>
<tr><td>Wiederherstellung</td><td>Die Nutzernummer deines Apple- oder Google-Kontos. Die Anmeldedaten von Google können Namen und E-Mail-Adresse enthalten. Wir speichern beides nicht.</td><td>Bis du dein Profil löschst</td></tr>
<tr><td>Schreib uns</td><td>Deine Nachrichten, ihr Thema, deine Sprache, Plattform, App-Version und dein Bestenlisten-Name. Diagnosedaten, falls du sie anhängst (Handymodell, Systemversion, freier Speicher, letzter Fehler). Nur wir lesen das. Die erste Zeile einer neuen Nachricht kommt als Mitteilung auf das Handy des Entwicklers.</td><td>Bis du die Unterhaltung oder dein Profil löschst</td></tr>
<tr><td>Ideen und Vorschlagsbox</td><td>Deine Stimmen und Vorschläge mit bis zu 140 Zeichen, zusammen mit deiner Bestenlisten-Nummer. Nur wir lesen das.</td><td>12 Monate. Sofort gelöscht, wenn du die Bestenliste verlässt.</td></tr>
<tr><td>Kurze Frage im Fokus-Tab</td><td>Wenn du eine Pause machst oder deine erste Sitzung abbrichst, fragen wir vielleicht einmal nach dem Grund. Die angetippte Antwort und, falls du etwas schreibst, deine Notizen mit je bis zu 140 Zeichen, dazu Sprache, Plattform und App-Version. Sie wird nicht mit deinem Konto oder deiner Nummer verknüpft. Nur wir lesen das.</td><td>12 Monate</td></tr>
<tr><td>Neujahrswünsche</td><td>Dein Wunsch wird verschlüsselt gesichert. Den Schlüssel haben wir, aber das Team liest die Wünsche nicht. Ab 18 kannst du gesondert wählen, einen Wunsch anonym zu teilen. Dann gehen sein Text, deine Altersgruppe, deine Sprache und das Jahr an uns.</td><td>Die Sicherung, bis du den Wunsch oder dein Profil löschst. Die anonyme Kopie spätestens bis 31. Dezember 2028.</td></tr>
<tr><td>Link zur Eulen-Vitrine</td><td>Was deine Karte zeigt: Name, Level, Abzeichen, Raum und Aussehen. Wer den Link hat, kann sie öffnen.</td><td>30 Tage oder bis du ihn abschaltest</td></tr>
<tr><td>Buchsuche</td><td>Der eingegebene Titel und deine IP-Adresse gehen an Open Library. Zu unserem Server kommen sie nicht.</td><td>Wir speichern nichts</td></tr>
<tr><td>Mitteilungen zu Neuigkeiten</td><td>Am Anfang aus. Wenn du sie einschaltest, wird deine Sprache beim Mitteilungsdienst von Google eingetragen.</td><td>Bis du sie ausschaltest</td></tr>
</tbody>
</table>
<p><b>Rechtsgrundlage:</b> Bereitstellung der Funktion, die du nutzen willst (Art. 6 Abs. 1 lit. b DSGVO, Art. 5/2-c KVKK). Bei Mitteilungen zu Neuigkeiten und geteilten Wünschen stützen wir uns auf deine Einwilligung (Art. 6 Abs. 1 lit. a DSGVO, Art. 5/1 KVKK), die du an derselben Stelle zurücknimmst. Meldungen prüfen wir zum Schutz aller (Art. 6 Abs. 1 lit. f DSGVO, Art. 5/2-f KVKK).</p>`,
      priv_share_h:`Wer deine Daten erhält`,
      priv_share_b:`<p>Wir verkaufen und vermieten deine Daten nicht. Für den Betrieb der App nutzen wir diese Dienste:</p>
<table>
<thead><tr><th>Wer</th><th>Wofür</th></tr></thead>
<tbody>
<tr><td>Cloudflare</td><td>Unsere Server, unsere Datenbanken und die Weiterleitung eingehender E-Mails</td></tr>
<tr><td>Google</td><td>Firebase für Messung, Fehlerberichte, Fernkonfiguration und Mitteilungen. AdMob für Werbung. Google Play für Zahlungen. Unser Postfach.</td></tr>
<tr><td>Apple</td><td>Zahlungen im App Store, iCloud-Sicherung, Mitteilungen und Geräteprüfung</td></tr>
<tr><td>RevenueCat</td><td>Abo- und Kaufunterlagen</td></tr>
<tr><td>Internet Archive</td><td>Buchsuche und Cover von Open Library</td></tr>
<tr><td>Anthropic</td><td>Claude, ein KI-Werkzeug, das uns hilft, Supportnachrichten und Fehlerberichte zu untersuchen</td></tr>
<tr><td>GitHub</td><td>Die Dateien dieser Website</td></tr>
</tbody>
</table>
<p>Wenn ein Gericht oder eine Behörde auf gesetzlicher Grundlage Auskunft verlangt, geben wir die verlangten Angaben heraus.</p>`,
      priv_abroad_h:`Übermittlung in andere Länder`,
      priv_abroad_b:`<p>Unsere Datenbanken liegen in Europa. Ihre wöchentliche verschlüsselte Sicherung liegt auf dem Computer des Entwicklers in der Türkei. Die genannten Firmen können deine Daten auch auf Servern in anderen Ländern verarbeiten, darunter die Europäische Union und die USA. Der Entwickler arbeitet von der Türkei aus.</p>
<p>Für Übermittlungen aus Europa enthalten unsere Bedingungen zur Datenverarbeitung mit <a href="https://www.cloudflare.com/cloudflare-customer-dpa/">Cloudflare</a>, <a href="https://firebase.google.com/terms/data-processing-terms">Google</a> und <a href="https://www.revenuecat.com/dpa">RevenueCat</a> die Standardvertragsklauseln der Europäischen Kommission.</p>`,
      priv_kids_h:`Kinder und Jugendliche`,
      priv_kids_b:`<p>Study Sprint Timer ist für Lernende ab 13 Jahren gemacht. Wenn du unter 18 bist, lies diesen Text bitte mit deinen Eltern oder Sorgeberechtigten.</p>
<p>Ab Version 1.6.9 wählst du deine Altersgruppe auf der Eulenkarte. Wir prüfen sie nicht. Je nach Auswahl ändert sich Folgendes:</p>
<table>
<thead><tr><th>Gewähltes Alter</th><th>Was sich ändert</th></tr></thead>
<tbody>
<tr><td>12 oder jünger</td><td>Werbung kommt in der Kindereinstellung und ohne Personalisierung, Werbung gegen Belohnung gibt es nicht. Der Lernsaal ist geschlossen. Per Name gefunden zu werden ist am Anfang aus. Eulenkarte, Serientage, Handydaten, Lernverlauf und Notizen gehen nicht an unseren Server.</td></tr>
<tr><td>13-15</td><td>Werbung kommt ohne Personalisierung. Per Name gefunden zu werden ist am Anfang aus.</td></tr>
<tr><td>16-17</td><td>Per Name gefunden zu werden ist am Anfang aus.</td></tr>
<tr><td>Möchte ich nicht sagen</td><td>Werbung kommt in der Kindereinstellung. Per Name gefunden zu werden ist am Anfang aus.</td></tr>
</tbody>
</table>
<p data-version="next"><b>Versionen nach 1.6.9:</b> Unter 16 Jahren ist die Nutzungsmessung immer aus, und wir fragen auch nicht danach.</p>
<p>In Räumen und im Lernsaal gibt es keinen Chat, nur vorgefertigte Sätze und Reaktionen. Der Lernsaal kommt mit Version 1.6.9 und ist für alle offen. Dort sitzt du mit Menschen jeden Alters zusammen, die du nicht kennst.</p>
<p>Wenn du als Elternteil oder Sorgeberechtigte Person die Daten deines Kindes sehen, berichtigen oder löschen lassen willst, schreib an <a href="mailto:privacy@studysprinttimer.com">privacy@studysprinttimer.com</a>. Mit dem Support-Code aus den Einstellungen der App finden wir den Eintrag leicht.</p>`,
      priv_rights_h:`Deine Rechte`,
      priv_rights_b:`<p>Du kannst verlangen, dass wir:</p>
<ul>
<li>dir sagen, welche Daten wir verarbeiten, und dir eine Kopie geben</li>
<li>dir sagen, warum wir sie verarbeiten und an wen und in welches Land sie gehen</li>
<li>falsche oder unvollständige Daten berichtigen</li>
<li>deine Daten löschen und das den Firmen mitteilen, die sie erhalten haben</li>
<li>die Verarbeitung beenden oder einschränken, wenn du widersprichst</li>
<li>deine Einwilligung als widerrufen behandeln</li>
<li>ein nachteiliges Ergebnis, das nur automatisch berechnet wurde, noch einmal prüfen</li>
<li>einen Schaden ersetzen, der dir durch rechtswidrige Verarbeitung entstanden ist</li>
</ul>
<p>Diese Rechte stehen in den Artikeln 15 bis 22 DSGVO und in Artikel 11 des türkischen KVKK. Gibt dir das Recht an deinem Wohnort mehr, gilt auch das.</p>
<p><b>So geht es:</b> Eine Kopie (Meine Daten exportieren) und das Löschen (Meine Serverdaten löschen) erledigst du selbst unter Einstellungen › Geräte und Daten › Geräte und Sync. Für alles andere schreib an <a href="mailto:privacy@studysprinttimer.com">privacy@studysprinttimer.com</a> und gib den Support-Code aus den Einstellungen an. Wir antworten kostenlos innerhalb von 30 Tagen.</p>
<p><b>Beschwerde:</b> Reicht dir unsere Antwort nicht, kannst du dich an die Datenschutzbehörde an deinem Wohnort wenden. Im Vereinigten Königreich ist das das <a href="https://ico.org.uk">ICO</a>, in der Türkei die <a href="https://www.kvkk.gov.tr">Behörde für den Schutz personenbezogener Daten</a>.</p>`,
      priv_delete_h:`Daten löschen`,
      priv_delete_b:`<p>Dein Profil auf unserem Server löschst du unter Einstellungen › Geräte und Daten › Geräte und Sync › Meine Serverdaten löschen. 7 Tage lang kannst du es dir anders überlegen. Auf deinem Handy ändert sich nichts.</p>
<p>Dieser Schritt löscht nicht deinen Eintrag in der Bestenliste, deine Freundesliste, dein Städtchen, deine Einladungsdaten und deinen Kaufeintrag bei RevenueCat. Was du dafür tust und was übrig bleibt, steht auf der Seite <a href="./delete.html">Daten löschen</a>.</p>
<p>Was von unseren Servern gelöscht wird, bleibt noch bis zu 30 Tage in der Sicherung, die Cloudflare aufbewahrt, damit wir die Datenbank nach einem Ausfall wiederherstellen können. Danach wird es auch dort gelöscht. In der verschlüsselten Sicherung, die wir einmal pro Woche anlegen, kann es noch etwa 8 Wochen bleiben und wird dann mit dieser Sicherung gelöscht.</p>`,
      priv_sec_h:`Sicherheit`,
      priv_sec_b:`<p>Zwischen deinem Handy und unseren Servern laufen die Daten verschlüsselt. Auf die Daten auf den Servern kann nur der Entwickler zugreifen. Bei einer Datenpanne informieren wir die Behörde innerhalb von 72 Stunden und die betroffenen Personen ohne Verzögerung.</p>`,
      priv_site_h:`Diese Website`,
      priv_site_b:`<p>studysprinttimer.com verwendet keine Cookies für Messung oder Werbung. Gewählte Sprache und Design werden nur in deinem Browser gespeichert. Um dir die Seite zu liefern, verarbeiten GitHub und Cloudflare deine IP-Adresse.</p>`,
      priv_change_h:`Wenn sich dieser Text ändert`,
      priv_change_b:`<p>Bei Änderungen passen wir das Datum oben an. Führt eine Änderung dazu, dass wir mehr Daten von dir verarbeiten, kündigen wir sie vorher in der App an. Wenn etwas Neues deine Einwilligung braucht, fragen wir dich gesondert.</p>`,
      term_hero_title:`Nutzungsbedingungen`,
      term_updated:`Stand: 23. Dezember 2026`,
      term_parties_h:`Zwischen wem sie gelten`,
      term_parties_b:`<p>Diese Bedingungen gelten zwischen dir und Harun Doğdu, dem Entwickler der App. Apple und Google sind keine Vertragspartei. Für Pflege und Support der App ist der Entwickler verantwortlich.</p>
<p>Hast du die App aus dem App Store, gilt auch die <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">Standardlizenz von Apple</a>. Hast du sie von Google Play, darfst du sie auf deinen eigenen Geräten für private Zwecke nutzen. Dieses Recht kannst du nicht weitergeben oder verkaufen.</p>`,
      term_who_h:`Wer die App nutzen darf`,
      term_who_b:`<p>Die App ist für Personen ab 13 Jahren. Wenn du unter 18 bist, brauchst du für die Nutzung und für Käufe die Erlaubnis deiner Eltern oder Sorgeberechtigten.</p>
<p>Verlangt das Recht deines Landes für eine Funktion ein höheres Alter, gilt dieses Alter. Deshalb können wir manche Funktionen in manchen Ländern oder für manche Altersgruppen schließen.</p>`,
      term_service_h:`Der Dienst`,
      term_service_b:`<p>Timer, Sitzungsverlauf, Pläne und Bibliothek funktionieren auch ohne Internet. Bestenliste, Freunde, Räume, Lernsaal, Städtchen, Einladungen, Wiederherstellung, Schreib uns, Buchsuche und Käufe brauchen Internet.</p>
<p>Wir entwickeln die App weiter und können Funktionen hinzufügen, ändern oder entfernen. Bevor wir etwas entfernen, wofür du bezahlt hast, sagen wir dir Bescheid. Dein gesetzliches Recht auf Erstattung und deine anderen Rechte bleiben bestehen.</p>`,
      term_buy_h:`Abos und Käufe`,
      term_buy_b:`<p>Premium gibt es als Abo. Ob Wochen-, Monats- oder Jahrespläne angeboten werden, hängt von deiner App-Version ab. Ein gekaufter Plan gilt für dich weiter, auch wenn wir ihn nicht mehr verkaufen, ebenso Lebenszeit- und Zwei-Personen-Pläne. Das Entfernen der Werbung und einige Eulen-Gegenstände sind einmalige Käufe. Preis und Laufzeit siehst du vor dem Bezahlen auf dem Bildschirm.</p>
<ul>
<li>Bezahlt wird über dein Konto im App Store oder bei Google Play.</li>
<li>Ein Abo verlängert sich von selbst um dieselbe Laufzeit, wenn du nicht mindestens 24 Stunden vor Ablauf kündigst.</li>
<li>Kündigen kannst du auf dem iPhone unter Einstellungen › dein Name › Abonnements, auf Android unter Google Play › dein Profilbild › Zahlungen und Abos. Das Löschen der App kündigt das Abo nicht.</li>
<li>Nach der Kündigung bleibt Premium bis zum Ende der bezahlten Laufzeit aktiv.</li>
<li>Premium, das wir dir schenken oder zum Testen geben, endet mit Ablauf der Zeit. Dir wird nichts berechnet.</li>
<li>Ändert sich ein Preis, informiert dich der Store vorher und holt deine Zustimmung ein, wo das nötig ist.</li>
</ul>
<p><b>Erstattung:</b> Erstattungen macht der Store, der die Zahlung eingezogen hat. Für den App Store: <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>. Für Google Play: dein <a href="https://play.google.com/store/account/orderhistory">Bestellverlauf</a>. Bei digitalen Inhalten, die sofort freigeschaltet werden, kann das Widerrufsrecht mit Beginn der Nutzung erlöschen. Deine Rechte nach dem Verbraucherrecht deines Landes bleiben bestehen.</p>`,
      term_coins_h:`Münzen, XP und Gegenstände`,
      term_coins_b:`<p>Münzen und XP bekommst du durch Lernen, Aufgaben und Geschenke. Auch Premium und Werbung gegen Belohnung, die du freiwillig ansiehst, bringen Münzen. Wir verkaufen keine Münzen gegen Geld.</p>
<p>Münzen, XP, Gegenstände, Räume und Eulen-Looks sind kein Geld. Du kannst sie nicht auszahlen lassen, verkaufen oder übertragen. Wir können ändern, wie viel du verdienst und was Gegenstände kosten, aber was dir gehört, nehmen wir dir dadurch nicht weg. Münzen aus Schummelei oder einem Fehler können wir zurücknehmen.</p>`,
      term_invite_h:`Freunde einladen`,
      term_invite_b:`<p>Die Belohnung gibt es, wenn dein Freund die App zum ersten Mal installiert, deinen Code eingibt und die Bedingung auf dem Einladungsbildschirm erfüllt. Wer sich selbst einlädt oder falsche Geräte oder automatische Werkzeuge benutzt, verliert die Belohnung.</p>
<p>Bei Verdacht auf Missbrauch können wir eine Belohnung zurückhalten, bis die Prüfung fertig ist. Für die Zukunft können wir die Belohnung ändern oder beenden. Eine Belohnung, deren Bedingung du schon erfüllt hast, bekommst du trotzdem.</p>`,
      term_conduct_h:`Bestenliste, Namen und Räume`,
      term_conduct_b:`<p>Wo andere dich sehen, ist Folgendes verboten:</p>
<ul>
<li>Namen mit Beleidigungen, Hass, Drohungen, sexuellen Inhalten, Aufrufen zu Gewalt, illegalen Inhalten oder Werbung</li>
<li>sich als eine andere Person, eine Schule oder eine Behörde auszugeben</li>
<li>die eigene oder fremde Telefonnummer, Adresse oder Schule in einen Namen zu schreiben</li>
<li>Zeit, Münzen oder Rang durch Schummeln zu erhöhen oder unsere Server mit automatischen Werkzeugen anzusprechen</li>
<li>jemanden zu belästigen</li>
</ul>
<p>Wer dich stört, den kannst du in der App melden und blockieren. Ein Mensch prüft die Meldungen, unser Ziel sind 24 Stunden. Einen Namen, der gegen die Regeln verstößt, lassen wir ändern oder blenden ihn aus. Bei Wiederholung können wir die Namenswahl und die sozialen Funktionen abschalten.</p>
<p>Zeiten, die wir nicht überprüfen können oder die zu lang sind, um echt zu sein, können wir in der Bestenliste geringer zählen. Wenn du unsere Entscheidung für falsch hältst, widersprich über Schreib uns. Ein Mensch sieht es sich noch einmal an und schreibt dir das Ergebnis.</p>`,
      term_content_h:`Was du schreibst`,
      term_content_b:`<p>Die Namen, Pläne, Vorschläge und Nachrichten, die du schreibst, gehören dir. Damit die App funktioniert, erlaubst du uns, sie zu speichern und die öffentlichen in der App zu zeigen. Diese Erlaubnis endet, wenn du den Inhalt löschst. Setzen wir einen Vorschlag von dir um, zahlen wir dafür nichts.</p>`,
      term_ip_h:`Rechte an der App`,
      term_ip_b:`<p>Der Name Study Sprint Timer, die Eule, die Zeichnungen, die Texte und der Code gehören Harun Doğdu oder denen, die sie für die App lizenziert haben. Open-Source-Code, Schriften und Klänge kommen mit ihren eigenen Lizenzen.</p>
<p>Du darfst die App nicht kopieren und verbreiten, nicht verkaufen und nicht versuchen, sie in Quellcode zurückzuverwandeln, außer das Gesetz erlaubt es. Bilder, die die App für dich erstellt, und eigene Screenshots darfst du frei teilen.</p>`,
      term_exams_h:`Prüfungen und Institutionen`,
      term_exams_b:`<p>Study Sprint Timer ist eine unabhängige App. Sie steht in keiner Verbindung zu ÖSYM, dem türkischen Bildungsministerium, College Board, ETS, British Council, IDP, Cambridge oder einer anderen Prüfungsstelle und wird von keiner davon empfohlen oder unterstützt. Namen von Prüfungen und Institutionen zeigen nur, worauf du dich vorbereitest, und können Marken ihrer Inhaber sein.</p>
<p>Prüfungstermine übernehmen wir aus den veröffentlichten Kalendern der Institutionen. Ein Termin mit „geschätzt“ ist noch nicht bekannt gegeben. Für Anmeldung und Prüfungstag schau immer auf die Website der Institution, zum Beispiel <a href="https://www.osym.gov.tr">osym.gov.tr</a> oder <a href="https://satsuite.collegeboard.org">collegeboard.org</a>.</p>
<p>Pomodoro Technique ist der Name der Methode von Francesco Cirillo. Zwischen der App und Francesco Cirillo besteht keine Verbindung.</p>`,
      term_health_h:`Gesundheit`,
      term_health_b:`<p>Die App ist ein Lernwerkzeug. Sie gibt keinen medizinischen oder psychologischen Rat. Bei gesundheitlichen Problemen sprich mit einer Ärztin oder einem Arzt.</p>`,
      term_liab_h:`Haftung`,
      term_liab_b:`<p>Wir geben uns Mühe, dass die App gut läuft. Wir können aber nicht versprechen, dass sie nie ausfällt, fehlerfrei ist oder dir ein bestimmtes Prüfungsergebnis bringt. Sichere wichtige Daten, indem du sie exportierst.</p>
<p>Soweit das Gesetz es erlaubt, haften wir nicht für unvorhersehbare oder mittelbare Schäden. Diese Grenze gilt nicht für Schäden durch Vorsatz oder grobe Fahrlässigkeit, für Tod oder Verletzung und für deine gesetzlichen Rechte als Verbraucherin oder Verbraucher.</p>`,
      term_end_h:`Nutzung beenden`,
      term_end_b:`<p>Du kannst die App jederzeit löschen und deine Daten auf den Servern mit den Schritten auf der Seite <a href="./delete.html">Daten löschen</a> entfernen lassen.</p>
<p>Wer schwer oder immer wieder gegen diese Regeln verstößt, dem können wir Bestenliste, Räume und Freunde abschalten. Wir nennen den Grund und hören uns den Widerspruch an. Timer und Daten auf dem Handy funktionieren weiter.</p>`,
      term_law_h:`Welches Recht gilt`,
      term_law_b:`<p>Es gilt das Recht der Republik Türkei. Zusätzlich gelten die zwingenden Verbraucherschutzregeln des Landes, in dem du lebst. Wohnst du in der Europäischen Union oder im Vereinigten Königreich, kannst du auch vor die Gerichte deines eigenen Landes gehen.</p>
<p>In der Türkei kannst du dich an die Verbraucherschlichtungsstelle oder das Verbrauchergericht wenden. Schreib uns am besten zuerst, die meisten Probleme lösen wir schnell.</p>`,
      term_change_h:`Wenn sich die Bedingungen ändern`,
      term_change_b:`<p>Bei Änderungen passen wir das Datum oben an. Eine Änderung, die deine Rechte oder etwas Bezahltes betrifft, kündigen wir mindestens 15 Tage vorher in der App an. Bist du nicht einverstanden, kannst du dein Abo kündigen und die App nicht weiter nutzen.</p>`,
      term_contact_h:`Kontakt`,
      term_contact_b:`<p>Bedingungen und Support: <a href="mailto:support@studysprinttimer.com">support@studysprinttimer.com</a>. Personenbezogene Daten: <a href="mailto:privacy@studysprinttimer.com">privacy@studysprinttimer.com</a>.</p>`,
      del_hero_title:`Daten löschen`,
      del_updated:`Stand: 23. Dezember 2026`,
      del_app_h:`In der App löschen`,
      del_app_b:`<ol>
<li><b>Dein Profil auf unserem Server:</b> Einstellungen › Geräte und Daten › Geräte und Sync › Meine Serverdaten löschen. 7 Tage lang kannst du es dir anders überlegen.</li>
<li><b>Bestenliste:</b> Fortschritt › Rangliste › Namen ändern › Mich aus der Bestenliste entfernen.</li>
<li><b>Freunde und Städtchen:</b> Entferne Freunde auf dem Bildschirm „Gemeinsam“ aus der Liste und tippe auf „Städtchen verlassen“. Gehört das Städtchen dir, kannst du es löschen.</li>
<li><b>Daten auf deinem Handy:</b> Einstellungen › Geräte und Daten, dann ganz unten „Alle Daten löschen“.</li>
</ol>
<p>Vor dem Löschen kannst du dir auf demselben Bildschirm mit „Meine Daten exportieren“ eine Kopie holen.</p>`,
      del_what_h:`Was gelöscht wird und was bleibt`,
      del_what_b:`<table>
<thead><tr><th>Daten</th><th>Wie sie gelöscht werden</th><th>Was übrig bleibt</th></tr></thead>
<tbody>
<tr><td>Profil: Münzen, XP, Bücher, Pläne, Wecker, Probeprüfungen, Eule, Lernverlauf, Notizen, Karteikarten, Ziele, Einstellungen, deine Nachrichten aus Schreib uns</td><td>Meine Serverdaten löschen. Nach 7 Tagen endgültig gelöscht.</td><td>Ein anonym geteilter Neujahrswunsch, spätestens bis 31. Dezember 2028. Du kannst ihn vor dem Löschen des Profils aus deiner Wunschliste entfernen.</td></tr>
<tr><td>Bestenliste: Name, Minuten, Serie, Titel, Eulenpass, Stimmen und Vorschläge</td><td>Mich aus der Bestenliste entfernen. Sofort gelöscht.</td><td>Sitzungszeiten unter einer zufälligen Nummer, der Eintrag zu einer bezahlten Namensänderung, der Eintrag zu unseren Entscheidungen über deinen Namen oder deine Platzierung und Meldungen anderer über dich. Nichts davon enthält deinen Namen. Schreib uns, wenn auch das gelöscht werden soll.</td></tr>
<tr><td>Freundesliste und Städtchen</td><td>Auf dem Bildschirm „Gemeinsam“ oder per Nachricht an uns</td><td>Meldungen aus Räumen und Städtchen 180 Tage</td></tr>
<tr><td>Einladungsdaten und Abo-Sync-Code</td><td>Per Nachricht an uns</td><td>Nichts</td></tr>
<tr><td>Kaufeintrag bei RevenueCat</td><td>Per Nachricht an uns</td><td>App Store und Google Play führen eigene Zahlungsunterlagen</td></tr>
<tr><td>Mess- und Fehlerdaten bei Google</td><td>Von selbst: Ereignisse nach 2 Monaten, Zusammenfassungen je Nutzer nach 14 Monaten, Fehlerberichte nach 90 Tagen</td><td>Diese Daten enthalten deinen Namen nicht, daher können wir nicht erkennen, welche zu dir gehören</td></tr>
</tbody>
</table>
<p>Was von unseren Servern gelöscht wird, bleibt noch bis zu 30 Tage in der Sicherung, die Cloudflare aufbewahrt, damit wir die Datenbank nach einem Ausfall wiederherstellen können. Danach wird es auch dort gelöscht. In der verschlüsselten Sicherung, die wir einmal pro Woche anlegen, kann es noch etwa 8 Wochen bleiben und wird dann mit dieser Sicherung gelöscht.</p>`,
      del_mail_h:`Per E-Mail löschen`,
      del_mail_b:`<p>Wenn du die App nicht mehr hast oder für die Daten, bei denen oben „per Nachricht an uns“ steht, schreib an <a href="mailto:privacy@studysprinttimer.com">privacy@studysprinttimer.com</a> mit dem Betreff „Meine Daten löschen“. Gib den Support-Code aus den Einstellungen an, damit wir wissen, dass der Eintrag dir gehört. Ohne Code nenn uns deinen Namen in der Bestenliste, wir klären es mit ein paar Fragen. Wir löschen spätestens innerhalb von 30 Tagen und geben dir Bescheid.</p>`,
      del_sub_h:`Dein Abo`,
      del_sub_b:`<p>Das Löschen deiner Daten kündigt dein Abo nicht. Kündige es zuerst in den Abo-Einstellungen des App Store oder von Google Play.</p>
<p>Einzelheiten stehen in der <a href="./privacy.html">Datenschutzerklärung</a>.</p>`
    },
    es: {
      priv_hero_title:`Política de privacidad`,
      priv_updated:`Última actualización: 29 de diciembre de 2026`,
      priv_short_h:`En resumen`,
      priv_short_b:`<ul>
<li>No abres ninguna cuenta. Nunca te pedimos correo, número de teléfono ni contraseña.</li>
<li>Tus monedas, XP, libros, planes y alarmas también se guardan en nuestro servidor para que puedan pasar a un teléfono nuevo.</li>
<li data-version="next"><b>Versiones posteriores a la 1.6.10:</b> Tu historial de estudio, las notas de tus sesiones, tus tarjetas, metas y ajustes también se guardan en nuestro servidor. Guardamos tus notas y tarjetas cifradas y nuestro equipo no las lee.</li>
<li data-version="old"><b>Versión 1.6.10 y anteriores:</b> Las notas de tus sesiones se quedan en tu teléfono.</li>
<li>Después de tu primera sesión de 10 minutos entras en la clasificación con un nombre al azar. Puedes ocultarte o salir cuando quieras.</li>
<li>En la versión gratuita los anuncios los muestra Google. No vendemos tus datos a nadie.</li>
<li data-version="next"><b>Versiones posteriores a la 1.6.9:</b> Lo que escribes en la Tarjeta Búho también se guarda en nuestro servidor. Los demás usuarios no ven esa copia.</li>
<li data-version="next"><b>Versiones posteriores a la 1.6.9:</b> Medimos cómo usas la app solo si lo permites. Los anuncios no son personalizados.</li>
<li>Puedes obtener una copia de los datos de nuestro servidor y borrarlos desde la app.</li>
</ul>`,
      priv_who_h:`Quién es el responsable`,
      priv_who_b:`<p>Study Sprint Timer lo desarrolla y gestiona una sola persona, Harun Doğdu, desde Turquía, que también es responsable del tratamiento de los datos. Detrás de la app no hay ninguna empresa.</p>
<p>Para cualquier pregunta o solicitud sobre privacidad: <a href="mailto:privacy@studysprinttimer.com">privacy@studysprinttimer.com</a></p>
<p>Esta política cubre la app para iPhone, iPad, Apple Watch y Android, los servidores con los que se comunica y este sitio web.</p>`,
      priv_device_h:`Lo que se queda en tu teléfono`,
      priv_device_b:`<p>Tu historial de sesiones, las notas de las sesiones, tus objetivos, estadísticas y ajustes están en tu teléfono.</p>
<p data-version="next"><b>Versiones posteriores a la 1.6.10:</b> También guardamos una copia en nuestro servidor, más abajo están los detalles. Lo que eliges en Horario de estudio se queda solo en tu teléfono.</p>
<p>Desde la versión 1.6.9, la Tarjeta Búho que rellenas se guarda en tu teléfono. En las versiones posteriores también llega una copia a nuestro servidor, como explicamos más abajo.</p>
<p>Una copia de seguridad de lo que hay en tu teléfono va a tu propia cuenta: a iCloud en iPhone y iPad, y a tu cuenta de Google en Android si la copia está activada. Tu historial de sesiones forma parte de esa copia. Nosotros no podemos verla. Puedes desactivarla en los ajustes de tu teléfono.</p>
<h3>Permisos del teléfono</h3>
<ul>
<li><b>Apple Salud:</b> si lo activas, anotamos la duración de cada sesión terminada como minutos de atención plena. No leemos datos de salud.</li>
<li><b>Calendario:</b> si lo activas, anotamos las sesiones terminadas en un calendario aparte llamado "Study Sprint". No leemos tus otros eventos.</li>
<li><b>Escudo de enfoque:</b> las apps que bloqueas se quedan en tu teléfono. No podemos ver cuáles son.</li>
<li><b>Fotos:</b> solo añadimos la tarjeta que guardas. No podemos ver tus fotos.</li>
<li>No pedimos acceso a la cámara, el micrófono, los contactos ni la ubicación.</li>
</ul>`,
      priv_auto_h:`Lo que la app procesa por sí sola`,
      priv_auto_b:`<p>Esto funciona cuando tienes internet, sin que hagas nada. Recogemos tus datos a través de la app, por medios automatizados. La línea "Base legal" dice en qué nos apoyamos según la ley.</p>
<h3>Sincronización del perfil</h3>
<p>La app crea en tu teléfono dos números al azar, uno para tu perfil y otro para el dispositivo. Junto con ellos va a nuestro servidor lo siguiente:</p>
<ul>
<li>tu plataforma, la versión de la app y cuándo la usaste por primera y última vez</li>
<li>las monedas y XP que ganas y gastas</li>
<li data-version="next"><b>Versiones posteriores a la 1.6.9:</b> los días que estudiaste, tu racha, tus congelaciones de racha y tus totales (minutos, sesiones, mejor día), y si un día perdido lo recuperaste tú o lo añadimos nosotros. Los miramos cuando nos escribes sobre tu racha. Nada de esto se envía si elegiste 12 años o menos en la Tarjeta Búho</li>
<li data-version="next"><b>Versiones posteriores a la 1.6.9:</b> el modelo de tu teléfono, la versión del sistema y el idioma que usas en la app. Los miramos cuando nos escribes y cuando buscamos un error. Nada de esto se envía si elegiste 12 años o menos en la Tarjeta Búho</li>
<li data-version="next"><b>Versiones posteriores a la 1.6.9:</b> lo que escribes en la Tarjeta Búho: tu nombre, franja de edad, género, país, el examen que preparas y tu meta. También van tu número de tarjeta y el día en que entraste. Lo miramos para saber quién usa la app y con quién hablamos cuando nos escribes. Los demás usuarios no ven esta copia. En edad y género puedes elegir Prefiero no decirlo. Nada de esto se envía si elegiste 12 años o menos en la tarjeta</li>
<li data-version="next"><b>Versiones posteriores a la 1.6.10:</b> tu historial de estudio, las notas de tus sesiones, tus exámenes, tarjetas, metas y ajustes de la app. Vuelven cuando cambias de teléfono y vinculas tu perfil. Guardamos tus notas y tarjetas cifradas y nuestro equipo no las lee. Esta copia no se envía si elegiste 12 años o menos en la Tarjeta Búho</li>
<li>tus libros, planes diarios, alarmas y sus nombres, categorías, fechas de examen y resultados de simulacros</li>
<li>los objetos, habitaciones y aspecto de tu búho, los apodos que pones a tus amigos y tus códigos de invitación y suscripción, si los tienes</li>
<li>tu clave de notificaciones, idioma y zona horaria, si permitiste las notificaciones</li>
</ul>
<p data-version="old"><b>Versión 1.6.10 y anteriores:</b> El texto de las notas de tus sesiones y tu historial completo de sesiones no se envían.</p>
<p><b>Para qué:</b> para que tu progreso pase a un teléfono nuevo y para que te lleguen los regalos y nuestras respuestas.<br><b>Base legal:</b> prestar el servicio que usas (art. 6.1.b del RGPD, art. 5/2-c de la ley turca KVKK). Para la copia de la Tarjeta Búho, nuestro interés legítimo en saber quién usa la app y ayudarle (art. 6.1.f del RGPD, art. 5/2-f de la KVKK). Puedes oponerte escribiéndonos.<br><b>Se guarda:</b> hasta que lo borres. Conservamos 30 días más la versión anterior de un registro que cambias o borras.</p>
<h3>Clasificación</h3>
<p>Al terminar tu primera sesión de 10 minutos entras en la clasificación con un nombre al azar. Puedes cambiarlo y no tienes que usar tu nombre real. El servidor guarda un número de usuario al azar, tu número de perfil, tu nombre, tu plataforma, cuándo entraste y cuándo estuviste activo por última vez, tus minutos de concentración de la semana, del mes y en total, tu racha, nivel, liga de examen, títulos, Pasaporte del búho (el nivel, la habitación y la ropa de tu búho y los logros que elegiste), la bandera de tu país si elegiste una, y la hora de inicio y fin de tus sesiones, que usamos para comprobar los minutos.</p>
<p>Quien abra la clasificación puede ver tu nombre, minutos, racha, nivel, títulos, bandera y Pasaporte del búho. Los tres primeros de cada semana y de cada mes quedan en el Salón de la fama con su nombre y sus minutos. Nadie puede ver las horas de tus sesiones. Para ocultarte, desactiva Aparecer en la clasificación en la página de tu cuenta. Para ocultar solo el pasaporte, elige Vitrina del búho › Quién puede ver tu perfil › Nadie. Para salir, ve a Clasificación › Cambiar nombre › Quitarme de la clasificación.</p>
<p>Para dificultar las trampas, Apple o Google nos envía una señal de que la app funciona en un dispositivo real (App Attest, Play Integrity). También revisamos las semanas que parecen fuera de lo normal. Guardamos la semana, los minutos contados, el motivo y nuestra decisión con tu número de usuario, y la decisión la toma una persona. Durante la revisión los demás no te ven en la clasificación. Si en 14 días no hay decisión, vuelves a aparecer automáticamente. Puedes reclamar desde Escríbenos.</p>
<p><b>Para qué:</b> la clasificación, las ligas y evitar trampas.<br><b>Base legal:</b> nuestro interés legítimo en una clasificación justa (art. 6.1.f del RGPD, art. 5/2-f de la KVKK). Puedes oponerte en cualquier momento ocultándote o saliendo.<br><b>Se guarda:</b> hasta que salgas. Si pasas 45 días sin actividad dejas de aparecer en la lista, pero el registro sigue ahí. Si vuelves a un nombre al azar, el que escribiste queda reservado para ti. La página <a href="./delete.html">Borrar tus datos</a> dice qué queda después.</p>
<h3>Medición de uso e informes de errores</h3>
<p>Con Google Firebase vemos cómo se usa la app y dónde falla. A Google va esto: un número de instalación al azar de tu teléfono, las pantallas que abres, la duración de las sesiones terminadas, tu racha, tus minutos totales, el examen y el motivo de estudio que elegiste, si tienes Premium, tu idioma, tu franja de edad si elegiste una, el modelo del teléfono, la versión del sistema, la ubicación aproximada que se deduce de tu dirección IP y los informes de errores. No se envían tu nombre, tus notas, los títulos de tus libros ni tus mensajes.</p>
<p data-version="next"><b>Versiones posteriores a la 1.6.9:</b> La medición viene desactivada. Después de unas cuantas sesiones te preguntamos una vez y solo empieza si lo permites. Puedes retirar el permiso cuando quieras en Ajustes › Acerca de › Medición de uso, y se detiene en ese momento. Los datos anteriores se borran al terminar los plazos de abajo. Para menores de 16 años está siempre desactivada. Si no nos has dicho tu edad, no te preguntamos.</p>
<p data-version="old"><b>Versión 1.6.9 y anteriores:</b> No hay una pregunta ni un interruptor propios. En el Espacio Económico Europeo, el Reino Unido y Suiza, la medición empieza cuando respondes a la ventana de Google del primer inicio. En los demás países empieza con la app. Se apaga al pasar a la versión siguiente.</p>
<p><b>Para qué:</b> para ver qué pantallas ayudan y dónde se cierra la app.<br><b>Base legal:</b> tu consentimiento (art. 6.1.a del RGPD, art. 5/1 de la KVKK)<span data-version="old">. En la versión 1.6.9 y anteriores, nuestro interés legítimo en que la app funcione y mejore (art. 6.1.f del RGPD, art. 5/2-f de la KVKK)</span>.<br><b>Se guarda:</b> eventos de uso, 2 meses; resúmenes por usuario, 14 meses desde el último uso; informes de errores, 90 días; mediciones de velocidad, 60 días como máximo.</p>
<p>Aunque la medición esté desactivada, la app recibe algunos ajustes de Google (Firebase Remote Config). Así podemos apagar a distancia una función que falla. Para eso se envían tu dirección IP, tu número de instalación al azar, tu idioma, tu país, tu zona horaria, la versión de la app y el sistema de tu teléfono. La base legal es nuestro interés legítimo en que la app funcione (art. 6.1.f del RGPD, art. 5/2-f de la KVKK). Si vuelves a instalar la app, el número cambia. Google borra un número que no se usa durante 270 días.</p>
<h3>Anuncios</h3>
<p>En la versión gratuita los anuncios los muestra Google AdMob. Para ello Google procesa tu dirección IP, la ubicación aproximada que se deduce de ella, el modelo de tu teléfono, cuándo abres la app, lo que haces con el anuncio, datos técnicos como el tiempo de inicio y los cierres inesperados, y tu identificador de publicidad si tu teléfono lo permite. Con Premium o si quitaste los anuncios, no se pide ninguno.</p>
<ul>
<li data-version="next"><b>Versiones posteriores a la 1.6.9:</b> Nadie recibe anuncios personalizados. Google elige los anuncios por el contenido de la app y tu ubicación aproximada, no por lo que hiciste antes. Puede seguir usando tu identificador de publicidad para no repetir el mismo anuncio y para recuentos generales.</li>
<li data-version="old"><b>Versión 1.6.9 y anteriores:</b> En el Espacio Económico Europeo, el Reino Unido y Suiza eliges en la ventana de Google si los anuncios son personalizados. En los demás países los anuncios pueden ser personalizados. Si en la Tarjeta Búho eliges 15 años o menos, prefieres no decir tu edad o preparas el examen turco LGS, no recibes anuncios personalizados.</li>
<li>En el Espacio Económico Europeo, el Reino Unido y Suiza, Google te pide permiso para los anuncios en el primer inicio. Puedes cambiar tu respuesta en Ajustes › Acerca de › Consentimiento de anuncios.</li>
<li>En iPhone, Google no ve tu identificador de publicidad si no permitiste el rastreo. Puedes retirar ese permiso en Ajustes › Privacidad y seguridad › Rastreo. En Android puedes borrar el identificador en la sección Anuncios de los ajustes de Google de tu teléfono.</li>
<li>Si en la Tarjeta Búho eliges 15 años o menos, prefieres no decir tu edad o preparas el examen turco LGS, solo recibes anuncios aptos para todas las edades.</li>
</ul>
<p><b>Para qué:</b> para ofrecer la app gratis.<br><b>Base legal:</b> el consentimiento que das en la ventana (art. 6.1.a del RGPD, art. 5/1 de la KVKK). Donde la ventana no aparece, nuestro interés legítimo en ofrecer la app gratis (art. 5/2-f de la KVKK).<br><b>Se guarda:</b> Google guarda los datos de anuncios <a href="https://policies.google.com/technologies/ads?hl=es">según sus propias reglas</a>. Nosotros no los guardamos.</p>
<h3>Compras</h3>
<p>El pago lo cobra el App Store o Google Play. Nunca vemos tu tarjeta. RevenueCat anota para nosotros qué compraste y si tu suscripción está activa. Recibe tu número al azar de la clasificación, no tu nombre. Cuando hay una compra nueva, llega al teléfono del desarrollador un aviso con tu nombre de la clasificación, país, producto, precio y minutos totales de concentración.</p>
<p><b>Para qué:</b> para activar lo que compraste, y para reembolsos y soporte.<br><b>Base legal:</b> el contrato entre nosotros (art. 6.1.b del RGPD, art. 5/2-c de la KVKK).<br><b>Se guarda:</b> RevenueCat conserva el registro hasta 6 años. Puedes pedirnos que lo borremos antes. El App Store y Google Play conservan sus propios registros de pago.</p>
<h3>Recuento de primeros inicios y protección de los servidores</h3>
<p>Cuando abres la app por primera vez, nuestro servidor cuenta una instalación. El país, la región y la ciudad que se deducen de tu dirección IP aparecen solo en un aviso que llega al teléfono del desarrollador. No se guardan en una base de datos. Para no contar dos veces un dispositivo y frenar el exceso de peticiones, nuestros servidores guardan un resumen irreversible de tu dirección IP durante 2 días como máximo. No guardamos la dirección IP en sí.</p>
<p><b>Base legal:</b> nuestro interés legítimo en proteger los servidores y saber cuántas personas abren la app (art. 6.1.f del RGPD, art. 5/2-f de la KVKK).</p>`,
      priv_opt_h:`Lo que se procesa solo si lo usas`,
      priv_opt_b:`<p>No tienes que usar estas funciones ni darnos estos datos. Si no los das, solo deja de funcionar esa función.</p>
<table>
<thead><tr><th>Función</th><th>Qué se procesa y quién lo ve</th><th>Cuánto se guarda</th></tr></thead>
<tbody>
<tr><td>Amigos</td><td>Tu lista de amigos (hasta 50 personas), solicitudes y bloqueos. Tus amigos ven tu nombre de sala y tu búho, y tu nombre de la clasificación si está visible. Si elegiste 18 años o más y escribiste un nombre propio, quien escriba ese nombre exacto puede encontrarte y enviarte una solicitud. Puedes desactivarlo en tu página de Privacidad.</td><td>Hasta que los quites. Solicitudes sin respuesta, 30 días.</td></tr>
<tr><td>Salas y Sala de estudio</td><td>Tu nombre de sala, búho, tema, frase de estado predefinida y reacciones. Lo ven quienes están en la sala. En Dúo de Enfoque, que se abre desde Ajustes, se ve el modelo de tu teléfono y un código corto en lugar del nombre. En la Sala de estudio también ven tu nombre de la clasificación, si está visible. No hay chat. Quien tenga el enlace de la sala puede ver cuántas personas hay, la duración y el nombre de sala del anfitrión. La Sala de estudio reúne a personas de todas las edades. Algunas versiones también envían tu grupo de edad (13-17 o 18+) al entrar. No se lo mostramos a nadie.</td><td>Hasta que la sala se vacía</td></tr>
<tr><td>Pueblo</td><td>El nombre del pueblo, los nombres de sala de los miembros, cuándo entraron, el plan semanal y los minutos que aportan. Lo ven los miembros. Si el dueño saca a alguien, se guarda el número de dispositivo de esa persona para que no vuelva a entrar.</td><td>Hasta que el dueño borre el pueblo</td></tr>
<tr><td>Denunciar y bloquear</td><td>Tu número y el de la otra persona, el motivo elegido y la hora. Las denuncias solo las leemos nosotros. La otra persona nunca sabe quién la denunció.</td><td>Denuncias de salas, 180 días. Denuncias y bloqueos de la clasificación, hasta que salgas de ella.</td></tr>
<tr><td>Invitar a amigos</td><td>Tu código de invitación, un resumen irreversible del identificador de tu teléfono, qué código introdujiste y cuándo, qué días estudiaron tus invitados, tu número de compra y, si tienes, un resumen irreversible de tu cuenta de la clasificación</td><td>Hasta que pidas que lo borremos</td></tr>
<tr><td>Sincronizar suscripción</td><td>Tu código de sincronización y un resumen de la clave guardada en el teléfono que lo creó</td><td>Hasta que pidas que lo borremos</td></tr>
<tr><td>Recuperación</td><td>El número de usuario de tu cuenta de Apple o Google. Los datos de inicio de sesión de Google pueden incluir nombre y correo. No guardamos ninguno de los dos.</td><td>Hasta que borres tu perfil</td></tr>
<tr><td>Escríbenos</td><td>Tus mensajes, su tema, tu idioma, plataforma, versión de la app y nombre de la clasificación. Datos de diagnóstico si los añades (modelo del teléfono, versión del sistema, espacio libre, último error). Solo los leemos nosotros. La primera línea de un mensaje nuevo llega como aviso al teléfono del desarrollador.</td><td>Hasta que borres la conversación o tu perfil</td></tr>
<tr><td>Ideas y Buzón de ideas</td><td>Tus votos y sugerencias de hasta 140 caracteres, con tu número de la clasificación. Solo los leemos nosotros.</td><td>12 meses. Se borran al momento si sales de la clasificación.</td></tr>
<tr><td>Pregunta breve en Concentración</td><td>Si haces una pausa larga o dejas tu primera sesión, puede que te preguntemos el motivo una sola vez. La respuesta que tocas y, si las escribes, tus notas de hasta 140 caracteres cada una, con tu idioma, plataforma y versión de la app. No se vincula a tu cuenta ni a tu número. Solo la leemos nosotros.</td><td>12 meses</td></tr>
<tr><td>Deseos de Año Nuevo</td><td>Tu deseo se guarda cifrado como copia de seguridad. La clave la tenemos nosotros, pero el equipo no lee los deseos. Si tienes 18 años o más, puedes elegir aparte compartir un deseo de forma anónima. Entonces nos llegan su texto, tu franja de edad, tu idioma y el año.</td><td>La copia, hasta que borres el deseo o tu perfil. La copia anónima, como tarde hasta el 31 de diciembre de 2028.</td></tr>
<tr><td>Enlace de la Vitrina del búho</td><td>Lo que muestra tu tarjeta: nombre, nivel, insignias, habitación y aspecto. Quien tenga el enlace puede abrirla.</td><td>30 días o hasta que lo desactives</td></tr>
<tr><td>Búsqueda de libros</td><td>El título que escribes y tu dirección IP van a Open Library. No llegan a nuestro servidor.</td><td>No lo guardamos</td></tr>
<tr><td>Avisos</td><td>Vienen desactivados. Si los activas, tu idioma se registra en el servicio de notificaciones de Google.</td><td>Hasta que los desactives</td></tr>
</tbody>
</table>
<p><b>Base legal:</b> prestar la función que pediste (art. 6.1.b del RGPD, art. 5/2-c de la KVKK). Para los avisos y los deseos compartidos nos basamos en tu consentimiento (art. 6.1.a del RGPD, art. 5/1 de la KVKK), que retiras en el mismo sitio. Revisamos las denuncias por la seguridad de todos (art. 6.1.f del RGPD, art. 5/2-f de la KVKK).</p>`,
      priv_share_h:`Quién recibe tus datos`,
      priv_share_b:`<p>No vendemos ni alquilamos tus datos. Para que la app funcione usamos estos servicios:</p>
<table>
<thead><tr><th>Quién</th><th>Para qué</th></tr></thead>
<tbody>
<tr><td>Cloudflare</td><td>Nuestros servidores, nuestras bases de datos y el reenvío del correo que recibimos</td></tr>
<tr><td>Google</td><td>Firebase para medición, informes de errores, ajustes remotos y notificaciones. AdMob para anuncios. Google Play para pagos. Nuestro buzón de correo.</td></tr>
<tr><td>Apple</td><td>Pagos del App Store, copia en iCloud, notificaciones y comprobación del dispositivo</td></tr>
<tr><td>RevenueCat</td><td>Registros de suscripciones y compras</td></tr>
<tr><td>Internet Archive</td><td>Búsqueda de libros y portadas de Open Library</td></tr>
<tr><td>Anthropic</td><td>Claude, una herramienta de IA que nos ayuda a revisar mensajes de soporte e informes de errores</td></tr>
<tr><td>GitHub</td><td>Los archivos de este sitio web</td></tr>
</tbody>
</table>
<p>Si un tribunal o una autoridad pide información con base en la ley, entregamos lo que pide.</p>`,
      priv_abroad_h:`Transferencias a otros países`,
      priv_abroad_b:`<p>Nuestras bases de datos están en Europa. Su copia cifrada semanal se guarda en el ordenador del desarrollador, en Turquía. Las empresas de arriba también pueden procesar tus datos en servidores de otros países, entre ellos la Unión Europea y Estados Unidos. El desarrollador trabaja desde Turquía.</p>
<p>Para las transferencias desde Europa, nuestras condiciones de tratamiento de datos con <a href="https://www.cloudflare.com/cloudflare-customer-dpa/">Cloudflare</a>, <a href="https://firebase.google.com/terms/data-processing-terms">Google</a> y <a href="https://www.revenuecat.com/dpa">RevenueCat</a> incluyen las cláusulas contractuales tipo de la Comisión Europea.</p>`,
      priv_kids_h:`Niños y adolescentes`,
      priv_kids_b:`<p>Study Sprint Timer está hecho para estudiantes de 13 años o más. Si tienes menos de 18, lee este texto con tu madre, tu padre o tu tutor.</p>
<p>Desde la versión 1.6.9 eliges tu franja de edad en la Tarjeta Búho. No la comprobamos. Esto es lo que cambia según lo que elijas:</p>
<table>
<thead><tr><th>Edad elegida</th><th>Qué cambia</th></tr></thead>
<tbody>
<tr><td>12 o menos</td><td>Los anuncios vienen en modo infantil y sin personalizar, y no hay anuncios con recompensa. La Sala de estudio está cerrada. Que te encuentren por tu nombre viene desactivado. La Tarjeta Búho, los días de racha, los datos del teléfono, el historial de estudio y las notas no van a nuestro servidor.</td></tr>
<tr><td>13-15</td><td>Los anuncios no son personalizados. Que te encuentren por tu nombre viene desactivado.</td></tr>
<tr><td>16-17</td><td>Que te encuentren por tu nombre viene desactivado.</td></tr>
<tr><td>Prefiero no decirlo</td><td>Los anuncios vienen en modo infantil. Que te encuentren por tu nombre viene desactivado.</td></tr>
</tbody>
</table>
<p data-version="next"><b>Versiones posteriores a la 1.6.9:</b> Para menores de 16 años la medición de uso está siempre desactivada y tampoco les pedimos permiso.</p>
<p>En las salas y en la Sala de estudio no hay chat, solo frases predefinidas y reacciones. La Sala de estudio llega con la versión 1.6.9 y está abierta a todos. Allí compartes sala con personas de todas las edades que no conoces.</p>
<p>Si eres madre, padre o tutor y quieres ver, corregir o borrar los datos de tu hijo o hija, escribe a <a href="mailto:privacy@studysprinttimer.com">privacy@studysprinttimer.com</a>. Con el código de soporte de los Ajustes de la app encontramos el registro fácilmente.</p>`,
      priv_rights_h:`Tus derechos`,
      priv_rights_b:`<p>Puedes pedirnos que:</p>
<ul>
<li>te digamos qué datos procesamos y te demos una copia</li>
<li>te digamos para qué los procesamos, a quién van y a qué país</li>
<li>corrijamos datos erróneos o incompletos</li>
<li>borremos tus datos y avisemos a las empresas que los recibieron</li>
<li>dejemos de procesarlos o lo limitemos si te opones</li>
<li>retiremos un consentimiento que diste</li>
<li>revisemos un resultado en tu contra que salió solo de un cálculo automático</li>
<li>te compensemos si un tratamiento ilegal te causó un daño</li>
</ul>
<p>Estos derechos vienen de los artículos 15 a 22 del RGPD en Europa y del artículo 11 de la KVKK en Turquía. Si la ley del lugar donde vives te da más derechos, también los tienes.</p>
<p><b>Cómo usarlos:</b> la copia (Exportar mis datos) y el borrado (Eliminar mis datos del servidor) los haces tú en Ajustes › Dispositivos y datos › Dispositivos y sincronización. Para lo demás, escribe a <a href="mailto:privacy@studysprinttimer.com">privacy@studysprinttimer.com</a> y añade el código de soporte de los Ajustes. Respondemos gratis en un máximo de 30 días.</p>
<p><b>Reclamaciones:</b> si nuestra respuesta no te basta, puedes acudir a la autoridad de protección de datos del país donde vives. En el Reino Unido es la <a href="https://ico.org.uk">ICO</a>, y en Turquía la <a href="https://www.kvkk.gov.tr">Autoridad de Protección de Datos Personales</a>.</p>`,
      priv_delete_h:`Borrar tus datos`,
      priv_delete_b:`<p>Para borrar tu perfil de nuestro servidor, ve a Ajustes › Dispositivos y datos › Dispositivos y sincronización › Eliminar mis datos del servidor. Tienes 7 días para cambiar de idea. En tu teléfono no se toca nada.</p>
<p>Este paso no borra tu registro de la clasificación, tu lista de amigos, tu pueblo, tus invitaciones ni tu registro de compras en RevenueCat. La página <a href="./delete.html">Borrar tus datos</a> explica qué hacer con cada uno y qué queda.</p>
<p>Lo que se borra de nuestros servidores sigue hasta 30 días más en la copia que Cloudflare guarda para que podamos restaurar la base de datos si falla. Después también se borra de ahí. En la copia cifrada que hacemos una vez por semana puede seguir unas 8 semanas más, y luego se borra junto con esa copia.</p>`,
      priv_sec_h:`Seguridad`,
      priv_sec_b:`<p>Los datos viajan cifrados entre tu teléfono y nuestros servidores. Solo el desarrollador puede acceder a los registros de los servidores. Si hay una filtración, avisamos a la autoridad en un máximo de 72 horas y a las personas afectadas sin demora.</p>`,
      priv_site_h:`Este sitio web`,
      priv_site_b:`<p>studysprinttimer.com no usa cookies de medición ni de publicidad. El idioma y el tema que eliges se guardan solo en tu navegador. GitHub y Cloudflare procesan tu dirección IP para entregarte la página.</p>`,
      priv_change_h:`Si este texto cambia`,
      priv_change_b:`<p>Cuando cambiamos el texto, actualizamos la fecha de arriba. Si un cambio hace que procesemos más datos tuyos, lo anunciamos en la app antes de que entre en vigor. Si añadimos algo que necesita tu consentimiento, te lo pedimos aparte.</p>`,
      term_hero_title:`Condiciones de uso`,
      term_updated:`Última actualización: 23 de diciembre de 2026`,
      term_parties_h:`Entre quiénes`,
      term_parties_b:`<p>Estas condiciones son entre tú y Harun Doğdu, el desarrollador de la app. Apple y Google no son parte de ellas. El mantenimiento y el soporte de la app son responsabilidad del desarrollador.</p>
<p>Si descargaste la app del App Store, también se aplica el <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">contrato de licencia estándar de Apple</a>. Si la descargaste de Google Play, puedes usarla en tus propios dispositivos para uso personal. No puedes ceder ni vender ese derecho a otra persona.</p>`,
      term_who_h:`Quién puede usar la app`,
      term_who_b:`<p>La app es para personas de 13 años o más. Si tienes menos de 18, pide permiso a tu madre, tu padre o tu tutor para usarla y para comprar.</p>
<p>Si la ley de tu país exige una edad mayor para una función, se aplica esa edad. Por eso podemos cerrar algunas funciones en algunos países o para algunas edades.</p>`,
      term_service_h:`El servicio`,
      term_service_b:`<p>El temporizador, el historial de sesiones, los planes y la biblioteca funcionan también sin internet. La clasificación, los amigos, las salas, la Sala de estudio, el Pueblo, las invitaciones, la recuperación, Escríbenos, la búsqueda de libros y las compras necesitan internet.</p>
<p>Seguimos trabajando en la app, así que podemos añadir, cambiar o quitar funciones. Si vamos a quitar algo que pagaste, te avisamos antes. Tu derecho a reembolso y los demás derechos que te da la ley se mantienen.</p>`,
      term_buy_h:`Suscripciones y compras`,
      term_buy_b:`<p>Premium se vende como suscripción. Que veas planes semanales, mensuales o anuales depende de la versión de la app. El plan que compraste sigue valiendo para ti aunque dejemos de venderlo, también los planes de por vida y para dos personas. Quitar los anuncios y algunos objetos del búho son compras únicas. Ves el precio y el periodo en pantalla antes de pagar.</p>
<ul>
<li>El pago se cobra en tu cuenta del App Store o de Google Play.</li>
<li>La suscripción se renueva sola por el mismo periodo si no la cancelas al menos 24 horas antes de que termine.</li>
<li>Para cancelar en iPhone, ve a Ajustes › tu nombre › Suscripciones. En Android, a Google Play › tu foto de perfil › Pagos y suscripciones. Borrar la app no cancela la suscripción.</li>
<li>Al cancelar, Premium sigue activo hasta el final del periodo que pagaste.</li>
<li>El Premium que te damos como regalo o prueba termina cuando acaba su tiempo. No se te cobra nada.</li>
<li>Si cambia un precio, la tienda te avisa antes y te pide aprobación cuando hace falta.</li>
</ul>
<p><b>Reembolsos:</b> los hace la tienda que cobró el pago. Para el App Store, <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>. Para Google Play, tu <a href="https://play.google.com/store/account/orderhistory">historial de pedidos</a>. En contenidos digitales que se abren al momento, el derecho de desistimiento puede terminar cuando empiezas a usarlos. Tus derechos según la ley de consumo de tu país se mantienen.</p>`,
      term_coins_h:`Monedas, XP y objetos`,
      term_coins_b:`<p>Ganas monedas y XP estudiando, con misiones y con regalos. Premium y los anuncios con recompensa que eliges ver también dan monedas. No vendemos monedas por dinero.</p>
<p>Las monedas, la XP, los objetos, las habitaciones y los aspectos del búho no son dinero. No se pueden cambiar por dinero, vender ni pasar a otra persona. Podemos cambiar cuánto ganas y cuánto cuestan los objetos, pero eso nunca te quita un objeto que ya tienes. Podemos retirar monedas obtenidas con trampas o por un error.</p>`,
      term_invite_h:`Invitar a amigos`,
      term_invite_b:`<p>Recibes la recompensa cuando tu amigo instala la app por primera vez, introduce tu código y cumple la condición que aparece en la pantalla de invitación. Invitarte a ti mismo o usar dispositivos falsos o herramientas automáticas anula la recompensa.</p>
<p>Si sospechamos un abuso, podemos retener la recompensa hasta terminar la revisión. Podemos cambiar o terminar la recompensa para el futuro. La recompensa cuya condición ya cumpliste te la damos igualmente.</p>`,
      term_conduct_h:`Clasificación, nombres y salas`,
      term_conduct_b:`<p>Donde otras personas pueden verte, está prohibido:</p>
<ul>
<li>usar nombres con insultos, odio, amenazas, contenido sexual, llamadas a la violencia, contenido ilegal o publicidad</li>
<li>hacerte pasar por otra persona, una escuela o un organismo oficial</li>
<li>poner en un nombre tu teléfono, dirección o escuela, o los de otra persona</li>
<li>subir tu tiempo, monedas o puesto con trampas, o conectarte a nuestros servidores con herramientas automáticas</li>
<li>acosar a alguien</li>
</ul>
<p>Puedes denunciar y bloquear a alguien desde la app. Una persona revisa las denuncias y nuestro objetivo es mirarlas en 24 horas. Si un nombre incumple las reglas, pedimos que se cambie o lo ocultamos. Si se repite, podemos desactivar la elección de nombre y las funciones sociales.</p>
<p>Podemos contar menos tiempo en la clasificación cuando no podemos comprobarlo o cuando es demasiado largo para ser real. Si crees que nos equivocamos, reclama desde Escríbenos. Una persona lo revisa de nuevo y te escribe el resultado.</p>`,
      term_content_h:`Lo que escribes`,
      term_content_b:`<p>Los nombres, planes, sugerencias y mensajes que escribes son tuyos. Para que la app funcione, nos permites guardarlos y mostrar en la app los que son públicos. Ese permiso termina cuando borras el contenido. Si hacemos algo que sugeriste, no pagamos por ello.</p>`,
      term_ip_h:`Derechos sobre la app`,
      term_ip_b:`<p>El nombre Study Sprint Timer, el búho, los dibujos, los textos y el código son de Harun Doğdu o de quienes se los licencian. El código abierto, las tipografías y los sonidos que usamos vienen con sus propias licencias.</p>
<p>No puedes copiar y distribuir la app, venderla ni intentar convertirla de nuevo en código fuente, salvo cuando la ley lo permita. Puedes compartir libremente las imágenes que la app crea para ti y tus propias capturas.</p>`,
      term_exams_h:`Exámenes e instituciones`,
      term_exams_b:`<p>Study Sprint Timer es una app independiente. No está afiliada a ÖSYM, al Ministerio de Educación de Turquía, College Board, ETS, British Council, IDP, Cambridge ni a ningún otro organismo de exámenes, y ninguno de ellos la avala ni la patrocina. Los nombres de exámenes e instituciones aparecen solo para mostrar qué preparas y pueden ser marcas de sus titulares.</p>
<p>Tomamos las fechas de examen de los calendarios que publican las instituciones. Una fecha marcada como "estimada" todavía no se ha anunciado. Para la inscripción y el día del examen, consulta siempre el sitio de la institución, por ejemplo <a href="https://www.osym.gov.tr">osym.gov.tr</a> o <a href="https://satsuite.collegeboard.org">collegeboard.org</a>.</p>
<p>Pomodoro Technique es el nombre del método de Francesco Cirillo, que no tiene relación con la app.</p>`,
      term_health_h:`Salud`,
      term_health_b:`<p>La app es una herramienta de estudio. No da consejo médico ni psicológico. Si tienes un problema de salud, habla con un médico.</p>`,
      term_liab_h:`Responsabilidad`,
      term_liab_b:`<p>Cuidamos que la app funcione bien. Aun así, no podemos prometer que nunca se interrumpa, que no tenga errores ni que te dé un resultado concreto en un examen. Guarda una copia de tus registros importantes exportándolos.</p>
<p>Hasta donde lo permite la ley, no respondemos por daños imprevisibles o indirectos. Este límite no cubre los daños causados a propósito o por negligencia grave, la muerte o las lesiones, ni los derechos que la ley te da como consumidor.</p>`,
      term_end_h:`Dejar de usar la app`,
      term_end_b:`<p>Puedes borrar la app cuando quieras y hacer que se borren tus registros de los servidores con los pasos de la página <a href="./delete.html">Borrar tus datos</a>.</p>
<p>Si alguien incumple estas reglas de forma grave o repetida, podemos desactivarle la clasificación, las salas y los amigos. Decimos el motivo y escuchamos la reclamación. El temporizador y los registros del teléfono siguen funcionando.</p>`,
      term_law_h:`Qué ley se aplica`,
      term_law_b:`<p>A estas condiciones se aplica la ley de la República de Turquía. También se aplican las normas obligatorias que protegen a los consumidores del país donde vives. Si vives en la Unión Europea o el Reino Unido, también puedes acudir a los tribunales de tu país.</p>
<p>En Turquía puedes acudir a un comité de arbitraje de consumo o a un tribunal de consumo. Si nos escribes primero, resolvemos rápido la mayoría de los problemas.</p>`,
      term_change_h:`Si cambian las condiciones`,
      term_change_b:`<p>Cuando cambiamos las condiciones, actualizamos la fecha de arriba. Un cambio que afecte a tus derechos o a algo que pagaste lo anunciamos en la app al menos 15 días antes. Si no estás de acuerdo, puedes cancelar la suscripción y dejar de usar la app.</p>`,
      term_contact_h:`Contacto`,
      term_contact_b:`<p>Condiciones y soporte: <a href="mailto:support@studysprinttimer.com">support@studysprinttimer.com</a>. Datos personales: <a href="mailto:privacy@studysprinttimer.com">privacy@studysprinttimer.com</a>.</p>`,
      del_hero_title:`Borrar tus datos`,
      del_updated:`Última actualización: 23 de diciembre de 2026`,
      del_app_h:`Borrar desde la app`,
      del_app_b:`<ol>
<li><b>Tu perfil en nuestro servidor:</b> Ajustes › Dispositivos y datos › Dispositivos y sincronización › Eliminar mis datos del servidor. Tienes 7 días para cambiar de idea.</li>
<li><b>Clasificación:</b> Progreso › Clasificación › Cambiar nombre › Quitarme de la clasificación.</li>
<li><b>Amigos y Pueblo:</b> quita a tus amigos de la lista en la pantalla Juntos y toca Salir del pueblo. Si el pueblo es tuyo, puedes borrarlo.</li>
<li><b>Registros de tu teléfono:</b> Ajustes › Dispositivos y datos y, al final, Borrar todos los datos.</li>
</ol>
<p>Antes de borrar puedes obtener una copia con Exportar mis datos en la misma pantalla.</p>`,
      del_what_h:`Qué se borra y qué queda`,
      del_what_b:`<table>
<thead><tr><th>Registro</th><th>Cómo se borra</th><th>Qué queda</th></tr></thead>
<tbody>
<tr><td>Perfil: monedas, XP, libros, planes, alarmas, simulacros, búho, historial de estudio, notas, tarjetas, metas, ajustes, tus mensajes de Escríbenos</td><td>Eliminar mis datos del servidor. Se borra para siempre a los 7 días.</td><td>Un deseo de Año Nuevo compartido de forma anónima, como tarde hasta el 31 de diciembre de 2028. Puedes borrarlo de tu lista de deseos antes de borrar el perfil.</td></tr>
<tr><td>Clasificación: nombre, minutos, racha, títulos, Pasaporte del búho, votos y sugerencias</td><td>Quitarme de la clasificación. Se borra al momento.</td><td>Horas de sesión bajo un número al azar, el registro de un cambio de nombre pagado, el registro de nuestras decisiones sobre tu nombre o tu puesto y las denuncias que otros enviaron sobre ti. Nada de eso lleva tu nombre. Escríbenos si quieres que también se borre.</td></tr>
<tr><td>Lista de amigos y Pueblo</td><td>En la pantalla Juntos o escribiéndonos</td><td>Denuncias de salas y pueblos, 180 días</td></tr>
<tr><td>Registro de invitaciones y código de sincronización de la suscripción</td><td>Escribiéndonos</td><td>Nada</td></tr>
<tr><td>Registro de compras en RevenueCat</td><td>Escribiéndonos</td><td>El App Store y Google Play conservan sus propios registros de pago</td></tr>
<tr><td>Datos de medición y errores en Google</td><td>Solos: los eventos a los 2 meses, los resúmenes por usuario a los 14 meses, los informes de errores a los 90 días</td><td>Estos registros no llevan tu nombre, por eso no podemos saber cuáles son tuyos</td></tr>
</tbody>
</table>
<p>Lo que se borra de nuestros servidores sigue hasta 30 días más en la copia que Cloudflare guarda para que podamos restaurar la base de datos si falla. Después también se borra de ahí. En la copia cifrada que hacemos una vez por semana puede seguir unas 8 semanas más, y luego se borra junto con esa copia.</p>`,
      del_mail_h:`Borrar por correo`,
      del_mail_b:`<p>Si ya no tienes la app, o para los registros que arriba dicen "escribiéndonos", escribe a <a href="mailto:privacy@studysprinttimer.com">privacy@studysprinttimer.com</a> con el asunto "Borrar mis datos". Añade el código de soporte de los Ajustes para que sepamos que el registro es tuyo. Si no tienes el código, danos tu nombre de la clasificación y lo comprobamos con unas preguntas. Borramos en un máximo de 30 días y te avisamos.</p>`,
      del_sub_h:`Tu suscripción`,
      del_sub_b:`<p>Borrar tus datos no cancela tu suscripción. Cancélala primero en los ajustes de suscripciones del App Store o de Google Play.</p>
<p>Los detalles están en la <a href="./privacy.html">política de privacidad</a>.</p>`
    },
    fr: {
      priv_hero_title:`Politique de confidentialité`,
      priv_updated:`Dernière mise à jour : 29 décembre 2026`,
      priv_short_h:`En bref`,
      priv_short_b:`<ul>
<li>Tu ne crées pas de compte. Nous ne demandons jamais d'adresse e-mail, de numéro de téléphone ni de mot de passe.</li>
<li>Tes pièces, ton XP, tes livres, tes plans et tes alarmes sont aussi enregistrés sur notre serveur pour pouvoir passer sur un nouveau téléphone.</li>
<li data-version="next"><b>Versions après la 1.6.10 :</b> Ton historique de travail, tes notes de session, tes cartes mémo, tes objectifs et tes réglages sont aussi enregistrés sur notre serveur. Tes notes et tes cartes sont chiffrées et notre équipe ne les lit pas.</li>
<li data-version="old"><b>Version 1.6.10 et avant :</b> Tes notes de session restent sur ton téléphone.</li>
<li>Après ta première session de 10 minutes, tu entres dans le classement sous un nom tiré au hasard. Tu peux te cacher ou en sortir quand tu veux.</li>
<li>Dans la version gratuite, les publicités viennent de Google. Nous ne vendons tes données à personne.</li>
<li data-version="next"><b>Versions après la 1.6.9 :</b> Ce que tu écris sur la Carte Chouette est aussi gardé sur notre serveur. Les autres utilisateurs ne voient pas cette copie.</li>
<li data-version="next"><b>Versions après la 1.6.9 :</b> Nous mesurons ton utilisation de l'app seulement si tu l'autorises. Les publicités ne sont pas personnalisées.</li>
<li>Tu peux obtenir une copie des données de notre serveur et les supprimer depuis l'app.</li>
</ul>`,
      priv_who_h:`Qui est responsable`,
      priv_who_b:`<p>Study Sprint Timer est développée et gérée par une seule personne, Harun Doğdu, en Turquie, qui est aussi responsable du traitement. Il n'y a pas d'entreprise derrière l'app.</p>
<p>Pour toute question ou demande sur la confidentialité : <a href="mailto:privacy@studysprinttimer.com">privacy@studysprinttimer.com</a></p>
<p>Ce texte couvre l'app sur iPhone, iPad, Apple Watch et Android, les serveurs avec lesquels elle communique et ce site.</p>`,
      priv_device_h:`Ce qui reste sur ton téléphone`,
      priv_device_b:`<p>Ton historique de sessions, tes notes de session, tes objectifs, tes statistiques et tes réglages sont sur ton téléphone.</p>
<p data-version="next"><b>Versions après la 1.6.10 :</b> Une copie est aussi gardée sur notre serveur, les détails sont plus bas. Ce que tu choisis dans Rythme de travail reste uniquement sur ton téléphone.</p>
<p>À partir de la version 1.6.9, la Carte Chouette que tu remplis est gardée sur ton téléphone. Dans les versions suivantes, une copie va aussi sur notre serveur, comme expliqué plus bas.</p>
<p>Une sauvegarde de ce qui est sur ton téléphone va dans ton propre compte : iCloud sur iPhone et iPad, ton compte Google sur Android si la sauvegarde est activée. Ton historique de sessions en fait partie. Nous ne pouvons pas la voir. Tu peux la désactiver dans les réglages de ton téléphone.</p>
<h3>Autorisations du téléphone</h3>
<ul>
<li><b>Apple Santé :</b> si tu l'actives, nous y inscrivons la durée de chaque session terminée en minutes de pleine conscience. Nous ne lisons aucune donnée de santé.</li>
<li><b>Calendrier :</b> si tu l'actives, nous inscrivons les sessions terminées dans un calendrier séparé nommé « Study Sprint ». Nous ne lisons pas tes autres événements.</li>
<li><b>Bouclier de concentration :</b> les apps que tu bloques restent sur ton téléphone. Nous ne pouvons pas voir lesquelles.</li>
<li><b>Photos :</b> nous ajoutons seulement la carte que tu enregistres. Nous ne pouvons pas voir tes photos.</li>
<li>Nous ne demandons ni la caméra, ni le micro, ni les contacts, ni la position.</li>
</ul>`,
      priv_auto_h:`Ce que l'app traite toute seule`,
      priv_auto_b:`<p>Cela fonctionne quand tu es en ligne, sans action de ta part. Nous recueillons tes données par l'application, de façon automatisée. La ligne « Base légale » dit sur quoi nous nous appuyons.</p>
<h3>Synchronisation du profil</h3>
<p>L'app crée sur ton téléphone deux numéros au hasard, un pour ton profil et un pour l'appareil. Avec eux, notre serveur reçoit :</p>
<ul>
<li>ta plateforme, la version de l'app et les dates de ta première et de ta dernière utilisation</li>
<li>les pièces et l'XP que tu gagnes et dépenses</li>
<li data-version="next"><b>Versions après la 1.6.9 :</b> tes jours de travail, ta série, tes gels de série et tes totaux (minutes, sessions, meilleur jour), et si un jour manqué a été rattrapé par toi ou ajouté par nous. Nous les consultons quand tu nous écris au sujet de ta série. Rien de tout cela n'est envoyé si tu as choisi 12 ans ou moins sur la Carte Chouette</li>
<li data-version="next"><b>Versions après la 1.6.9 :</b> le modèle de ton téléphone, la version du système et la langue que tu utilises dans l'app. Nous les consultons quand tu nous écris et quand nous cherchons une erreur. Rien de tout cela n'est envoyé si tu as choisi 12 ans ou moins sur la Carte Chouette</li>
<li data-version="next"><b>Versions après la 1.6.9 :</b> ce que tu écris sur la Carte Chouette : ton prénom, ta tranche d'âge, ton genre, ton pays, l'examen que tu prépares et ton objectif. Ton numéro de carte et le jour de ton arrivée partent aussi. Nous les consultons pour savoir qui utilise l'app et à qui nous parlons quand tu nous écris. Les autres utilisateurs ne voient pas cette copie. Pour l'âge et le genre, tu peux choisir de ne pas répondre. Rien de tout cela n'est envoyé si tu as choisi 12 ans ou moins sur la carte</li>
<li data-version="next"><b>Versions après la 1.6.10 :</b> ton historique de travail, tes notes de session, tes examens, tes cartes mémo, tes objectifs et les réglages de l'app. Tu les retrouves quand tu changes de téléphone et que tu relies ton profil. Tes notes et tes cartes sont chiffrées et notre équipe ne les lit pas. Cette copie n'est pas envoyée si tu as choisi 12 ans ou moins sur la Carte Chouette</li>
<li>tes livres, plans du jour, alarmes et leurs noms, catégories, dates d'examen et résultats d'examens blancs</li>
<li>les objets, les pièces et l'apparence de ton hibou, les surnoms que tu donnes à tes amis, et tes codes d'invitation et d'abonnement si tu en as</li>
<li>ta clé de notification, ta langue et ton fuseau horaire, si tu as autorisé les notifications</li>
</ul>
<p data-version="old"><b>Version 1.6.10 et avant :</b> Le texte de tes notes de session et ton historique complet ne sont pas envoyés.</p>
<p><b>Pourquoi :</b> pour que ta progression passe sur un nouveau téléphone et que les cadeaux et nos réponses t'arrivent.<br><b>Base légale :</b> fournir le service que tu utilises (art. 6, § 1, b du RGPD, art. 5/2-c de la loi turque KVKK). Pour la copie de la Carte Chouette, notre intérêt légitime à savoir qui utilise l'app et à aider ces personnes (art. 6, § 1, f du RGPD, art. 5/2-f de la KVKK). Tu peux t'y opposer en nous écrivant.<br><b>Durée :</b> jusqu'à ce que tu les supprimes. Nous gardons encore 30 jours l'ancienne version d'une donnée que tu modifies ou supprimes.</p>
<h3>Classement</h3>
<p>Quand tu termines ta première session de 10 minutes, tu entres dans le classement sous un nom tiré au hasard. Tu peux le changer et tu n'as pas à utiliser ton vrai nom. Le serveur garde un numéro d'utilisateur au hasard, ton numéro de profil, ton nom, ta plateforme, la date de ton arrivée et de ta dernière activité, tes minutes de concentration de la semaine, du mois et au total, ta série, ton niveau, ta ligue d'examen, tes titres, ton Passeport du hibou (niveau, pièce et tenue de ton hibou, et les succès que tu as choisis), le drapeau de ton pays si tu en as choisi un, et l'heure de début et de fin de tes sessions, qui nous sert à vérifier les minutes.</p>
<p>Toute personne qui ouvre le classement voit ton nom, tes minutes, ta série, ton niveau, tes titres, ton drapeau et ton Passeport du hibou. Les trois premiers de chaque semaine et de chaque mois restent au Tableau d'honneur avec leur nom et leurs minutes. Personne ne voit les heures de tes sessions. Pour te cacher, désactive Apparaître dans le classement sur la page de ton compte. Pour ne cacher que le passeport, choisis Vitrine du hibou › Qui peut voir ton profil › Personne. Pour sortir, va dans Classement › Changer de nom › Me retirer du classement.</p>
<p>Pour compliquer la triche, Apple ou Google nous envoie un signal indiquant que l'app tourne sur un vrai appareil (App Attest, Play Integrity). Nous examinons aussi les semaines qui sortent de l'ordinaire. Nous gardons la semaine, les minutes comptées, la raison et notre décision avec ton numéro d'utilisateur, et c'est une personne qui décide. Pendant l'examen, les autres ne te voient pas dans le classement. Sans décision sous 14 jours, tu réapparais automatiquement. Tu peux contester via Écris-nous.</p>
<p><b>Pourquoi :</b> le classement, les ligues et la lutte contre la triche.<br><b>Base légale :</b> notre intérêt légitime à tenir un classement juste (art. 6, § 1, f du RGPD, art. 5/2-f de la KVKK). Tu peux t'y opposer à tout moment en te cachant ou en sortant.<br><b>Durée :</b> jusqu'à ta sortie. Après 45 jours sans activité, tu n'apparais plus dans la liste, mais l'enregistrement reste. Si tu reviens à un nom au hasard, le nom que tu avais écrit te reste réservé. La page <a href="./delete.html">Supprimer tes données</a> dit ce qui reste ensuite.</p>
<h3>Mesure d'utilisation et rapports d'erreur</h3>
<p>Avec Google Firebase, nous voyons comment l'app est utilisée et où elle plante. Google reçoit : un numéro d'installation au hasard donné à ton téléphone, les écrans que tu ouvres, la durée des sessions terminées, ta série, tes minutes au total, l'examen et le but d'étude que tu as choisis, si tu as Premium, ta langue, ta tranche d'âge si tu en as choisi une, le modèle du téléphone, la version du système, la position approximative déduite de ton adresse IP et les rapports d'erreur. Ton nom, tes notes, les titres de tes livres et tes messages ne sont pas envoyés.</p>
<p data-version="next"><b>Versions après la 1.6.9 :</b> La mesure est désactivée au départ. Après quelques sessions, nous te posons la question une fois, et elle ne commence que si tu l'autorises. Tu peux retirer cette autorisation à tout moment dans Réglages › À propos › Mesure d'utilisation, et la mesure s'arrête aussitôt. Les données antérieures sont effacées à la fin des durées ci-dessous. Avant 16 ans, la mesure est toujours désactivée. Si tu n'as pas indiqué ton âge, nous ne posons pas la question.</p>
<p data-version="old"><b>Version 1.6.9 et avant :</b> Il n'y a ni question ni interrupteur à part. Dans l'Espace économique européen, au Royaume-Uni et en Suisse, la mesure commence quand tu as répondu à la fenêtre Google du premier lancement. Dans les autres pays, elle commence avec l'app. Elle s'arrête quand tu passes à la version suivante.</p>
<p><b>Pourquoi :</b> pour voir quels écrans aident et où l'app plante.<br><b>Base légale :</b> ton consentement (art. 6, § 1, a du RGPD, art. 5/1 de la KVKK)<span data-version="old">. Dans la version 1.6.9 et avant, notre intérêt légitime à garder l'app en état de marche et à l'améliorer (art. 6, § 1, f du RGPD, art. 5/2-f de la KVKK)</span>.<br><b>Durée :</b> événements d'utilisation 2 mois, résumés par utilisateur 14 mois après la dernière utilisation, rapports d'erreur 90 jours, mesures de vitesse 60 jours au plus.</p>
<p>Même quand la mesure est désactivée, l'app reçoit certains réglages de Google (Firebase Remote Config). Nous pouvons ainsi couper à distance une fonction en panne. Pour cela, ton adresse IP, ton numéro d'installation au hasard, ta langue, ton pays, ton fuseau horaire, la version de l'app et le système de ton téléphone sont envoyés. La base légale est notre intérêt légitime à garder l'app en état de marche (art. 6, § 1, f du RGPD, art. 5/2-f de la KVKK). Le numéro change si tu réinstalles l'app. Google efface un numéro qui n'a pas servi pendant 270 jours.</p>
<h3>Publicités</h3>
<p>Dans la version gratuite, les publicités sont affichées par Google AdMob. Pour cela, Google traite ton adresse IP, la position approximative qui en est déduite, le modèle de ton téléphone, l'ouverture de l'app, ce que tu fais avec la publicité, des données techniques comme le temps de démarrage et les plantages, et ton identifiant publicitaire si ton téléphone l'autorise. Avec Premium, ou si tu as retiré les publicités, aucune publicité n'est demandée.</p>
<ul>
<li data-version="next"><b>Versions après la 1.6.9 :</b> Personne ne reçoit de publicité personnalisée. Google choisit les publicités d'après le contenu de l'app et ta position approximative, pas d'après ce que tu as fait avant. Google peut encore utiliser ton identifiant publicitaire pour ne pas répéter la même publicité et pour des comptages globaux.</li>
<li data-version="old"><b>Version 1.6.9 et avant :</b> Dans l'Espace économique européen, au Royaume-Uni et en Suisse, tu choisis dans la fenêtre Google si les publicités sont personnalisées. Dans les autres pays, elles peuvent l'être. Si tu choisis 15 ans ou moins sur la Carte Chouette, si tu préfères ne pas dire ton âge ou si tu prépares l'examen turc LGS, tu n'as pas de publicité personnalisée.</li>
<li>Dans l'Espace économique européen, au Royaume-Uni et en Suisse, Google te demande ton accord pour les publicités au premier lancement. Tu peux changer ta réponse dans Réglages › À propos › Consentement publicitaire.</li>
<li>Sur iPhone, Google ne voit pas ton identifiant publicitaire si tu n'as pas autorisé le suivi. Tu peux retirer cette autorisation dans Réglages › Confidentialité et sécurité › Suivi. Sur Android, tu peux supprimer l'identifiant dans la partie Annonces des réglages Google de ton téléphone.</li>
<li>Si tu choisis 15 ans ou moins sur la Carte Chouette, si tu préfères ne pas dire ton âge ou si tu prépares l'examen turc LGS, tu n'as que des publicités adaptées à tous les âges.</li>
</ul>
<p><b>Pourquoi :</b> pour proposer l'app gratuitement.<br><b>Base légale :</b> le consentement donné dans la fenêtre (art. 6, § 1, a du RGPD, art. 5/1 de la KVKK). Là où la fenêtre n'apparaît pas, notre intérêt légitime à proposer l'app gratuitement (art. 5/2-f de la KVKK).<br><b>Durée :</b> Google garde les données publicitaires <a href="https://policies.google.com/technologies/ads?hl=fr">selon ses propres règles</a>. Nous ne les gardons pas.</p>
<h3>Achats</h3>
<p>Le paiement passe par l'App Store ou Google Play. Nous ne voyons jamais ta carte. RevenueCat note pour nous ce que tu as acheté et si ton abonnement est actif. Il reçoit ton numéro de classement au hasard, pas ton nom. À chaque nouvel achat, le téléphone du développeur reçoit une notification avec ton nom de classement, ton pays, le produit, le prix et tes minutes de concentration au total.</p>
<p><b>Pourquoi :</b> pour activer ce que tu as acheté, pour les remboursements et l'assistance.<br><b>Base légale :</b> le contrat entre nous (art. 6, § 1, b du RGPD, art. 5/2-c de la KVKK).<br><b>Durée :</b> RevenueCat garde ces données jusqu'à 6 ans. Tu peux nous demander de les supprimer plus tôt. L'App Store et Google Play gardent leurs propres traces de paiement.</p>
<h3>Comptage des premiers lancements et protection des serveurs</h3>
<p>Quand tu ouvres l'app pour la première fois, notre serveur compte une installation. Le pays, la région et la ville déduits de ton adresse IP apparaissent seulement dans une notification envoyée au téléphone du développeur. Ils ne sont pas enregistrés dans une base de données. Pour ne pas compter deux fois un appareil et arrêter les excès de requêtes, nos serveurs gardent une empreinte irréversible de ton adresse IP pendant 2 jours au plus. Nous n'enregistrons pas l'adresse IP elle-même.</p>
<p><b>Base légale :</b> notre intérêt légitime à protéger les serveurs et à savoir combien de personnes ouvrent l'app (art. 6, § 1, f du RGPD, art. 5/2-f de la KVKK).</p>`,
      priv_opt_h:`Ce qui n'est traité que si tu l'utilises`,
      priv_opt_b:`<p>Rien ne t'oblige à utiliser ces fonctions ni à donner ces informations. Sans elles, seule la fonction concernée ne marche pas.</p>
<table>
<thead><tr><th>Fonction</th><th>Ce qui est traité et qui le voit</th><th>Durée</th></tr></thead>
<tbody>
<tr><td>Amis</td><td>Ta liste d'amis (50 personnes au plus), tes demandes et tes blocages. Tes amis voient ton nom de salle et ton hibou, et ton nom de classement s'il est visible. Si tu as choisi 18 ans ou plus et écrit un nom à toi, une personne qui tape exactement ce nom peut te trouver et t'envoyer une demande. Tu peux désactiver cela sur ta page Confidentialité.</td><td>Jusqu'à ce que tu les retires. Demandes sans réponse, 30 jours.</td></tr>
<tr><td>Salles et Salle d'étude</td><td>Ton nom de salle, ton hibou, ton sujet, ta phrase de statut toute faite et tes réactions. Les personnes de la salle les voient. Dans le Duo de concentration, ouvert depuis les Réglages, le modèle de ton téléphone et un code court remplacent le nom. Dans la Salle d'étude, elles voient aussi ton nom du classement s'il est visible. Il n'y a pas de discussion. Toute personne qui a le lien de la salle peut voir le nombre de participants, la durée et le nom de salle de l'hôte. La Salle d'étude réunit des personnes de tous âges. Certaines versions envoient aussi ton groupe d'âge (13-17 ou 18+) à l'entrée. Nous ne le montrons à personne.</td><td>Jusqu'à ce que la salle soit vide</td></tr>
<tr><td>Bourg</td><td>Le nom du bourg, les noms de salle des membres, leur date d'arrivée, le plan de la semaine et les minutes qu'ils apportent. Les membres les voient. Si le propriétaire retire quelqu'un, le numéro d'appareil de cette personne est gardé pour qu'elle ne puisse pas revenir.</td><td>Jusqu'à ce que le propriétaire supprime le bourg</td></tr>
<tr><td>Signaler et bloquer</td><td>Ton numéro et celui de l'autre personne, le motif choisi et l'heure. Nous seuls lisons les signalements. L'autre personne ne sait jamais qui l'a signalée.</td><td>Signalements de salle, 180 jours. Signalements et blocages du classement, jusqu'à ta sortie du classement.</td></tr>
<tr><td>Inviter des amis</td><td>Ton code d'invitation, une empreinte irréversible de l'identifiant de ton téléphone, le code que tu as saisi et quand, les jours où tes invités ont étudié, ton numéro d'achat et, si tu en as un, une empreinte irréversible de ton compte de classement</td><td>Jusqu'à ta demande de suppression</td></tr>
<tr><td>Synchroniser l'abonnement</td><td>Ton code de synchronisation et une empreinte de la clé gardée sur le téléphone qui l'a créé</td><td>Jusqu'à ta demande de suppression</td></tr>
<tr><td>Récupération</td><td>Le numéro d'utilisateur de ton compte Apple ou Google. Les données de connexion de Google peuvent contenir un nom et une adresse e-mail. Nous ne gardons ni l'un ni l'autre.</td><td>Jusqu'à la suppression de ton profil</td></tr>
<tr><td>Écris-nous</td><td>Tes messages, leur sujet, ta langue, ta plateforme, la version de l'app et ton nom de classement. Des informations de diagnostic si tu les joins (modèle du téléphone, version du système, espace libre, dernière erreur). Nous seuls les lisons. La première ligne d'un nouveau message arrive en notification sur le téléphone du développeur.</td><td>Jusqu'à la suppression de la conversation ou de ton profil</td></tr>
<tr><td>Idées et Boîte à idées</td><td>Tes votes et tes suggestions de 140 caractères au plus, avec ton numéro de classement. Nous seuls les lisons.</td><td>12 mois. Supprimés tout de suite si tu sors du classement.</td></tr>
<tr><td>Question courte dans Concentration</td><td>Si tu fais une pause ou arrêtes ta première session, nous pouvons te demander pourquoi, une seule fois. La réponse touchée et, si tu en écris, tes notes de 140 caractères au plus chacune, avec ta langue, ta plateforme et la version de l'app. Elle n'est liée ni à ton compte ni à ton numéro. Nous seuls la lisons.</td><td>12 mois</td></tr>
<tr><td>Vœux du Nouvel An</td><td>Ton vœu est sauvegardé sous forme chiffrée. Nous avons la clé, mais l'équipe ne lit pas les vœux. À partir de 18 ans, tu peux choisir à part de partager un vœu de façon anonyme. Nous recevons alors son texte, ta tranche d'âge, ta langue et l'année.</td><td>La sauvegarde, jusqu'à la suppression du vœu ou de ton profil. La copie anonyme, jusqu'au 31 décembre 2028 au plus tard.</td></tr>
<tr><td>Lien de la Vitrine du hibou</td><td>Ce que montre ta carte : nom, niveau, badges, pièce et apparence. Toute personne qui a le lien peut l'ouvrir.</td><td>30 jours ou jusqu'à ce que tu le désactives</td></tr>
<tr><td>Recherche de livres</td><td>Le titre que tu tapes et ton adresse IP vont à Open Library. Ils n'arrivent pas sur notre serveur.</td><td>Nous ne gardons rien</td></tr>
<tr><td>Annonces</td><td>Désactivées au départ. Si tu les actives, ta langue est enregistrée dans le service de notifications de Google.</td><td>Jusqu'à ce que tu les désactives</td></tr>
</tbody>
</table>
<p><b>Base légale :</b> fournir la fonction que tu as demandée (art. 6, § 1, b du RGPD, art. 5/2-c de la KVKK). Pour les annonces et les vœux partagés, nous nous appuyons sur ton consentement (art. 6, § 1, a du RGPD, art. 5/1 de la KVKK), que tu retires au même endroit. Nous examinons les signalements pour la sécurité de tous (art. 6, § 1, f du RGPD, art. 5/2-f de la KVKK).</p>`,
      priv_share_h:`Qui reçoit tes données`,
      priv_share_b:`<p>Nous ne vendons pas et ne louons pas tes données. Pour faire fonctionner l'app, nous utilisons ces services :</p>
<table>
<thead><tr><th>Qui</th><th>Pour quoi</th></tr></thead>
<tbody>
<tr><td>Cloudflare</td><td>Nos serveurs, nos bases de données et le transfert des e-mails reçus</td></tr>
<tr><td>Google</td><td>Firebase pour la mesure, les rapports d'erreur, les réglages à distance et les notifications. AdMob pour la publicité. Google Play pour les paiements. Notre boîte mail.</td></tr>
<tr><td>Apple</td><td>Paiements de l'App Store, sauvegarde iCloud, notifications et vérification de l'appareil</td></tr>
<tr><td>RevenueCat</td><td>Données d'abonnement et d'achat</td></tr>
<tr><td>Internet Archive</td><td>Recherche de livres et couvertures d'Open Library</td></tr>
<tr><td>Anthropic</td><td>Claude, un outil d'IA qui nous aide à examiner les messages d'assistance et les rapports d'erreur</td></tr>
<tr><td>GitHub</td><td>Les fichiers de ce site</td></tr>
</tbody>
</table>
<p>Si un tribunal ou une autorité demande des informations en s'appuyant sur la loi, nous fournissons ce qui est demandé.</p>`,
      priv_abroad_h:`Transferts vers d'autres pays`,
      priv_abroad_b:`<p>Nos bases de données sont en Europe. Leur sauvegarde chiffrée hebdomadaire est conservée sur l'ordinateur du développeur, en Turquie. Les entreprises citées plus haut peuvent aussi traiter tes données sur leurs serveurs dans d'autres pays, dont l'Union européenne et les États-Unis. Le développeur travaille depuis la Turquie.</p>
<p>Pour les transferts hors d'Europe, nos conditions de traitement des données avec <a href="https://www.cloudflare.com/cloudflare-customer-dpa/">Cloudflare</a>, <a href="https://firebase.google.com/terms/data-processing-terms">Google</a> et <a href="https://www.revenuecat.com/dpa">RevenueCat</a> contiennent les clauses contractuelles types de la Commission européenne.</p>`,
      priv_kids_h:`Enfants et adolescents`,
      priv_kids_b:`<p>Study Sprint Timer est faite pour les élèves et étudiants à partir de 13 ans. Si tu as moins de 18 ans, lis ce texte avec un parent ou un tuteur.</p>
<p>À partir de la version 1.6.9, tu choisis ta tranche d'âge sur la Carte Chouette. Nous ne la vérifions pas. Voici ce qui change selon ton choix :</p>
<table>
<thead><tr><th>Âge choisi</th><th>Ce qui change</th></tr></thead>
<tbody>
<tr><td>12 ans ou moins</td><td>Les publicités sont en mode enfant et non personnalisées, et il n'y a pas de publicité avec récompense. La Salle d'étude est fermée. Être trouvé par ton nom est désactivé au départ. La Carte Chouette, les jours de série, les infos du téléphone, l'historique de travail et les notes ne vont pas sur notre serveur.</td></tr>
<tr><td>13-15</td><td>Les publicités ne sont pas personnalisées. Être trouvé par ton nom est désactivé au départ.</td></tr>
<tr><td>16-17</td><td>Être trouvé par ton nom est désactivé au départ.</td></tr>
<tr><td>Je préfère ne pas le dire</td><td>Les publicités sont en mode enfant. Être trouvé par ton nom est désactivé au départ.</td></tr>
</tbody>
</table>
<p data-version="next"><b>Versions après la 1.6.9 :</b> Avant 16 ans, la mesure d'utilisation est toujours désactivée, et nous ne posons pas la question.</p>
<p>Il n'y a pas de discussion dans les salles ni dans la Salle d'étude, seulement des phrases toutes faites et des réactions. La Salle d'étude arrive avec la version 1.6.9 et est ouverte à tous. Tu y partages la salle avec des personnes de tous âges que tu ne connais pas.</p>
<p>Si tu es parent ou tuteur et que tu veux voir, corriger ou faire supprimer les données de ton enfant, écris à <a href="mailto:privacy@studysprinttimer.com">privacy@studysprinttimer.com</a>. Avec le code d'assistance affiché dans les Réglages de l'app, nous retrouvons facilement les données.</p>`,
      priv_rights_h:`Tes droits`,
      priv_rights_b:`<p>Tu peux nous demander de :</p>
<ul>
<li>te dire quelles données nous traitons et t'en donner une copie</li>
<li>te dire pourquoi nous les traitons, à qui et dans quel pays elles vont</li>
<li>corriger des données fausses ou incomplètes</li>
<li>supprimer tes données et prévenir les entreprises qui les ont reçues</li>
<li>arrêter ou limiter le traitement si tu t'y opposes</li>
<li>retirer un consentement que tu as donné</li>
<li>revoir un résultat défavorable issu uniquement d'un calcul automatique</li>
<li>réparer un dommage causé par un traitement illégal</li>
</ul>
<p>Ces droits viennent des articles 15 à 22 du RGPD en Europe et de l'article 11 de la KVKK en Turquie. Si la loi de l'endroit où tu vis te donne plus de droits, tu les as aussi.</p>
<p><b>Comment faire :</b> tu obtiens une copie (Exporter mes données) et tu supprimes tes données (Supprimer mes données du serveur) toi-même dans Réglages › Appareils et données › Appareils et synchro. Pour le reste, écris à <a href="mailto:privacy@studysprinttimer.com">privacy@studysprinttimer.com</a> et ajoute le code d'assistance des Réglages. Nous répondons gratuitement sous 30 jours.</p>
<p><b>Réclamation :</b> si notre réponse ne suffit pas, tu peux t'adresser à l'autorité de protection des données de ton pays, par exemple la <a href="https://www.cnil.fr">CNIL</a> en France. Au Royaume-Uni, c'est l'<a href="https://ico.org.uk">ICO</a>, en Turquie l'<a href="https://www.kvkk.gov.tr">Autorité de protection des données personnelles</a>.</p>`,
      priv_delete_h:`Supprimer tes données`,
      priv_delete_b:`<p>Pour supprimer ton profil de notre serveur, va dans Réglages › Appareils et données › Appareils et synchro › Supprimer mes données du serveur. Tu as 7 jours pour changer d'avis. Rien ne change sur ton téléphone.</p>
<p>Cette étape ne supprime ni ton entrée au classement, ni ta liste d'amis, ni ton bourg, ni tes invitations, ni tes données d'achat chez RevenueCat. La page <a href="./delete.html">Supprimer tes données</a> explique quoi faire pour chacun et ce qui reste.</p>
<p>Ce qui est supprimé de nos serveurs reste encore jusqu'à 30 jours dans la sauvegarde que Cloudflare conserve pour nous permettre de restaurer la base de données après une panne. Ensuite, c'est supprimé de là aussi. Dans la sauvegarde chiffrée que nous faisons une fois par semaine, cela peut rester encore environ 8 semaines, puis c'est supprimé avec cette sauvegarde.</p>`,
      priv_sec_h:`Sécurité`,
      priv_sec_b:`<p>Les données circulent chiffrées entre ton téléphone et nos serveurs. Seul le développeur peut accéder aux données des serveurs. En cas de fuite, nous prévenons l'autorité sous 72 heures et les personnes concernées sans tarder.</p>`,
      priv_site_h:`Ce site`,
      priv_site_b:`<p>studysprinttimer.com n'utilise pas de cookies de mesure ni de publicité. La langue et le thème choisis sont gardés seulement dans ton navigateur. GitHub et Cloudflare traitent ton adresse IP pour t'envoyer la page.</p>`,
      priv_change_h:`Si ce texte change`,
      priv_change_b:`<p>Quand nous modifions le texte, nous mettons à jour la date en haut. Si un changement nous fait traiter plus de données te concernant, nous l'annonçons dans l'app avant qu'il s'applique. Si un ajout demande ton consentement, nous te le demandons à part.</p>`,
      term_hero_title:`Conditions d'utilisation`,
      term_updated:`Dernière mise à jour : 23 décembre 2026`,
      term_parties_h:`Entre qui`,
      term_parties_b:`<p>Ces conditions lient toi et Harun Doğdu, le développeur de l'app. Apple et Google n'en sont pas partie. Le développeur est responsable de la maintenance et de l'assistance.</p>
<p>Si tu as téléchargé l'app sur l'App Store, le <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">contrat de licence standard d'Apple</a> s'applique aussi. Si tu l'as téléchargée sur Google Play, tu peux l'utiliser sur tes propres appareils pour un usage personnel. Tu ne peux ni céder ni vendre ce droit.</p>`,
      term_who_h:`Qui peut utiliser l'app`,
      term_who_b:`<p>L'app est destinée aux personnes de 13 ans et plus. Si tu as moins de 18 ans, demande l'accord d'un parent ou d'un tuteur pour l'utiliser et pour acheter.</p>
<p>Si la loi de ton pays demande un âge plus élevé pour une fonction, cet âge s'applique. Nous pouvons donc fermer certaines fonctions dans certains pays ou pour certains âges.</p>`,
      term_service_h:`Le service`,
      term_service_b:`<p>Le minuteur, l'historique des sessions, les plans et la bibliothèque fonctionnent aussi sans Internet. Le classement, les amis, les salles, la Salle d'étude, le Bourg, les invitations, la récupération, Écris-nous, la recherche de livres et les achats ont besoin d'Internet.</p>
<p>Nous continuons à travailler sur l'app et pouvons ajouter, modifier ou retirer des fonctions. Si nous devons retirer quelque chose que tu as payé, nous te prévenons avant. Ton droit au remboursement et tes autres droits légaux restent entiers.</p>`,
      term_buy_h:`Abonnements et achats`,
      term_buy_b:`<p>Premium se vend par abonnement. Les formules proposées, à la semaine, au mois ou à l'année, dépendent de la version de l'app. Une formule que tu as achetée reste valable pour toi même si nous ne la vendons plus, y compris les formules à vie et pour deux personnes. Le retrait des publicités et certains objets du hibou sont des achats uniques. Tu vois le prix et la durée à l'écran avant de payer.</p>
<ul>
<li>Le paiement est prélevé sur ton compte App Store ou Google Play.</li>
<li>L'abonnement se renouvelle tout seul pour la même durée si tu ne le résilies pas au moins 24 heures avant la fin de la période.</li>
<li>Pour résilier sur iPhone, va dans Réglages › ton nom › Abonnements. Sur Android, va dans Google Play › ta photo de profil › Paiements et abonnements. Supprimer l'app ne résilie pas l'abonnement.</li>
<li>Après la résiliation, Premium reste actif jusqu'à la fin de la période payée.</li>
<li>Le Premium que nous t'offrons en cadeau ou à l'essai s'arrête à la fin de sa durée. Rien ne t'est facturé.</li>
<li>Si un prix change, la boutique te prévient avant et demande ton accord quand c'est nécessaire.</li>
</ul>
<p><b>Remboursements :</b> ils sont faits par la boutique qui a encaissé le paiement. Pour l'App Store : <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>. Pour Google Play : ton <a href="https://play.google.com/store/account/orderhistory">historique des commandes</a>. Pour un contenu numérique ouvert tout de suite, le droit de rétractation peut prendre fin dès que tu commences à l'utiliser. Tes droits selon la loi de ton pays sur la consommation restent entiers.</p>`,
      term_coins_h:`Pièces, XP et objets`,
      term_coins_b:`<p>Tu gagnes des pièces et de l'XP en étudiant, avec des quêtes et des cadeaux. Premium et les publicités avec récompense que tu choisis de regarder donnent aussi des pièces. Nous ne vendons pas de pièces contre de l'argent.</p>
<p>Les pièces, l'XP, les objets, les pièces de la maison et les tenues du hibou ne sont pas de l'argent. Tu ne peux ni les échanger contre de l'argent, ni les vendre, ni les transférer. Nous pouvons changer ce que tu gagnes et le prix des objets, mais cela ne te retire jamais un objet que tu as déjà. Nous pouvons reprendre des pièces obtenues en trichant ou à cause d'une erreur.</p>`,
      term_invite_h:`Inviter des amis`,
      term_invite_b:`<p>Tu reçois la récompense quand ton ami installe l'app pour la première fois, saisit ton code et remplit la condition affichée sur l'écran d'invitation. S'inviter soi-même ou utiliser de faux appareils ou des outils automatiques annule la récompense.</p>
<p>En cas de soupçon d'abus, nous pouvons retenir la récompense jusqu'à la fin de la vérification. Nous pouvons changer ou arrêter la récompense pour l'avenir. Une récompense dont tu as déjà rempli la condition t'est quand même donnée.</p>`,
      term_conduct_h:`Classement, noms et salles`,
      term_conduct_b:`<p>Là où d'autres personnes te voient, il est interdit :</p>
<ul>
<li>de prendre un nom avec insultes, haine, menaces, contenu sexuel, appels à la violence, contenu illégal ou publicité</li>
<li>de se faire passer pour une autre personne, une école ou un organisme officiel</li>
<li>de mettre dans un nom ton numéro, ton adresse ou ton école, ou ceux de quelqu'un d'autre</li>
<li>d'augmenter ton temps, tes pièces ou ton rang en trichant, ou de te connecter à nos serveurs avec des outils automatiques</li>
<li>de harceler quelqu'un</li>
</ul>
<p>Tu peux signaler et bloquer quelqu'un depuis l'app. Une personne examine les signalements, avec pour objectif 24 heures. Si un nom enfreint les règles, nous demandons de le changer ou nous le masquons. En cas de récidive, nous pouvons désactiver le choix du nom et les fonctions sociales.</p>
<p>Nous pouvons compter moins de temps au classement quand nous ne pouvons pas le vérifier ou quand il est trop long pour être vrai. Si tu penses que nous nous trompons, conteste via Écris-nous. Une personne réexamine le cas et t'écrit le résultat.</p>`,
      term_content_h:`Ce que tu écris`,
      term_content_b:`<p>Les noms, plans, suggestions et messages que tu écris sont à toi. Pour que l'app fonctionne, tu nous autorises à les enregistrer et à montrer dans l'app ceux qui sont publics. Cette autorisation prend fin quand tu supprimes le contenu. Si nous réalisons une de tes suggestions, nous ne la payons pas.</p>`,
      term_ip_h:`Droits sur l'app`,
      term_ip_b:`<p>Le nom Study Sprint Timer, le hibou, les dessins, les textes et le code appartiennent à Harun Doğdu ou à ceux qui les lui concèdent sous licence. Le code open source, les polices et les sons que nous utilisons ont leurs propres licences.</p>
<p>Tu ne peux pas copier et distribuer l'app, la vendre ni essayer de retrouver son code source, sauf si la loi le permet. Tu peux partager librement les images que l'app crée pour toi et tes propres captures d'écran.</p>`,
      term_exams_h:`Examens et institutions`,
      term_exams_b:`<p>Study Sprint Timer est une app indépendante. Elle n'est liée ni à ÖSYM, ni au ministère turc de l'Éducation, ni à College Board, ETS, British Council, IDP, Cambridge ou un autre organisme d'examen, et aucun d'eux ne la recommande ou ne la soutient. Les noms d'examens et d'institutions servent seulement à indiquer ce que tu prépares et peuvent être des marques de leurs propriétaires.</p>
<p>Nous prenons les dates d'examen dans les calendriers publiés par les institutions. Une date marquée « estimée » n'a pas encore été annoncée. Pour l'inscription et le jour de l'examen, consulte toujours le site de l'institution, par exemple <a href="https://www.osym.gov.tr">osym.gov.tr</a> ou <a href="https://satsuite.collegeboard.org">collegeboard.org</a>.</p>
<p>Pomodoro Technique est le nom de la méthode de Francesco Cirillo, qui n'a pas de lien avec l'app.</p>`,
      term_health_h:`Santé`,
      term_health_b:`<p>L'app est un outil d'étude. Elle ne donne pas de conseil médical ou psychologique. Si tu as un problème de santé, parle à un médecin.</p>`,
      term_liab_h:`Responsabilité`,
      term_liab_b:`<p>Nous veillons à ce que l'app fonctionne bien. Nous ne pouvons pourtant pas promettre qu'elle ne s'arrêtera jamais, qu'elle sera sans erreur ou qu'elle te donnera un certain résultat à un examen. Garde une copie de tes données importantes en les exportant.</p>
<p>Dans la limite permise par la loi, nous ne répondons pas des dommages imprévisibles ou indirects. Cette limite ne couvre pas les dommages causés volontairement ou par faute lourde, le décès ou les blessures, ni les droits que la loi te donne en tant que consommateur.</p>`,
      term_end_h:`Arrêter d'utiliser l'app`,
      term_end_b:`<p>Tu peux supprimer l'app quand tu veux et faire supprimer tes données des serveurs en suivant la page <a href="./delete.html">Supprimer tes données</a>.</p>
<p>Si quelqu'un enfreint ces règles gravement ou de façon répétée, nous pouvons lui fermer le classement, les salles et les amis. Nous disons pourquoi et nous écoutons sa contestation. Le minuteur et les données du téléphone continuent de fonctionner.</p>`,
      term_law_h:`Quel droit s'applique`,
      term_law_b:`<p>Le droit de la République de Turquie s'applique à ces conditions. Les règles obligatoires qui protègent les consommateurs dans le pays où tu vis s'appliquent aussi. Si tu vis dans l'Union européenne ou au Royaume-Uni, tu peux aussi saisir les tribunaux de ton pays.</p>
<p>En Turquie, tu peux saisir un comité d'arbitrage de la consommation ou un tribunal de la consommation. Si tu nous écris d'abord, nous réglons vite la plupart des problèmes.</p>`,
      term_change_h:`Si les conditions changent`,
      term_change_b:`<p>Quand nous modifions les conditions, nous mettons à jour la date en haut. Un changement qui touche tes droits ou quelque chose que tu as payé est annoncé dans l'app au moins 15 jours avant. Si tu n'es pas d'accord, tu peux résilier ton abonnement et arrêter d'utiliser l'app.</p>`,
      term_contact_h:`Contact`,
      term_contact_b:`<p>Conditions et assistance : <a href="mailto:support@studysprinttimer.com">support@studysprinttimer.com</a>. Données personnelles : <a href="mailto:privacy@studysprinttimer.com">privacy@studysprinttimer.com</a>.</p>`,
      del_hero_title:`Supprimer tes données`,
      del_updated:`Dernière mise à jour : 23 décembre 2026`,
      del_app_h:`Supprimer depuis l'app`,
      del_app_b:`<ol>
<li><b>Ton profil sur notre serveur :</b> Réglages › Appareils et données › Appareils et synchro › Supprimer mes données du serveur. Tu as 7 jours pour changer d'avis.</li>
<li><b>Classement :</b> Progression › Classement › Changer de nom › Me retirer du classement.</li>
<li><b>Amis et Bourg :</b> retire tes amis de la liste sur l'écran Ensemble et touche Quitter le bourg. Si le bourg est à toi, tu peux le supprimer.</li>
<li><b>Données de ton téléphone :</b> Réglages › Appareils et données, puis Effacer toutes les données tout en bas.</li>
</ol>
<p>Avant de supprimer, tu peux obtenir une copie avec Exporter mes données sur le même écran.</p>`,
      del_what_h:`Ce qui est supprimé et ce qui reste`,
      del_what_b:`<table>
<thead><tr><th>Donnée</th><th>Comment la supprimer</th><th>Ce qui reste</th></tr></thead>
<tbody>
<tr><td>Profil : pièces, XP, livres, plans, alarmes, examens blancs, hibou, historique de travail, notes, cartes mémo, objectifs, réglages, tes messages d'Écris-nous</td><td>Supprimer mes données du serveur. Suppression définitive après 7 jours.</td><td>Un vœu du Nouvel An partagé de façon anonyme, jusqu'au 31 décembre 2028 au plus tard. Tu peux le supprimer de ta liste de vœux avant de supprimer ton profil.</td></tr>
<tr><td>Classement : nom, minutes, série, titres, Passeport du hibou, votes et suggestions</td><td>Me retirer du classement. Suppression immédiate.</td><td>Les heures de session sous un numéro au hasard, la trace d'un changement de nom payé, la trace de nos décisions sur ton nom ou ta place et les signalements envoyés par d'autres à ton sujet. Rien de cela ne contient ton nom. Écris-nous pour les faire supprimer aussi.</td></tr>
<tr><td>Liste d'amis et Bourg</td><td>Sur l'écran Ensemble ou en nous écrivant</td><td>Signalements de salle et de bourg, 180 jours</td></tr>
<tr><td>Données d'invitation et code de synchronisation de l'abonnement</td><td>En nous écrivant</td><td>Rien</td></tr>
<tr><td>Données d'achat chez RevenueCat</td><td>En nous écrivant</td><td>L'App Store et Google Play gardent leurs propres traces de paiement</td></tr>
<tr><td>Données de mesure et d'erreur chez Google</td><td>Toutes seules : événements après 2 mois, résumés par utilisateur après 14 mois, rapports d'erreur après 90 jours</td><td>Ces données ne contiennent pas ton nom, nous ne pouvons donc pas savoir lesquelles sont à toi</td></tr>
</tbody>
</table>
<p>Ce qui est supprimé de nos serveurs reste encore jusqu'à 30 jours dans la sauvegarde que Cloudflare conserve pour nous permettre de restaurer la base de données après une panne. Ensuite, c'est supprimé de là aussi. Dans la sauvegarde chiffrée que nous faisons une fois par semaine, cela peut rester encore environ 8 semaines, puis c'est supprimé avec cette sauvegarde.</p>`,
      del_mail_h:`Supprimer par e-mail`,
      del_mail_b:`<p>Si tu n'as plus l'app, ou pour les données marquées « en nous écrivant », écris à <a href="mailto:privacy@studysprinttimer.com">privacy@studysprinttimer.com</a> avec l'objet « Supprimer mes données ». Ajoute le code d'assistance des Réglages pour que nous sachions que ces données sont à toi. Sans code, donne-nous ton nom de classement et nous vérifierons avec quelques questions. Nous supprimons sous 30 jours au plus tard et nous te prévenons.</p>`,
      del_sub_h:`Ton abonnement`,
      del_sub_b:`<p>Supprimer tes données ne résilie pas ton abonnement. Résilie-le d'abord dans les réglages d'abonnement de l'App Store ou de Google Play.</p>
<p>Les détails sont dans la <a href="./privacy.html">politique de confidentialité</a>.</p>`
    },
    ru: {
      priv_hero_title:`Политика конфиденциальности`,
      priv_updated:`Обновлено: 29 декабря 2026 г.`,
      priv_short_h:`Коротко`,
      priv_short_b:`<ul>
<li>Аккаунт создавать не нужно. Мы никогда не просим адрес почты, номер телефона или пароль.</li>
<li>Монеты, XP, книги, планы и будильники хранятся ещё и на нашем сервере, чтобы их можно было перенести на новый телефон.</li>
<li data-version="next"><b>Версии после 1.6.10:</b> История занятий, заметки к сессиям, карточки, цели и настройки тоже хранятся на нашем сервере. Заметки и карточки мы храним в зашифрованном виде, команда их не читает.</li>
<li data-version="old"><b>Версия 1.6.10 и более ранние:</b> Заметки к сессиям остаются на твоём телефоне.</li>
<li>После первой 10-минутной сессии ты попадаешь в рейтинг под случайным именем. Скрыться или выйти можно в любой момент.</li>
<li>Рекламу в бесплатной версии показывает Google. Мы никому не продаём твои данные.</li>
<li data-version="next"><b>Версии после 1.6.9:</b> То, что ты пишешь на Совиной карточке, хранится и на нашем сервере. Другие пользователи эту копию не видят.</li>
<li data-version="next"><b>Версии после 1.6.9:</b> Мы измеряем, как ты пользуешься приложением, только если ты это разрешишь. Реклама не персонализируется.</li>
<li>Ты можешь получить копию данных с нашего сервера и удалить их из приложения.</li>
</ul>`,
      priv_who_h:`Кто отвечает за данные`,
      priv_who_b:`<p>Study Sprint Timer разрабатывает и ведёт из Турции частное лицо, Harun Doğdu. Это же лицо является оператором (контролёром) данных. Компании за приложением нет.</p>
<p>По любым вопросам и запросам о данных: <a href="mailto:privacy@studysprinttimer.com">privacy@studysprinttimer.com</a></p>
<p>Этот текст относится к приложению на iPhone, iPad, Apple Watch и Android, к серверам, с которыми оно связывается, и к этому сайту.</p>`,
      priv_device_h:`Что остаётся на телефоне`,
      priv_device_b:`<p>История сессий, заметки к ним, цели, статистика и настройки хранятся на твоём телефоне.</p>
<p data-version="next"><b>Версии после 1.6.10:</b> Их копия хранится и на нашем сервере, подробности ниже. А то, что ты выбираешь в разделе «Режим учёбы», остаётся только на телефоне.</p>
<p>Начиная с версии 1.6.9 заполненная Совиная карточка хранится на телефоне. В более новых версиях её копия отправляется и на наш сервер, подробнее ниже.</p>
<p>Резервная копия записей с телефона уходит в твой собственный аккаунт: в iCloud на iPhone и iPad, в аккаунт Google на Android, если резервное копирование включено. История сессий входит в эту копию. Мы её не видим. Отключить копирование можно в настройках телефона.</p>
<h3>Разрешения телефона</h3>
<ul>
<li><b>Apple «Здоровье»:</b> если включишь, мы записываем туда длину законченной сессии как минуты осознанности. Данные о здоровье мы не читаем.</li>
<li><b>Календарь:</b> если включишь, мы записываем законченные сессии в отдельный календарь «Study Sprint». Другие твои события мы не читаем.</li>
<li><b>Щит фокуса:</b> список закрытых приложений остаётся на телефоне. Мы его не видим.</li>
<li><b>Фото:</b> мы только добавляем карточку, которую ты сохраняешь. Твои фотографии мы не видим.</li>
<li>Доступ к камере, микрофону, контактам и геопозиции мы не просим.</li>
</ul>`,
      priv_auto_h:`Что приложение обрабатывает само`,
      priv_auto_b:`<p>Это работает, когда есть интернет, без твоих действий. Данные мы собираем через приложение, автоматически. Строка «Основание» показывает, на что мы опираемся по закону.</p>
<h3>Синхронизация профиля</h3>
<p>Приложение создаёт на телефоне два случайных номера: один для профиля, другой для устройства. Вместе с ними на наш сервер уходит:</p>
<ul>
<li>платформа, версия приложения, время первого и последнего использования</li>
<li>монеты и XP, которые ты получаешь и тратишь</li>
<li data-version="next"><b>Версии после 1.6.9:</b> дни занятий, серия, заморозки серии и итоги (минуты, сессии, лучший день), а также кто восполнил пропущенный день: ты или мы. Мы смотрим их, когда ты пишешь нам о своей серии. Если на Совиной карточке выбрано «12 и младше», ничего из этого не отправляется</li>
<li data-version="next"><b>Версии после 1.6.9:</b> модель телефона, версия системы и язык, который ты используешь в приложении. Мы смотрим их, когда ты пишешь нам и когда ищем ошибку. Если на Совиной карточке выбрано «12 и младше», ничего из этого не отправляется</li>
<li data-version="next"><b>Версии после 1.6.9:</b> то, что ты пишешь на Совиной карточке: имя, возрастная группа, пол, страна, экзамен, к которому ты готовишься, и цель. Вместе с ними уходят номер карточки и день вступления. Мы смотрим их, чтобы знать, кто пользуется приложением и кому мы отвечаем, когда ты нам пишешь. Другие пользователи эту копию не видят. Возраст и пол можно не называть. Если на карточке выбрано «12 и младше», ничего из этого не отправляется</li>
<li data-version="next"><b>Версии после 1.6.10:</b> история занятий, заметки к сессиям, экзамены, карточки, цели и настройки приложения. Они вернутся, когда ты сменишь телефон и привяжешь профиль. Заметки и карточки мы храним в зашифрованном виде, команда их не читает. Если на Совиной карточке выбрано 12 лет и младше, эта копия не отправляется</li>
<li>книги, планы на день, будильники и их названия, категории, даты экзаменов и результаты пробных экзаменов</li>
<li>вещи, комнаты и внешний вид твоей совы, прозвища, которые ты даёшь друзьям, и коды приглашения и подписки, если они есть</li>
<li>ключ уведомлений, язык и часовой пояс, если уведомления разрешены</li>
</ul>
<p data-version="old"><b>Версия 1.6.10 и более ранние:</b> Текст заметок к сессиям и полная история сессий не отправляются.</p>
<p><b>Зачем:</b> чтобы прогресс переехал на новый телефон, а подарки и наши ответы дошли до тебя.<br><b>Основание:</b> работа сервиса, которым ты пользуешься (ст. 6(1)(b) GDPR, ст. 5/2-c турецкого закона KVKK). Для копии Совиной карточки: наш законный интерес знать, кто пользуется приложением, и помогать этим людям (ст. 6(1)(f) GDPR, ст. 5/2-f KVKK). Чтобы возразить, напиши нам.<br><b>Срок:</b> пока ты не удалишь. Прежнюю версию записи, которую ты меняешь или удаляешь, мы храним ещё 30 дней.</p>
<h3>Рейтинг</h3>
<p>Закончив первую 10-минутную сессию, ты попадаешь в рейтинг под случайным именем. Имя можно поменять, настоящее указывать не нужно. На сервере хранятся случайный номер пользователя, номер профиля, имя, платформа, даты вступления и последней активности, минуты фокуса за неделю, за месяц и всего, серия, уровень, экзаменационная лига, титулы, Паспорт совы (уровень, комната и наряд совы и выбранные тобой достижения), флаг страны, если он выбран, а также время начала и конца сессий, по которому мы проверяем минуты.</p>
<p>Любой, кто откроет рейтинг, видит имя, минуты, серию, уровень, титулы, флаг и Паспорт совы. Первые трое каждой недели и каждого месяца остаются на Доске почёта с именем и минутами. Время твоих сессий не видит никто. Чтобы скрыться, выключи «Показывать в рейтинге» на странице аккаунта. Чтобы скрыть только паспорт, выбери Витрина совы › Кто видит твой профиль › Никто. Чтобы выйти, открой Рейтинг › Изменить имя › Убрать меня из таблицы лидеров.</p>
<p>Чтобы было труднее жульничать, Apple или Google сообщает нам, что приложение работает на настоящем устройстве (App Attest, Play Integrity). Недели, которые выглядят необычно, мы тоже проверяем. Неделю, засчитанные минуты, причину и наше решение мы храним вместе с номером пользователя, решение принимает человек. Пока идёт проверка, другие не видят тебя в рейтинге. Если за 14 дней решения нет, ты автоматически возвращаешься. Возразить можно через «Написать нам».</p>
<p><b>Зачем:</b> рейтинг, лиги и защита от жульничества.<br><b>Основание:</b> наш законный интерес в честном рейтинге (ст. 6(1)(f) GDPR, ст. 5/2-f KVKK). Ты можешь возразить в любой момент: скрыться или выйти.<br><b>Срок:</b> пока ты не выйдешь. После 45 дней без активности ты пропадаешь из списка, но запись остаётся. Если вернуться к случайному имени, имя, которое ты написал, останется закреплено за тобой. Что остаётся потом, написано на странице <a href="./delete.html">«Удалить данные»</a>.</p>
<h3>Измерение использования и отчёты об ошибках</h3>
<p>С помощью Google Firebase мы видим, как используют приложение и где оно ломается. В Google уходит: случайный номер установки, экраны, которые ты открываешь, длина законченных сессий, серия, общее число минут, выбранные экзамен и цель учёбы, наличие Premium, язык, возрастная группа, если она выбрана, модель телефона, версия системы, примерное место по IP-адресу и отчёты об ошибках. Имя, заметки, названия книг и сообщения не отправляются.</p>
<p data-version="next"><b>Версии после 1.6.9:</b> Измерение изначально выключено. После нескольких сессий мы один раз спрашиваем, и оно начинается, только если ты разрешишь. Отозвать разрешение можно в любой момент: Настройки › О приложении › Измерение использования. Измерение сразу прекратится. Прежние записи удаляются по истечении сроков, указанных ниже. До 16 лет измерение всегда выключено. Если возраст не указан, мы не спрашиваем.</p>
<p data-version="old"><b>Версия 1.6.9 и более ранние:</b> Отдельного вопроса и выключателя нет. В Европейской экономической зоне, Великобритании и Швейцарии измерение начинается после ответа в окне Google при первом запуске. В других странах оно начинается вместе с приложением. При переходе на следующую версию оно выключается.</p>
<p><b>Зачем:</b> чтобы видеть, какие экраны помогают и где приложение падает.<br><b>Основание:</b> твоё согласие (ст. 6(1)(a) GDPR, ст. 5/1 KVKK)<span data-version="old">. В версии 1.6.9 и более ранних наш законный интерес в том, чтобы приложение работало и становилось лучше (ст. 6(1)(f) GDPR, ст. 5/2-f KVKK)</span>.<br><b>Срок:</b> события использования 2 месяца, сводки по пользователю 14 месяцев после последнего использования, отчёты об ошибках 90 дней, измерения скорости не больше 60 дней.</p>
<p>Даже когда измерение выключено, приложение получает часть настроек от Google (Firebase Remote Config). Так мы можем удалённо отключить сломавшуюся функцию. Для этого отправляются IP-адрес, случайный номер установки, язык, страна, часовой пояс, версия приложения и система телефона. Основание: наш законный интерес в том, чтобы приложение работало (ст. 6(1)(f) GDPR, ст. 5/2-f KVKK). После переустановки приложения номер меняется. Номер, которым не пользовались 270 дней, Google удаляет.</p>
<h3>Реклама</h3>
<p>В бесплатной версии рекламу показывает Google AdMob. Для этого Google обрабатывает твой IP-адрес, примерное место по нему, модель телефона, запуск приложения, твои действия с рекламой, технические данные, например время запуска и сбои, и рекламный идентификатор, если телефон это разрешает. С Premium или после покупки отключения рекламы объявления не запрашиваются.</p>
<ul>
<li data-version="next"><b>Версии после 1.6.9:</b> Персонализированная реклама не показывается никому. Google подбирает рекламу по содержанию приложения и примерному месту, а не по твоим прежним действиям. Рекламный идентификатор Google может и дальше использовать, чтобы не повторять одно и то же объявление и вести общий подсчёт.</li>
<li data-version="old"><b>Версия 1.6.9 и более ранние:</b> В Европейской экономической зоне, Великобритании и Швейцарии ты выбираешь в окне Google, будет ли реклама персонализированной. В других странах она может быть персонализированной. Если на Совиной карточке выбрано 15 лет или меньше либо отказ назвать возраст или ты готовишься к турецкому экзамену LGS, персонализированной рекламы у тебя не будет.</li>
<li>В Европейской экономической зоне, Великобритании и Швейцарии Google при первом запуске спрашивает разрешение на рекламу. Ответ можно изменить: Настройки › О приложении › Согласие на рекламу.</li>
<li>На iPhone Google не видит рекламный идентификатор, если отслеживание не разрешено. Отозвать разрешение можно здесь: Настройки › Конфиденциальность и безопасность › Отслеживание. На Android идентификатор можно удалить в разделе «Реклама» настроек Google на телефоне.</li>
<li>Если на Совиной карточке выбрано 15 лет или меньше либо отказ назвать возраст или ты готовишься к турецкому экзамену LGS, показывается только реклама для любого возраста.</li>
</ul>
<p><b>Зачем:</b> чтобы приложение было бесплатным.<br><b>Основание:</b> согласие, которое ты даёшь в окне (ст. 6(1)(a) GDPR, ст. 5/1 KVKK). Там, где окно не показывается, наш законный интерес предлагать приложение бесплатно (ст. 5/2-f KVKK).<br><b>Срок:</b> Google хранит рекламные данные <a href="https://policies.google.com/technologies/ads?hl=ru">по своим правилам</a>. У нас они не хранятся.</p>
<h3>Покупки</h3>
<p>Оплату принимает App Store или Google Play. Данные карты мы не видим. RevenueCat хранит для нас, что ты купил и активна ли подписка. Туда уходит твой случайный номер из рейтинга, а не имя. О новой покупке на телефон разработчика приходит уведомление: имя в рейтинге, страна, товар, цена и общее число минут фокуса.</p>
<p><b>Зачем:</b> чтобы открыть купленное, вернуть деньги и помочь с вопросами.<br><b>Основание:</b> договор между нами (ст. 6(1)(b) GDPR, ст. 5/2-c KVKK).<br><b>Срок:</b> RevenueCat хранит запись до 6 лет. Ты можешь попросить нас удалить её раньше. App Store и Google Play хранят свои записи об оплате.</p>
<h3>Подсчёт первых запусков и защита серверов</h3>
<p>Когда ты впервые открываешь приложение, наш сервер засчитывает одну установку. Страна, регион и город по IP-адресу видны только в уведомлении на телефоне разработчика и не записываются в базу данных. Чтобы не посчитать устройство дважды и остановить поток лишних запросов, серверы хранят необратимый отпечаток IP-адреса не больше 2 дней. Сам IP-адрес мы не сохраняем.</p>
<p><b>Основание:</b> наш законный интерес защищать серверы и знать, сколько людей открывает приложение (ст. 6(1)(f) GDPR, ст. 5/2-f KVKK).</p>`,
      priv_opt_h:`Что обрабатывается, только если ты этим пользуешься`,
      priv_opt_b:`<p>Пользоваться этим и передавать эти данные необязательно. Без них не работает только соответствующая функция.</p>
<table>
<thead><tr><th>Функция</th><th>Что обрабатывается и кто это видит</th><th>Сколько хранится</th></tr></thead>
<tbody>
<tr><td>Друзья</td><td>Список друзей (до 50 человек), заявки и блокировки. Друзья видят твоё имя в комнате, сову и имя в рейтинге, если оно открыто. Если ты выбрал 18 лет или больше и написал своё имя, человек, который введёт его точно, сможет найти тебя и отправить заявку. Это можно выключить на странице конфиденциальности.</td><td>Пока ты их не удалишь. Заявки без ответа 30 дней.</td></tr>
<tr><td>Комнаты и Учебный зал</td><td>Имя в комнате, сова, тема, готовая фраза о статусе и реакции. Их видят люди в комнате. В «Дуэте фокуса», который открывается из настроек, вместо имени видны модель телефона и короткий код. В Учебном зале они видят и твоё имя в рейтинге, если оно открыто. Чата нет. Любой, у кого есть ссылка на комнату, видит число участников, длительность и имя хозяина. В Учебном зале люди всех возрастов сидят вместе. Некоторые версии при входе отправляют и возрастную группу (13-17 или 18+). Мы никому её не показываем.</td><td>Пока комната не опустеет</td></tr>
<tr><td>Городок</td><td>Название городка, имена участников, дата вступления, план на неделю и минуты каждого. Это видят участники. Если владелец кого-то убирает, номер устройства этого человека сохраняется, чтобы он не вошёл снова.</td><td>Пока владелец не удалит городок</td></tr>
<tr><td>Жалобы и блокировки</td><td>Твой номер и номер другого человека, выбранная причина и время. Жалобы читаем только мы. Другой человек не узнает, кто пожаловался.</td><td>Жалобы из комнат 180 дней. Жалобы и блокировки в рейтинге, пока ты из него не выйдешь.</td></tr>
<tr><td>Пригласить друзей</td><td>Код приглашения, необратимый отпечаток идентификатора телефона, чей код и когда ты ввёл, в какие дни занимались приглашённые, номер покупателя и, если есть, необратимый отпечаток аккаунта в рейтинге</td><td>Пока ты не попросишь удалить</td></tr>
<tr><td>Синхронизация подписки</td><td>Код синхронизации и отпечаток ключа на телефоне, который его создал</td><td>Пока ты не попросишь удалить</td></tr>
<tr><td>Восстановление</td><td>Номер пользователя твоего аккаунта Apple или Google. В данных входа от Google могут быть имя и почта. Мы не сохраняем ни то ни другое.</td><td>Пока ты не удалишь профиль</td></tr>
<tr><td>Написать нам</td><td>Сообщения, их тема, язык, платформа, версия приложения и имя в рейтинге. Данные диагностики, если ты их добавишь (модель телефона, версия системы, свободное место, последняя ошибка). Читаем только мы. Первая строка нового сообщения приходит уведомлением на телефон разработчика.</td><td>Пока ты не удалишь переписку или профиль</td></tr>
<tr><td>Идеи и Ящик предложений</td><td>Голоса и предложения до 140 знаков вместе с твоим номером в рейтинге. Читаем только мы.</td><td>12 месяцев. Удаляются сразу, если ты выйдешь из рейтинга.</td></tr>
<tr><td>Короткий вопрос на вкладке «Фокус»</td><td>Если ты сделаешь перерыв или остановишь первую сессию, мы можем один раз спросить почему. Выбранный ответ и, если захочешь, заметки до 140 знаков каждая, а также язык, платформа и версия приложения. С аккаунтом и твоим номером это не связано. Читаем только мы.</td><td>12 месяцев</td></tr>
<tr><td>Новогодние желания</td><td>Желание хранится в резервной копии в зашифрованном виде. Ключ у нас, но команда желания не читает. Если тебе 18 или больше, можно отдельно выбрать анонимную отправку. Тогда к нам приходят текст желания, возрастная группа, язык и год.</td><td>Копия, пока ты не удалишь желание или профиль. Анонимная копия не дольше 31 декабря 2028 года.</td></tr>
<tr><td>Ссылка на Витрину совы</td><td>То, что видно на карточке: имя, уровень, значки, комната и внешний вид. Открыть её может любой, у кого есть ссылка.</td><td>30 дней или пока ты её не отключишь</td></tr>
<tr><td>Поиск книг</td><td>Введённое название и IP-адрес уходят в Open Library. На наш сервер они не попадают.</td><td>У нас не хранится</td></tr>
<tr><td>Объявления</td><td>Сначала выключены. Если включишь, твой язык запишется в службе уведомлений Google.</td><td>Пока ты не выключишь</td></tr>
</tbody>
</table>
<p><b>Основание:</b> работа функции, которую ты выбрал (ст. 6(1)(b) GDPR, ст. 5/2-c KVKK). Для объявлений и отправленных желаний это твоё согласие (ст. 6(1)(a) GDPR, ст. 5/1 KVKK), отозвать его можно там же. Жалобы мы проверяем ради безопасности всех (ст. 6(1)(f) GDPR, ст. 5/2-f KVKK).</p>`,
      priv_share_h:`Кто получает данные`,
      priv_share_b:`<p>Мы не продаём и не сдаём твои данные в аренду. Для работы приложения мы используем такие службы:</p>
<table>
<thead><tr><th>Кто</th><th>Для чего</th></tr></thead>
<tbody>
<tr><td>Cloudflare</td><td>Наши серверы, базы данных и пересылка входящей почты</td></tr>
<tr><td>Google</td><td>Firebase: измерение, отчёты об ошибках, удалённые настройки и уведомления. AdMob: реклама. Google Play: оплата. Наш почтовый ящик.</td></tr>
<tr><td>Apple</td><td>Оплата в App Store, копия в iCloud, уведомления и проверка устройства</td></tr>
<tr><td>RevenueCat</td><td>Записи о подписках и покупках</td></tr>
<tr><td>Internet Archive</td><td>Поиск книг и обложки Open Library</td></tr>
<tr><td>Anthropic</td><td>Claude, инструмент ИИ, который помогает нам разбирать обращения и отчёты об ошибках</td></tr>
<tr><td>GitHub</td><td>Файлы этого сайта</td></tr>
</tbody>
</table>
<p>Если суд или ведомство запрашивает сведения на основании закона, мы передаём то, что запрошено.</p>`,
      priv_abroad_h:`Передача в другие страны`,
      priv_abroad_b:`<p>Наши базы данных находятся в Европе. Их еженедельная зашифрованная копия хранится на компьютере разработчика в Турции. Перечисленные компании могут обрабатывать данные и на серверах в других странах, в том числе в Европейском союзе и США. Разработчик работает из Турции.</p>
<p>Для передачи из Европы наши условия обработки данных с <a href="https://www.cloudflare.com/cloudflare-customer-dpa/">Cloudflare</a>, <a href="https://firebase.google.com/terms/data-processing-terms">Google</a> и <a href="https://www.revenuecat.com/dpa">RevenueCat</a> содержат стандартные договорные положения Европейской комиссии.</p>`,
      priv_kids_h:`Дети и подростки`,
      priv_kids_b:`<p>Study Sprint Timer сделан для учащихся от 13 лет. Если тебе меньше 18, прочитай этот текст вместе с родителем или опекуном.</p>
<p>Начиная с версии 1.6.9 ты выбираешь возрастную группу на Совиной карточке. Мы её не проверяем. Вот что меняется:</p>
<table>
<thead><tr><th>Выбранный возраст</th><th>Что меняется</th></tr></thead>
<tbody>
<tr><td>12 и младше</td><td>Реклама идёт в детском режиме и без персонализации, рекламы за награду нет. Учебный зал закрыт. Поиск по имени сначала выключен. Совиная карточка, дни серии, данные о телефоне, история занятий и заметки на наш сервер не отправляются.</td></tr>
<tr><td>13-15</td><td>Реклама без персонализации. Поиск по имени сначала выключен.</td></tr>
<tr><td>16-17</td><td>Поиск по имени сначала выключен.</td></tr>
<tr><td>Не хочу указывать</td><td>Реклама идёт в детском режиме. Поиск по имени сначала выключен.</td></tr>
</tbody>
</table>
<p data-version="next"><b>Версии после 1.6.9:</b> До 16 лет измерение использования всегда выключено, и разрешения мы не спрашиваем.</p>
<p>В комнатах и Учебном зале нет чата, только готовые фразы и реакции. Учебный зал появляется в версии 1.6.9 и открыт для всех. Там ты сидишь в одном зале с незнакомыми людьми любого возраста.</p>
<p>Если ты родитель или опекун и хочешь увидеть, исправить или удалить данные ребёнка, напиши на <a href="mailto:privacy@studysprinttimer.com">privacy@studysprinttimer.com</a>. С кодом поддержки из Настроек приложения мы легко найдём запись.</p>`,
      priv_rights_h:`Твои права`,
      priv_rights_b:`<p>Ты можешь попросить нас:</p>
<ul>
<li>сказать, какие данные мы обрабатываем, и дать копию</li>
<li>сказать, зачем мы их обрабатываем, кому и в какую страну они уходят</li>
<li>исправить неверные или неполные данные</li>
<li>удалить данные и сообщить об этом компаниям, которые их получили</li>
<li>прекратить или ограничить обработку, если ты против</li>
<li>учесть, что ты отзываешь согласие</li>
<li>пересмотреть невыгодный тебе результат, который получен только автоматически</li>
<li>возместить ущерб от незаконной обработки</li>
</ul>
<p>Эти права даны статьями 15-22 GDPR в Европе и статьёй 11 KVKK в Турции. Если закон там, где ты живёшь, даёт больше прав, они тоже действуют.</p>
<p><b>Как ими воспользоваться:</b> получить копию («Экспортировать мои данные») и удалить данные («Удалить мои данные с сервера») ты можешь сам: Настройки › Устройства и данные › Устройства и синхронизация. В остальных случаях напиши на <a href="mailto:privacy@studysprinttimer.com">privacy@studysprinttimer.com</a> и добавь код поддержки из Настроек. Ответим бесплатно в течение 30 дней.</p>
<p><b>Жалоба:</b> если нашего ответа мало, можно обратиться в орган по защите данных страны, где ты живёшь. В Великобритании это <a href="https://ico.org.uk">ICO</a>, в Турции <a href="https://www.kvkk.gov.tr">Управление по защите персональных данных</a>.</p>`,
      priv_delete_h:`Удаление данных`,
      priv_delete_b:`<p>Чтобы удалить профиль с нашего сервера, открой Настройки › Устройства и данные › Устройства и синхронизация › Удалить мои данные с сервера. Передумать можно в течение 7 дней. На телефоне ничего не меняется.</p>
<p>Этот шаг не удаляет запись в рейтинге, список друзей, городок, данные приглашений и запись о покупках в RevenueCat. Что сделать с каждым и что останется, написано на странице <a href="./delete.html">«Удалить данные»</a>.</p>
<p>Запись, удалённая с наших серверов, ещё до 30 дней остаётся в резервной копии, которую Cloudflare хранит, чтобы мы могли восстановить базу после сбоя. Потом она удаляется и оттуда. В зашифрованной копии, которую мы делаем раз в неделю, запись может оставаться ещё около 8 недель, а потом удаляется вместе с этой копией.</p>`,
      priv_sec_h:`Безопасность`,
      priv_sec_b:`<p>Между телефоном и нашими серверами данные идут по зашифрованному соединению. Доступ к записям на серверах есть только у разработчика. При утечке мы сообщим ведомству в течение 72 часов, а затронутым пользователям без промедления.</p>`,
      priv_site_h:`Этот сайт`,
      priv_site_b:`<p>studysprinttimer.com не использует файлы cookie для измерения или рекламы. Выбранные язык и тема хранятся только в твоём браузере. Чтобы показать страницу, GitHub и Cloudflare обрабатывают твой IP-адрес.</p>`,
      priv_change_h:`Если этот текст изменится`,
      priv_change_b:`<p>Меняя текст, мы обновляем дату вверху. Если из-за изменения мы начнём обрабатывать больше твоих данных, мы заранее объявим об этом в приложении. Если для чего-то нового понадобится согласие, мы спросим отдельно.</p>`,
      term_hero_title:`Условия использования`,
      term_updated:`Обновлено: 23 декабря 2026 г.`,
      term_parties_h:`Стороны`,
      term_parties_b:`<p>Эти условия действуют между тобой и Harun Doğdu, разработчиком приложения. Apple и Google не являются их стороной. За поддержку приложения отвечает разработчик.</p>
<p>Если приложение скачано из App Store, действует и <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">стандартное лицензионное соглашение Apple</a>. Если из Google Play, ты можешь пользоваться им на своих устройствах для личных целей. Передать или продать это право нельзя.</p>`,
      term_who_h:`Кто может пользоваться`,
      term_who_b:`<p>Приложение предназначено для людей от 13 лет. Если тебе меньше 18, спроси разрешения у родителя или опекуна, чтобы пользоваться им и что-либо покупать.</p>
<p>Если закон твоей страны требует для какой-то функции большего возраста, действует он. Поэтому мы можем закрывать отдельные функции в некоторых странах или для некоторых возрастов.</p>`,
      term_service_h:`Сервис`,
      term_service_b:`<p>Таймер, история сессий, планы и библиотека работают и без интернета. Рейтингу, друзьям, комнатам, Учебному залу, Городку, приглашениям, восстановлению, разделу «Написать нам», поиску книг и покупкам нужен интернет.</p>
<p>Мы продолжаем работать над приложением и можем добавлять, менять или убирать функции. Если мы собираемся убрать то, за что ты заплатил, мы предупредим заранее. Право на возврат денег и другие права по закону сохраняются.</p>`,
      term_buy_h:`Подписки и покупки`,
      term_buy_b:`<p>Premium продаётся как подписка. Какие планы доступны, на неделю, месяц или год, зависит от версии приложения. Купленный план продолжает действовать, даже если мы перестали его продавать. Это касается и пожизненного, и двойного плана. Отключение рекламы и некоторые вещи для совы покупаются один раз. Цену и срок ты видишь на экране до оплаты.</p>
<ul>
<li>Деньги списываются с твоего аккаунта App Store или Google Play.</li>
<li>Подписка сама продлевается на тот же срок, если не отменить её хотя бы за 24 часа до конца периода.</li>
<li>Отменить её на iPhone можно так: Настройки › твоё имя › Подписки. На Android: Google Play › фото профиля › Платежи и подписки. Удаление приложения подписку не отменяет.</li>
<li>После отмены Premium работает до конца оплаченного периода.</li>
<li>Premium, который мы дали в подарок или на пробу, заканчивается сам. Деньги не списываются.</li>
<li>Если цена меняется, магазин предупредит заранее и спросит согласия, когда это нужно.</li>
</ul>
<p><b>Возврат денег:</b> его делает магазин, который принял оплату. Для App Store это <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>, для Google Play твоя <a href="https://play.google.com/store/account/orderhistory">история заказов</a>. Для цифрового контента, который открывается сразу, право отказаться от покупки может закончиться, когда ты начнёшь им пользоваться. Твои права по закону о защите потребителей твоей страны сохраняются.</p>`,
      term_coins_h:`Монеты, XP и вещи`,
      term_coins_b:`<p>Монеты и XP ты получаешь за учёбу, задания и подарки. Premium и реклама за награду, которую ты решаешь посмотреть, тоже дают монеты. За деньги мы монеты не продаём.</p>
<p>Монеты, XP, вещи, комнаты и образы совы не являются деньгами. Их нельзя обналичить, продать или передать. Мы можем менять размер наград и цены вещей, но вещь, которая уже твоя, мы из-за этого не забираем. Монеты, полученные жульничеством или из-за ошибки, мы можем забрать.</p>`,
      term_invite_h:`Приглашение друзей`,
      term_invite_b:`<p>Награда даётся, когда друг впервые устанавливает приложение, вводит твой код и выполняет условие с экрана приглашения. Если пригласить самого себя или использовать поддельные устройства и автоматические инструменты, награды не будет.</p>
<p>При подозрении на злоупотребление мы можем задержать награду до конца проверки. На будущее мы можем изменить или отменить награду. Награду, условие которой ты уже выполнил, мы всё равно выдадим.</p>`,
      term_conduct_h:`Рейтинг, имена и комнаты`,
      term_conduct_b:`<p>Там, где тебя видят другие, запрещено:</p>
<ul>
<li>брать имена с оскорблениями, ненавистью, угрозами, сексуальным содержанием, призывами к насилию, незаконным содержанием или рекламой</li>
<li>выдавать себя за другого человека, школу или официальное учреждение</li>
<li>писать в имени свой или чужой телефон, адрес или школу</li>
<li>увеличивать время, монеты или место жульничеством, подключаться к нашим серверам автоматическими инструментами</li>
<li>донимать кого-либо</li>
</ul>
<p>Пожаловаться на человека и заблокировать его можно в приложении. Жалобы разбирает человек, наша цель 24 часа. Имя, нарушающее правила, мы просим изменить или скрываем. При повторении мы можем отключить выбор имени и социальные функции.</p>
<p>Если мы не можем проверить время или оно слишком большое, чтобы быть настоящим, в рейтинге мы можем засчитать меньше. Если думаешь, что мы ошиблись, возрази через «Написать нам». Человек посмотрит ещё раз и напишет тебе результат.</p>`,
      term_content_h:`То, что ты пишешь`,
      term_content_b:`<p>Имена, планы, предложения и сообщения, которые ты пишешь, принадлежат тебе. Чтобы приложение работало, ты разрешаешь нам хранить их и показывать в приложении те, что открыты всем. Разрешение заканчивается, когда ты удаляешь написанное. Если мы сделаем то, что ты предложил, платы за это нет.</p>`,
      term_ip_h:`Права на приложение`,
      term_ip_b:`<p>Название Study Sprint Timer, сова, рисунки, тексты и код принадлежат Harun Doğdu или тем, кто дал на них лицензию. Открытый код, шрифты и звуки идут со своими лицензиями.</p>
<p>Нельзя копировать и распространять приложение, продавать его или пытаться восстановить исходный код, кроме случаев, разрешённых законом. Картинки, которые приложение делает для тебя, и свои снимки экрана можно свободно публиковать.</p>`,
      term_exams_h:`Экзамены и учреждения`,
      term_exams_b:`<p>Study Sprint Timer является независимым приложением. Оно не связано с ÖSYM, Министерством образования Турции, College Board, ETS, British Council, IDP, Cambridge и другими экзаменационными организациями, и ни одна из них его не одобряла и не поддерживала. Названия экзаменов и учреждений показывают только то, к чему ты готовишься, и могут быть товарными знаками их владельцев.</p>
<p>Даты экзаменов мы берём из календарей, которые публикуют учреждения. Дата с пометкой «примерно» ещё не объявлена. О записи и дне экзамена всегда узнавай на сайте учреждения, например <a href="https://www.osym.gov.tr">osym.gov.tr</a> или <a href="https://satsuite.collegeboard.org">collegeboard.org</a>.</p>
<p>Pomodoro Technique это название метода Франческо Чирилло. Приложение с автором метода не связано.</p>`,
      term_health_h:`Здоровье`,
      term_health_b:`<p>Приложение помогает учиться. Оно не даёт медицинских или психологических советов. Если есть проблема со здоровьем, обратись к врачу.</p>`,
      term_liab_h:`Ответственность`,
      term_liab_b:`<p>Мы стараемся, чтобы приложение работало хорошо. Но мы не можем обещать, что оно никогда не прервётся, будет без ошибок или даст определённый результат на экзамене. Сохраняй копию важных записей с помощью экспорта.</p>
<p>Насколько позволяет закон, мы не отвечаем за непредвиденный или косвенный ущерб. Это ограничение не касается ущерба, причинённого намеренно или по грубой неосторожности, смерти и травм, а также прав, которые закон даёт тебе как потребителю.</p>`,
      term_end_h:`Как прекратить пользоваться`,
      term_end_b:`<p>Ты можешь удалить приложение в любой момент, а записи на серверах удалить по шагам на странице <a href="./delete.html">«Удалить данные»</a>.</p>
<p>Тому, кто грубо или много раз нарушает эти правила, мы можем отключить рейтинг, комнаты и друзей. Мы называем причину и рассматриваем возражение. Таймер и записи на телефоне продолжают работать.</p>`,
      term_law_h:`Какое право действует`,
      term_law_b:`<p>К этим условиям применяется право Турецкой Республики. Действуют и обязательные правила защиты потребителей страны, где ты живёшь. Если ты живёшь в Европейском союзе или Великобритании, можно обратиться и в суд своей страны.</p>
<p>В Турции можно обратиться в потребительскую арбитражную комиссию или потребительский суд. Если сначала написать нам, большинство вопросов мы решим быстро.</p>`,
      term_change_h:`Если условия изменятся`,
      term_change_b:`<p>Меняя условия, мы обновляем дату вверху. Об изменении, которое касается твоих прав или того, за что ты заплатил, мы объявим в приложении минимум за 15 дней. Если ты не согласен, можно отменить подписку и перестать пользоваться приложением.</p>`,
      term_contact_h:`Связь`,
      term_contact_b:`<p>Условия и поддержка: <a href="mailto:support@studysprinttimer.com">support@studysprinttimer.com</a>. Персональные данные: <a href="mailto:privacy@studysprinttimer.com">privacy@studysprinttimer.com</a>.</p>`,
      del_hero_title:`Удалить данные`,
      del_updated:`Обновлено: 23 декабря 2026 г.`,
      del_app_h:`Удалить в приложении`,
      del_app_b:`<ol>
<li><b>Профиль на нашем сервере:</b> Настройки › Устройства и данные › Устройства и синхронизация › Удалить мои данные с сервера. Передумать можно в течение 7 дней.</li>
<li><b>Рейтинг:</b> Прогресс › Рейтинг › Изменить имя › Убрать меня из таблицы лидеров.</li>
<li><b>Друзья и Городок:</b> удали друзей из списка на экране «Вместе» и нажми «Выйти из городка». Если городок твой, его можно удалить.</li>
<li><b>Записи на телефоне:</b> Настройки › Устройства и данные, в самом низу «Удалить все данные».</li>
</ol>
<p>Перед удалением можно получить копию: «Экспортировать мои данные» на том же экране.</p>`,
      del_what_h:`Что удаляется и что остаётся`,
      del_what_b:`<table>
<thead><tr><th>Запись</th><th>Как удалить</th><th>Что остаётся</th></tr></thead>
<tbody>
<tr><td>Профиль: монеты, XP, книги, планы, будильники, пробные экзамены, сова, история занятий, заметки, карточки, цели, настройки, сообщения из «Написать нам»</td><td>Удалить мои данные с сервера. Удаляется навсегда через 7 дней.</td><td>Новогоднее желание, отправленное анонимно, не дольше 31 декабря 2028 года. Его можно удалить из списка желаний до удаления профиля.</td></tr>
<tr><td>Рейтинг: имя, минуты, серия, титулы, Паспорт совы, голоса и предложения</td><td>Убрать меня из таблицы лидеров. Удаляется сразу.</td><td>Время сессий под случайным номером, запись о платной смене имени, запись о наших решениях по имени или месту в рейтинге и жалобы других на тебя. Имени там нет. Напиши нам, если хочешь удалить и это.</td></tr>
<tr><td>Список друзей и Городок</td><td>На экране «Вместе» или письмом нам</td><td>Жалобы из комнат и городков 180 дней</td></tr>
<tr><td>Данные приглашений и код синхронизации подписки</td><td>Письмом нам</td><td>Ничего</td></tr>
<tr><td>Запись о покупках в RevenueCat</td><td>Письмом нам</td><td>App Store и Google Play хранят свои записи об оплате</td></tr>
<tr><td>Данные измерения и ошибок в Google</td><td>Сами: события через 2 месяца, сводки по пользователю через 14 месяцев, отчёты об ошибках через 90 дней</td><td>В этих записях нет твоего имени, поэтому мы не можем узнать, какие из них твои</td></tr>
</tbody>
</table>
<p>Запись, удалённая с наших серверов, ещё до 30 дней остаётся в резервной копии, которую Cloudflare хранит, чтобы мы могли восстановить базу после сбоя. Потом она удаляется и оттуда. В зашифрованной копии, которую мы делаем раз в неделю, запись может оставаться ещё около 8 недель, а потом удаляется вместе с этой копией.</p>`,
      del_mail_h:`Удалить по почте`,
      del_mail_b:`<p>Если приложения у тебя уже нет или в таблице написано «письмом нам», напиши на <a href="mailto:privacy@studysprinttimer.com">privacy@studysprinttimer.com</a> с темой «Удалить мои данные». Добавь код поддержки из Настроек, чтобы мы понимали, что запись твоя. Если кода нет, назови имя в рейтинге, и мы проверим это несколькими вопросами. Удалим не позже чем за 30 дней и сообщим тебе.</p>`,
      del_sub_h:`Подписка`,
      del_sub_b:`<p>Удаление данных не отменяет подписку. Сначала отмени её в настройках подписок App Store или Google Play.</p>
<p>Подробности в <a href="./privacy.html">политике конфиденциальности</a>.</p>`
    },
    pt: {
      priv_hero_title:`Política de privacidade`,
      priv_updated:`Última atualização: 29 de dezembro de 2026`,
      priv_short_h:`Resumo`,
      priv_short_b:`<ul>
<li>Você não cria conta. Nunca pedimos e-mail, telefone ou senha.</li>
<li>Suas moedas, XP, livros, planos e alarmes também são gravados no nosso servidor para poderem ir para um celular novo.</li>
<li data-version="next"><b>Versões depois da 1.6.10:</b> Seu histórico de estudo, as anotações das sessões, flashcards, metas e ajustes também são gravados no nosso servidor. Guardamos suas anotações e seus flashcards criptografados, e nossa equipe não os lê.</li>
<li data-version="old"><b>Versão 1.6.10 e anteriores:</b> As anotações das suas sessões ficam no seu celular.</li>
<li>Depois da sua primeira sessão de 10 minutos, você entra no ranking com um nome sorteado. Dá para se esconder ou sair quando quiser.</li>
<li>Na versão gratuita, quem mostra os anúncios é o Google. Não vendemos seus dados para ninguém.</li>
<li data-version="next"><b>Versões depois da 1.6.9:</b> O que você escreve no Cartão Coruja também fica no nosso servidor. Os outros usuários não veem essa cópia.</li>
<li data-version="next"><b>Versões depois da 1.6.9:</b> Só medimos como você usa o app se você permitir. Os anúncios não são personalizados.</li>
<li>Você pode pegar uma cópia dos dados do nosso servidor e apagar tudo pelo app.</li>
</ul>`,
      priv_who_h:`Quem é o responsável`,
      priv_who_b:`<p>O Study Sprint Timer é desenvolvido e mantido por uma só pessoa, Harun Doğdu, na Turquia, que também responde como controlador dos dados. Não há empresa por trás do app.</p>
<p>Para qualquer dúvida ou pedido sobre privacidade: <a href="mailto:privacy@studysprinttimer.com">privacy@studysprinttimer.com</a></p>
<p>Este texto vale para o app no iPhone, iPad, Apple Watch e Android, para os servidores com que ele conversa e para este site.</p>`,
      priv_device_h:`O que fica no seu celular`,
      priv_device_b:`<p>Seu histórico de sessões, as anotações das sessões, metas, estatísticas e ajustes ficam no seu celular.</p>
<p data-version="next"><b>Versões depois da 1.6.10:</b> Uma cópia também fica no nosso servidor, os detalhes estão mais abaixo. O que você escolhe em Ritmo de estudo fica só no seu celular.</p>
<p>A partir da versão 1.6.9, o Cartão Coruja que você preenche fica no seu celular. Nas versões seguintes, uma cópia também vai para o nosso servidor, como explicamos mais abaixo.</p>
<p>Um backup do que está no celular vai para a sua própria conta: iCloud no iPhone e iPad, conta Google no Android se o backup estiver ligado. Seu histórico de sessões faz parte dele. Nós não vemos esse backup. Você pode desligá-lo nos ajustes do celular.</p>
<h3>Permissões do celular</h3>
<ul>
<li><b>Apple Saúde:</b> se você ligar, gravamos a duração de cada sessão concluída como minutos de atenção plena. Não lemos dados de saúde.</li>
<li><b>Calendário:</b> se você ligar, gravamos as sessões concluídas em um calendário separado chamado "Study Sprint". Não lemos seus outros eventos.</li>
<li><b>Escudo de foco:</b> os apps que você bloqueia ficam no seu celular. Não conseguimos ver quais são.</li>
<li><b>Fotos:</b> só adicionamos o cartão que você salva. Não conseguimos ver suas fotos.</li>
<li>Não pedimos câmera, microfone, contatos nem localização.</li>
</ul>`,
      priv_auto_h:`O que o app trata sozinho`,
      priv_auto_b:`<p>Isto funciona quando há internet, sem você fazer nada. Coletamos seus dados pelo app, por meios automatizados. A linha "Base legal" diz em que nos apoiamos na lei.</p>
<h3>Sincronização do perfil</h3>
<p>O app cria no seu celular dois números aleatórios, um para o perfil e outro para o aparelho. Junto com eles, vai para o nosso servidor:</p>
<ul>
<li>sua plataforma, a versão do app e quando você usou o app pela primeira e pela última vez</li>
<li>as moedas e o XP que você ganha e gasta</li>
<li data-version="next"><b>Versões depois da 1.6.9:</b> os dias em que você estudou, sua sequência, seus congelamentos de sequência e seus totais (minutos, sessões, melhor dia), e se um dia perdido foi recuperado por você ou adicionado por nós. Consultamos isso quando você escreve para nós sobre sua sequência. Nada disso é enviado se você escolheu 12 anos ou menos no Cartão Coruja</li>
<li data-version="next"><b>Versões depois da 1.6.9:</b> o modelo do seu celular, a versão do sistema e o idioma que você usa no app. Consultamos isso quando você escreve para nós e quando procuramos um erro. Nada disso é enviado se você escolheu 12 anos ou menos no Cartão Coruja</li>
<li data-version="next"><b>Versões depois da 1.6.9:</b> o que você escreve no Cartão Coruja: nome, faixa de idade, gênero, país, a prova para a qual você se prepara e sua meta. O número do cartão e o dia em que você entrou vão junto. Consultamos isso para saber quem usa o app e com quem estamos falando quando você escreve para nós. Os outros usuários não veem essa cópia. Em idade e gênero você pode escolher Prefiro não dizer. Nada disso é enviado se você escolheu 12 anos ou menos no cartão</li>
<li data-version="next"><b>Versões depois da 1.6.10:</b> seu histórico de estudo, as anotações das sessões, provas, flashcards, metas e ajustes do app. Eles voltam quando você troca de celular e vincula seu perfil. Guardamos suas anotações e seus flashcards criptografados, e nossa equipe não os lê. Essa cópia não é enviada se você escolheu 12 anos ou menos no Cartão Coruja</li>
<li>seus livros, planos do dia, alarmes e nomes deles, categorias, datas de prova e resultados de simulados</li>
<li>itens, cômodos e visual da sua coruja, apelidos que você dá aos amigos e seus códigos de convite e de assinatura, se houver</li>
<li>sua chave de notificação, idioma e fuso horário, se você permitiu notificações</li>
</ul>
<p data-version="old"><b>Versão 1.6.10 e anteriores:</b> O texto das anotações das sessões e o histórico completo de sessões não são enviados.</p>
<p><b>Para quê:</b> para seu progresso ir para um celular novo e para presentes e respostas nossas chegarem até você.<br><b>Base legal:</b> prestar o serviço que você usa (LGPD art. 7º, V; GDPR art. 6(1)(b); lei turca KVKK art. 5/2-c). Para a cópia do Cartão Coruja, nosso legítimo interesse em saber quem usa o app e ajudar essas pessoas (LGPD art. 7º, IX; GDPR art. 6(1)(f); KVKK art. 5/2-f). Para se opor, escreva para nós.<br><b>Por quanto tempo:</b> até você apagar. Guardamos por mais 30 dias a versão anterior de um registro que você muda ou apaga.</p>
<h3>Ranking</h3>
<p>Ao concluir sua primeira sessão de 10 minutos, você entra no ranking com um nome sorteado. Você pode trocar e não precisa usar seu nome real. O servidor guarda um número de usuário aleatório, seu número de perfil, seu nome, sua plataforma, quando você entrou e quando esteve ativo pela última vez, seus minutos de foco da semana, do mês e no total, sua sequência, nível, liga de prova, títulos, Passaporte da coruja (nível, cômodo e roupa da sua coruja e as conquistas que você escolheu), a bandeira do seu país se você escolheu uma, e o horário de início e fim das suas sessões, que usamos para conferir os minutos.</p>
<p>Quem abre o ranking vê seu nome, minutos, sequência, nível, títulos, bandeira e Passaporte da coruja. Os três primeiros de cada semana e de cada mês ficam no Hall da fama com nome e minutos. Ninguém vê os horários das suas sessões. Para se esconder, desligue Aparecer no ranking na página da sua conta. Para esconder só o passaporte, escolha Vitrine da coruja › Quem pode ver seu perfil › Ninguém. Para sair, vá em Ranking › Mudar nome › Me remover do ranking.</p>
<p>Para dificultar trapaças, a Apple ou o Google nos envia um sinal de que o app está rodando em um aparelho de verdade (App Attest, Play Integrity). Também analisamos semanas que parecem fora do comum. Guardamos a semana, os minutos contados, o motivo e nossa decisão com seu número de usuário, e quem decide é uma pessoa. Durante a análise, os outros não veem você no ranking. Sem decisão em 14 dias, você volta a aparecer automaticamente. Você pode contestar em Escreva para nós.</p>
<p><b>Para quê:</b> o ranking, as ligas e o combate a trapaças.<br><b>Base legal:</b> nosso legítimo interesse em um ranking justo (LGPD art. 7º, IX; GDPR art. 6(1)(f); KVKK art. 5/2-f). Você pode se opor a qualquer momento, escondendo-se ou saindo.<br><b>Por quanto tempo:</b> até você sair. Depois de 45 dias sem atividade você some da lista, mas o registro continua. Se você voltar para um nome sorteado, o nome que escreveu fica reservado para você. A página <a href="./delete.html">Excluir seus dados</a> diz o que fica depois.</p>
<h3>Medição de uso e relatórios de erro</h3>
<p>Com o Google Firebase vemos como o app é usado e onde ele falha. Vai para o Google: um número de instalação aleatório do seu celular, as telas que você abre, a duração das sessões concluídas, sua sequência, total de minutos, a prova e o objetivo de estudo que você escolheu, se você tem Premium, seu idioma, sua faixa de idade se você escolheu uma, modelo do celular, versão do sistema, o local aproximado a partir do seu endereço IP e os relatórios de erro. Seu nome, anotações, títulos de livros e mensagens não são enviados.</p>
<p data-version="next"><b>Versões depois da 1.6.9:</b> A medição vem desativada. Depois de algumas sessões perguntamos uma vez, e ela só começa se você permitir. Você pode retirar a permissão quando quiser em Ajustes › Sobre › Medição de uso, e a medição para na hora. Os dados anteriores são apagados no fim dos prazos abaixo. Para menores de 16 anos ela fica sempre desativada. Se você não informou a idade, não perguntamos.</p>
<p data-version="old"><b>Versão 1.6.9 e anteriores:</b> Não há uma pergunta nem um botão próprios. No Espaço Econômico Europeu, no Reino Unido e na Suíça, a medição começa depois que você responde à janela do Google na primeira abertura. Nos outros países, ela começa com o app. Ela é desligada quando você passa para a versão seguinte.</p>
<p><b>Para quê:</b> para ver quais telas ajudam e onde o app trava.<br><b>Base legal:</b> seu consentimento (LGPD art. 7º, I; GDPR art. 6(1)(a); KVKK art. 5/1)<span data-version="old">. Na versão 1.6.9 e anteriores, nosso legítimo interesse em manter o app funcionando e melhorá-lo (LGPD art. 7º, IX; GDPR art. 6(1)(f); KVKK art. 5/2-f)</span>.<br><b>Por quanto tempo:</b> eventos de uso, 2 meses; resumos por usuário, 14 meses após o último uso; relatórios de erro, 90 dias; medições de velocidade, no máximo 60 dias.</p>
<p>Mesmo com a medição desativada, o app recebe alguns ajustes do Google (Firebase Remote Config). Assim podemos desligar à distância um recurso com defeito. Para isso são enviados seu endereço IP, seu número de instalação aleatório, seu idioma, seu país, seu fuso horário, a versão do app e o sistema do celular. A base legal é nosso legítimo interesse em manter o app funcionando (LGPD art. 7º, IX; GDPR art. 6(1)(f); KVKK art. 5/2-f). Se você reinstalar o app, o número muda. O Google apaga um número que fica 270 dias sem uso.</p>
<h3>Anúncios</h3>
<p>Na versão gratuita, os anúncios são do Google AdMob. Para isso, o Google trata seu endereço IP, o local aproximado a partir dele, o modelo do seu celular, a abertura do app, o que você faz com o anúncio, dados técnicos como o tempo de abertura e os travamentos, e seu identificador de publicidade, se o celular permitir. Com Premium, ou se você removeu os anúncios, nenhum anúncio é pedido.</p>
<ul>
<li data-version="next"><b>Versões depois da 1.6.9:</b> Ninguém recebe anúncios personalizados. O Google escolhe os anúncios pelo conteúdo do app e pelo seu local aproximado, não pelo que você fez antes. Ele ainda pode usar seu identificador de publicidade para não repetir o mesmo anúncio e para contagens gerais.</li>
<li data-version="old"><b>Versão 1.6.9 e anteriores:</b> No Espaço Econômico Europeu, no Reino Unido e na Suíça, você escolhe na janela do Google se os anúncios são personalizados. Nos outros países, eles podem ser personalizados. Se no Cartão Coruja você escolher 15 anos ou menos, preferir não dizer a idade ou estiver se preparando para a prova turca LGS, você não recebe anúncios personalizados.</li>
<li>No Espaço Econômico Europeu, no Reino Unido e na Suíça, o Google pede sua permissão para os anúncios na primeira abertura. Dá para mudar a resposta em Ajustes › Sobre › Consentimento de anúncios.</li>
<li>No iPhone, o Google não vê seu identificador de publicidade se você não permitiu o rastreamento. Você pode retirar essa permissão em Ajustes › Privacidade e Segurança › Rastreamento. No Android, você pode excluir o identificador na parte Anúncios dos ajustes do Google no celular.</li>
<li>Se no Cartão Coruja você escolher 15 anos ou menos, preferir não dizer a idade ou estiver se preparando para a prova turca LGS, você só recebe anúncios adequados para todas as idades.</li>
</ul>
<p><b>Para quê:</b> para oferecer o app de graça.<br><b>Base legal:</b> o consentimento que você dá na janela (LGPD art. 7º, I; GDPR art. 6(1)(a); KVKK art. 5/1). Onde a janela não aparece, nosso legítimo interesse em oferecer o app de graça (LGPD art. 7º, IX; KVKK art. 5/2-f).<br><b>Por quanto tempo:</b> o Google guarda dados de anúncios <a href="https://policies.google.com/technologies/ads?hl=pt-BR">conforme as regras dele</a>. Nós não guardamos.</p>
<h3>Compras</h3>
<p>Quem cobra é a App Store ou o Google Play. Nunca vemos seu cartão. A RevenueCat registra para nós o que você comprou e se sua assinatura está ativa. Ela recebe seu número aleatório do ranking, não seu nome. A cada compra nova, o celular do desenvolvedor recebe uma notificação com seu nome no ranking, país, produto, preço e total de minutos de foco.</p>
<p><b>Para quê:</b> para liberar o que você comprou, e para reembolsos e suporte.<br><b>Base legal:</b> o contrato entre nós (LGPD art. 7º, V; GDPR art. 6(1)(b); KVKK art. 5/2-c).<br><b>Por quanto tempo:</b> a RevenueCat guarda o registro por até 6 anos. Você pode pedir que a gente apague antes. A App Store e o Google Play mantêm os próprios registros de pagamento.</p>
<h3>Contagem de primeiras aberturas e proteção dos servidores</h3>
<p>Quando você abre o app pela primeira vez, nosso servidor conta uma instalação. O país, a região e a cidade a partir do seu endereço IP aparecem só em uma notificação enviada ao celular do desenvolvedor. Eles não são gravados em banco de dados. Para não contar um aparelho duas vezes e barrar excesso de pedidos, nossos servidores guardam por no máximo 2 dias um resumo irreversível do seu endereço IP. O endereço IP em si não é gravado.</p>
<p><b>Base legal:</b> nosso legítimo interesse em proteger os servidores e saber quantas pessoas abrem o app (LGPD art. 7º, IX; GDPR art. 6(1)(f); KVKK art. 5/2-f).</p>`,
      priv_opt_h:`O que só é tratado se você usar`,
      priv_opt_b:`<p>Você não precisa usar estes recursos nem dar estas informações. Sem elas, só aquele recurso deixa de funcionar.</p>
<table>
<thead><tr><th>Recurso</th><th>O que é tratado e quem vê</th><th>Por quanto tempo</th></tr></thead>
<tbody>
<tr><td>Amigos</td><td>Sua lista de amigos (até 50 pessoas), pedidos e bloqueios. Seus amigos veem seu nome de sala e sua coruja, e seu nome no ranking se estiver visível. Se você escolheu 18 anos ou mais e escreveu um nome próprio, quem digitar exatamente esse nome pode encontrar você e enviar um pedido. Dá para desligar isso na sua página de Privacidade.</td><td>Até você remover. Pedidos sem resposta, 30 dias.</td></tr>
<tr><td>Salas e Sala de estudos</td><td>Seu nome de sala, coruja, tema, frase de status pronta e reações. Quem está na sala vê. Na Dupla de Foco, aberta nos Ajustes, aparecem o modelo do celular e um código curto no lugar do nome. Na Sala de estudos, também vê seu nome no ranking se ele estiver visível. Não há chat. Quem tem o link da sala vê quantas pessoas estão nela, a duração e o nome de sala do anfitrião. A Sala de estudos reúne pessoas de todas as idades. Algumas versões também enviam seu grupo de idade (13-17 ou 18+) na entrada. Não o mostramos a ninguém.</td><td>Até a sala ficar vazia</td></tr>
<tr><td>Cidadezinha</td><td>O nome da cidadezinha, os nomes de sala dos membros, quando entraram, o plano da semana e os minutos que somam. Os membros veem. Se o dono remove alguém, o número do aparelho dessa pessoa fica guardado para ela não entrar de novo.</td><td>Até o dono apagar a cidadezinha</td></tr>
<tr><td>Denunciar e bloquear</td><td>Seu número e o da outra pessoa, o motivo escolhido e o horário. Só nós lemos as denúncias. A outra pessoa nunca fica sabendo quem denunciou.</td><td>Denúncias de salas, 180 dias. Denúncias e bloqueios do ranking, até você sair dele.</td></tr>
<tr><td>Convidar amigos</td><td>Seu código de convite, um resumo irreversível do identificador do seu celular, qual código você digitou e quando, em que dias seus convidados estudaram, seu número de compra e, se houver, um resumo irreversível da sua conta no ranking</td><td>Até você pedir a exclusão</td></tr>
<tr><td>Sincronizar assinatura</td><td>Seu código de sincronização e um resumo da chave guardada no celular que o criou</td><td>Até você pedir a exclusão</td></tr>
<tr><td>Recuperação</td><td>O número de usuário da sua conta Apple ou Google. Os dados de login do Google podem trazer nome e e-mail. Não guardamos nenhum dos dois.</td><td>Até você apagar seu perfil</td></tr>
<tr><td>Escreva para nós</td><td>Suas mensagens, o assunto, seu idioma, plataforma, versão do app e nome no ranking. Dados de diagnóstico, se você incluir (modelo do celular, versão do sistema, espaço livre, último erro). Só nós lemos. A primeira linha de uma mensagem nova chega como notificação ao celular do desenvolvedor.</td><td>Até você apagar a conversa ou seu perfil</td></tr>
<tr><td>Ideias e Caixa de sugestões</td><td>Seus votos e sugestões de até 140 caracteres, com seu número do ranking. Só nós lemos.</td><td>12 meses. Apagados na hora se você sair do ranking.</td></tr>
<tr><td>Pergunta curta na aba Foco</td><td>Se você fizer uma pausa ou parar a primeira sessão, podemos perguntar o motivo uma única vez. A resposta tocada e, se você escrever, suas notas de até 140 caracteres cada, com idioma, plataforma e versão do app. Ela não é ligada à sua conta nem ao seu número. Só nós lemos.</td><td>12 meses</td></tr>
<tr><td>Desejos de Ano Novo</td><td>Seu desejo fica em um backup criptografado. A chave é nossa, mas a equipe não lê os desejos. A partir dos 18 anos, você pode escolher à parte compartilhar um desejo de forma anônima. Aí recebemos o texto, sua faixa de idade, seu idioma e o ano.</td><td>O backup, até você apagar o desejo ou o perfil. A cópia anônima, no máximo até 31 de dezembro de 2028.</td></tr>
<tr><td>Link da Vitrine da coruja</td><td>O que seu cartão mostra: nome, nível, medalhas, cômodo e visual. Quem tem o link pode abrir.</td><td>30 dias ou até você desligar</td></tr>
<tr><td>Busca de livros</td><td>O título que você digita e seu endereço IP vão para a Open Library. Eles não chegam ao nosso servidor.</td><td>Não guardamos</td></tr>
<tr><td>Avisos</td><td>Vêm desligados. Se você ligar, seu idioma é registrado no serviço de notificações do Google.</td><td>Até você desligar</td></tr>
</tbody>
</table>
<p><b>Base legal:</b> prestar o recurso que você pediu (LGPD art. 7º, V; GDPR art. 6(1)(b); KVKK art. 5/2-c). Para os avisos e os desejos compartilhados, usamos seu consentimento (LGPD art. 7º, I; GDPR art. 6(1)(a); KVKK art. 5/1), que você retira no mesmo lugar. Analisamos denúncias para a segurança de todos (LGPD art. 7º, IX; GDPR art. 6(1)(f); KVKK art. 5/2-f).</p>`,
      priv_share_h:`Quem recebe seus dados`,
      priv_share_b:`<p>Não vendemos nem alugamos seus dados. Para o app funcionar, usamos estes serviços:</p>
<table>
<thead><tr><th>Quem</th><th>Para quê</th></tr></thead>
<tbody>
<tr><td>Cloudflare</td><td>Nossos servidores, nossos bancos de dados e o encaminhamento dos e-mails que recebemos</td></tr>
<tr><td>Google</td><td>Firebase para medição, relatórios de erro, ajustes remotos e notificações. AdMob para anúncios. Google Play para pagamentos. Nossa caixa de e-mail.</td></tr>
<tr><td>Apple</td><td>Pagamentos da App Store, backup no iCloud, notificações e verificação do aparelho</td></tr>
<tr><td>RevenueCat</td><td>Registros de assinaturas e compras</td></tr>
<tr><td>Internet Archive</td><td>Busca de livros e capas da Open Library</td></tr>
<tr><td>Anthropic</td><td>Claude, uma ferramenta de IA que nos ajuda a analisar mensagens de suporte e relatórios de erro</td></tr>
<tr><td>GitHub</td><td>Os arquivos deste site</td></tr>
</tbody>
</table>
<p>Se um tribunal ou uma autoridade pedir informações com base na lei, entregamos o que for pedido.</p>`,
      priv_abroad_h:`Transferência para outros países`,
      priv_abroad_b:`<p>Nossos bancos de dados ficam na Europa. O backup criptografado semanal deles fica no computador do desenvolvedor, na Turquia. As empresas acima também podem tratar seus dados em servidores de outros países, entre eles a União Europeia e os Estados Unidos. O desenvolvedor trabalha da Turquia. Ou seja, se você está no Brasil, seus dados saem do país.</p>
<p>Para transferências a partir da Europa, nossos termos de tratamento de dados com <a href="https://www.cloudflare.com/cloudflare-customer-dpa/">Cloudflare</a>, <a href="https://firebase.google.com/terms/data-processing-terms">Google</a> e <a href="https://www.revenuecat.com/dpa">RevenueCat</a> incluem as cláusulas contratuais padrão da Comissão Europeia.</p>`,
      priv_kids_h:`Crianças e adolescentes`,
      priv_kids_b:`<p>O Study Sprint Timer é feito para estudantes de 13 anos ou mais. Se você tem menos de 18, leia este texto com seu pai, sua mãe ou responsável.</p>
<p>A partir da versão 1.6.9, você escolhe sua faixa de idade no Cartão Coruja. Nós não verificamos. Veja o que muda:</p>
<table>
<thead><tr><th>Idade escolhida</th><th>O que muda</th></tr></thead>
<tbody>
<tr><td>12 ou menos</td><td>Os anúncios vêm no modo infantil e sem personalização, e não há anúncios com recompensa. A Sala de estudos fica fechada. Ser encontrado pelo nome vem desligado. O Cartão Coruja, os dias de sequência, os dados do celular, o histórico de estudo e as anotações não vão para o nosso servidor.</td></tr>
<tr><td>13-15</td><td>Os anúncios não são personalizados. Ser encontrado pelo nome vem desligado.</td></tr>
<tr><td>16-17</td><td>Ser encontrado pelo nome vem desligado.</td></tr>
<tr><td>Prefiro não dizer</td><td>Os anúncios vêm no modo infantil. Ser encontrado pelo nome vem desligado.</td></tr>
</tbody>
</table>
<p data-version="next"><b>Versões depois da 1.6.9:</b> Para menores de 16 anos a medição de uso fica sempre desativada, e também não pedimos essa permissão.</p>
<p>Não há chat nas salas nem na Sala de estudos, só frases prontas e reações. A Sala de estudos chega na versão 1.6.9 e é aberta a todos. Lá você divide a sala com pessoas de todas as idades que não conhece.</p>
<p>Se você é pai, mãe ou responsável e quer ver, corrigir ou apagar os dados do seu filho ou da sua filha, escreva para <a href="mailto:privacy@studysprinttimer.com">privacy@studysprinttimer.com</a>. Com o código de suporte que aparece nos Ajustes do app, achamos o registro com facilidade.</p>`,
      priv_rights_h:`Seus direitos`,
      priv_rights_b:`<p>Você pode nos pedir para:</p>
<ul>
<li>dizer quais dados tratamos e entregar uma cópia</li>
<li>dizer para que tratamos, para quem e para qual país eles vão</li>
<li>corrigir dados errados ou incompletos</li>
<li>apagar seus dados e avisar as empresas que os receberam</li>
<li>parar ou limitar o tratamento, se você se opuser</li>
<li>considerar retirado um consentimento que você deu</li>
<li>rever um resultado contra você que veio só de um cálculo automático</li>
<li>reparar um dano causado por tratamento ilegal</li>
</ul>
<p>Esses direitos vêm do artigo 18 da LGPD no Brasil, dos artigos 15 a 22 do GDPR na Europa e do artigo 11 da KVKK na Turquia. Se a lei de onde você mora der mais direitos, eles também valem.</p>
<p><b>Como usar:</b> a cópia (Exportar meus dados) e a exclusão (Excluir meus dados do servidor) você faz sozinho em Ajustes › Dispositivos e dados › Dispositivos e sincronização. Para o resto, escreva para <a href="mailto:privacy@studysprinttimer.com">privacy@studysprinttimer.com</a> e inclua o código de suporte dos Ajustes. Respondemos de graça em até 30 dias.</p>
<p><b>Reclamação:</b> se nossa resposta não bastar, procure a autoridade de proteção de dados do país onde você mora. No Brasil é a <a href="https://www.gov.br/anpd">ANPD</a>, na Turquia a <a href="https://www.kvkk.gov.tr">Autoridade de Proteção de Dados Pessoais</a>.</p>`,
      priv_delete_h:`Excluir seus dados`,
      priv_delete_b:`<p>Para apagar seu perfil do nosso servidor, vá em Ajustes › Dispositivos e dados › Dispositivos e sincronização › Excluir meus dados do servidor. Você tem 7 dias para mudar de ideia. Nada muda no seu celular.</p>
<p>Este passo não apaga seu registro no ranking, sua lista de amigos, sua cidadezinha, seus convites nem o registro de compras na RevenueCat. A página <a href="./delete.html">Excluir seus dados</a> explica o que fazer em cada caso e o que fica.</p>
<p>O que é apagado dos nossos servidores ainda fica por até 30 dias no backup que a Cloudflare guarda para podermos restaurar o banco de dados depois de uma falha. Depois é apagado de lá também. No backup criptografado que fazemos uma vez por semana, pode ficar por mais cerca de 8 semanas e depois é apagado junto com esse backup.</p>`,
      priv_sec_h:`Segurança`,
      priv_sec_b:`<p>Os dados viajam criptografados entre seu celular e nossos servidores. Só o desenvolvedor pode acessar os registros dos servidores. Se houver um vazamento, avisamos a autoridade em até 72 horas e as pessoas afetadas sem demora.</p>`,
      priv_site_h:`Este site`,
      priv_site_b:`<p>studysprinttimer.com não usa cookies de medição nem de publicidade. O idioma e o tema que você escolhe ficam só no seu navegador. GitHub e Cloudflare tratam seu endereço IP para entregar a página.</p>`,
      priv_change_h:`Se este texto mudar`,
      priv_change_b:`<p>Quando mudamos o texto, atualizamos a data no topo. Se uma mudança fizer com que tratemos mais dados seus, avisamos no app antes de ela valer. Se incluirmos algo que precise do seu consentimento, perguntamos à parte.</p>`,
      term_hero_title:`Termos de uso`,
      term_updated:`Última atualização: 23 de dezembro de 2026`,
      term_parties_h:`Entre quem`,
      term_parties_b:`<p>Estes termos são entre você e Harun Doğdu, o desenvolvedor do app. Apple e Google não fazem parte deles. O desenvolvedor é responsável pela manutenção e pelo suporte do app.</p>
<p>Se você baixou o app na App Store, também vale o <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">contrato de licença padrão da Apple</a>. Se baixou no Google Play, você pode usar o app nos seus próprios aparelhos, para uso pessoal. Esse direito não pode ser passado nem vendido a outra pessoa.</p>`,
      term_who_h:`Quem pode usar o app`,
      term_who_b:`<p>O app é para pessoas de 13 anos ou mais. Se você tem menos de 18, peça autorização ao seu pai, à sua mãe ou ao responsável para usar e para comprar.</p>
<p>Se a lei do seu país exigir uma idade maior para algum recurso, vale essa idade. Por isso podemos fechar alguns recursos em alguns países ou para algumas idades.</p>`,
      term_service_h:`O serviço`,
      term_service_b:`<p>O timer, o histórico de sessões, os planos e a biblioteca também funcionam sem internet. Ranking, amigos, salas, Sala de estudos, Cidadezinha, convites, recuperação, Escreva para nós, busca de livros e compras precisam de internet.</p>
<p>Continuamos trabalhando no app, então podemos adicionar, mudar ou retirar recursos. Se formos retirar algo que você pagou, avisamos antes. Seu direito a reembolso e os outros direitos que a lei garante continuam valendo.</p>`,
      term_buy_h:`Assinaturas e compras`,
      term_buy_b:`<p>O Premium é vendido como assinatura. Os planos oferecidos, semanal, mensal ou anual, dependem da versão do app. O plano que você comprou continua valendo mesmo que a gente pare de vendê-lo, inclusive os planos vitalício e para duas pessoas. Remover anúncios e alguns itens da coruja são compras únicas. Você vê o preço e o período na tela antes de pagar.</p>
<ul>
<li>A cobrança vai para sua conta da App Store ou do Google Play.</li>
<li>A assinatura se renova sozinha pelo mesmo período se você não cancelar pelo menos 24 horas antes do fim.</li>
<li>Para cancelar no iPhone, vá em Ajustes › seu nome › Assinaturas. No Android, Google Play › sua foto de perfil › Pagamentos e assinaturas. Apagar o app não cancela a assinatura.</li>
<li>Depois de cancelar, o Premium continua até o fim do período pago.</li>
<li>O Premium que damos de presente ou para testar acaba quando o prazo termina. Nada é cobrado.</li>
<li>Se um preço mudar, a loja avisa antes e pede sua aprovação quando for preciso.</li>
</ul>
<p><b>Reembolso:</b> quem faz é a loja que recebeu o pagamento. Na App Store, <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>. No Google Play, seu <a href="https://play.google.com/store/account/orderhistory">histórico de pedidos</a>. Em conteúdo digital liberado na hora, o direito de arrependimento pode terminar quando você começa a usar. Seus direitos pela lei do consumidor do seu país continuam valendo.</p>`,
      term_coins_h:`Moedas, XP e itens`,
      term_coins_b:`<p>Você ganha moedas e XP estudando, em missões e em presentes. O Premium e os anúncios com recompensa que você escolhe ver também dão moedas. Não vendemos moedas por dinheiro.</p>
<p>Moedas, XP, itens, cômodos e visuais da coruja não são dinheiro. Não podem ser trocados por dinheiro, vendidos nem transferidos. Podemos mudar quanto você ganha e quanto os itens custam, mas isso nunca tira um item que já é seu. Podemos retirar moedas que vieram de trapaça ou de um erro.</p>`,
      term_invite_h:`Convidar amigos`,
      term_invite_b:`<p>Você recebe a recompensa quando seu amigo instala o app pela primeira vez, digita seu código e cumpre a condição que aparece na tela de convite. Convidar a si mesmo ou usar aparelhos falsos ou ferramentas automáticas cancela a recompensa.</p>
<p>Se suspeitarmos de abuso, podemos segurar a recompensa até terminar a análise. Podemos mudar ou encerrar a recompensa dali para a frente. A recompensa cuja condição você já cumpriu continua sendo sua.</p>`,
      term_conduct_h:`Ranking, nomes e salas`,
      term_conduct_b:`<p>Onde outras pessoas veem você, é proibido:</p>
<ul>
<li>usar nomes com ofensas, ódio, ameaças, conteúdo sexual, incentivo à violência, conteúdo ilegal ou propaganda</li>
<li>se passar por outra pessoa, por uma escola ou por um órgão oficial</li>
<li>pôr no nome telefone, endereço ou escola, seus ou de outra pessoa</li>
<li>aumentar tempo, moedas ou posição com trapaça, ou acessar nossos servidores com ferramentas automáticas</li>
<li>assediar alguém</li>
</ul>
<p>Você pode denunciar e bloquear alguém pelo app. Uma pessoa analisa as denúncias, e nossa meta é olhar em 24 horas. Se um nome quebra as regras, pedimos a troca ou o escondemos. Se acontecer de novo, podemos desligar a escolha de nome e os recursos sociais.</p>
<p>Podemos contar menos tempo no ranking quando não conseguimos conferir ou quando é longo demais para ser real. Se achar que erramos, conteste em Escreva para nós. Uma pessoa olha de novo e escreve o resultado para você.</p>`,
      term_content_h:`O que você escreve`,
      term_content_b:`<p>Os nomes, planos, sugestões e mensagens que você escreve são seus. Para o app funcionar, você nos permite guardar tudo isso e mostrar no app o que é público. Essa permissão acaba quando você apaga o conteúdo. Se fizermos algo que você sugeriu, não pagamos por isso.</p>`,
      term_ip_h:`Direitos sobre o app`,
      term_ip_b:`<p>O nome Study Sprint Timer, a coruja, os desenhos, os textos e o código são de Harun Doğdu ou de quem os licenciou para o app. O código aberto, as fontes e os sons que usamos têm suas próprias licenças.</p>
<p>Você não pode copiar e distribuir o app, vender nem tentar transformá-lo de volta em código-fonte, a não ser quando a lei permite. As imagens que o app cria para você e suas capturas de tela podem ser compartilhadas à vontade.</p>`,
      term_exams_h:`Provas e instituições`,
      term_exams_b:`<p>O Study Sprint Timer é um app independente. Ele não tem ligação com Inep, ÖSYM, o Ministério da Educação da Turquia, College Board, ETS, British Council, IDP, Cambridge ou qualquer outra entidade de provas, e nenhuma delas aprova ou patrocina o app. Nomes de provas e instituições aparecem só para mostrar para o que você estuda e podem ser marcas dos seus donos.</p>
<p>Pegamos as datas das provas nos calendários publicados pelas instituições. Uma data marcada como "estimada" ainda não foi anunciada. Para inscrição e dia da prova, veja sempre o site da instituição, por exemplo <a href="https://www.gov.br/inep">gov.br/inep</a> ou <a href="https://www.osym.gov.tr">osym.gov.tr</a>.</p>
<p>Pomodoro Technique é o nome do método de Francesco Cirillo, que não tem ligação com o app.</p>`,
      term_health_h:`Saúde`,
      term_health_b:`<p>O app é uma ferramenta de estudo. Ele não dá orientação médica nem psicológica. Se você tem um problema de saúde, fale com um médico.</p>`,
      term_liab_h:`Responsabilidade`,
      term_liab_b:`<p>Cuidamos para o app funcionar bem. Mesmo assim, não podemos prometer que ele nunca vai parar, que não terá erros ou que vai garantir um resultado na prova. Guarde uma cópia dos seus registros importantes usando a exportação.</p>
<p>Até onde a lei permite, não respondemos por danos imprevisíveis ou indiretos. Esse limite não vale para danos causados de propósito ou por culpa grave, para morte ou lesão, nem para os direitos que a lei dá a você como consumidor.</p>`,
      term_end_h:`Parar de usar`,
      term_end_b:`<p>Você pode apagar o app quando quiser e excluir seus registros dos servidores com os passos da página <a href="./delete.html">Excluir seus dados</a>.</p>
<p>Se alguém quebra estas regras de forma grave ou repetida, podemos desligar o ranking, as salas e os amigos dessa pessoa. Dizemos o motivo e ouvimos a contestação. O timer e os registros do celular continuam funcionando.</p>`,
      term_law_h:`Qual lei vale`,
      term_law_b:`<p>Vale a lei da República da Turquia. Também valem as regras obrigatórias que protegem os consumidores do país onde você mora, como o Código de Defesa do Consumidor no Brasil. Você também pode procurar a justiça do seu país quando a lei dele permitir.</p>
<p>Na Turquia, dá para recorrer a uma comissão de arbitragem do consumidor ou a um tribunal do consumidor. Se escrever para nós primeiro, resolvemos rápido a maior parte dos problemas.</p>`,
      term_change_h:`Se os termos mudarem`,
      term_change_b:`<p>Quando mudamos os termos, atualizamos a data no topo. Uma mudança que afete seus direitos ou algo que você pagou é avisada no app com pelo menos 15 dias de antecedência. Se não concordar, você pode cancelar a assinatura e parar de usar o app.</p>`,
      term_contact_h:`Contato`,
      term_contact_b:`<p>Termos e suporte: <a href="mailto:support@studysprinttimer.com">support@studysprinttimer.com</a>. Dados pessoais: <a href="mailto:privacy@studysprinttimer.com">privacy@studysprinttimer.com</a>.</p>`,
      del_hero_title:`Excluir seus dados`,
      del_updated:`Última atualização: 23 de dezembro de 2026`,
      del_app_h:`Apagar pelo app`,
      del_app_b:`<ol>
<li><b>Seu perfil no nosso servidor:</b> Ajustes › Dispositivos e dados › Dispositivos e sincronização › Excluir meus dados do servidor. Você tem 7 dias para mudar de ideia.</li>
<li><b>Ranking:</b> Progresso › Ranking › Mudar nome › Me remover do ranking.</li>
<li><b>Amigos e Cidadezinha:</b> tire seus amigos da lista na tela Juntos e toque em Sair da cidadezinha. Se a cidadezinha é sua, você pode apagá-la.</li>
<li><b>Registros no seu celular:</b> Ajustes › Dispositivos e dados e, no fim da tela, Apagar todos os dados.</li>
</ol>
<p>Antes de apagar, você pode pegar uma cópia com Exportar meus dados na mesma tela.</p>`,
      del_what_h:`O que é apagado e o que fica`,
      del_what_b:`<table>
<thead><tr><th>Registro</th><th>Como apagar</th><th>O que fica</th></tr></thead>
<tbody>
<tr><td>Perfil: moedas, XP, livros, planos, alarmes, simulados, coruja, histórico de estudo, anotações, flashcards, metas, ajustes, suas mensagens do Escreva para nós</td><td>Excluir meus dados do servidor. Apagado de vez depois de 7 dias.</td><td>Um desejo de Ano Novo compartilhado de forma anônima, no máximo até 31 de dezembro de 2028. Você pode apagá-lo na sua lista de desejos antes de apagar o perfil.</td></tr>
<tr><td>Ranking: nome, minutos, sequência, títulos, Passaporte da coruja, votos e sugestões</td><td>Me remover do ranking. Apagado na hora.</td><td>Horários de sessão com um número aleatório, o registro de uma troca de nome paga, o registro das nossas decisões sobre seu nome ou sua posição e denúncias que outras pessoas enviaram sobre você. Nada disso traz seu nome. Escreva para nós se quiser apagar isso também.</td></tr>
<tr><td>Lista de amigos e Cidadezinha</td><td>Na tela Juntos ou escrevendo para nós</td><td>Denúncias de salas e cidadezinhas, 180 dias</td></tr>
<tr><td>Registro de convites e código de sincronização da assinatura</td><td>Escrevendo para nós</td><td>Nada</td></tr>
<tr><td>Registro de compras na RevenueCat</td><td>Escrevendo para nós</td><td>A App Store e o Google Play mantêm os próprios registros de pagamento</td></tr>
<tr><td>Dados de medição e de erros no Google</td><td>Sozinhos: eventos em 2 meses, resumos por usuário em 14 meses, relatórios de erro em 90 dias</td><td>Esses registros não trazem seu nome, por isso não temos como saber quais são seus</td></tr>
</tbody>
</table>
<p>O que é apagado dos nossos servidores ainda fica por até 30 dias no backup que a Cloudflare guarda para podermos restaurar o banco de dados depois de uma falha. Depois é apagado de lá também. No backup criptografado que fazemos uma vez por semana, pode ficar por mais cerca de 8 semanas e depois é apagado junto com esse backup.</p>`,
      del_mail_h:`Apagar por e-mail`,
      del_mail_b:`<p>Se você não tem mais o app, ou para os registros marcados com "escrevendo para nós", mande um e-mail para <a href="mailto:privacy@studysprinttimer.com">privacy@studysprinttimer.com</a> com o assunto "Excluir meus dados". Inclua o código de suporte dos Ajustes para sabermos que o registro é seu. Sem o código, diga seu nome no ranking e conferimos com algumas perguntas. Apagamos em até 30 dias e avisamos você.</p>`,
      del_sub_h:`Sua assinatura`,
      del_sub_b:`<p>Apagar seus dados não cancela sua assinatura. Cancele antes nos ajustes de assinatura da App Store ou do Google Play.</p>
<p>Os detalhes estão na <a href="./privacy.html">política de privacidade</a>.</p>`
    },
    id: {
      priv_hero_title:`Kebijakan Privasi`,
      priv_updated:`Terakhir diperbarui: 29 Desember 2026`,
      priv_short_h:`Ringkasnya`,
      priv_short_b:`<ul>
<li>Kamu tidak perlu membuat akun. Kami tidak pernah meminta alamat email, nomor telepon, atau kata sandi.</li>
<li>Koin, XP, buku, rencana, dan alarmmu juga disimpan di server kami supaya bisa pindah ke ponsel baru.</li>
<li data-version="next"><b>Versi setelah 1.6.10:</b> Riwayat belajar, catatan sesi, kartu belajar, target, dan pengaturanmu juga disimpan di server kami. Catatan dan kartumu kami simpan terenkripsi dan tidak dibaca tim kami.</li>
<li data-version="old"><b>Versi 1.6.10 dan sebelumnya:</b> Catatan sesimu tetap di ponselmu.</li>
<li>Setelah sesi 10 menit pertamamu, kamu masuk papan peringkat dengan nama acak. Kamu bisa bersembunyi atau keluar kapan saja.</li>
<li>Di versi gratis, iklan ditampilkan oleh Google. Kami tidak menjual datamu kepada siapa pun.</li>
<li data-version="next"><b>Versi setelah 1.6.9:</b> Yang kamu tulis di Kartu Burung Hantu juga disimpan di server kami. Pengguna lain tidak bisa melihat salinan itu.</li>
<li data-version="next"><b>Versi setelah 1.6.9:</b> Kami mengukur cara kamu memakai aplikasi hanya jika kamu mengizinkannya. Iklan tidak dipersonalisasi.</li>
<li>Kamu bisa mengambil salinan data di server kami dan menghapusnya dari aplikasi.</li>
</ul>`,
      priv_who_h:`Siapa yang bertanggung jawab`,
      priv_who_b:`<p>Study Sprint Timer dibuat dan dikelola oleh Harun Doğdu, pengembang perorangan di Turki. Dialah pengendali data. Tidak ada perusahaan di balik aplikasi ini.</p>
<p>Untuk setiap pertanyaan atau permintaan soal privasi: <a href="mailto:privacy@studysprinttimer.com">privacy@studysprinttimer.com</a></p>
<p>Kebijakan ini berlaku untuk aplikasi di iPhone, iPad, Apple Watch, dan Android, untuk server yang dihubunginya, dan untuk situs ini.</p>`,
      priv_device_h:`Yang tetap di ponselmu`,
      priv_device_b:`<p>Riwayat sesi, catatan sesi, target, statistik, dan pengaturanmu ada di ponselmu.</p>
<p data-version="next"><b>Versi setelah 1.6.10:</b> Salinannya juga disimpan di server kami, rinciannya ada di bawah. Pilihanmu di Pola belajar hanya ada di ponselmu.</p>
<p>Mulai versi 1.6.9, Kartu Burung Hantu yang kamu isi disimpan di ponselmu. Di versi berikutnya, salinannya juga dikirim ke server kami, seperti dijelaskan di bawah.</p>
<p>Cadangan data di ponselmu masuk ke akunmu sendiri: iCloud di iPhone dan iPad, akun Google di Android jika pencadangan aktif. Riwayat sesimu termasuk di dalamnya. Kami tidak bisa melihat cadangan itu. Kamu bisa mematikannya di pengaturan ponsel.</p>
<h3>Izin di ponsel</h3>
<ul>
<li><b>Apple Kesehatan:</b> jika kamu menyalakannya, kami mencatat lama setiap sesi yang selesai sebagai menit kesadaran penuh. Kami tidak membaca data kesehatan.</li>
<li><b>Kalender:</b> jika kamu menyalakannya, kami mencatat sesi yang selesai di kalender terpisah bernama "Study Sprint". Kami tidak membaca acaramu yang lain.</li>
<li><b>Perisai fokus:</b> aplikasi yang kamu blokir tetap di ponselmu. Kami tidak bisa melihat aplikasi mana saja.</li>
<li><b>Foto:</b> kami hanya menambahkan kartu yang kamu simpan. Kami tidak bisa melihat fotomu.</li>
<li>Kami tidak meminta kamera, mikrofon, kontak, atau lokasi.</li>
</ul>`,
      priv_auto_h:`Yang diproses aplikasi dengan sendirinya`,
      priv_auto_b:`<p>Ini berjalan saat kamu terhubung ke internet, tanpa kamu melakukan apa pun. Kami mengumpulkan datamu lewat aplikasi secara otomatis. Baris "Dasar hukum" menunjukkan alasan hukum yang kami pakai.</p>
<h3>Sinkronisasi profil</h3>
<p>Aplikasi membuat dua nomor acak di ponselmu, satu untuk profil dan satu untuk perangkat. Bersama nomor itu, data berikut dikirim ke server kami:</p>
<ul>
<li>platform, versi aplikasi, dan kapan kamu pertama dan terakhir memakai aplikasi</li>
<li>koin dan XP yang kamu dapat dan pakai</li>
<li data-version="next"><b>Versi setelah 1.6.9:</b> hari belajarmu, rentetanmu, pembeku rentetan, dan totalmu (menit, sesi, hari terbaik), serta apakah hari yang terlewat diisi olehmu atau oleh kami. Kami melihatnya saat kamu menulis kepada kami tentang rentetanmu. Semua ini tidak dikirim jika kamu memilih 12 tahun ke bawah di Kartu Burung Hantu</li>
<li data-version="next"><b>Versi setelah 1.6.9:</b> model ponselmu, versi sistem, dan bahasa yang kamu pakai di aplikasi. Kami melihatnya saat kamu menulis kepada kami dan saat kami mencari penyebab kesalahan. Semua ini tidak dikirim jika kamu memilih 12 tahun ke bawah di Kartu Burung Hantu</li>
<li data-version="next"><b>Versi setelah 1.6.9:</b> yang kamu tulis di Kartu Burung Hantu: nama, rentang usia, jenis kelamin, negara, ujian yang kamu siapkan, dan targetmu. Nomor kartu dan hari kamu bergabung ikut dikirim. Kami melihatnya untuk tahu siapa yang memakai aplikasi dan dengan siapa kami berbicara saat kamu menulis kepada kami. Pengguna lain tidak bisa melihat salinan ini. Untuk usia dan jenis kelamin, kamu bisa memilih untuk tidak menjawab. Semua ini tidak dikirim jika kamu memilih 12 tahun ke bawah di kartu</li>
<li data-version="next"><b>Versi setelah 1.6.10:</b> riwayat belajar, catatan sesi, ujian, kartu belajar, target, dan pengaturan aplikasimu. Semuanya kembali saat kamu ganti ponsel dan menautkan profilmu. Catatan dan kartumu kami simpan terenkripsi dan tidak dibaca tim kami. Salinan ini tidak dikirim jika kamu memilih 12 tahun ke bawah di Kartu Burung Hantu</li>
<li>buku, rencana harian, alarm beserta namanya, kategori, tanggal ujian, dan hasil tryout</li>
<li>barang, ruangan, dan tampilan burung hantumu, julukan yang kamu berikan kepada teman, serta kode undangan dan kode langgananmu jika ada</li>
<li>kunci notifikasi, bahasa, dan zona waktu, jika kamu mengizinkan notifikasi</li>
</ul>
<p data-version="old"><b>Versi 1.6.10 dan sebelumnya:</b> Isi catatan sesi dan riwayat sesi lengkapmu tidak dikirim.</p>
<p><b>Untuk apa:</b> supaya kemajuanmu bisa pindah ke ponsel baru, dan hadiah serta balasan kami sampai kepadamu.<br><b>Dasar hukum:</b> menyediakan layanan yang kamu pakai (GDPR Pasal 6(1)(b), KVKK Turki Pasal 5/2-c). Untuk salinan Kartu Burung Hantu, kepentingan sah kami untuk tahu siapa yang memakai aplikasi dan membantu mereka (GDPR Pasal 6(1)(f), KVKK Pasal 5/2-f). Kamu bisa menolak dengan menulis kepada kami.<br><b>Berapa lama:</b> sampai kamu menghapusnya. Versi lama dari data yang kamu ubah atau hapus tetap kami simpan selama 30 hari.</p>
<h3>Papan peringkat</h3>
<p>Setelah menyelesaikan sesi 10 menit pertama, kamu masuk papan peringkat dengan nama acak. Kamu bisa menggantinya dan tidak perlu memakai nama asli. Server menyimpan nomor pengguna acak, nomor profil, nama, platform, kapan kamu bergabung dan terakhir aktif, menit fokus mingguan, bulanan, dan total, rentetan, level, liga ujian, gelar, Paspor Burung Hantu (level, ruangan, dan pakaian burung hantumu serta pencapaian yang kamu pilih), bendera negara jika kamu memilihnya, serta jam mulai dan selesai sesimu yang kami pakai untuk memeriksa menitnya.</p>
<p>Siapa pun yang membuka papan peringkat bisa melihat nama, menit, rentetan, level, gelar, bendera, dan Paspor Burung Hantumu. Tiga teratas setiap minggu dan setiap bulan tetap ada di Daftar kehormatan dengan nama dan menitnya. Jam sesimu tidak bisa dilihat siapa pun. Untuk bersembunyi, matikan Tampil di papan peringkat di halaman akunmu. Untuk menyembunyikan paspornya saja, pilih Etalase Burung Hantu › Siapa yang bisa melihat profilmu › Tidak ada. Untuk keluar, buka Peringkat › Ganti nama › Keluarkan aku dari papan peringkat.</p>
<p>Supaya sulit berbuat curang, Apple atau Google memberi kami tanda bahwa aplikasi berjalan di perangkat sungguhan (App Attest, Play Integrity). Kami juga memeriksa minggu yang terlihat tidak biasa. Kami menyimpan minggunya, menit yang dihitung, alasannya, dan keputusan kami dengan nomor penggunamu, dan keputusannya dibuat oleh manusia. Selama pemeriksaan, orang lain tidak melihatmu di papan peringkat. Jika dalam 14 hari tidak ada keputusan, kamu muncul lagi secara otomatis. Kamu bisa mengajukan keberatan lewat Tulis ke kami.</p>
<p><b>Untuk apa:</b> peringkat, liga, dan mencegah kecurangan.<br><b>Dasar hukum:</b> kepentingan sah kami untuk menjaga papan peringkat tetap adil (GDPR Pasal 6(1)(f), KVKK Pasal 5/2-f). Kamu bisa menolak kapan saja dengan bersembunyi atau keluar.<br><b>Berapa lama:</b> sampai kamu keluar. Setelah 45 hari tanpa aktivitas kamu tidak lagi muncul di daftar, tetapi catatannya tetap ada. Jika kamu kembali ke nama acak, nama yang kamu tulis tetap disimpan untukmu. Apa yang tersisa setelah itu ada di halaman <a href="./delete.html">Hapus datamu</a>.</p>
<h3>Pengukuran pemakaian dan laporan kesalahan</h3>
<p>Dengan Google Firebase kami melihat bagaimana aplikasi dipakai dan di mana aplikasi bermasalah. Yang dikirim ke Google: nomor pemasangan acak untuk ponselmu, layar yang kamu buka, lama sesi yang selesai, rentetan, total menit, ujian dan tujuan belajar yang kamu pilih, apakah kamu punya Premium, bahasa, rentang usia jika kamu memilihnya, model ponsel, versi sistem, perkiraan lokasi dari alamat IP, dan laporan kesalahan. Nama, catatan, judul buku, dan pesanmu tidak dikirim.</p>
<p data-version="next"><b>Versi setelah 1.6.9:</b> Pada awalnya pengukuran mati. Setelah beberapa sesi kami bertanya satu kali, dan pengukuran hanya dimulai jika kamu mengizinkannya. Izin itu bisa dicabut kapan saja di Pengaturan › Tentang › Pengukuran pemakaian, dan pengukuran langsung berhenti. Catatan sebelumnya dihapus setelah jangka waktu di bawah ini berakhir. Untuk usia di bawah 16 tahun, pengukuran selalu mati. Jika kamu belum menyebutkan usiamu, kami tidak bertanya.</p>
<p data-version="old"><b>Versi 1.6.9 dan sebelumnya:</b> Tidak ada pertanyaan atau tombol terpisah. Di Wilayah Ekonomi Eropa, Inggris Raya, dan Swiss, pengukuran dimulai setelah kamu menjawab jendela Google saat pertama membuka aplikasi. Di negara lain, pengukuran dimulai bersama aplikasi. Pengukuran mati saat kamu pindah ke versi berikutnya.</p>
<p><b>Untuk apa:</b> melihat layar mana yang membantu dan di mana aplikasi berhenti mendadak.<br><b>Dasar hukum:</b> persetujuanmu (GDPR Pasal 6(1)(a), KVKK Pasal 5/1)<span data-version="old">. Di versi 1.6.9 dan sebelumnya, kepentingan sah kami untuk menjaga aplikasi tetap berjalan dan memperbaikinya (GDPR Pasal 6(1)(f), KVKK Pasal 5/2-f)</span>.<br><b>Berapa lama:</b> catatan pemakaian 2 bulan, ringkasan per pengguna 14 bulan sejak pemakaian terakhir, laporan kesalahan 90 hari, pengukuran kecepatan paling lama 60 hari.</p>
<p>Walau pengukuran mati, aplikasi tetap menerima beberapa pengaturan dari Google (Firebase Remote Config). Dengan begitu kami bisa mematikan fitur yang rusak dari jauh. Untuk itu alamat IP, nomor pemasangan acak, bahasa, negara, zona waktu, versi aplikasi, dan sistem ponselmu dikirim. Dasar hukumnya adalah kepentingan sah kami untuk menjaga aplikasi tetap berjalan (GDPR Pasal 6(1)(f), KVKK Pasal 5/2-f). Nomor itu berubah jika kamu memasang ulang aplikasi. Nomor yang tidak dipakai selama 270 hari dihapus oleh Google.</p>
<h3>Iklan</h3>
<p>Di versi gratis, iklan ditampilkan oleh Google AdMob. Untuk itu Google memproses alamat IP, perkiraan lokasi dari alamat itu, model ponsel, saat kamu membuka aplikasi, apa yang kamu lakukan pada iklan, catatan teknis seperti waktu mulai aplikasi dan aplikasi yang tiba-tiba berhenti, dan ID iklanmu jika ponsel mengizinkannya. Dengan Premium, atau jika kamu sudah menghapus iklan, tidak ada iklan yang diminta.</p>
<ul>
<li data-version="next"><b>Versi setelah 1.6.9:</b> Tidak ada yang mendapat iklan yang dipersonalisasi. Google memilih iklan menurut isi aplikasi dan perkiraan lokasimu, bukan menurut apa yang kamu lakukan sebelumnya. Google masih bisa memakai ID iklanmu supaya iklan yang sama tidak terlalu sering muncul dan untuk hitungan umum.</li>
<li data-version="old"><b>Versi 1.6.9 dan sebelumnya:</b> Di Wilayah Ekonomi Eropa, Inggris Raya, dan Swiss, kamu memilih di jendela Google apakah iklan dipersonalisasi. Di negara lain, iklan bisa dipersonalisasi. Jika di Kartu Burung Hantu kamu memilih 15 tahun ke bawah, memilih tidak menyebutkan usia, atau sedang bersiap untuk ujian LGS di Turki, kamu tidak mendapat iklan yang dipersonalisasi.</li>
<li>Di Wilayah Ekonomi Eropa, Inggris Raya, dan Swiss, Google meminta izinmu untuk iklan saat pertama membuka aplikasi. Kamu bisa mengubah jawabanmu di Pengaturan › Tentang › Persetujuan iklan.</li>
<li>Di iPhone, Google tidak bisa melihat ID iklanmu jika kamu tidak mengizinkan pelacakan. Izin itu bisa dicabut di Pengaturan › Privasi &amp; Keamanan › Pelacakan. Di Android, kamu bisa menghapus ID itu di bagian Iklan pada setelan Google di ponselmu.</li>
<li>Jika di Kartu Burung Hantu kamu memilih 15 tahun ke bawah, memilih tidak menyebutkan usia, atau sedang bersiap untuk ujian LGS di Turki, kamu hanya mendapat iklan yang cocok untuk semua usia.</li>
</ul>
<p><b>Untuk apa:</b> supaya aplikasi bisa gratis.<br><b>Dasar hukum:</b> persetujuan yang kamu berikan di jendela itu (GDPR Pasal 6(1)(a), KVKK Pasal 5/1). Di tempat jendela itu tidak muncul, kepentingan sah kami untuk menyediakan aplikasi secara gratis (KVKK Pasal 5/2-f).<br><b>Berapa lama:</b> Google menyimpan data iklan <a href="https://policies.google.com/technologies/ads?hl=id">menurut aturannya sendiri</a>. Kami tidak menyimpannya.</p>
<h3>Pembelian</h3>
<p>Pembayaran diterima oleh App Store atau Google Play. Kami tidak pernah melihat kartumu. RevenueCat mencatat untuk kami apa yang kamu beli dan apakah langgananmu aktif. Yang diterimanya adalah nomor papan peringkatmu yang acak, bukan namamu. Saat ada pembelian baru, ponsel pengembang menerima notifikasi berisi nama papan peringkatmu, negara, produk, harga, dan total menit fokus.</p>
<p><b>Untuk apa:</b> membuka yang kamu beli, pengembalian dana, dan dukungan.<br><b>Dasar hukum:</b> perjanjian di antara kita (GDPR Pasal 6(1)(b), KVKK Pasal 5/2-c).<br><b>Berapa lama:</b> RevenueCat menyimpan catatannya hingga 6 tahun. Kamu bisa meminta kami menghapusnya lebih cepat. App Store dan Google Play menyimpan catatan pembayarannya sendiri.</p>
<h3>Penghitungan pembukaan pertama dan perlindungan server</h3>
<p>Saat kamu membuka aplikasi untuk pertama kali, server kami menghitung satu pemasangan. Negara, wilayah, dan kota dari alamat IP hanya muncul di notifikasi ke ponsel pengembang dan tidak disimpan di basis data. Supaya satu perangkat tidak dihitung dua kali dan permintaan berlebihan bisa dihentikan, server kami menyimpan sidik alamat IP yang tidak bisa dikembalikan paling lama 2 hari. Alamat IP itu sendiri tidak kami simpan.</p>
<p><b>Dasar hukum:</b> kepentingan sah kami untuk melindungi server dan mengetahui berapa orang yang membuka aplikasi (GDPR Pasal 6(1)(f), KVKK Pasal 5/2-f).</p>`,
      priv_opt_h:`Yang diproses hanya jika kamu memakainya`,
      priv_opt_b:`<p>Kamu tidak wajib memakai fitur ini atau memberikan informasinya. Tanpa itu, hanya fitur tersebut yang tidak berfungsi.</p>
<table>
<thead><tr><th>Fitur</th><th>Apa yang diproses dan siapa yang melihat</th><th>Berapa lama</th></tr></thead>
<tbody>
<tr><td>Teman</td><td>Daftar teman (paling banyak 50 orang), permintaan, dan blokir. Temanmu melihat nama ruangan dan burung hantumu, juga nama papan peringkatmu jika terlihat. Jika kamu memilih 18 tahun ke atas dan menulis namamu sendiri, orang yang mengetik nama itu persis sama bisa menemukanmu dan mengirim permintaan. Kamu bisa mematikannya di halaman Privasi.</td><td>Sampai kamu menghapusnya. Permintaan tanpa jawaban 30 hari.</td></tr>
<tr><td>Ruangan dan Ruang belajar</td><td>Nama ruangan, burung hantu, topik, kalimat status siap pakai, dan reaksimu. Orang di dalam ruangan melihatnya. Di Duo Fokus, yang dibuka dari Pengaturan, yang terlihat adalah model ponsel dan kode pendek, bukan nama. Di Ruang belajar mereka juga melihat nama papan peringkatmu jika terlihat. Tidak ada obrolan. Siapa pun yang punya tautan ruangan bisa melihat jumlah orang, lamanya, dan nama tuan rumah. Ruang belajar diisi orang dari segala usia. Beberapa versi juga mengirim kelompok usiamu (13-17 atau 18+) saat kamu masuk. Kami tidak menampilkannya kepada siapa pun.</td><td>Sampai ruangan kosong</td></tr>
<tr><td>Kota kecil</td><td>Nama kota, nama ruangan para anggota, kapan mereka bergabung, rencana mingguan, dan menit yang mereka sumbangkan. Para anggota melihatnya. Jika pemilik mengeluarkan seseorang, nomor perangkat orang itu disimpan supaya tidak bisa masuk lagi.</td><td>Sampai pemiliknya menghapus kota</td></tr>
<tr><td>Melaporkan dan memblokir</td><td>Nomormu dan nomor orang itu, alasan yang dipilih, dan waktunya. Hanya kami yang membaca laporan. Orang itu tidak pernah tahu siapa yang melaporkannya.</td><td>Laporan ruangan 180 hari. Laporan dan blokir di papan peringkat, sampai kamu keluar dari papan peringkat.</td></tr>
<tr><td>Undang teman</td><td>Kode undanganmu, sidik ID ponsel yang tidak bisa dikembalikan, kode siapa yang kamu masukkan dan kapan, hari-hari orang yang kamu undang belajar, nomor pembelianmu, dan jika ada, sidik akun papan peringkatmu yang tidak bisa dikembalikan</td><td>Sampai kamu meminta penghapusan</td></tr>
<tr><td>Sinkronkan langganan</td><td>Kode sinkronisasi dan sidik kunci di ponsel yang membuatnya</td><td>Sampai kamu meminta penghapusan</td></tr>
<tr><td>Pemulihan</td><td>Nomor pengguna akun Apple atau Google milikmu. Data masuk dari Google bisa memuat nama dan email. Kami tidak menyimpan keduanya.</td><td>Sampai kamu menghapus profil</td></tr>
<tr><td>Tulis ke kami</td><td>Pesanmu, topiknya, bahasa, platform, versi aplikasi, dan nama papan peringkatmu. Data diagnosis jika kamu menambahkannya (model ponsel, versi sistem, ruang kosong, kesalahan terakhir). Hanya kami yang membacanya. Baris pertama pesan baru muncul sebagai notifikasi di ponsel pengembang.</td><td>Sampai kamu menghapus percakapan atau profil</td></tr>
<tr><td>Ide dan Kotak usulan</td><td>Suaramu dan usulan hingga 140 karakter, bersama nomor papan peringkatmu. Hanya kami yang membacanya.</td><td>12 bulan. Langsung dihapus jika kamu keluar dari papan peringkat.</td></tr>
<tr><td>Pertanyaan singkat di tab Fokus</td><td>Jika kamu lama berhenti atau menghentikan sesi pertamamu, kami mungkin menanyakan alasannya satu kali. Jawaban yang kamu ketuk dan, jika kamu menulisnya, catatanmu masing-masing hingga 140 karakter, dengan bahasa, platform, dan versi aplikasi. Tidak dikaitkan dengan akun atau nomormu. Hanya kami yang membacanya.</td><td>12 bulan</td></tr>
<tr><td>Harapan Tahun Baru</td><td>Harapanmu dicadangkan dalam bentuk terenkripsi. Kuncinya ada pada kami, tetapi tim tidak membaca harapan. Jika kamu berusia 18 tahun ke atas, kamu bisa memilih secara terpisah untuk membagikan harapan tanpa nama. Yang kami terima adalah teksnya, rentang usia, bahasa, dan tahunnya.</td><td>Cadangan, sampai kamu menghapus harapan atau profil. Salinan tanpa nama, paling lama sampai 31 Desember 2028.</td></tr>
<tr><td>Tautan Etalase Burung Hantu</td><td>Yang tampak di kartumu: nama, level, lencana, ruangan, dan tampilan. Siapa pun yang punya tautannya bisa membukanya.</td><td>30 hari atau sampai kamu mematikannya</td></tr>
<tr><td>Pencarian buku</td><td>Judul yang kamu ketik dan alamat IP dikirim ke Open Library. Data itu tidak masuk ke server kami.</td><td>Tidak kami simpan</td></tr>
<tr><td>Notifikasi pengumuman</td><td>Awalnya mati. Jika kamu menyalakannya, bahasamu dicatat di layanan notifikasi Google.</td><td>Sampai kamu mematikannya</td></tr>
</tbody>
</table>
<p><b>Dasar hukum:</b> menyediakan fitur yang kamu minta (GDPR Pasal 6(1)(b), KVKK Pasal 5/2-c). Untuk notifikasi pengumuman dan harapan yang dibagikan, kami memakai persetujuanmu (GDPR Pasal 6(1)(a), KVKK Pasal 5/1), yang bisa kamu tarik di tempat yang sama. Laporan kami periksa demi keamanan semua orang (GDPR Pasal 6(1)(f), KVKK Pasal 5/2-f).</p>`,
      priv_share_h:`Siapa yang menerima datamu`,
      priv_share_b:`<p>Kami tidak menjual atau menyewakan datamu. Untuk menjalankan aplikasi, kami memakai layanan ini:</p>
<table>
<thead><tr><th>Siapa</th><th>Untuk apa</th></tr></thead>
<tbody>
<tr><td>Cloudflare</td><td>Server kami, basis data kami, dan penerusan email masuk</td></tr>
<tr><td>Google</td><td>Firebase untuk pengukuran, laporan kesalahan, pengaturan jarak jauh, dan notifikasi. AdMob untuk iklan. Google Play untuk pembayaran. Kotak email kami.</td></tr>
<tr><td>Apple</td><td>Pembayaran App Store, cadangan iCloud, notifikasi, dan pemeriksaan perangkat</td></tr>
<tr><td>RevenueCat</td><td>Catatan langganan dan pembelian</td></tr>
<tr><td>Internet Archive</td><td>Pencarian buku dan sampul dari Open Library</td></tr>
<tr><td>Anthropic</td><td>Claude, alat AI yang membantu kami meninjau pesan dukungan dan laporan kesalahan</td></tr>
<tr><td>GitHub</td><td>File situs ini</td></tr>
</tbody>
</table>
<p>Jika pengadilan atau pihak berwenang meminta informasi berdasarkan hukum, kami memberikan apa yang diminta.</p>`,
      priv_abroad_h:`Pengiriman ke negara lain`,
      priv_abroad_b:`<p>Basis data kami ada di Eropa. Cadangan terenkripsi mingguannya disimpan di komputer pengembang di Turki. Perusahaan di atas juga bisa memproses datamu di server mereka di negara lain, termasuk Uni Eropa dan Amerika Serikat. Pengembang bekerja dari Turki.</p>
<p>Untuk pengiriman dari Eropa, ketentuan pemrosesan data kami dengan <a href="https://www.cloudflare.com/cloudflare-customer-dpa/">Cloudflare</a>, <a href="https://firebase.google.com/terms/data-processing-terms">Google</a>, dan <a href="https://www.revenuecat.com/dpa">RevenueCat</a> memuat klausul kontrak standar Komisi Eropa.</p>`,
      priv_kids_h:`Anak dan remaja`,
      priv_kids_b:`<p>Study Sprint Timer dibuat untuk pelajar berusia 13 tahun ke atas. Jika usiamu di bawah 18 tahun, baca teks ini bersama orang tua atau wali.</p>
<p>Mulai versi 1.6.9 kamu memilih rentang usia di Kartu Burung Hantu. Kami tidak memeriksanya. Inilah yang berubah menurut pilihanmu:</p>
<table>
<thead><tr><th>Usia yang dipilih</th><th>Yang berubah</th></tr></thead>
<tbody>
<tr><td>12 atau kurang</td><td>Iklan memakai mode anak dan tidak dipersonalisasi, dan tidak ada iklan berhadiah. Ruang belajar ditutup. Ditemukan lewat nama awalnya mati. Kartu Burung Hantu, hari rentetan, info ponsel, riwayat belajar, dan catatan tidak dikirim ke server kami.</td></tr>
<tr><td>13-15</td><td>Iklan tidak dipersonalisasi. Ditemukan lewat nama awalnya mati.</td></tr>
<tr><td>16-17</td><td>Ditemukan lewat nama awalnya mati.</td></tr>
<tr><td>Tidak ingin menyebutkan</td><td>Iklan memakai mode anak. Ditemukan lewat nama awalnya mati.</td></tr>
</tbody>
</table>
<p data-version="next"><b>Versi setelah 1.6.9:</b> Untuk usia di bawah 16 tahun, pengukuran pemakaian selalu mati, dan kami juga tidak meminta izinnya.</p>
<p>Tidak ada obrolan di ruangan dan Ruang belajar, hanya kalimat siap pakai dan reaksi. Ruang belajar hadir di versi 1.6.9 dan terbuka untuk semua. Di sana kamu duduk satu ruangan dengan orang dari segala usia yang tidak kamu kenal.</p>
<p>Jika kamu orang tua atau wali dan ingin melihat, memperbaiki, atau menghapus data anakmu, tulis ke <a href="mailto:privacy@studysprinttimer.com">privacy@studysprinttimer.com</a>. Dengan kode dukungan di Pengaturan aplikasi, kami bisa menemukan datanya dengan mudah.</p>`,
      priv_rights_h:`Hakmu`,
      priv_rights_b:`<p>Kamu bisa meminta kami untuk:</p>
<ul>
<li>memberi tahu data apa yang kami proses dan memberikan salinannya</li>
<li>memberi tahu untuk apa data diproses, serta kepada siapa dan ke negara mana data dikirim</li>
<li>memperbaiki data yang salah atau tidak lengkap</li>
<li>menghapus datamu dan memberi tahu perusahaan yang menerimanya</li>
<li>menghentikan atau membatasi pemrosesan jika kamu menolak</li>
<li>menarik kembali persetujuan yang pernah kamu berikan</li>
<li>meninjau ulang hasil yang merugikanmu dan hanya berasal dari perhitungan otomatis</li>
<li>mengganti kerugian akibat pemrosesan yang melanggar hukum</li>
</ul>
<p>Hak ini berasal dari Pasal 15 sampai 22 GDPR di Eropa dan Pasal 11 KVKK di Turki. Jika hukum di tempat tinggalmu memberi hak lebih, misalnya Undang-Undang Pelindungan Data Pribadi di Indonesia, hak itu juga berlaku.</p>
<p><b>Caranya:</b> salinan (Ekspor data saya) dan penghapusan (Hapus data saya di server) bisa kamu lakukan sendiri di Pengaturan › Perangkat dan data › Perangkat dan sinkronisasi. Untuk yang lain, tulis ke <a href="mailto:privacy@studysprinttimer.com">privacy@studysprinttimer.com</a> dan sertakan kode dukungan dari Pengaturan. Kami menjawab gratis paling lama dalam 30 hari.</p>
<p><b>Pengaduan:</b> jika jawaban kami belum cukup, kamu bisa menghubungi lembaga pelindungan data di negara tempat tinggalmu. Di Inggris Raya lembaganya <a href="https://ico.org.uk">ICO</a>, di Turki <a href="https://www.kvkk.gov.tr">Otoritas Pelindungan Data Pribadi</a>.</p>`,
      priv_delete_h:`Menghapus datamu`,
      priv_delete_b:`<p>Untuk menghapus profilmu dari server kami, buka Pengaturan › Perangkat dan data › Perangkat dan sinkronisasi › Hapus data saya di server. Kamu punya 7 hari untuk berubah pikiran. Data di ponselmu tidak disentuh.</p>
<p>Langkah ini tidak menghapus catatan papan peringkat, daftar teman, kota kecil, catatan undangan, dan catatan pembelianmu di RevenueCat. Halaman <a href="./delete.html">Hapus datamu</a> menjelaskan caranya satu per satu dan apa yang tersisa.</p>
<p>Data yang dihapus dari server kami masih tersimpan hingga 30 hari lagi di cadangan yang disimpan Cloudflare agar kami bisa memulihkan basis data setelah gangguan. Setelah itu data tersebut dihapus juga dari sana. Di cadangan terenkripsi yang kami buat seminggu sekali, data itu bisa tersimpan sekitar 8 minggu lagi, lalu dihapus bersama cadangan tersebut.</p>`,
      priv_sec_h:`Keamanan`,
      priv_sec_b:`<p>Data berjalan lewat koneksi terenkripsi antara ponselmu dan server kami. Hanya pengembang yang bisa membuka catatan di server. Jika terjadi kebocoran, kami memberi tahu pihak berwenang dalam 72 jam dan memberi tahu pengguna yang terdampak tanpa menunda.</p>`,
      priv_site_h:`Situs ini`,
      priv_site_b:`<p>studysprinttimer.com tidak memakai cookie pengukuran atau iklan. Bahasa dan tema pilihanmu hanya disimpan di browsermu. GitHub dan Cloudflare memproses alamat IP untuk mengirim halaman ini kepadamu.</p>`,
      priv_change_h:`Jika teks ini berubah`,
      priv_change_b:`<p>Saat mengubah teks, kami memperbarui tanggal di atas. Jika suatu perubahan membuat kami memproses lebih banyak datamu, kami mengumumkannya di aplikasi sebelum berlaku. Jika kami menambah sesuatu yang memerlukan persetujuanmu, kami bertanya secara terpisah.</p>`,
      term_hero_title:`Ketentuan Penggunaan`,
      term_updated:`Terakhir diperbarui: 23 Desember 2026`,
      term_parties_h:`Antara siapa`,
      term_parties_b:`<p>Ketentuan ini berlaku antara kamu dan Harun Doğdu, pengembang aplikasi. Apple dan Google bukan pihak di dalamnya. Perawatan dan dukungan aplikasi menjadi tanggung jawab pengembang.</p>
<p>Jika kamu mengunduh aplikasi dari App Store, <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">perjanjian lisensi standar Apple</a> juga berlaku. Jika dari Google Play, kamu boleh memakai aplikasi di perangkatmu sendiri untuk keperluan pribadi. Hak itu tidak bisa dipindahkan atau dijual kepada orang lain.</p>`,
      term_who_h:`Siapa yang boleh memakai`,
      term_who_b:`<p>Aplikasi ini untuk orang berusia 13 tahun ke atas. Jika usiamu di bawah 18 tahun, minta izin orang tua atau wali untuk memakainya dan untuk membeli.</p>
<p>Jika hukum di negaramu menetapkan usia lebih tinggi untuk suatu fitur, usia itulah yang berlaku. Karena itu kami bisa menutup beberapa fitur di beberapa negara atau untuk beberapa usia.</p>`,
      term_service_h:`Layanan`,
      term_service_b:`<p>Timer, riwayat sesi, rencana, dan perpustakaan juga berjalan tanpa internet. Papan peringkat, teman, ruangan, Ruang belajar, Kota kecil, undangan, pemulihan, Tulis ke kami, pencarian buku, dan pembelian memerlukan internet.</p>
<p>Kami terus mengembangkan aplikasi, jadi kami bisa menambah, mengubah, atau menghapus fitur. Jika kami akan menghapus sesuatu yang sudah kamu bayar, kami memberi tahu lebih dulu. Hak atas pengembalian dana dan hak lain menurut hukum tetap berlaku.</p>`,
      term_buy_h:`Langganan dan pembelian`,
      term_buy_b:`<p>Premium dijual sebagai langganan. Paket yang ditawarkan, mingguan, bulanan, atau tahunan, bergantung pada versi aplikasimu. Paket yang sudah kamu beli tetap berlaku meski tidak kami jual lagi, termasuk paket seumur hidup dan untuk dua orang. Penghapusan iklan dan beberapa barang burung hantu adalah pembelian sekali bayar. Harga dan jangka waktunya terlihat di layar sebelum kamu membayar.</p>
<ul>
<li>Pembayaran ditagihkan ke akun App Store atau Google Play milikmu.</li>
<li>Langganan diperpanjang otomatis untuk jangka waktu yang sama jika tidak kamu batalkan paling lambat 24 jam sebelum masa berakhir.</li>
<li>Untuk membatalkan di iPhone, buka Pengaturan › namamu › Langganan. Di Android, buka Google Play › foto profilmu › Pembayaran dan langganan. Menghapus aplikasi tidak membatalkan langganan.</li>
<li>Setelah dibatalkan, Premium tetap aktif sampai akhir masa yang sudah dibayar.</li>
<li>Premium yang kami berikan sebagai hadiah atau uji coba berakhir saat waktunya habis. Kamu tidak ditagih.</li>
<li>Jika harga berubah, toko memberi tahu lebih dulu dan meminta persetujuanmu bila diperlukan.</li>
</ul>
<p><b>Pengembalian dana:</b> dilakukan oleh toko yang menerima pembayaran. Untuk App Store, <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>. Untuk Google Play, <a href="https://play.google.com/store/account/orderhistory">riwayat pesananmu</a>. Untuk konten digital yang langsung terbuka, hak membatalkan pembelian bisa berakhir saat kamu mulai memakainya. Hakmu menurut hukum perlindungan konsumen di negaramu tetap berlaku.</p>`,
      term_coins_h:`Koin, XP, dan barang`,
      term_coins_b:`<p>Kamu mendapat koin dan XP dengan belajar, dari misi, dan dari hadiah. Premium dan iklan berhadiah yang kamu pilih untuk ditonton juga memberi koin. Kami tidak menjual koin dengan uang.</p>
<p>Koin, XP, barang, ruangan, dan tampilan burung hantu bukan uang. Semua itu tidak bisa diuangkan, dijual, atau dipindahkan. Kami bisa mengubah jumlah yang kamu dapat dan harga barang, tetapi itu tidak pernah mengambil barang yang sudah kamu miliki. Koin dari kecurangan atau kesalahan sistem bisa kami tarik.</p>`,
      term_invite_h:`Mengundang teman`,
      term_invite_b:`<p>Kamu mendapat hadiah undangan saat temanmu memasang aplikasi untuk pertama kali, memasukkan kodemu, dan memenuhi syarat yang tertulis di layar undangan. Mengundang diri sendiri atau memakai perangkat palsu atau alat otomatis membatalkan hadiah.</p>
<p>Jika kami menduga ada penyalahgunaan, hadiah bisa kami tahan sampai pemeriksaan selesai. Kami bisa mengubah atau menghentikan hadiah untuk masa depan. Hadiah yang syaratnya sudah kamu penuhi tetap kami berikan.</p>`,
      term_conduct_h:`Papan peringkat, nama, dan ruangan`,
      term_conduct_b:`<p>Di tempat yang dilihat orang lain, ini dilarang:</p>
<ul>
<li>nama yang berisi hinaan, kebencian, ancaman, konten seksual, ajakan kekerasan, konten ilegal, atau iklan</li>
<li>berpura-pura menjadi orang lain, sekolah, atau lembaga resmi</li>
<li>menulis nomor telepon, alamat, atau sekolah milikmu atau milik orang lain di dalam nama</li>
<li>menaikkan waktu, koin, atau peringkat dengan curang, atau menghubungi server kami dengan alat otomatis</li>
<li>mengganggu orang lain</li>
</ul>
<p>Kamu bisa melaporkan dan memblokir seseorang dari aplikasi. Laporan diperiksa oleh manusia, dan target kami adalah 24 jam. Nama yang melanggar aturan kami minta diganti atau kami sembunyikan. Jika terulang, kami bisa mematikan pilihan nama dan fitur sosial.</p>
<p>Waktu yang tidak bisa kami periksa atau terlalu lama untuk masuk akal bisa kami hitung lebih sedikit di papan peringkat. Jika menurutmu kami salah, ajukan keberatan lewat Tulis ke kami. Seseorang akan memeriksanya lagi dan menuliskan hasilnya kepadamu.</p>`,
      term_content_h:`Yang kamu tulis`,
      term_content_b:`<p>Nama, rencana, usulan, dan pesan yang kamu tulis adalah milikmu. Supaya aplikasi berjalan, kamu mengizinkan kami menyimpannya dan menampilkan yang bersifat publik di aplikasi. Izin itu berakhir saat kamu menghapus isinya. Jika kami mewujudkan usulanmu, kami tidak membayar untuk itu.</p>`,
      term_ip_h:`Hak atas aplikasi`,
      term_ip_b:`<p>Nama Study Sprint Timer, burung hantu, gambar, teks, dan kodenya milik Harun Doğdu atau pihak yang memberinya lisensi. Kode sumber terbuka, font, dan suara yang kami pakai memiliki lisensinya sendiri.</p>
<p>Kamu tidak boleh menyalin dan menyebarkan aplikasi, menjualnya, atau mencoba mengubahnya kembali menjadi kode sumber, kecuali jika hukum mengizinkan. Gambar yang dibuat aplikasi untukmu dan tangkapan layarmu sendiri bebas kamu bagikan.</p>`,
      term_exams_h:`Ujian dan lembaga`,
      term_exams_b:`<p>Study Sprint Timer adalah aplikasi independen. Aplikasi ini tidak terkait dengan ÖSYM, Kementerian Pendidikan Turki, College Board, ETS, British Council, IDP, Cambridge, penyelenggara UTBK-SNBT, atau lembaga ujian lain, dan tidak disetujui atau disponsori oleh mereka. Nama ujian dan lembaga hanya menunjukkan apa yang sedang kamu siapkan dan bisa jadi merek milik pemiliknya.</p>
<p>Tanggal ujian kami ambil dari kalender yang diterbitkan lembaganya. Tanggal bertanda "perkiraan" belum diumumkan. Untuk pendaftaran dan hari ujian, selalu periksa situs lembaganya, misalnya <a href="https://snpmb.id">snpmb.id</a> atau <a href="https://satsuite.collegeboard.org">collegeboard.org</a>.</p>
<p>Pomodoro Technique adalah nama metode dari Francesco Cirillo. Aplikasi ini tidak terkait dengannya.</p>`,
      term_health_h:`Kesehatan`,
      term_health_b:`<p>Aplikasi ini adalah alat belajar. Aplikasi ini tidak memberi nasihat medis atau psikologis. Jika punya masalah kesehatan, bicaralah dengan dokter.</p>`,
      term_liab_h:`Tanggung jawab`,
      term_liab_b:`<p>Kami berusaha agar aplikasi berjalan baik. Namun kami tidak bisa menjanjikan aplikasi tidak pernah terputus, bebas kesalahan, atau memberimu hasil ujian tertentu. Simpan salinan catatan pentingmu dengan mengekspornya.</p>
<p>Sejauh diizinkan hukum, kami tidak bertanggung jawab atas kerugian yang tidak terduga atau tidak langsung. Batas ini tidak berlaku untuk kerugian karena kesengajaan atau kelalaian berat, kematian atau cedera, serta hak yang diberikan hukum kepadamu sebagai konsumen.</p>`,
      term_end_h:`Berhenti memakai`,
      term_end_b:`<p>Kamu bisa menghapus aplikasi kapan saja dan menghapus catatanmu di server dengan langkah di halaman <a href="./delete.html">Hapus datamu</a>.</p>
<p>Jika seseorang melanggar aturan ini secara berat atau berulang, kami bisa mematikan papan peringkat, ruangan, dan fitur temannya. Kami menyebutkan alasannya dan mendengarkan keberatannya. Timer dan catatan di ponsel tetap berjalan.</p>`,
      term_law_h:`Hukum yang berlaku`,
      term_law_b:`<p>Hukum Republik Turki berlaku untuk ketentuan ini. Aturan wajib yang melindungi konsumen di negara tempat tinggalmu juga berlaku. Jika kamu tinggal di Uni Eropa atau Inggris Raya, kamu juga bisa pergi ke pengadilan di negaramu sendiri.</p>
<p>Di Turki kamu bisa menghubungi komite arbitrase konsumen atau pengadilan konsumen. Jika kamu menulis kepada kami lebih dulu, sebagian besar masalah bisa kami selesaikan dengan cepat.</p>`,
      term_change_h:`Jika ketentuan berubah`,
      term_change_b:`<p>Saat mengubah ketentuan, kami memperbarui tanggal di atas. Perubahan yang memengaruhi hakmu atau sesuatu yang sudah kamu bayar kami umumkan di aplikasi paling lambat 15 hari sebelumnya. Jika tidak setuju, kamu bisa membatalkan langganan dan berhenti memakai aplikasi.</p>`,
      term_contact_h:`Kontak`,
      term_contact_b:`<p>Ketentuan dan dukungan: <a href="mailto:support@studysprinttimer.com">support@studysprinttimer.com</a>. Data pribadi: <a href="mailto:privacy@studysprinttimer.com">privacy@studysprinttimer.com</a>.</p>`,
      del_hero_title:`Hapus datamu`,
      del_updated:`Terakhir diperbarui: 23 Desember 2026`,
      del_app_h:`Menghapus dari aplikasi`,
      del_app_b:`<ol>
<li><b>Profilmu di server kami:</b> Pengaturan › Perangkat dan data › Perangkat dan sinkronisasi › Hapus data saya di server. Kamu punya 7 hari untuk berubah pikiran.</li>
<li><b>Papan peringkat:</b> Progres › Peringkat › Ganti nama › Keluarkan aku dari papan peringkat.</li>
<li><b>Teman dan Kota kecil:</b> keluarkan temanmu dari daftar di layar Bersama dan ketuk Keluar dari kota kecil. Jika kota itu milikmu, kamu bisa menghapusnya.</li>
<li><b>Catatan di ponselmu:</b> Pengaturan › Perangkat dan data, lalu Hapus semua data di bagian paling bawah.</li>
</ol>
<p>Sebelum menghapus, kamu bisa mengambil salinan dengan Ekspor data saya di layar yang sama.</p>`,
      del_what_h:`Yang dihapus dan yang tersisa`,
      del_what_b:`<table>
<thead><tr><th>Catatan</th><th>Cara menghapus</th><th>Yang tersisa</th></tr></thead>
<tbody>
<tr><td>Profil: koin, XP, buku, rencana, alarm, hasil tryout, burung hantu, riwayat belajar, catatan, kartu belajar, target, pengaturan, pesanmu di Tulis ke kami</td><td>Hapus data saya di server. Dihapus permanen setelah 7 hari.</td><td>Harapan Tahun Baru yang kamu bagikan tanpa nama, paling lama sampai 31 Desember 2028. Kamu bisa menghapusnya dari daftar harapan sebelum menghapus profil.</td></tr>
<tr><td>Papan peringkat: nama, menit, rentetan, gelar, Paspor Burung Hantu, suara dan usulan</td><td>Keluarkan aku dari papan peringkat. Langsung dihapus.</td><td>Jam sesi dengan nomor acak, catatan ganti nama berbayar, catatan keputusan kami tentang nama atau peringkatmu, dan laporan orang lain tentang kamu. Tidak ada namamu di sana. Tulis kepada kami jika ingin menghapus ini juga.</td></tr>
<tr><td>Daftar teman dan Kota kecil</td><td>Di layar Bersama atau dengan menulis kepada kami</td><td>Laporan ruangan dan kota, 180 hari</td></tr>
<tr><td>Catatan undangan dan kode sinkronisasi langganan</td><td>Dengan menulis kepada kami</td><td>Tidak ada</td></tr>
<tr><td>Catatan pembelian di RevenueCat</td><td>Dengan menulis kepada kami</td><td>App Store dan Google Play menyimpan catatan pembayarannya sendiri</td></tr>
<tr><td>Data pengukuran dan kesalahan di Google</td><td>Dengan sendirinya: catatan pemakaian setelah 2 bulan, ringkasan per pengguna setelah 14 bulan, laporan kesalahan setelah 90 hari</td><td>Catatan ini tidak memuat namamu, jadi kami tidak bisa mengetahui mana yang milikmu</td></tr>
</tbody>
</table>
<p>Data yang dihapus dari server kami masih tersimpan hingga 30 hari lagi di cadangan yang disimpan Cloudflare agar kami bisa memulihkan basis data setelah gangguan. Setelah itu data tersebut dihapus juga dari sana. Di cadangan terenkripsi yang kami buat seminggu sekali, data itu bisa tersimpan sekitar 8 minggu lagi, lalu dihapus bersama cadangan tersebut.</p>`,
      del_mail_h:`Menghapus lewat email`,
      del_mail_b:`<p>Jika aplikasinya sudah tidak ada padamu, atau untuk catatan yang bertanda "dengan menulis kepada kami", kirim email ke <a href="mailto:privacy@studysprinttimer.com">privacy@studysprinttimer.com</a> dengan subjek "Hapus data saya". Sertakan kode dukungan dari Pengaturan supaya kami tahu catatan itu milikmu. Jika kodenya tidak ada, sebutkan nama papan peringkatmu dan kami memeriksanya dengan beberapa pertanyaan. Kami menghapus paling lama dalam 30 hari dan memberi tahu kamu.</p>`,
      del_sub_h:`Langgananmu`,
      del_sub_b:`<p>Menghapus data tidak membatalkan langganan. Batalkan dulu di setelan langganan App Store atau Google Play.</p>
<p>Rinciannya ada di <a href="./privacy.html">kebijakan privasi</a>.</p>`
    }
  };

  SST.onLang(function () { document.title = document.querySelector('h1').textContent + ' | Study Sprint Timer'; });
  SST.page(I18N);
})();
