import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'stroller'
  | 'shirt'
  | 'bed'
  | 'milk'
  | 'bag'
  | 'gift'
  | 'bath'
  | 'shield';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-adex-stroller',
    title: 'کالسکه Adex',
    icon: 'stroller',
    badge: 'منتخب',
    slides: [
      {
        id: 'st-1-1',
        headline: 'کالسکه تاشو شهری Adex Comfort Fold',
        caption: 'فریم آلومینیومی سبک، چرخش رو به مادر و جمع‌شدن سریع برای والدین پرمشغله.',
        accentLabel: 'برند Adex',
        targetProductId: 'adex-stroller-pro',
        gradientClass: 'from-[#283b42] via-[#3a525b] to-[#4f707b]',
      },
      {
        id: 'st-1-2',
        headline: 'انتخاب رنگ و پکیج کریر',
        caption: 'در صفحه کالا می‌توانید رنگ بدنه و نسخه تک یا ست با کریر را بررسی کنید.',
        accentLabel: 'تنوع سیسمونی',
        targetProductId: 'adex-stroller-pro',
        gradientClass: 'from-[#24353b] via-[#4f707b] to-[#2d4249]',
      },
    ],
  },
  {
    id: 'story-babyday-set',
    title: 'لباس Babyday',
    icon: 'shirt',
    badge: 'جدید',
    slides: [
      {
        id: 'st-2-1',
        headline: 'ست ۵ تکه بیمارستانی Babyday',
        caption: 'بادی دکمه‌بغل، شلوار، کلاه، دستکش و پیشبند با پارچه نخی لطیف و تنفس‌پذیر.',
        accentLabel: 'برند Babyday',
        targetProductId: 'babyday-layette-5pc',
        gradientClass: 'from-[#3b372e] via-[#595141] to-[#756b53]',
      },
    ],
  },
  {
    id: 'story-nursery-nest',
    title: 'کالای خواب',
    icon: 'bed',
    slides: [
      {
        id: 'st-3-1',
        headline: 'تشک گارددار و موسلین نوزادی',
        caption: 'پارچه موسلین دولایه و کاور قابل شست‌وشو برای خواب آرام و ایمن نوزاد.',
        accentLabel: 'اتاق کودک',
        targetProductId: 'niniland-nest-swaddle',
        gradientClass: 'from-[#2c3f45] via-[#415c66] to-[#5d7e89]',
      },
    ],
  },
  {
    id: 'story-feeding-set',
    title: 'شیشه‌شیر',
    icon: 'milk',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-4-1',
        headline: 'شیشه‌شیر شیشه‌ای ضدنفخ Adex',
        caption: 'شیشه مقاوم به حرارت و فاقد BPA به همراه پستونک سیلیکونی و برس شست‌وشو.',
        accentLabel: 'تغذیه سالم',
        targetProductId: 'adex-feeding-care-set',
        gradientClass: 'from-[#2d4249] via-[#435d5e] to-[#5d7b7e]',
      },
    ],
  },
  {
    id: 'story-diaper-bag',
    title: 'ساک نوزاد',
    icon: 'bag',
    slides: [
      {
        id: 'st-5-1',
        headline: 'کوله‌پشتی لوازم مادر و نوزاد Adex',
        caption: '۱۲ محفظه مجزا، جیب عایق شیشه‌شیر و قلاب اتصال آسان به دسته کالسکه.',
        accentLabel: 'همراه گردش',
        targetProductId: 'adex-diaper-backpack',
        gradientClass: 'from-[#36342f] via-[#4c4a42] to-[#4f707b]',
      },
    ],
  },
  {
    id: 'story-gift-box',
    title: 'پک هدیه',
    icon: 'gift',
    slides: [
      {
        id: 'st-6-1',
        headline: 'جعبه کادویی پاپوش و جوراب Babyday',
        caption: 'انتخابی آماده و شکیل در رنگ‌های خنثی برای تبریک تولد نوزاد.',
        accentLabel: 'هدیه نوزادی',
        targetProductId: 'babyday-gift-box',
        gradientClass: 'from-[#38342d] via-[#595141] to-[#4f707b]',
      },
    ],
  },
  {
    id: 'story-bath-set',
    title: 'حمام نوزاد',
    icon: 'bath',
    slides: [
      {
        id: 'st-7-1',
        headline: 'وان حمام تاشو با پایه ضدلغزش',
        caption: 'طراحی کم‌جا با درپوش تخلیه سریع، مناسب حمام‌های آپارتمانی.',
        accentLabel: 'بهداشت کودک',
        targetProductId: 'niniland-bath-tub-set',
        gradientClass: 'from-[#26383f] via-[#3e5a63] to-[#5b7b85]',
      },
    ],
  },
  {
    id: 'story-car-seat',
    title: 'صندلی خودرو',
    icon: 'shield',
    slides: [
      {
        id: 'st-8-1',
        headline: 'صندلی ایمنی خودرو Adex SafeRide',
        caption: 'نصب ایزوفیکس، محافظ ضربه جانبی و کمربند ایمنی پنج‌نقطه‌ای.',
        accentLabel: 'ایمنی سفر',
        targetProductId: 'adex-carseat-isofix',
        gradientClass: 'from-[#24353b] via-[#3a525b] to-[#4f707b]',
      },
    ],
  },
];
