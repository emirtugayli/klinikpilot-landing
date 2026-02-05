import { Section } from "@/components/ui/section";

export default function KvkkPage() {
  return (
    <Section
      id="kvkk"
      align="left"
      title="KVKK Aydınlatma Metni"
      description="6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında, KlinikPilot olarak veri sorumlusu sıfatıyla kişisel verilerinizi nasıl işlediğimizi özetliyoruz."
    >
      <div className="prose prose-sm max-w-none text-slate-700">
        <h2 className="mt-0 text-base font-semibold text-slate-900">
          Veri sorumlusu
        </h2>
        <p>
          KlinikPilot markası altında sunulan WhatsApp randevu otomasyon
          hizmetinin veri sorumlusu, sözleşmede belirtilen tüzel kişiliktir.
          İletişim:{" "}
          <a href="mailto:info@klinikpilot.com">info@klinikpilot.com</a>.
        </p>

        <h2 className="mt-6 text-base font-semibold text-slate-900">
          Kişisel verilerin işlenme amaçları
        </h2>
        <p>
          Kişisel verileriniz, KVKK&apos;nın 5. ve 6. maddelerinde belirtilen
          şartlara dayanarak aşağıdaki amaçlarla işlenmektedir:
        </p>
        <ul>
          <li>Randevu oluşturma, güncelleme, iptal ve hatırlatma süreçleri</li>
          <li>
            Klinik ve hekim bazında randevu yoğunluğunun yönetilmesi ve raporlanması
          </li>
          <li>
            Sözleşme ilişkisinin kurulması ve ifası, teknik destek ve bakım
            hizmetleri
          </li>
          <li>Yetkili kurum ve kuruluşlara karşı yasal yükümlülüklerin yerine getirilmesi</li>
        </ul>

        <h2 className="mt-6 text-base font-semibold text-slate-900">
          Kişisel verilerin aktarımı
        </h2>
        <p>
          Kişisel verileriniz, hizmetin sunulması için zorunlu olan altyapı
          sağlayıcıları ve iş ortaklarıyla, KVKK&apos;da öngörülen güvenlik
          tedbirleri alınarak paylaşılabilir. Yurt dışına aktarım söz konusu
          olduğunda, kanunun 9. maddesine uygun hareket edilir.
        </p>

        <h2 className="mt-6 text-base font-semibold text-slate-900">
          Toplama yöntemi ve hukuki sebep
        </h2>
        <p>
          Verileriniz; WhatsApp yazışmaları, yönetim panelleri, destek talepleri
          ve sözleşme süreçleri aracılığıyla elektronik ortamda toplanmaktadır.
          İşlemenin hukuki sebepleri başlıca; sözleşmenin kurulması ve ifası,
          veri sorumlusunun meşru menfaati ve hukuki yükümlülüklerin yerine
          getirilmesidir.
        </p>

        <h2 className="mt-6 text-base font-semibold text-slate-900">
          KVKK kapsamındaki haklarınız
        </h2>
        <p>
          KVKK&apos;nın 11. maddesi uyarınca veri sahibi olarak;
        </p>
        <ul>
          <li>Kişisel verilerinizin işlenip işlenmediğini öğrenme,</li>
          <li>İşlenmişse buna ilişkin bilgi talep etme,</li>
          <li>
            İşleme amacını ve amaca uygun kullanılıp kullanılmadığını öğrenme,
          </li>
          <li>Yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme,</li>
          <li>
            Eksik veya yanlış işlenmişse düzeltilmesini isteme ve bu kapsamda
            yapılan işlemin üçüncü kişilere bildirilmesini talep etme,
          </li>
          <li>
            İşlenmesini gerektiren sebeplerin ortadan kalkması halinde silinmesini
            veya yok edilmesini isteme,
          </li>
          <li>
            Otomatik sistemler ile analiz edilmesi sebebiyle aleyhinize bir
            sonucun ortaya çıkmasına itiraz etme,
          </li>
          <li>
            Kanuna aykırı işlem sebebiyle zarara uğramanız hâlinde zararın
            giderilmesini talep etme
          </li>
        </ul>
        <p>
          Bu haklarınıza ilişkin taleplerinizi{" "}
          <a href="mailto:info@klinikpilot.com">info@klinikpilot.com</a> adresi
          üzerinden bize iletebilirsiniz.
        </p>
      </div>
    </Section>
  );
}

