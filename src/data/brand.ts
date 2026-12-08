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
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

const BASE = import.meta.env.BASE_URL || '/';

export const BRAND: BrandConfig = {
  id: 'cuteche',
  persianName: 'کیوتچه',
  latinName: 'Cuteche Style',
  domainTitle: 'طراحی، تولید و فروش پوشاک زنانه و دخترانه',
  slogan: 'طراحی و دوخت اختصاصی، استایل دخترانه با قیمت منصفانه',
  description:
    'پیش‌نمایش فروشگاه اینترنتی کیوتچه — طراحی، دوخت و عرضه مستقیم انواع پوشاک زنانه و دخترانه شامل پیراهن، کراپ، دامن و شومیز با تمرکز بر مدل‌های ترند و قیمت‌گذاری منصفانه.',
  previewNotice: 'پیشنمایش طراحی؛ محصولات، قیمتها، موجودی و شرایط خرید نمونهاند.',
  logoUrl: `${BASE}assets/aistudio/731015566_18051829139549146_9136578244198527788_n_dccf910e.jpg`,
  palette: {
    primary: '#E93D7B',
    primaryHover: '#D12464',
    primarySoft: 'rgba(245, 69, 134, 0.13)',
    secondary: '#0F766E',
    background: '#FFF8FB',
    surface: '#FFFFFF',
    surfaceAlt: '#FEEBF8',
    text: '#2D101D',
    muted: '#7A5364',
    border: '#F7CEE0',
    dark: '#8F1644',
    darkElevated: '#731036',
  },
  searchKeywords: [
    'پیراهن دخترانه',
    'کراپ پاپیونی',
    'دامن پلیسه',
    'شومیز لینن',
    'ست دو تکه',
    'اکسسوری مو',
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
