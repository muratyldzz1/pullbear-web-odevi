<script setup lang="ts">
useMeta('Çerez politikası', 'Ders uygulamasının çerez bildirimi belgesi.')
const ui = useUiStore()
function printPage() {
  window.print()
}
</script>
<template>
  <div class="paper-background">
    <nav class="between">
      <PbLink to="/yardim">Yardım merkezi</PbLink
      ><button class="under" @click="printPage">Yazdır / PDF kaydet</button>
    </nav>
    <article class="policy-paper cookies">
      <h1>Çerez bildirimi</h1>
      <h2>Başlamadan önce</h2>
      <p>
        Bu eğitim uygulamasında alışveriş seçimlerini hatırlamak için tarayıcının yerel ve oturumluk
        depolama alanlarından yararlanılır. Ayarlarını aynı cihazda yeniden düzenleyebilirsin.
      </p>
      <h2>Çerezler ve yerel veriler</h2>
      <h3>1. Neler saklanır?</h3>
      <p>
        Sepet, favoriler ve arama geçmişi sayfalar arasında geçiş yaparken korunur. Tercih merkezindeki
        analiz ve reklam seçimleri örnektir. Bu uygulama reklam izleyicisi çalıştırmaz.
      </p>
      <table>
        <thead>
          <tr>
            <th>Veri</th>
            <th>Amaç</th>
            <th>Süre</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Misafir sepeti</td>
            <td>Ürünleri hatırlama</td>
            <td>Silinene veya giriş yapılana kadar</td>
          </tr>
          <tr>
            <td>Ülke tercihi</td>
            <td>Karşılama ekranı</td>
            <td>Sekme açıkken veya hatırlama seçilirse silinene kadar</td>
          </tr>
          <tr>
            <td>Ek listeler</td>
            <td>Favorileri gruplama</td>
            <td>Yerel kayıt silinene kadar</td>
          </tr>
        </tbody>
      </table>
      <h3>2. Tercihlerimi nasıl değiştiririm?</h3>
      <p>Aşağıdaki düğmeyi kullanarak örnek izin seçeneklerini yönetebilirsin.</p>
      <PbButton outline @click="ui.open('preferences')">Çerez tercihleri</PbButton
      ><PbLink to="/gizlilik">Gizlilik politikası</PbLink>
      <footer>Ders projesi · 1</footer>
    </article>
  </div>
</template>
