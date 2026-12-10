/* ==========================================================================
   PROJECTS.JS — Araştırma projeleri ve fonlar
   --------------------------------------------------------------------------
   İki dilli alanlarda { tr: "...", en: "..." } biçimini kullanın.

   Alanlar:
     title   (zorunlu) Proje adı — { tr, en }
     funder  (zorunlu) Destekleyen kurum
     code    Proje / burs numarası
     role    Görev — { tr, en }
     start   Başlangıç yılı
     end     Bitiş yılı; devam ediyorsa null (o zaman "Devam eden" bölümünde çıkar)
     desc    Açıklama — { tr, en }
     link    Proje web sayfası

   NOT: 2211-C burs numarası hâlâ eksik.
   ========================================================================== */

window.PROJECTS = [

  {
    title: {
      tr: "Siber Güvenlikte Saldırı Tespiti için Yeni Bir Hibrit Kuantum Sinir Ağı Modeli",
      en: "A New Hybrid Quantum Neural Network Model for Attack Detection in Cybersecurity"
    },
    funder: "TÜBİTAK BİDEB 2211-C",
    code: "",
    role: { tr: "Bursiyer (doktora tez çalışması)", en: "Fellow (doctoral thesis)" },
    start: 2025,
    end: 2026,
    desc: {
      tr: "Yurt İçi Öncelikli Alanlar Doktora Burs Programı kapsamında desteklenen doktora tez çalışması. " +
          "Nesnelerin interneti ağlarında saldırı tespiti için pekiştirmeli öğrenmeyi kuantum sinir ağlarıyla " +
          "birleştiren CDRL-QNN yöntemi geliştirildi; yöntem kısıtlı kaynaklı cihazlarda kararlı tespit hedefliyor.",
      en: "Doctoral thesis supported under the National Priority Areas Doctoral Scholarship Programme. " +
          "It produced CDRL-QNN, a method combining reinforcement learning with quantum neural networks for " +
          "intrusion detection in Internet of Things networks, aiming at stable detection on resource-constrained devices."
    },
    link: "https://doi.org/10.3390/math14101608"
  },

  {
    title: {
      tr: "Makine Öğrenmesi Tabanlı Deprem Odak Parametrelerinin Belirlenmesine Yönelik Bir Sistemin Geliştirilmesi",
      en: "Development of a Machine Learning-Based System for Determining Earthquake Source Parameters"
    },
    funder: "TÜBİTAK 1001",
    code: "124E294",
    role: { tr: "Araştırmacı", en: "Researcher" },
    start: 2025,
    end: 2026,
    desc: {
      tr: "QuakeMLab adıyla yürütülen çok disiplinli proje, deprem odak parametrelerinin makine öğrenmesiyle " +
          "belirlenmesine yönelik bir sistem geliştiriyor. İlk aşamada PhaseNet tabanlı derin öğrenme modelleriyle " +
          "sismik dalga fazlarının otomatik belirlenmesi çalışıldı; sonuçlar EGU General Assembly 2026'da sunuldu. " +
          "Önceden eğitilmiş faz belirleyicilerin Marmara Bölgesi'ndeki operasyonel değerlendirmesi " +
          "<em>Journal of Seismology</em> dergisinde yayımlandı.",
      en: "A multidisciplinary project, run under the name QuakeMLab, developing a machine learning-based system " +
          "for determining earthquake source parameters. Its first phase studied automated picking of seismic wave " +
          "phases with PhaseNet-based deep learning models; the results were presented at the EGU General Assembly 2026. " +
          "An operational evaluation of pretrained phase pickers in the Marmara Region was published in " +
          "<em>Journal of Seismology</em>."
    },
    link: "https://quakemlab.sakarya.edu.tr/"
  }

];
