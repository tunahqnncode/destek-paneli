export const STORAGE_KEY = "destek-talepleri";

export const CATEGORIES = ["Teknik Destek", "Ödeme Sorunu", "Hesap İşlemleri", "Diğer"];
export const PRIORITIES = ["Düşük", "Orta", "Acil"];
export const STATUSES = ["Açık", "İnceleniyor", "Çözüldü"];
export const PRIORITY_ORDER = { Acil: 0, Orta: 1, Düşük: 2 };

export function formatDate(date) {
  const pad = (n) => String(n).padStart(2, "0");
  return (
    `${pad(date.getDate())}.${pad(date.getMonth() + 1)}.${date.getFullYear()} ` +
    `${pad(date.getHours())}:${pad(date.getMinutes())}`
  );
}

export function normalize(text) {
  return text.toLocaleLowerCase("tr-TR").trim();
}

export function createSampleTickets() {
  const now = Date.now();
  return [
    {
      id: String(now),
      title: "Kredi kartı ile ödeme yaparken hata alıyorum",
      category: "Ödeme Sorunu",
      orderNumber: "SIP-84920",
      priority: "Acil",
      description: "3D Secure ekranından sonra sayfa beyaz ekranda kalıyor ve ödeme tamamlanmıyor.",
      status: "Açık",
      createdAt: formatDate(new Date(now)),
    },
    {
      id: String(now - 1000 * 60 * 60 * 3),
      title: "Hesap giriş şifre sıfırlama linki gelmiyor",
      category: "Hesap İşlemleri",
      orderNumber: "",
      priority: "Orta",
      description: "Şifremi unuttum dedikten sonra e-posta kutuma (spam dahil) hiçbir bağlantı düşmüyor.",
      status: "İnceleniyor",
      createdAt: formatDate(new Date(now - 1000 * 60 * 60 * 3)),
    },
    {
      id: String(now - 1000 * 60 * 60 * 21),
      title: "API dokümantasyonundaki endpoint hatası",
      category: "Teknik Destek",
      orderNumber: "",
      priority: "Düşük",
      description:
        "Dokümanda /v1/orders olarak geçen endpoint aslında /v2/orders. Örnek istekler 404 dönüyor, " +
        "bu da entegrasyon yapan geliştiricilerin zaman kaybetmesine neden oluyor. Dokümanın güncellenmesini rica ederiz.",
      status: "Çözüldü",
      createdAt: formatDate(new Date(now - 1000 * 60 * 60 * 21)),
    },
    {
      id: String(now - 1000 * 60 * 60 * 26),
      title: "Faturada yanlış vergi numarası görünüyor",
      category: "Diğer",
      orderNumber: "",
      priority: "Acil",
      description: "Son iki faturamda şirketimizin vergi numarası eksik bir haneyle yazılmış durumda.",
      status: "Açık",
      createdAt: formatDate(new Date(now - 1000 * 60 * 60 * 26)),
    },
  ];
}