import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'sparkles'
  | 'heart'
  | 'layers'
  | 'shirt'
  | 'gift'
  | 'scissors'
  | 'tag'
  | 'crown';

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
    id: 'story-aurora',
    title: 'پیراهن آرورا',
    icon: 'sparkles',
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'پیراهن میدی آرورا با آستین پفی',
        caption:
          'طراحی و دوخت اختصاصی کارگاه کیوتچه با پارچه کتان پاپلین لطیف و کمربند پارچه‌ای.',
        accentLabel: 'کالکشن پیراهن',
        targetProductId: 'cuteche-dress-aurora',
        gradientClass: 'from-[#8F1644] via-[#C42560] to-[#F54586]',
      },
      {
        id: 'st-1-2',
        headline: 'انتخاب رنگ و سایز دقیق پیش از خرید',
        caption:
          'در صفحه محصول می‌توانید رنگ، سایزهای ۱ تا ۳ و وضعیت موجودی نمونه هر سایز را بررسی کنید.',
        accentLabel: 'راهنمای سایز',
        targetProductId: 'cuteche-dress-aurora',
        gradientClass: 'from-[#731036] via-[#B52059] to-[#E93D7B]',
      },
    ],
  },
  {
    id: 'story-crop',
    title: 'کراپ پاپیونی',
    icon: 'heart',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-2-1',
        headline: 'کراپ کبریتی دخترانه مدل روبان',
        caption:
          'برش فیت، جزئیات پاپیون ظریف و رنگ صورتی پاستلی برای ست‌شدن با دامن‌های فاق‌بلند.',
        accentLabel: 'ترند دخترانه',
        targetProductId: 'cuteche-crop-papiyon',
        gradientClass: 'from-[#8F1644] via-[#CC2B66] to-[#F54586]',
      },
    ],
  },
  {
    id: 'story-skirt',
    title: 'دامن پلیسه',
    icon: 'layers',
    slides: [
      {
        id: 'st-3-1',
        headline: 'چین‌های منظم دامن نیلوفر',
        caption:
          'کمرکش راحت و آستر نخی سبک در رنگ کرم شیری؛ مناسب استایل روزمره و مهمانی.',
        accentLabel: 'کالکشن دامن',
        targetProductId: 'cuteche-skirt-plisse',
        gradientClass: 'from-[#7A1139] via-[#A91E53] to-[#DB467C]',
      },
    ],
  },
  {
    id: 'story-shomiz',
    title: 'شومیز لینن',
    icon: 'shirt',
    badge: 'جدید',
    slides: [
      {
        id: 'st-4-1',
        headline: 'خنکی و لطافت شومیز لینن لینا',
        caption:
          'برش آزاد روزمره با دکمه صدفی و بندینک تنظیم آستین در رنگ سبز سدری ملایم.',
        accentLabel: 'دوخت اختصاصی',
        targetProductId: 'cuteche-shomiz-linna',
        gradientClass: 'from-[#731036] via-[#B52059] to-[#E93D7B]',
      },
    ],
  },
  {
    id: 'story-coord',
    title: 'ست دو تکه',
    icon: 'gift',
    slides: [
      {
        id: 'st-5-1',
        headline: 'ست جلیقه و شلواردامنی موکا',
        caption:
          'استایل یک‌دست و مدرن بدون نیاز به ساعت‌ها ست‌کردن؛ تولید مستقیم مجموعه کیوتچه.',
        accentLabel: 'پیشنهاد استایل',
        targetProductId: 'cuteche-set-moka',
        gradientClass: 'from-[#8F1644] via-[#B8205A] to-[#E93D7B]',
      },
    ],
  },
  {
    id: 'story-tailoring',
    title: 'دوخت مستقیم',
    icon: 'scissors',
    slides: [
      {
        id: 'st-6-1',
        headline: 'از طراحی الگو تا دوخت در کیوتچه',
        caption:
          'تمام مراحل طراحی و تولید به‌صورت مستقیم انجام می‌شود تا کیفیت دوخت و قیمت منصفانه کنار هم بمانند.',
        accentLabel: 'مزیت کیوتچه',
        targetProductId: 'cuteche-shomiz-satin',
        gradientClass: 'from-[#9E194C] via-[#CC2B66] to-[#F54586]',
      },
    ],
  },
  {
    id: 'story-denim',
    title: 'دامن جین',
    icon: 'tag',
    slides: [
      {
        id: 'st-7-1',
        headline: 'دامن جین راسته مدل آسمان',
        caption:
          'جین سبک با چاک جلوی متعادل و دوخت مستحکم برای استفاده چهارفصل.',
        accentLabel: 'استایل روزمره',
        targetProductId: 'cuteche-skirt-denim',
        gradientClass: 'from-[#731036] via-[#A81D52] to-[#DB467C]',
      },
    ],
  },
  {
    id: 'story-bow',
    title: 'اکسسوری مو',
    icon: 'crown',
    slides: [
      {
        id: 'st-8-1',
        headline: 'ست اسکرانچی و پاپیون ساتن',
        caption:
          'تکمیل‌کننده جزئیات استایل دخترانه با رنگ هماهنگ لوگوی کیوتچه.',
        accentLabel: 'اکسسوری ست',
        targetProductId: 'cuteche-acc-bowset',
        gradientClass: 'from-[#8F1644] via-[#D12464] to-[#F54586]',
      },
    ],
  },
];
