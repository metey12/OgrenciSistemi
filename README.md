# Öğrenci Yönetim Sistemi

Bu proje, öğrencileri, sınıflarını ve derslerini yönetmek için geliştirilmiş modern bir web uygulamasıdır. **React** ve **Tailwind CSS** kullanılarak oluşturulan arayüz, öğrenci ekleme/düzenleme formları ve filtreleme/arama özelliklerine sahip bir öğrenci listesini içerir.

## İçindekiler
- [Özellikler](#özellikler)
- [Teknolojiler](#teknolojiler)
- [Kurulum](#kurulum)
- [Kullanım](#kullanım)
- [Katkıda Bulunma](#katkıda-bulunma)
- [Lisans](#lisans)

## Özellikler
- **Öğrenci Ekleme ve Düzenleme:** Basit ve sezgisel bir form aracılığıyla yeni öğrenci ekleyebilir veya mevcut öğrencileri düzenleyebilirsiniz.
- **Ders Yönetimi:** Açılır menü üzerinden ders ekleme, düzenleme ve silme işlemleri yapılabilir.
- **Öğrenci Listesi:** Tüm öğrencileri listeleyen dinamik bir tablo.
- **Arama ve Filtreleme:** Öğrenci listesini ad/soyad, sınıf ve derse göre filtreleyebilirsiniz.
- **Toplu İşlemler:** Birden fazla öğrenciyi aynı anda silebilirsiniz.
- **Veri Dışa Aktarımı:** Listelenen öğrencileri `.txt` dosyası olarak indirebilirsiniz.
- **Rastgele Veri Doldurma:** Geliştirme ve test süreçlerini hızlandırmak için rastgele öğrenci verisi oluşturma butonu bulunur.
- **Modern Arayüz:** Tailwind CSS ile oluşturulmuş şık ve kullanıcı dostu bir tasarım.
- **API Entegrasyonu:** Sunucuyla iletişim kurmak için `axios` ile API entegrasyonu sağlanmıştır. (`api.js` dosyası aracılığıyla)

## Teknolojiler
- **React:** Kullanıcı arayüzü oluşturmak için temel kütüphane.
- **Tailwind CSS:** Hızlı ve esnek bir şekilde UI tasarlamak için kullanılan CSS framework'ü.
- **JavaScript (ES6+):** Projenin temel programlama dili.
- **AlertifyJS:** Kullanıcıya durum bildirimleri (başarı/hata) göstermek için kullanılan bir kütüphane.
- **Axios:** API istekleri için kullanılan HTTP istemcisi.

## Kurulum
Projeyi yerel makinenizde çalıştırmak için aşağıdaki adımları izleyin.

1.  Depoyu klonlayın:
    ```bash
    git clone <proje-depo-adresi>
    ```
2.  Proje dizinine gidin:
    ```bash
    cd <proje-adi>
    ```
3.  Gerekli bağımlılıkları yükleyin:
    ```bash
    npm install
    # veya
    yarn
    ```
4.  Geliştirme sunucusunu başlatın:
    ```bash
    npm start
    # veya
    yarn start
    ```
    Uygulama, varsayılan olarak `http://localhost:3000` adresinde çalışacaktır.

> **Not:** Bu proje, API istekleri için `/ogrenci` ve `/ders` endpoint'lerine sahip bir backend sunucusuna ihtiyaç duyar. Kendi sunucunuzu ayağa kaldırmanız veya bu endpoint'leri mock API ile taklit etmeniz gerekebilir.

## Kullanım
Uygulama açıldığında, form aracılığıyla yeni öğrenci bilgilerini girebilir veya listedeki öğrencileri düzenleyip silebilirsiniz.

- **Yeni Öğrenci Ekleme:** Formu doldurun ve "Kaydet" butonuna tıklayın.
- **Mevcut Öğrenciyi Düzenleme:** Listeden bir öğrencinin yanındaki düzenle (`✏️`) simgesine tıklayın. Bilgiler forma yüklenecektir.
- **Dersleri Yönetme:** Ders seçimi açılır menüsünden "Yeni Ders Ekle", "Düzenle" veya "Sil" seçeneklerini kullanın.
- **Listeyi Filtreleme:** Arama çubuğunu ve "Sınıf Seç" veya "Ders Seç" filtrelerini kullanarak listeyi daraltabilirsiniz.

## Katkıda Bulunma
Katkılarınız için şimdiden teşekkür ederiz! Lütfen bir özellik eklemek veya bir hatayı düzeltmek için aşağıdaki adımları izleyin:

1.  Bu depoyu kendi hesabınıza çatallayın (fork).
2.  Yeni bir dal (branch) oluşturun: `git checkout -b ozellik/yeni-ozellik`
3.  Değişikliklerinizi yapın ve commit'leyin: `git commit -m 'feat: yeni özellik eklendi'`
4.  Değişikliklerinizi kendi deponuza yükleyin: `git push origin ozellik/yeni-ozellik`
5.  Orijinal depoya bir "Pull Request" gönderin.

## Lisans
Bu proje MIT Lisansı altında lisanslanmıştır. Daha fazla bilgi için `LICENSE` dosyasına bakınız.
