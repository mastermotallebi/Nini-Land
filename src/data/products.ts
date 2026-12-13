import type { CategoryId } from './categories';

import strollerImg from '../assets/images/product_adex_stroller_1797160474151.jpg';
import babydayClothesImg from '../assets/images/product_babyday_clothes_1797160475656.jpg';
import diaperBagImg from '../assets/images/product_baby_carrier_bag_1797160475468.jpg';
import feedingSetImg from '../assets/images/product_feeding_bottle_set_1797160475960.jpg';
import nurseryBeddingImg from '../assets/images/product_nursery_bedding_set_1797160475862.jpg';
import cribMobileSvg from '../assets/images/product_crib_mobile.svg';
import babyBathSvg from '../assets/images/product_baby_bath_set.svg';
import carSeatSvg from '../assets/images/product_car_seat.svg';
import giftBoxSvg from '../assets/images/product_baby_socks_gift.svg';
import pacifierClipSvg from '../assets/images/product_pacifier_clip.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'adex-stroller-pro',
    title: 'کالسکه تاشو شهری Adex مدل Comfort Fold همراه سایه‌بان ضد آفتاب',
    englishModel: 'Adex Comfort Fold Stroller',
    brandName: 'Adex',
    categoryId: 'strollers',
    categoryLabel: 'کالسکه و صندلی خودرو',
    image: strollerImg,
    gallery: [strollerImg, diaperBagImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'منتخب سیسمونی',
    bestSellerRank: 1,
    shortDescription:
      'کالسکه سبک با فریم آلومینیومی، نشیمن رو به مادر و رو به محیط، کمک‌فنر چهارچرخ و قابلیت جمع‌شدن یک‌دستی.',
    fullDescription:
      'این مدل نمونه از کالسکه Adex با تمرکز بر حرکت نرم در مسیرهای شهری و راحتی نوزاد از بدو تولد طراحی شده است. پارچه تنفس‌پذیر با رنگ‌بندی خنثی، کمربند ایمنی پنج‌نقطه‌ای و سبد جادار زیر کالسکه از ویژگی‌های نمایشی این محصول است.',
    variants: [
      {
        id: 'adex-stroller-oat',
        label: 'کرمی کنفی · نسخه استاندارد شهری',
        colorName: 'کرمی کنفی',
        colorHex: '#b8a994',
        optionGroupLabel: 'نوع پکیج',
        optionValue: 'کالسکه تک · از بدو تولد تا ۳۶ ماه',
        price: 16800000,
        originalPrice: 18500000,
        stock: 6,
        image: strollerImg,
      },
      {
        id: 'adex-stroller-slate',
        label: 'طوسی مه‌آلود · ست کریر و کالسکه',
        colorName: 'طوسی مه‌آلود',
        colorHex: '#43626d',
        optionGroupLabel: 'نوع پکیج',
        optionValue: 'ست کالسکه + سبد کریر هماهنگ',
        price: 21400000,
        originalPrice: 23200000,
        stock: 4,
        image: strollerImg,
      },
      {
        id: 'adex-stroller-charcoal',
        label: 'ذغالی مات · ست کامل مسافرتی',
        colorName: 'ذغالی مات',
        colorHex: '#2c3138',
        optionGroupLabel: 'نوع پکیج',
        optionValue: 'ست کالسکه + کاور باران و کاور پا',
        price: 19200000,
        stock: 0,
        image: strollerImg,
      },
    ],
    specs: [
      { label: 'برند (نمونه)', value: 'Adex' },
      { label: 'بازه سنی پیشنهادی', value: 'بدو تولد تا ۳۶ ماهگی (تحمل وزن نمونه تا ۱۸ کیلوگرم)' },
      { label: 'جنس شاسی', value: 'آلومینیوم سبک با اتصالات تاشو' },
      { label: 'حالت‌های پشتی', value: 'تنظیم سه‌حالته خواب کامل، نیمه‌نشسته و نشسته' },
      { label: 'چرخ‌ها و ترمز', value: 'چرخ‌های جلو چرخان ۳۶۰ درجه با قفل و ترمز پدالی عقب' },
    ],
    faqs: [
      {
        question: 'آیا صندلی کالسکه قابلیت چرخش رو به مادر را دارد؟',
        answer: 'در مشخصات نمونه این مدل، نشیمن به‌صورت دوطرفه (رو به والدین و رو به جلو) طراحی شده است.',
      },
      {
        question: 'هنگام جمع‌شدن چه فضایی در صندوق خودرو اشغال می‌کند؟',
        answer: 'به‌دلیل طراحی تاشوی کتابی و چرخ‌های قابل جداشدن، برای صندوق اغلب خودروهای سواری مناسب است.',
      },
    ],
  },
  {
    id: 'babyday-layette-5pc',
    title: 'ست ۵ تکه بیمارستانی نوزاد Babyday مدل Organic Soft نخ‌پنبه',
    englishModel: 'Babyday 5-Piece Layette Set',
    brandName: 'Babyday',
    categoryId: 'clothing',
    categoryLabel: 'پوشاک و ست نوزاد',
    image: babydayClothesImg,
    gallery: [babydayClothesImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پرفروش نوزادی',
    bestSellerRank: 2,
    shortDescription:
      'شامل بادی آستین‌بلند دکمه‌بغل، شلوار جوراب‌دار، کلاه گره‌دار، دستکش ضدخراش و پیشبند نخی.',
    fullDescription:
      'ست لباس نوزادی Babyday با بافت نرم نخ‌پنبه ارگانیک و دوخت بدون حساسیت، گزینه‌ای کاربردی برای روزهای نخست تولد و ساک بیمارستان است. طراحی دکمه‌خور کناری تعویض لباس نوزاد را بسیار ساده می‌کند.',
    variants: [
      {
        id: 'babyday-5pc-cream-03',
        label: 'شیری و سبز مریم‌گلی · سایز ۰ تا ۳ ماه',
        colorName: 'شیری و سبز مریم‌گلی',
        colorHex: '#d8d0c1',
        optionGroupLabel: 'سایز لباس',
        optionValue: '۰ تا ۳ ماه (قد ۵۶ تا ۶۲ سانتی‌متر)',
        price: 1890000,
        originalPrice: 2150000,
        stock: 14,
        image: babydayClothesImg,
      },
      {
        id: 'babyday-5pc-sage-36',
        label: 'سبز ملایم · سایز ۳ تا ۶ ماه',
        colorName: 'سبز ملایم',
        colorHex: '#7d938f',
        optionGroupLabel: 'سایز لباس',
        optionValue: '۳ تا ۶ ماه (قد ۶۲ تا ۶۸ سانتی‌متر)',
        price: 1980000,
        stock: 9,
        image: babydayClothesImg,
      },
    ],
    specs: [
      { label: 'برند (نمونه)', value: 'Babyday' },
      { label: 'جنس پارچه', value: '۱۰۰٪ نخ‌پنبه لطیف و تنفس‌پذیر (اطلاعات نمونه)' },
      { label: 'تعداد اقلام', value: '۵ تکه (بادی دکمه‌بغل، شلوار، کلاه، دستکش، پیشبند)' },
      { label: 'نحوه شست‌وشو', value: 'شست‌وشوی ملایم با دمای ۳۰ درجه سانتی‌گراد' },
    ],
    faqs: [
      {
        question: 'آیا دکمه‌های بادی با پوست حساس نوزاد تماس دارند؟',
        answer: 'دکمه‌ها در لبه کناری و با نوار محافظ داخلی دوخته شده‌اند تا کمترین تماس مستقیم را با پوست نوزاد داشته باشند.',
      },
    ],
  },
  {
    id: 'niniland-nest-swaddle',
    title: 'ست تشک گارددار و قنداق موسلین نوزادی مدل Cloud Rest',
    englishModel: 'NiNiLand Cloud Nest & Muslin Set',
    brandName: 'Babyday',
    categoryId: 'nursery',
    categoryLabel: 'اتاق کودک و کالای خواب',
    image: nurseryBeddingImg,
    gallery: [nurseryBeddingImg, cribMobileSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'تشک آغوشی قابل شست‌وشو با دیواره محافظ نرم و دو عدد دورپیچ موسلین تنفس‌پذیر.',
    fullDescription:
      'مجموعه خواب نوزاد Cloud Rest حس آرامش و امنیت را هنگام استراحت روزانه نوزاد فراهم می‌کند. کاور زیپ‌دار قابل جداشدن و پارچه موسلین دولایه جریان هوا را به‌خوبی عبور می‌دهند.',
    variants: [
      {
        id: 'nest-mist-blue',
        label: 'آبی مه‌آلود · ست تشک + ۲ دورپیچ',
        colorName: 'آبی مه‌آلود',
        colorHex: '#89a3b2',
        optionGroupLabel: 'ابعاد و پکیج',
        optionValue: 'تشک ۸۵×۵۰ سانتی‌متر + ۲ عدد موسلین',
        price: 3450000,
        originalPrice: 3890000,
        stock: 8,
        image: nurseryBeddingImg,
      },
      {
        id: 'nest-oat-ivory',
        label: 'نخودی شیری · تشک گارددار تک',
        colorName: 'نخودی شیری',
        colorHex: '#e5dfd3',
        optionGroupLabel: 'ابعاد و پکیج',
        optionValue: 'تشک ۸۵×۵۰ سانتی‌متر + بالش فرم‌دهی',
        price: 2790000,
        stock: 5,
        image: nurseryBeddingImg,
      },
    ],
    specs: [
      { label: 'جنس رویه', value: 'پارچه نخی و موسلین ضدتعریق (اطلاعات نمونه)' },
      { label: 'الیاف داخلی', value: 'الیاف ضدحساسیت قابل شست‌وشو با قابلیت حفظ فرم' },
      { label: 'مناسب برای', value: 'بدو تولد تا ۸ ماهگی' },
      { label: 'شست‌وشو', value: 'کاور بیرونی با زیپ مخفی جدا و شسته می‌شود' },
    ],
    faqs: [
      {
        question: 'آیا می‌توان تشک را داخل ماشین لباسشویی شست؟',
        answer: 'بله، کاور بیرونی به‌راحتی جدا شده و با برنامه شست‌وشوی ملایم قابل شست‌وشو است.',
      },
    ],
  },
  {
    id: 'adex-diaper-backpack',
    title: 'کوله‌پشتی لوازم مادر و نوزاد Adex مدل Multi-Pocket همراه کاور فلاسک',
    englishModel: 'Adex Traveler Diaper Backpack',
    brandName: 'Adex',
    categoryId: 'accessories',
    categoryLabel: 'کیف و اکسسوری نوزادی',
    image: diaperBagImg,
    gallery: [diaperBagImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'کوله جادار ضدآب با محفظه عایق حرارتی شیشه‌شیر، جیب دستمال مرطوب و آویز اتصال به دسته کالسکه.',
    fullDescription:
      'طراحی ارگونومیک و تفکیک هوشمندانه جیب‌ها در کوله‌پشتی Adex به والدین کمک می‌کند وسایل تعویض، پوشاک اضافه و تغذیه نوزاد را همیشه منظم و در دسترس نگه دارند.',
    variants: [
      {
        id: 'bag-taupe-std',
        label: 'بژ خاکستری · همراه کاور حرارتی شیشه‌شیر',
        colorName: 'بژ خاکستری',
        colorHex: '#7d746b',
        optionGroupLabel: 'مدل و متعلقات',
        optionValue: 'کوله + زیرانداز تعویض + کاور عایق',
        price: 2950000,
        originalPrice: 3350000,
        stock: 11,
        image: diaperBagImg,
      },
      {
        id: 'bag-slate-std',
        label: 'سرمه‌ای دودی · نسخه استاندارد',
        colorName: 'سرمه‌ای دودی',
        colorHex: '#43626d',
        optionGroupLabel: 'مدل و متعلقات',
        optionValue: 'کوله + قلاب کالسکه',
        price: 2680000,
        stock: 7,
        image: diaperBagImg,
      },
    ],
    specs: [
      { label: 'برند (نمونه)', value: 'Adex' },
      { label: 'تعداد محفظه', value: '۱۲ جیب مجزا شامل جیب عایق شیشه‌شیر و جیب دستمال' },
      { label: 'جنس رویه', value: 'پارچه آکسفورد مقاوم در برابر پاشش آب با دسته چرم مصنوعی' },
      { label: 'نحوه حمل', value: 'دوشی ارگونومیک، دستی و اتصال به دسته کالسکه' },
    ],
    faqs: [
      {
        question: 'آیا زیرانداز تعویض پوشک همراه کیف ارائه می‌شود؟',
        answer: 'در نسخه همراه کاور حرارتی، زیرانداز تعویض تاشو و ضدآب نیز داخل کوله قرار دارد.',
      },
    ],
  },
  {
    id: 'adex-feeding-care-set',
    title: 'ست تغذیه و شیشه‌شیر شیشه‌ای ضدنفخ Adex مدل Pure Glass بدون BPA',
    englishModel: 'Adex Anti-Colic Feeding Set',
    brandName: 'Adex',
    categoryId: 'feeding',
    categoryLabel: 'تغذیه، بهداشت و حمام',
    image: feedingSetImg,
    gallery: [feedingSetImg, pacifierClipSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'دو عدد شیشه‌شیر پیرکس مقاوم به حرارت، سه عدد پستونک سیلیکونی نرم و برس شست‌وشوی دسته چوبی.',
    fullDescription:
      'این مجموعه نمونه برای تغذیه آرام و بهداشتی نوزاد تهیه شده است. سری سیلیکونی با سوپاپ ضدنفخ از ورود هوای اضافی جلوگیری کرده و بدنه شیشه‌ای بوروسیلیکات به سادگی استریل می‌شود.',
    variants: [
      {
        id: 'feed-set-sage',
        label: 'سبز مریم‌گلی و شیری · ست ۵ تکه کامل',
        colorName: 'سبز مریم‌گلی',
        colorHex: '#8ea399',
        optionGroupLabel: 'ظرفیت شیشه‌ها',
        optionValue: '۱۵۰ میلی‌لیتر + ۲۶۰ میلی‌لیتر + پستونک و برس',
        price: 1640000,
        originalPrice: 1890000,
        stock: 15,
        image: feedingSetImg,
      },
      {
        id: 'feed-set-cream',
        label: 'کرمی خاکی · پک دو عددی شیشه‌شیر',
        colorName: 'کرمی خاکی',
        colorHex: '#c7b8a3',
        optionGroupLabel: 'ظرفیت شیشه‌ها',
        optionValue: '۱۵۰ میلی‌لیتر + ۲۶۰ میلی‌لیتر',
        price: 1190000,
        stock: 12,
        image: feedingSetImg,
      },
    ],
    specs: [
      { label: 'برند (نمونه)', value: 'Adex' },
      { label: 'جنس بدنه شیشه', value: 'شیشه بوروسیلیکات مقاوم به شوک حرارتی و فاقد BPA' },
      { label: 'جنس سرشیشه و پستونک', value: 'سیلیکون پزشکی نرم با سیستم ضدنفخ' },
      { label: 'روش ضدعفونی', value: 'قابل شست‌وشو در استریلایزر بخار و آب جوش' },
    ],
    faqs: [
      {
        question: 'سرشیشه همراه بسته برای چه سنی مناسب است؟',
        answer: 'در نسخه نمونه، سرشیشه جریان آهسته مناسب بدو تولد تا ۳ ماهگی روی بطری ۱۵۰ میلی‌لیتری نصب شده است.',
      },
    ],
  },
  {
    id: 'adex-carseat-isofix',
    title: 'صندلی ایمنی خودرو کودک Adex مدل SafeRide دارای ایزوفیکس',
    englishModel: 'Adex SafeRide ISOFIX Seat',
    brandName: 'Adex',
    categoryId: 'strollers',
    categoryLabel: 'کالسکه و صندلی خودرو',
    image: carSeatSvg,
    gallery: [carSeatSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'صندلی خودرو ایمن با تکیه‌گاه سر قابل تنظیم، محافظ ضربه جانبی و نصب ایزوفیکس یا کمربند خودرو.',
    fullDescription:
      'SafeRide با تشکچه طبی مخصوص نوزاد و فوم جاذب ضربه در طرفین، همراهی مطمئن از نخستین سفرهای نوزاد تا سن کودکی است.',
    variants: [
      {
        id: 'carseat-slate',
        label: 'طوسی و آبی نفتی · گروه ۰ تا ۳ (بدو تولد تا ۳۶ کیلو)',
        colorName: 'طوسی و آبی نفتی',
        colorHex: '#43626d',
        optionGroupLabel: 'گروه وزنی',
        optionValue: 'Group 0+1/2/3 (۰ تا ۳۶ کیلوگرم)',
        price: 11900000,
        originalPrice: 13200000,
        stock: 5,
        image: carSeatSvg,
      },
      {
        id: 'carseat-charcoal',
        label: 'ذغالی بژ · گروه ۰ تا ۲',
        colorName: 'ذغالی بژ',
        colorHex: '#323840',
        optionGroupLabel: 'گروه وزنی',
        optionValue: 'Group 0+1/2 (۰ تا ۲۵ کیلوگرم)',
        price: 9800000,
        stock: 3,
        image: carSeatSvg,
      },
    ],
    specs: [
      { label: 'برند (نمونه)', value: 'Adex' },
      { label: 'سیستم نصب', value: 'اتصال ISOFIX + بند Top Tether و کمربند سه‌نقطه‌ای' },
      { label: 'کمربند ایمنی', value: 'پنج‌نقطه‌ای با پد شانه‌ای ضدلغزش' },
      { label: 'روکش', value: 'پارچه نرم قابل جداشدن و شست‌وشو' },
    ],
    faqs: [
      {
        question: 'آیا روی خودروهای بدون ایزوفیکس هم نصب می‌شود؟',
        answer: 'بله، در مشخصات نمونه این صندلی امکان نصب استاندارد با کمربند ایمنی خودرو نیز در نظر گرفته شده است.',
      },
    ],
  },
  {
    id: 'babyday-gift-box',
    title: 'پک هدیه سیسمونی Babyday شامل پاپوش، جوراب و دستمال نخی در جعبه کادویی',
    englishModel: 'Babyday Newborn Gift Box',
    brandName: 'Babyday',
    categoryId: 'accessories',
    categoryLabel: 'کیف و اکسسوری نوزادی',
    image: giftBoxSvg,
    gallery: [giftBoxSvg],
    hasVariants: false,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'بسته‌بندی هدیه شکیل با روبان، مناسب تبریک تولد نوزاد و تکمیل سبد سیسمونی.',
    fullDescription:
      'این پک هدیه Babyday با ترکیب رنگ خنثی و جعبه اختصاصی، انتخابی آماده و بدون نیاز به بسته‌بندی مجدد برای هدیه‌دادن به والدین نوزاد است.',
    variants: [
      {
        id: 'gift-box-std',
        label: 'ست هدیه خنثی (۰ تا ۶ ماه)',
        colorName: 'نخودی و سبز مریم‌گلی',
        colorHex: '#8aa29e',
        optionGroupLabel: 'محتویات بسته',
        optionValue: '۲ جفت پاپوش + ۲ جفت جوراب + جعبه هدیه',
        price: 890000,
        originalPrice: 1050000,
        stock: 18,
        image: giftBoxSvg,
      },
    ],
    specs: [
      { label: 'برند (نمونه)', value: 'Babyday' },
      { label: 'سایز مناسب', value: 'بدو تولد تا ۶ ماهگی' },
      { label: 'جنس بافت', value: 'پنبه شانه‌شده نرم و بدون پرزدهی' },
    ],
    faqs: [
      {
        question: 'آیا برای دختر و پسر هر دو مناسب است؟',
        answer: 'بله، پالت رنگ خنثی و ظریف این پک برای نوزاد دختر و پسر کاملاً مناسب است.',
      },
    ],
  },
  {
    id: 'niniland-bath-tub-set',
    title: 'ست وان حمام تاشو نوزاد به همراه تشکچه شناور و حوله کلاه‌دار',
    englishModel: 'NiNiLand FoldBath Care Set',
    brandName: 'Adex',
    categoryId: 'feeding',
    categoryLabel: 'تغذیه، بهداشت و حمام',
    image: babyBathSvg,
    gallery: [babyBathSvg],
    hasVariants: false,
    bestSellerRank: 8,
    shortDescription:
      'وان حمام با پایه‌های ضدلغزش تاشو، درپوش تخلیه آب و فضای کم در حمام.',
    fullDescription:
      'وان تاشوی نوزاد با ضخامت جمع‌شده تنها ۹ سانتی‌متر و پایه‌های مستحکم، شست‌وشوی نوزاد را در آپارتمان‌ها ساده و ایمن می‌کند.',
    variants: [
      {
        id: 'bath-mist-std',
        label: 'سفید و آبی مه‌آلود · ست کامل',
        colorName: 'سفید و آبی مه‌آلود',
        colorHex: '#43626d',
        optionGroupLabel: 'سایز وان',
        optionValue: 'طول ۸۲ سانتی‌متر · تاشو',
        price: 2350000,
        stock: 9,
        image: babyBathSvg,
      },
    ],
    specs: [
      { label: 'جنس بدنه', value: 'پلی‌پروپیلن و سیلیکون تاشو بدون مواد مضر' },
      { label: 'پایه‌ها', value: 'قفل‌شونده با لاستیک ضدلغزش' },
      { label: 'امکانات', value: 'درپوش تخلیه کف و قلاب آویز دیواری' },
    ],
    faqs: [
      {
        question: 'تا چه سنی می‌توان از این وان استفاده کرد؟',
        answer: 'با ابعاد استاندارد ۸۲ سانتی‌متری، از بدو تولد تا حدود ۲ سالگی قابل استفاده است.',
      },
    ],
  },
  {
    id: 'niniland-crib-mobile',
    title: 'آویز موزیکال چوبی تخت نوزاد با عروسک‌های نمدی دست‌دوز',
    englishModel: 'NiNiLand Wooden Melody Mobile',
    brandName: 'Babyday',
    categoryId: 'nursery',
    categoryLabel: 'اتاق کودک و کالای خواب',
    image: cribMobileSvg,
    gallery: [cribMobileSvg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'آویز چوبی با ملودی لالایی ملایم، حرکت چرخشی آرام و طرح ابر، ماه و ستاره.',
    fullDescription:
      'آویز تخت کودک با رنگ‌های آرامش‌بخش و عروسک‌های نمدی سبک به تقویت تمرکز دیداری و ایجاد فضای دلنشین کنار گهواره یا تخت نوزاد کمک می‌کند.',
    variants: [
      {
        id: 'mobile-wood-std',
        label: 'چوب طبیعی و نمد خنثی',
        colorName: 'چوب طبیعی و خاکستری',
        colorHex: '#a68a64',
        optionGroupLabel: 'نوع نصب',
        optionValue: 'گیره قابل تنظیم برای تخت و گهواره',
        price: 1480000,
        originalPrice: 1690000,
        stock: 10,
        image: cribMobileSvg,
      },
    ],
    specs: [
      { label: 'جنس پایه', value: 'چوب راش پرداخت‌شده با لبه گرد' },
      { label: 'جنس آویزها', value: 'نمد نرم و الیاف سبک' },
      { label: 'نحوه نصب', value: 'بست پیچی سازگار با انواع تخت نوزاد' },
    ],
    faqs: [
      {
        question: 'آیا روی نرده تخت‌های چوبی استاندارد بسته می‌شود؟',
        answer: 'بله، گیره پیچی با پد محافظ بدون ایجاد خط‌وخش روی نرده‌های تخت نصب می‌شود.',
      },
    ],
  },
  {
    id: 'adex-pacifier-teether',
    title: 'بند پستونک و دندان‌گیر چوبی-سیلیکونی Adex طرح خرگوش',
    englishModel: 'Adex Beech & Silicone Teether Clip',
    brandName: 'Adex',
    categoryId: 'accessories',
    categoryLabel: 'کیف و اکسسوری نوزادی',
    image: pacifierClipSvg,
    gallery: [pacifierClipSvg],
    hasVariants: false,
    shortDescription:
      'دندان‌گیر نرم مخصوص دوران رویش دندان همراه با گیره چوبی ضدزنگ برای اتصال به لباس.',
    fullDescription:
      'ترکیب مهره‌های سیلیکونی خوراکی فاقد BPA و حلقه چوب راش طبیعی به تسکین لثه نوزاد کمک می‌کند و از افتادن پستونک یا دندان‌گیر روی زمین جلوگیری می‌نماید.',
    variants: [
      {
        id: 'teether-bunny-std',
        label: 'بژ و سبز مریم‌گلی',
        colorName: 'بژ و سبز مریم‌گلی',
        colorHex: '#c5a379',
        optionGroupLabel: 'مناسب سن',
        optionValue: '۳ ماه به بالا · فاقد BPA',
        price: 420000,
        stock: 22,
        image: pacifierClipSvg,
      },
    ],
    specs: [
      { label: 'برند (نمونه)', value: 'Adex' },
      { label: 'متریال', value: 'سیلیکون گرید غذایی بدون BPA + چوب طبیعی' },
      { label: 'طول بند', value: '۲۲ سانتی‌متر مطابق استاندارد ایمنی نوزاد' },
    ],
    faqs: [],
  },
  {
    id: 'babyday-romper-set',
    title: 'پک دو عددی سرهمی و بادی آستین‌کوتاه نخی Babyday مدل Everyday',
    englishModel: 'Babyday Cotton Bodysuit Duo',
    brandName: 'Babyday',
    categoryId: 'clothing',
    categoryLabel: 'پوشاک و ست نوزاد',
    image: babydayClothesImg,
    gallery: [babydayClothesImg],
    hasVariants: true,
    shortDescription:
      'دو عدد بادی نخی روزمره با یقه پاکتی و دکمه فاق ضدحساسیت، مناسب چهار فصل.',
    fullDescription:
      'بادی‌های روزمره Babyday با پارچه کشسان طبیعی و الگوهای استاندارد برای راحتی کامل هنگام خواب و حرکت نوزاد طراحی شده‌اند.',
    variants: [
      {
        id: 'romper-36-ivory',
        label: 'نخودی و کرم · سایز ۳ تا ۶ ماه',
        colorName: 'نخودی و کرم',
        colorHex: '#e2d9c8',
        optionGroupLabel: 'سایز لباس',
        optionValue: '۳ تا ۶ ماه',
        price: 960000,
        originalPrice: 1120000,
        stock: 16,
        image: babydayClothesImg,
      },
      {
        id: 'romper-69-sage',
        label: 'سبز روشن و سفید · سایز ۶ تا ۹ ماه',
        colorName: 'سبز روشن',
        colorHex: '#8aa29e',
        optionGroupLabel: 'سایز لباس',
        optionValue: '۶ تا ۹ ماه',
        price: 990000,
        stock: 11,
        image: babydayClothesImg,
      },
    ],
    specs: [
      { label: 'برند (نمونه)', value: 'Babyday' },
      { label: 'تعداد در بسته', value: '۲ عدد بادی نخی' },
      { label: 'مدل یقه', value: 'پاکتی برای تعویض آسان بدون کشیدن لباس روی سر' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
