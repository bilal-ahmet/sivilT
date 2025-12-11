import { CenterInfo, CenterLocation, OrganizationType } from '@/lib/types';

export const CENTERS: Record<CenterLocation, CenterInfo> = {
  'izmit-carsi': {
    id: 'izmit-carsi',
    name: 'İzmit Çarşı Sivil Toplum Merkezi',
    displayName: 'İzmit Çarşı',
    address: 'İzmit, Kocaeli',
    capacity: 50,
    facilities: ['Projeksiyon', 'Ses Sistemi', 'Wi-Fi', 'Klima'],
    color: '#3B82F6', // blue
  },
  'izmit-fuar': {
    id: 'izmit-fuar',
    name: 'İzmit Fuar Sivil Toplum Merkezi',
    displayName: 'İzmit Fuar',
    address: 'İzmit, Kocaeli',
    capacity: 100,
    facilities: ['Projeksiyon', 'Ses Sistemi', 'Wi-Fi', 'Klima', 'Mutfak'],
    color: '#10B981', // green
  },
  'gebze': {
    id: 'gebze',
    name: 'Gebze Sivil Toplum Merkezi',
    displayName: 'Gebze',
    address: 'Gebze, Kocaeli',
    capacity: 75,
    facilities: ['Projeksiyon', 'Ses Sistemi', 'Wi-Fi', 'Klima'],
    color: '#8B5CF6', // purple
  },
};

export const OPERATING_HOURS = {
  start: '08:30',
  end: '22:00',
  timeSlotDuration: 30, // minutes
};

export const ORGANIZATION_TYPES: OrganizationType[] = [
  'STK',
  'Dernek',
  'Vakıf',
  'Öğrenci Kulübü',
  'Meslek Odası',
  'Sendika',
];

export const SUGGESTED_DURATIONS = [
  { label: '1 Saat', minutes: 60 },
  { label: '2 Saat', minutes: 120 },
  { label: 'Yarım Gün (4 Saat)', minutes: 240 },
  { label: 'Tam Gün (8 Saat)', minutes: 480 },
];

export const TR_LABELS = {
  nav: {
    home: 'Anasayfa',
    calendar: 'Takvim',
    events: 'Etkinlikler',
    newEvent: 'Yeni Etkinlik',
  },
  eventForm: {
    title: 'Etkinlik Adı',
    organization: 'Kurum Adı',
    organizationType: 'Kurum Türü',
    center: 'Merkez',
    date: 'Tarih',
    startTime: 'Başlangıç Saati',
    endTime: 'Bitiş Saati',
    duration: 'Süre',
    description: 'Açıklama',
    contactPerson: 'İletişim Kişisi',
    contactName: 'Ad Soyad',
    phone: 'Telefon',
    email: 'E-posta',
    submit: 'Kaydet',
    cancel: 'İptal',
    create: 'Etkinlik Oluştur',
    update: 'Güncelle',
    delete: 'Sil',
    suggestedDurations: 'Önerilen Süreler',
  },
  validation: {
    required: 'Bu alan zorunludur',
    invalidEmail: 'Geçerli bir e-posta adresi giriniz',
    invalidPhone: 'Geçerli bir telefon numarası giriniz',
    timeConflict: 'Bu saatte merkez dolu',
    invalidTimeRange: 'Bitiş saati başlangıç saatinden sonra olmalıdır',
    outsideOperatingHours: 'Etkinlik 08:30-22:00 saatleri arasında olmalıdır',
    minLength: 'En az {min} karakter olmalıdır',
  },
  calendar: {
    today: 'Bugün',
    month: 'Ay',
    week: 'Hafta',
    day: 'Gün',
    list: 'Liste',
    noEvents: 'Etkinlik bulunamadı',
  },
  filter: {
    title: 'Filtrele',
    allCenters: 'Tüm Merkezler',
    allTypes: 'Tüm Türler',
    dateRange: 'Tarih Aralığı',
    clear: 'Temizle',
    apply: 'Uygula',
  },
  event: {
    details: 'Etkinlik Detayları',
    edit: 'Düzenle',
    delete: 'Sil',
    confirmDelete: 'Bu etkinliği silmek istediğinizden emin misiniz?',
    status: {
      pending: 'Beklemede',
      confirmed: 'Onaylandı',
      cancelled: 'İptal Edildi',
    },
  },
  common: {
    loading: 'Yükleniyor...',
    error: 'Bir hata oluştu',
    success: 'İşlem başarılı',
    close: 'Kapat',
    back: 'Geri',
    save: 'Kaydet',
    search: 'Ara',
  },
};

export const TIME_SLOTS = generateTimeSlots();

function generateTimeSlots(): string[] {
  const slots: string[] = [];
  const [startHour, startMinute] = OPERATING_HOURS.start.split(':').map(Number);
  const [endHour, endMinute] = OPERATING_HOURS.end.split(':').map(Number);
  
  let currentHour = startHour;
  let currentMinute = startMinute;
  
  while (currentHour < endHour || (currentHour === endHour && currentMinute <= endMinute)) {
    const timeString = `${String(currentHour).padStart(2, '0')}:${String(currentMinute).padStart(2, '0')}`;
    slots.push(timeString);
    
    currentMinute += OPERATING_HOURS.timeSlotDuration;
    if (currentMinute >= 60) {
      currentHour += Math.floor(currentMinute / 60);
      currentMinute = currentMinute % 60;
    }
  }
  
  return slots;
}
