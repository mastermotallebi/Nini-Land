export type CategoryId =
  | 'all'
  | 'strollers'
  | 'clothing'
  | 'nursery'
  | 'feeding'
  | 'accessories';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام لوازم سیسمونی، پوشاک نوزاد، کالسکه و اکسسوری کودک در نی نی لند اصفهان',
  },
  {
    id: 'strollers',
    title: 'کالسکه و صندلی خودرو',
    shortTitle: 'کالسکه',
    description: 'کالسکه‌های تاشو Adex، کریر و صندلی ایمنی خودرو کودک',
  },
  {
    id: 'clothing',
    title: 'پوشاک و ست نوزاد',
    shortTitle: 'پوشاک',
    description: 'ست‌های چندتکه نخی، بادی، کلاه و پاپوش لطیف برند Babyday',
  },
  {
    id: 'nursery',
    title: 'اتاق کودک و کالای خواب',
    shortTitle: 'کالای خواب',
    description: 'تشک گارددار نوزاد، دورپیچ موسلین و آویز موزیکال تخت',
  },
  {
    id: 'feeding',
    title: 'تغذیه، بهداشت و حمام',
    shortTitle: 'تغذیه و حمام',
    description: 'شیشه‌شیر ضدنفخ بدون BPA، پستونک سیلیکونی و ست وان تاشو',
  },
  {
    id: 'accessories',
    title: 'کیف و اکسسوری نوزادی',
    shortTitle: 'اکسسوری',
    description: 'کوله‌پشتی مادر و نوزاد، دندان‌گیر چوبی-سیلیکونی و پک هدیه سیسمونی',
  },
];
