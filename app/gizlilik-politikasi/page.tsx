import { Section } from "@/components/ui/section";

export default function GizlilikPolitikasiPage() {
  return (
    <Section
      id="gizlilik-politikasi"
      align="left"
      title="Gizlilik Politikası"
      description="KlinikPilot olarak, kliniklerinizin ve hastalarınızın verilerini KVKK ve ilgili mevzuata uygun şekilde işler ve koruruz."
    >
      <div className="prose prose-sm max-w-none text-slate-700">
        <p>
          Bu sayfa, KlinikPilot hizmetini kullanırken tarafımızla paylaştığınız
          bilgilerin hangi amaçlarla ve nasıl işlendiğine dair genel bir çerçeve
          sunar. Detaylı sözleşme ve ek dokümanlar, kurulum sürecinde ayrıca
          paylaşılır.
        </p>

        <h2 className="mt-6 text-base font-semibold text-slate-900">
          Topladığımız veriler
        </h2>
        <ul>
          <li>Klinik ve hekim bilgileri (ünvan, adres, iletişim bilgileri)</li>
          <li>Yetkili kişi ve kullanıcı bilgileri (ad soyad, e-posta, telefon)</li>
          <li>
            Randevu bilgileri (tarih, saat, işlem türü, randevu durumu gibi
            operasyonel kayıtlar)
          </li>
          <li>
            Sistem günlükleri ve kullanım verileri (hata kayıtları, performans
            ölçümleri vb.)
          </li>
        </ul>

        <h2 className="mt-6 text-base font-semibold text-slate-900">
          Verilerin işlenme amaçları
        </h2>
        <ul>
          <li>WhatsApp randevu otomasyonunun çalıştırılması ve yönetilmesi</li>
          <li>
            Randevu hatırlatma, iptal ve değişiklik bildirimlerinin iletilmesi
          </li>
          <li>Hizmet kalitesinin artırılması ve sistemin iyileştirilmesi</li>
          <li>
            Yasal yükümlülüklerimizin yerine getirilmesi ve gerektiğinde resmi
            mercilere bilgi verilmesi
          </li>
        </ul>

        <h2 className="mt-6 text-base font-semibold text-slate-900">
          Veri saklama ve güvenlik
        </h2>
        <p>
          Verileriniz, Türkiye veya Avrupa Birliği içinde yer alan güvenli
          sunucularda saklanır ve sadece yetkili kişiler tarafından, görev
          tanımları kapsamında erişilebilir. Erişimler kayıt altına alınır ve
          düzenli olarak gözden geçirilir.
        </p>

        <h2 className="mt-6 text-base font-semibold text-slate-900">
          Üçüncü taraflarla paylaşım
        </h2>
        <p>
          Verileriniz, sadece hizmetin sunulması için zorunlu olduğu ölçüde ve
          KVKK&apos;ya uygun şekilde, altyapı sağlayıcıları ve iş ortaklarımızla
          paylaşılabilir. Hiçbir şekilde pazarlama amacıyla üçüncü taraflara
          satılmaz.
        </p>

        <h2 className="mt-6 text-base font-semibold text-slate-900">
          Haklarınız
        </h2>
        <p>
          KVKK kapsamındaki başvuru ve haklarınız (erişim, düzeltme, silme,
          kısıtlama, itiraz vb.) için bize{" "}
          <a href="mailto:info@klinikpilot.com">info@klinikpilot.com</a>{" "}
          adresinden ulaşabilirsiniz.
        </p>
      </div>
    </Section>
  );
}

