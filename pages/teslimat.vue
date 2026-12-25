<script setup lang="ts">
useMeta('Teslimat', 'Teslimat süreleri, yöntemleri ve örnek sipariş takibi.')
const topics = [
  {
    title: 'Siparişimin durumu',
    icon: 'Truck',
    text: 'Hesabında sipariş numarasını seç. Hazırlanan, teslim edilen ve iptal edilen örnek siparişleri orada takip edebilirsin.',
    to: '/hesabim/siparisler',
    action: 'Siparişlerim',
  },
  {
    title: 'Teslimat yöntemleri',
    icon: 'Package',
    text: 'Standart gönderi ve şubeden ya da teslimat noktasından alım ücretsizdir. Örnek teslim süresi 3–5 iş günüdür. Adrese hızlı teslimat 99 TL tutar ve 1–2 iş günü sürer. Kargo adımındaki seçimini alışveriş özetinde kontrol edebilirsin.',
    to: '/magazalar',
    action: 'Mağaza bul',
  },
  {
    title: 'Bölünmüş veya ekspres siparişler',
    icon: 'Truck',
    text: 'Hızlı teslimatı seçersen örnek siparişinin tamamına tek ücret eklenir. Bu demoda siparişler birden fazla pakete ayrılmaz.',
    to: '/sepet',
    action: 'Sepete git',
  },
] as const
</script>
<template>
  <HelpTopic category="Teslimat" :topics="[...topics]"
    ><template #extra
      ><div class="topic-box">
        <h3>Teslimat adresi</h3>
        <div>
          <p>
            Ödeme öncesinde teslim yerini değiştirebilirsin. Bu ders uygulamasında gönderim yapılmaz.
          </p>
          <PbLink to="/hesabim/adresler">Adres defteri</PbLink>
        </div>
      </div></template
    ></HelpTopic
  >
</template>
