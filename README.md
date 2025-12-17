# Sivil Toplum Etkinlik Yönetim Sistemi

Bu proje, sivil toplum kuruluşları için etkinlik yönetim ve takip sistemidir. Next.js 16 ile geliştirilmiştir.

## Özellikler

- 🎯 Etkinlik oluşturma ve yönetimi
- 📅 Takvim görünümü
- ⭐ Etkinlik değerlendirme sistemi
- 🏢 Sivil toplum merkezi filtreleme
- 📱 Responsive tasarım

## Geliştirme Ortamı

Geliştirme sunucusunu başlatmak için:

```bash
npm install
npm run dev
```

[http://localhost:3000](http://localhost:3000) adresinden uygulamayı görüntüleyebilirsiniz.

## Vercel'de Yayınlama

### Yöntem 1: Vercel Dashboard (Önerilen)

1. Projenizi GitHub, GitLab veya Bitbucket'a yükleyin
2. [Vercel Dashboard](https://vercel.com/new)'a gidin
3. "Import Project" seçeneğini tıklayın
4. Repository'nizi seçin
5. Projenin kök dizinini `sivil-toplum-demo` olarak ayarlayın
6. "Deploy" butonuna tıklayın

### Yöntem 2: Vercel CLI

```bash
# Vercel CLI'yı yükleyin
npm install -g vercel

# Proje dizinine gidin
cd sivil-toplum-demo

# Deploy edin
vercel
```

### Önemli Notlar

- ✅ Build komutu: `npm run build`
- ✅ Framework: Next.js
- ✅ Node.js versiyonu: 20.x veya üzeri
- ✅ Output directory: `.next`

### Environment Variables

Gerekli environment variables için `.env.example` dosyasını `.env.local` olarak kopyalayın:

```bash
cp .env.example .env.local
```

Vercel Dashboard'da "Environment Variables" bölümünden gerekli değişkenleri ekleyin.

## Teknolojiler

- **Framework:** Next.js 16
- **UI:** React 19, Tailwind CSS 4
- **Durum Yönetimi:** Zustand
- **Form Yönetimi:** React Hook Form + Zod
- **Takvim:** FullCalendar
- **Tarih İşlemleri:** date-fns
- **UI Komponentleri:** Radix UI

## Daha Fazla Bilgi

- [Next.js Dokümantasyonu](https://nextjs.org/docs)
- [Vercel Deployment Rehberi](https://nextjs.org/docs/app/building-your-application/deploying)
- [Vercel Platform](https://vercel.com)
