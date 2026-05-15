# Milli Savunma Üniversitesi - RP Web Sitesi

Bu proje, **Milli Savunma Üniversitesi** roleplay (RP) web sitesidir.  
CPM oyunu içinde kullanılmak üzere tasarlanmıştır.

> ⚠️ Bu site resmi kurum ve kuruluşlar ile herhangi bir bağlantısı olmayan, tamamen roleplay amaçlı bir projedir.

## Proje Türü

- **Framework:** React + Vite (önceden derlenmiş / pre-built)
- **Stil:** TailwindCSS
- **Yazı Tipleri:** League Spartan, Rajdhani (Google Fonts)

## Klasör Yapısı

```
/
├── index.html          # Ana HTML dosyası
├── 404.html            # GitHub Pages SPA yönlendirme
├── vercel.json         # Vercel yapılandırması
├── _redirects          # Netlify yönlendirme kuralları
├── assets/
│   ├── index-*.js      # Derlenmiş JavaScript (React)
│   └── index-*.css     # Derlenmiş CSS (TailwindCSS)
└── images/
    ├── logo-flag.png
    ├── shield-logo.png
    ├── eagle-emblem.png
    ├── logo.png
    └── hero-bg.jpg
```

## Yerel Çalıştırma

```bash
# Python ile basit HTTP sunucusu başlat
python3 -m http.server 8080

# Tarayıcıda aç
# http://localhost:8080
```

## Dağıtım

### Vercel (Önerilen)
1. [vercel.com](https://vercel.com) adresine gidin
2. GitHub reponuzu bağlayın
3. Framework olarak "Other" seçin
4. Output directory: `.` (kök dizin)
5. Deploy edin

### Netlify
1. [netlify.com](https://netlify.com) adresine gidin
2. Bu klasörü sürükle-bırak ile yükleyin
3. Otomatik olarak yayına alınır

### GitHub Pages
1. Bu klasörü GitHub reposuna yükleyin
2. Settings > Pages > Source: main branch
3. Yayına alınır
