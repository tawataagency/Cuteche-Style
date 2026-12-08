import type { CategoryId } from './categories';

import heroAtelierImg from '../assets/images/hero_dress_atelier_1796734634731.jpg';
import dressFloralImg from '../assets/images/product_dress_floral_1796734635637.jpg';
import cropTopImg from '../assets/images/product_crop_top_1796734635688.jpg';
import pleatedSkirtImg from '../assets/images/product_pleated_skirt_1796734634962.jpg';
import shomizLinenImg from '../assets/images/product_shomiz_linen_1796734636974.jpg';
import coordSetImg from '../assets/images/product_coord_set_1796734636755.jpg';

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
    id: 'slide-atelier',
    eyebrow: 'کالکشن اختصاصی کیوتچه',
    title: 'طراحی و دوخت با استایل دخترانه',
    subtitle:
      'پیراهن، کراپ، دامن و شومیز با الگوی اختصاصی مجموعه کیوتچه — تولید مستقیم با قیمت منصفانه',
    ctaLabel: 'مشاهده پیراهن آرورا',
    targetProductId: 'cuteche-dress-aurora',
    image: heroAtelierImg,
    gradientBg: 'from-[#8F1644] via-[#C42560] to-[#F54586]',
  },
  {
    id: 'slide-dress',
    eyebrow: 'مدل‌های ترند و خوش‌دوخت',
    title: 'پیراهن‌های میدی و کوتاه کیوتچه',
    subtitle:
      'دوخت تمیز، پارچه‌های لطیف کتان پاپلین و تن‌خور جذاب برای استایل روزمره و مهمانی',
    ctaLabel: 'بررسی مدل‌های پیراهن',
    targetCategory: 'dresses',
    image: dressFloralImg,
    gradientBg: 'from-[#7A1139] via-[#B52059] to-[#E93D7B]',
  },
  {
    id: 'slide-coord',
    eyebrow: 'ست‌های آماده و کاربردی',
    title: 'کراپ، دامن پلیسه و ست موکا',
    subtitle:
      'ترکیب‌های هماهنگ برای دختران جوان و بانوانی که به دنبال استایل خاص و خوش‌قیمت هستند',
    ctaLabel: 'مشاهده ست و اکسسوری',
    targetCategory: 'sets',
    image: coordSetImg,
    gradientBg: 'from-[#8F1644] via-[#A91E53] to-[#DB467C]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-dresses',
    tag: 'دوخت اختصاصی',
    title: 'پیراهن‌های میدی و کوتاه',
    subtitle: 'مدل‌های دخترانه با تن‌خور جذاب',
    categoryId: 'dresses',
    image: dressFloralImg,
    surfaceGradient: 'from-[#8F1644] via-[#C42560] to-[#F54586]',
  },
  {
    id: 'quad-crops',
    tag: 'استایل کژوال',
    title: 'کراپ‌تاپ‌های ترند',
    subtitle: 'کبریتی، پاپیونی و آستین‌بلند',
    categoryId: 'crops',
    image: cropTopImg,
    surfaceGradient: 'from-[#7A1139] via-[#B52059] to-[#E93D7B]',
  },
  {
    id: 'quad-skirts',
    tag: 'ظریف و خوش‌فرم',
    title: 'دامن‌های پلیسه و جین',
    subtitle: 'مناسب ست با کراپ و شومیز',
    categoryId: 'skirts',
    image: pleatedSkirtImg,
    surfaceGradient: 'from-[#9E194C] via-[#CC2B66] to-[#F54586]',
  },
  {
    id: 'quad-blouses',
    tag: 'لینن و ساتن',
    title: 'شومیزهای روزمره و مجلسی',
    subtitle: 'خنک، سبک و بادوام',
    categoryId: 'blouses',
    image: shomizLinenImg,
    surfaceGradient: 'from-[#731036] via-[#A81D52] to-[#DB467C]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'c-atelier', name: 'Cuteche Atelier', subtitle: 'طراحی الگوی اختصاصی در مجموعه' },
  { id: 'c-cotton', name: 'Cotton Poplin', subtitle: 'پارچه کتان پاپلین تنفس‌پذیر' },
  { id: 'c-ribbon', name: 'Blush Ribbon', subtitle: 'جزئیات ظریف پاپیون دخترانه' },
  { id: 'c-fair', name: 'Fair Pricing', subtitle: 'حذف واسطه و قیمت‌گذاری منصفانه' },
  { id: 'c-linen', name: 'Soft Linen', subtitle: 'لینن خنک مناسب استایل روزمره' },
  { id: 'c-stitch', name: 'Fine Stitch', subtitle: 'کنترل کیفیت دوخت و برش' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'c-satin', name: 'Silky Satin', subtitle: 'ساتن لطیف برای شومیزهای مجلسی' },
  { id: 'c-pleat', name: 'Crisp Pleats', subtitle: 'چین‌های منظم دامن‌های پلیسه' },
  { id: 'c-denim', name: 'Light Denim', subtitle: 'جین سبک و مقاوم روزانه' },
  { id: 'c-pastel', name: 'Pastel Mood', subtitle: 'پالت رنگی ملایم و جوان‌پسند' },
  { id: 'c-sizing', name: 'True Sizing', subtitle: 'الگوی متناسب با اندام بانوان' },
  { id: 'c-direct', name: 'Direct Craft', subtitle: 'تولید مستقیم از طراحی تا بسته' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-dresses',
    title: 'پیراهن‌های اختصاصی کیوتچه',
    subtitle: 'مدل‌های آستین‌پفی و چپ‌وراستی با دوخت تمیز',
    categoryId: 'dresses',
    image: dressFloralImg,
  },
  {
    id: 'spot-crop-skirt',
    title: 'ترکیب کراپ و دامن پلیسه',
    subtitle: 'انتخابی محبوب برای استایل دخترانه و ترند',
    categoryId: 'crops',
    image: cropTopImg,
  },
];
