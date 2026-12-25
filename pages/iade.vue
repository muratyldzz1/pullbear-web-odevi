<script setup lang="ts">
useMeta('İade ve değişim', 'Teslim edilmiş örnek siparişler için iade adımları.')
const topics = [
  {
    title: 'Nasıl iade edilir',
    icon: 'RotateCcw',
    text: 'Önce teslim edilmiş örnek siparişini seç. Ayrıntılardan iade talebi oluşturup onayla. Durum güncellemesini sipariş detaylarında görebilirsin.',
    to: '/hesabim/siparisler?islem=iade',
    action: 'İade işlemlerine başla',
  },
  {
    title: 'İade talebinin işlenmesi',
    icon: 'Package',
    text: 'Talebin siparişin tamamına uygulanır. Aynı sipariş için ikinci talep açılamaz.',
    to: '/hesabim/siparisler',
    action: 'Siparişlerimi görüntüle',
  },
  {
    title: 'Mağazada iade',
    icon: 'Store',
    text: 'Mağaza sayfasında örnek şubeleri ve çalışma saatlerini inceleyebilirsin. Gerçek mağazaya ürün götürmen gerekmez.',
    to: '/magazalar',
    action: 'Mağaza ara',
  },
  {
    title: 'Teslimat noktasında iade',
    icon: 'MapPin',
    text: 'Teslimat noktasını örnek alışveriş sırasında seçebilirsin. İade talebini sipariş üzerinden oluştur. Bu işlem kargo kodu üretmez.',
    to: '/hesabim/siparisler?islem=iade',
    action: 'Sipariş seç',
  },
  {
    title: 'Geri ödeme',
    icon: 'CreditCard',
    text: 'Örnek sipariş sırasında tahsilat yapılmadığı için iade onayı banka hesabında bir hareket oluşturmaz.',
  },
  {
    title: 'Özel iade şartları',
    icon: 'Package',
    text: 'Farklı bir beden denemek için ürünü tekrar sepete ekleyip bedenini değiştir. Hazırlık aşamasındaki siparişi iptal edebilirsin.',
    to: '/hesabim/siparisler?islem=iptal',
    action: 'İptal edilebilir siparişler',
  },
] as const
</script>
<template>
  <HelpTopic category="İadeler" :topics="[...topics]"
    ><template #primary
      ><div class="row">
        <NuxtLink v-for="i in [2, 3]" :key="i" :to="{ path: '/iade', query: { konu: topics[i].title } }"
          ><PbIcon :name="topics[i].icon" :size="20" />{{
            i === 2 ? 'Mağazada' : 'Teslimat noktasında'
          }}</NuxtLink
        >
      </div></template
    >
    <template #extra
      ><div class="topic-box" id="cayma">
        <h3>Genel şartlar ve cayma</h3>
        <div>
          <p>
            Hazırlanan siparişi iptal edebilir, teslim edilen sipariş için iade isteyebilirsin. İşlemler
            yalnızca ders hesabına yansır.
          </p>
          <PbLink to="/hesabim/siparisler?islem=iptal">Sipariş iptali</PbLink>
        </div>
      </div></template
    ></HelpTopic
  >
</template>
