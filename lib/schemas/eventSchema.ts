import { z } from 'zod';
import { OPERATING_HOURS } from '@/lib/utils/constants';
import { dateUtils } from '@/lib/utils/dateUtils';

const timeRegex = /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/;
const phoneRegex = /^(\+90|0)?[0-9]{10}$/;

export const eventSchema = z.object({
  title: z.string()
    .min(3, 'Etkinlik adı en az 3 karakter olmalıdır')
    .max(100, 'Etkinlik adı en fazla 100 karakter olabilir'),
  
  organizationName: z.string()
    .min(2, 'Kurum adı en az 2 karakter olmalıdır')
    .max(100, 'Kurum adı en fazla 100 karakter olabilir'),
  
  organizationType: z.enum([
    'STK',
    'Dernek',
    'Vakıf',
    'Öğrenci Kulübü',
    'Meslek Odası',
    'Sendika'
  ], { message: 'Geçerli bir kurum türü seçiniz' }),
  
  center: z.enum(['izmit-carsi', 'izmit-fuar', 'gebze'], {
    message: 'Geçerli bir merkez seçiniz'
  }),
  
  date: z.string()
    .min(1, 'Tarih seçimi zorunludur')
    .refine((date) => {
      const selectedDate = new Date(date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return selectedDate >= today;
    }, 'Geçmiş tarih seçilemez'),
  
  startTime: z.string()
    .regex(timeRegex, 'Geçerli bir saat formatı giriniz (HH:mm)')
    .refine((time) => {
      return dateUtils.isWithinOperatingHours(time);
    }, `Başlangıç saati ${OPERATING_HOURS.start} - ${OPERATING_HOURS.end} arasında olmalıdır`),
  
  endTime: z.string()
    .regex(timeRegex, 'Geçerli bir saat formatı giriniz (HH:mm)')
    .refine((time) => {
      return dateUtils.isWithinOperatingHours(time);
    }, `Bitiş saati ${OPERATING_HOURS.start} - ${OPERATING_HOURS.end} arasında olmalıdır`),
  
  description: z.string()
    .max(500, 'Açıklama en fazla 500 karakter olabilir')
    .optional(),
  
  contactPerson: z.object({
    name: z.string()
      .min(2, 'İsim en az 2 karakter olmalıdır')
      .max(100, 'İsim en fazla 100 karakter olabilir'),
    
    phone: z.string()
      .regex(phoneRegex, 'Geçerli bir telefon numarası giriniz (örn: 05551234567)'),
    
    email: z.string()
      .email('Geçerli bir e-posta adresi giriniz')
      .max(100, 'E-posta en fazla 100 karakter olabilir'),
  }),
}).refine((data) => {
  return dateUtils.isValidTimeRange(data.startTime, data.endTime);
}, {
  message: 'Bitiş saati başlangıç saatinden sonra olmalıdır',
  path: ['endTime'],
});

export type EventFormValues = z.infer<typeof eventSchema>;
