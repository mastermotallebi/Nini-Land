import type { CategoryId } from './categories';

import heroSismooniImg from '../assets/images/hero_baby_sismooni_banner_1797160473167.jpg';
import strollerImg from '../assets/images/product_adex_stroller_1797160474151.jpg';
import babydayClothesImg from '../assets/images/product_babyday_clothes_1797160475656.jpg';
import diaperBagImg from '../assets/images/product_baby_carrier_bag_1797160475468.jpg';
import feedingSetImg from '../assets/images/product_feeding_bottle_set_1797160475960.jpg';
import nurseryBeddingImg from '../assets/images/product_nursery_bedding_set_1797160475862.jpg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-sismooni',
    eyebrow: 'نی نی لند اصفهان · نمایندگی Adex و Babyday',
    title: 'سیسمونی کامل با آرامش و سلیقه',
    subtitle:
      'کالسکه‌های سبک شهری، پوشاک لطیف نوزاد و ملزومات اتاق کودک — کیفیت و زیبایی برای نخستین روزهای زندگی',
    ctaLabel: 'مشاهده کالسکه Adex',
    targetProductId: 'adex-stroller-pro',
    image: heroSismooniImg,
    gradientBg: 'from-[#24353b] via-[#2d4249] to-[#4f707b]',
  },
  {
    id: 'slide-babyday',
    eyebrow: 'کلکسیون پوشاک نخی Babyday',
    title: 'لطافت پنبه ارگانیک برای پوست نوزاد',
    subtitle:
      'ست‌های ۵ تکه بیمارستانی، بادی و کلاه نوزادی با دوخت نرم و رنگ‌های ملایم مناسب هدیه و سیسمونی',
    ctaLabel: 'مشاهده ست Babyday',
    targetProductId: 'babyday-layette-5pc',
    image: babydayClothesImg,
    gradientBg: 'from-[#2e3330] via-[#4d4a3d] to-[#756b53]',
  },
  {
    id: 'slide-nursery',
    eyebrow: 'تغذیه، خواب و گردش نوزاد',
    title: 'تنوع کامل اکسسوری و کالای خواب',
    subtitle:
      'از تشک گارددار و موسلین تا شیشه‌شیر شیشه‌ای ضدنفخ و کوله‌پشتی‌های جادار مادر و کودک',
    ctaLabel: 'مرور کالای خواب',
    targetCategory: 'nursery',
    image: nurseryBeddingImg,
    gradientBg: 'from-[#26383f] via-[#3a525b] to-[#5d7e89]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-strollers',
    tag: 'برند Adex',
    title: 'کالسکه و صندلی خودرو',
    subtitle: 'ایمن، سبک و تاشو',
    categoryId: 'strollers',
    image: strollerImg,
    surfaceGradient: 'from-[#283b42] via-[#3a525b] to-[#567681]',
  },
  {
    id: 'quad-clothing',
    tag: 'برند Babyday',
    title: 'پوشاک و ست نوزاد',
    subtitle: 'نخ‌پنبه نرم و ضدحساسیت',
    categoryId: 'clothing',
    image: babydayClothesImg,
    surfaceGradient: 'from-[#3b372e] via-[#595141] to-[#7c7259]',
  },
  {
    id: 'quad-feeding',
    tag: 'بهداشت و تغذیه',
    title: 'شیشه‌شیر و حمام نوزاد',
    subtitle: 'طراحی ایمن و فاقد BPA',
    categoryId: 'feeding',
    image: feedingSetImg,
    surfaceGradient: 'from-[#2c3f45] via-[#415c66] to-[#61818b]',
  },
  {
    id: 'quad-accessories',
    tag: 'اکسسوری و هدیه',
    title: 'کیف نوزاد و پک کادویی',
    subtitle: 'همراه همیشگی والدین',
    categoryId: 'accessories',
    image: diaperBagImg,
    surfaceGradient: 'from-[#36342f] via-[#4c4a42] to-[#646b69]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'b-adex', name: 'Adex', subtitle: 'نمایندگی انحصاری در اصفهان' },
  { id: 'b-babyday', name: 'Babyday', subtitle: 'نمایندگی انحصاری پوشاک نوزاد' },
  { id: 'b-niniland', name: 'NiNiLand', subtitle: 'سیسمونی کامل کودک و نوزاد' },
  { id: 'b-adex-travel', name: 'Adex Travel', subtitle: 'کالسکه، کریر و صندلی خودرو' },
  { id: 'b-babyday-org', name: 'Babyday Organic', subtitle: 'ست بیمارستانی و لباس نخی' },
  { id: 'b-adex-care', name: 'Adex Care', subtitle: 'تغذیه ضدنفخ و بهداشت نوزاد' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'b-cloudrest', name: 'Cloud Rest', subtitle: 'تشک گارددار و موسلین نوزادی' },
  { id: 'b-babyday-gift', name: 'Babyday Gift', subtitle: 'پک‌های کادویی سیسمونی' },
  { id: 'b-adex-bag', name: 'Adex Bag', subtitle: 'کوله‌پشتی و ساک لوازم نوزاد' },
  { id: 'b-softtouch', name: 'Soft Touch', subtitle: 'حوله و لوازم حمام کودک' },
  { id: 'b-saferide', name: 'SafeRide', subtitle: 'ایمنی سفر و ایزوفیکس خودرو' },
  { id: 'b-beechcare', name: 'Beech Care', subtitle: 'دندان‌گیر و آویز چوبی تخت' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-strollers',
    title: 'کالسکه و صندلی خودرو Adex',
    subtitle: 'طراحی ارگونومیک برای گردش ایمن از بدو تولد',
    categoryId: 'strollers',
    image: strollerImg,
  },
  {
    id: 'spot-clothing',
    title: 'ست‌های نخی و بیمارستانی Babyday',
    subtitle: 'پارچه لطیف و تنفس‌پذیر مناسب پوست حساس نوزاد',
    categoryId: 'clothing',
    image: babydayClothesImg,
  },
];
