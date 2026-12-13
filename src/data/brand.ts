export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  city: string;
  domainTitle: string;
  slogan: string;
  description: string;
  competitiveEdge: string;
  previewNotice: string;
  logoUrl: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'niniland_isfahan',
  persianName: 'نی نی لند اصفهان',
  latinName: 'NiNiLand',
  city: 'اصفهان',
  domainTitle: 'سیسمونی، پوشاک نوزاد، کالسکه و اکسسوری کودک',
  slogan: 'آرامش، کیفیت و زیبایی برای نخستین روزهای زندگی',
  description:
    'فروشگاه تخصصی نی نی لند اصفهان عرضه‌کننده مجموعه کامل لوازم سیسمونی، پوشاک نوزاد، کالسکه، صندلی خودرو و اکسسوری کودک با تمرکز بر کیفیت، راحتی و تنوع محصولات برندهای Adex و Babyday.',
  competitiveEdge:
    'نمایندگی انحصاری برندهای Adex و Babyday و تنوع کامل ملزومات سیسمونی، پوشاک و اکسسوری نوزاد در اصفهان',
  previewNotice:
    'پیش‌نمایش طراحی فروشگاه؛ محصولات، قیمت‌ها و موجودی نمایشی هستند و سفارش واقعی ثبت نمی‌شود.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/376854826_595457442559714_5176242363723094597_n_891db6c0.jpg`,
  palette: {
    primary: '#4f707b',
    primaryHover: '#3e5a63',
    primarySoft: 'rgba(79, 112, 123, 0.12)',
    secondary: '#756b53',
    background: '#f4f2eb',
    surface: '#ffffff',
    surfaceAlt: '#eae6da',
    text: '#1b1e20',
    muted: '#5b6367',
    border: '#ddd8ca',
    dark: '#2d4249',
    darkElevated: '#3a525b',
  },
  searchKeywords: [
    'کالسکه Adex',
    'ست لباس Babyday',
    'ساک لوازم نوزاد',
    'شیشه‌شیر ضدنفخ',
    'تشک و قنداق نوزادی',
    'پک هدیه سیسمونی',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
