import type { CategoryId } from './categories';

import dressFloralImg from '../assets/images/product_dress_floral_1796734635637.jpg';
import cropTopImg from '../assets/images/product_crop_top_1796734635688.jpg';
import pleatedSkirtImg from '../assets/images/product_pleated_skirt_1796734634962.jpg';
import shomizLinenImg from '../assets/images/product_shomiz_linen_1796734636974.jpg';
import coordSetImg from '../assets/images/product_coord_set_1796734636755.jpg';
import satinBlouseSvg from '../assets/images/product_satin_blouse.svg';
import denimSkirtSvg from '../assets/images/product_denim_skirt.svg';
import wrapDressSvg from '../assets/images/product_wrap_dress.svg';
import bowCropSvg from '../assets/images/product_bow_crop.svg';
import silkBowSetSvg from '../assets/images/product_silk_scrunchie_scarf.svg';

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
    id: 'cuteche-dress-aurora',
    title: 'پیراهن میدی آستین‌پفی کیوتچه مدل آرورا',
    englishModel: 'Cuteche Aurora Midi Dress',
    brandName: 'Cuteche Style',
    categoryId: 'dresses',
    categoryLabel: 'پیراهن',
    image: dressFloralImg,
    gallery: [dressFloralImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'پیراهن میدی یقه مربعی با آستین پفی و کمربند پارچه‌ای؛ طراحی و دوخت اختصاصی کارگاه کیوتچه (اطلاعات نمونه).',
    fullDescription:
      'مدل نمونه آرورا یکی از طرح‌های شاخص مجموعه کیوتچه است که با الگوی اختصاصی از مرحله طراحی تا دوخت آماده می‌شود. پارچه کتان پاپلین تنفس‌پذیر و ایستایی مرتب دامن کلوش، آن را برای استایل روزانه و مهمانی‌های دخترانه با قیمتی منصفانه مناسب کرده است.',
    variants: [
      {
        id: 'aurora-rose-s1',
        label: 'رز پودری · سایز ۱ (۳۶ تا ۳۸)',
        colorName: 'رز پودری',
        colorHex: '#D98C99',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۱ (۳۶ تا ۳۸)',
        price: 1280000,
        originalPrice: 1490000,
        stock: 9,
        image: dressFloralImg,
      },
      {
        id: 'aurora-rose-s2',
        label: 'رز پودری · سایز ۲ (۴۰ تا ۴۲)',
        colorName: 'رز پودری',
        colorHex: '#D98C99',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۲ (۴۰ تا ۴۲)',
        price: 1280000,
        originalPrice: 1490000,
        stock: 6,
        image: dressFloralImg,
      },
      {
        id: 'aurora-blush-s3',
        label: 'صورتی ملایم · سایز ۳ (۴۴)',
        colorName: 'صورتی ملایم',
        colorHex: '#F3B6C3',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۳ (۴۴)',
        price: 1320000,
        stock: 0,
        image: dressFloralImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'کتان پاپلین سبک و تنفس‌پذیر' },
      { label: 'مدل یقه و آستین', value: 'یقه مربعی · آستین پفی کش‌دوزی‌شده' },
      { label: 'قد پیراهن', value: 'حدود ۱۱۵ سانتی‌متر (میدی)' },
      { label: 'تولید و دوخت', value: 'طراحی و دوخت اختصاصی مجموعه کیوتچه' },
      { label: 'راهنمای شستشو', value: 'شستشو با آب سرد و دور ملایم لباسشویی' },
    ],
    faqs: [
      {
        question: 'آیا کمربند همراه پیراهن آرورا ارسال می‌شود؟',
        answer: 'بله، در این مدل نمونه کمربند هم‌رنگ از جنس پارچه اصلی همراه لباس طراحی شده است.',
      },
      {
        question: 'تن‌خور سایز ۱ و ۲ برای چه محدوده‌ای مناسب است؟',
        answer: 'در راهنمای نمونه، سایز ۱ برای ۳۶ تا ۳۸ و سایز ۲ برای ۴۰ تا ۴۲ با آزادی استاندارد کمر دوخته می‌شود.',
      },
    ],
  },
  {
    id: 'cuteche-crop-papiyon',
    title: 'کراپ کبریتی پاپیونی دخترانه کیوتچه مدل روبان',
    englishModel: 'Cuteche Ribbon Ribbed Crop',
    brandName: 'Cuteche Style',
    categoryId: 'crops',
    categoryLabel: 'کراپ',
    image: cropTopImg,
    gallery: [cropTopImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'کراپ نخی کبریتی با گره پاپیونی جلوی سینه و آستین کوتاه؛ مناسب ست‌کردن با دامن و شلوار فاق‌بلند.',
    fullDescription:
      'کراپ مدل روبان با الهام از استایل‌های ترند دخترانه و دوخت تمیز کارگاه کیوتچه آماده شده است. کشسانی متعادل پارچه کبریتی و جزئیات پاپیون ظریف، استایل روزمره شما را شیک و متفاوت نشان می‌دهد.',
    variants: [
      {
        id: 'ribbon-blush-free',
        label: 'صورتی پاستلی · فری‌سایز (۳۶ تا ۴۰)',
        colorName: 'صورتی پاستلی',
        colorHex: '#F2C5CF',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'فری‌سایز (۳۶ تا ۴۰)',
        price: 540000,
        originalPrice: 650000,
        stock: 15,
        image: cropTopImg,
      },
      {
        id: 'ribbon-rose-l',
        label: 'رز چرک · سایز L (۴۲ تا ۴۴)',
        colorName: 'رز چرک',
        colorHex: '#DB7B97',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز L (۴۲ تا ۴۴)',
        price: 560000,
        stock: 7,
        image: cropTopImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'نخ‌پنبه کبریتی لطیف با کشسانی ملایم' },
      { label: 'جزئیات طراحی', value: 'برش قوسی بالاتنه با پاپیون دوخته‌شده' },
      { label: 'قد کراپ', value: 'حدود ۴۴ سانتی‌متر' },
      { label: 'مناسب ست با', value: 'دامن پلیسه، دامن جین یا شلوار واید فاق‌بلند' },
    ],
    faqs: [
      {
        question: 'آیا گره پاپیون ثابت است یا باز می‌شود؟',
        answer: 'در طراحی نمونه، پاپیون به‌صورت نیمه‌ثابت فرم‌دهی شده تا هنگام پوشیدن و شستشو شکل خود را حفظ کند.',
      },
    ],
  },
  {
    id: 'cuteche-skirt-plisse',
    title: 'دامن میدی پلیسه کمرکش کیوتچه مدل نیلوفر',
    englishModel: 'Cuteche Niloofar Pleated Skirt',
    brandName: 'Cuteche Style',
    categoryId: 'skirts',
    categoryLabel: 'دامن',
    image: pleatedSkirtImg,
    gallery: [pleatedSkirtImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'دامن میدی پلیسه ظریف در رنگ کرم شیری با کمرکش پهن و ریزش روان برای استایل کژوال و مجلسی.',
    fullDescription:
      'دامن پلیسه نیلوفر با چین‌های منظم و کمرکش راحت طراحی شده است تا هم در کنار کراپ‌تاپ‌های دخترانه و هم با شومیزهای لینن یک ترکیب هماهنگ و خوش‌فرم بسازد.',
    variants: [
      {
        id: 'plisse-cream-s1',
        label: 'کرم شیری · سایز ۱ (دور کمر ۶۶ تا ۷۶)',
        colorName: 'کرم شیری',
        colorHex: '#F3EAD8',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۱ (۳۶ تا ۴۰)',
        price: 890000,
        originalPrice: 1050000,
        stock: 11,
        image: pleatedSkirtImg,
      },
      {
        id: 'plisse-cream-s2',
        label: 'شیری وانیلی · سایز ۲ (دور کمر ۷۸ تا ۸۸)',
        colorName: 'شیری وانیلی',
        colorHex: '#E8DCC6',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۲ (۴۲ تا ۴۶)',
        price: 890000,
        stock: 5,
        image: pleatedSkirtImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'کرپ حریر مات با آستر سبک نخی' },
      { label: 'نوع کمر', value: 'کمرکش پهن ظریف بدون فشار' },
      { label: 'قد دامن', value: 'حدود ۸۲ سانتی‌متر' },
      { label: 'نگهداری پلیسه', value: 'شستشو با دست یا کیسه لباس؛ بدون نیاز به اتوی مستقیم' },
    ],
    faqs: [
      {
        question: 'آیا دامن کرم شیری بدن‌نما است؟',
        answer: 'برای حفظ پوشیدگی و ایستایی بهتر، در این مدل نمونه آستر سبک هم‌رنگ در نظر گرفته شده است.',
      },
    ],
  },
  {
    id: 'cuteche-shomiz-linna',
    title: 'شومیز لینن دکمه‌دار کیوتچه مدل لینا',
    englishModel: 'Cuteche Linna Linen Blouse',
    brandName: 'Cuteche Style',
    categoryId: 'blouses',
    categoryLabel: 'شومیز',
    image: shomizLinenImg,
    gallery: [shomizLinenImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'شومیز روزمره لینن با دو جیب کاربردی، آستین قابل تنظیم با بندینک و دکمه‌های صدفی.',
    fullDescription:
      'شومیز لینا با بافت طبیعی لینن خنک و برش کمی آزاد در کارگاه کیوتچه دوخته شده است؛ گزینه‌ای سبک و بادوام برای دانشگاه، محل کار و دورهمی‌های روزانه با قیمتی منصفانه.',
    variants: [
      {
        id: 'linna-sage-s1',
        label: 'سبز سدری ملایم · سایز ۱ (۳۶ تا ۳۸)',
        colorName: 'سبز سدری',
        colorHex: '#A7BFB0',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۱ (۳۶ تا ۳۸)',
        price: 780000,
        originalPrice: 920000,
        stock: 14,
        image: shomizLinenImg,
      },
      {
        id: 'linna-sage-s2',
        label: 'سبز سدری ملایم · سایز ۲ (۴۰ تا ۴۲)',
        colorName: 'سبز سدری',
        colorHex: '#A7BFB0',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۲ (۴۰ تا ۴۲)',
        price: 780000,
        stock: 8,
        image: shomizLinenImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'لینن نخ‌پنبه تنفس‌پذیر' },
      { label: 'نوع یقه و آستین', value: 'یقه برگردان کلاسیک · آستین سه‌ربع با بندینک' },
      { label: 'قد شومیز', value: 'حدود ۶۶ سانتی‌متر' },
      { label: 'دکمه', value: 'دکمه صدفی ظریف هم‌خوان با رنگ پارچه' },
    ],
    faqs: [
      {
        question: 'آیا آستین شومیز به‌صورت بلند هم قابل استفاده است؟',
        answer: 'بله، با باز کردن بندینک روی بازو می‌توانید آستین را به‌صورت کامل ببندید.',
      },
    ],
  },
  {
    id: 'cuteche-set-moka',
    title: 'ست دو تکه جلیقه و شلواردامنی کیوتچه مدل موکا',
    englishModel: 'Cuteche Mocha Co-ord Set',
    brandName: 'Cuteche Style',
    categoryId: 'sets',
    categoryLabel: 'ست و اکسسوری',
    image: coordSetImg,
    gallery: [coordSetImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'ست هماهنگ شامل جلیقه یقه انگلیسی دکمه‌دار و شلواردامنی پیله‌دار کتان کج‌راه (نمونه).',
    fullDescription:
      'ست موکا با الگوگیری دقیق از ترندهای مینیمال دخترانه طراحی شده است تا بدون دغدغه ست‌کردن بالاتنه و پایین‌تنه، استایلی مرتب و مدرن داشته باشید.',
    variants: [
      {
        id: 'moka-cocoa-s1',
        label: 'نسکافه‌ای موکا · سایز ۱ (۳۶ تا ۳۸)',
        colorName: 'نسکافه‌ای موکا',
        colorHex: '#9C736B',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۱ (۳۶ تا ۳۸)',
        price: 1650000,
        originalPrice: 1890000,
        stock: 10,
        image: coordSetImg,
      },
      {
        id: 'moka-cocoa-s2',
        label: 'نسکافه‌ای موکا · سایز ۲ (۴۰ تا ۴۲)',
        colorName: 'نسکافه‌ای موکا',
        colorHex: '#9C736B',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۲ (۴۰ تا ۴۲)',
        price: 1650000,
        stock: 6,
        image: coordSetImg,
      },
    ],
    specs: [
      { label: 'اقلام ست', value: 'جلیقه کوتاه دکمه‌دار + شلواردامنی فاق‌بلند' },
      { label: 'جنس پارچه (نمونه)', value: 'کتان کج‌راه خوش‌ایست بدون چروک سریع' },
      { label: 'قد شلواردامنی', value: 'حدود ۹۰ سانتی‌متر' },
      { label: 'تولید مستقیم', value: 'طراحی و دوخت کارگاه کیوتچه' },
    ],
    faqs: [
      {
        question: 'آیا امکان پوشیدن جلیقه روی تیشرت یا شومیز وجود دارد؟',
        answer: 'بله، حلقه آستین جلیقه طوری برش خورده است که روی کراپ یا شومیز ساده به‌راحتی قرار می‌گیرد.',
      },
    ],
  },
  {
    id: 'cuteche-shomiz-satin',
    title: 'شومیز ساتن آستین‌پفی کیوتچه مدل پرنسس',
    englishModel: 'Cuteche Princess Satin Blouse',
    brandName: 'Cuteche Style',
    categoryId: 'blouses',
    categoryLabel: 'شومیز',
    image: satinBlouseSvg,
    gallery: [satinBlouseSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'شومیز لطیف ساتن ابریشم با آستین مچ‌دار پفی و درخشش ملایم مناسب مهمانی و استایل رسمی.',
    fullDescription:
      'شومیز پرنسس برای علاقه‌مندان به استایل لطیف و دخترانه با پارچه ساتن باکیفیت و دوخت ظریف سرشانه‌ها در کیوتچه تولید می‌شود.',
    variants: [
      {
        id: 'satin-blush-s1',
        label: 'رز شامپاینی · سایز ۱ (۳۶ تا ۳۸)',
        colorName: 'رز شامپاینی',
        colorHex: '#F5C6D6',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۱ (۳۶ تا ۳۸)',
        price: 840000,
        originalPrice: 980000,
        stock: 8,
        image: satinBlouseSvg,
      },
      {
        id: 'satin-ivory-s2',
        label: 'شیری صدفی · سایز ۲ (۴۰ تا ۴۲)',
        colorName: 'شیری صدفی',
        colorHex: '#F3EAE6',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۲ (۴۰ تا ۴۲)',
        price: 840000,
        stock: 5,
        image: satinBlouseSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'ساتن مات ابریشمی با ریزش نرم' },
      { label: 'آستین', value: 'آستین پفی با مچ دکمه‌دار' },
      { label: 'قد لباس', value: 'حدود ۶۳ سانتی‌متر' },
    ],
    faqs: [
      {
        question: 'بهترین روش اتو کردن شومیز ساتن چیست؟',
        answer: 'استفاده از بخار ملایم یا اتوکشی از پشت لباس با حرارت پایین توصیه می‌شود.',
      },
    ],
  },
  {
    id: 'cuteche-dress-wrap',
    title: 'پیراهن کوتاه چپ‌وراستی کیوتچه مدل یاس',
    englishModel: 'Cuteche Yas Wrap Dress',
    brandName: 'Cuteche Style',
    categoryId: 'dresses',
    categoryLabel: 'پیراهن',
    image: wrapDressSvg,
    gallery: [wrapDressSvg],
    hasVariants: true,
    bestSellerRank: 7,
    shortDescription:
      'پیراهن دخترانه یقه هفت چپ‌وراستی با گره کمری و آستین پروانه‌ای در رنگ یاسی ملایم.',
    fullDescription:
      'مدل یاس با برش چپ‌وراستی قابل تنظیم روی کمر طراحی شده تا فرم اندام را متناسب و ظریف نشان دهد و برای استفاده روزمره یا دورهمی ایده‌آل باشد.',
    variants: [
      {
        id: 'yas-lilac-s1',
        label: 'یاسی پاستلی · سایز ۱ (۳۶ تا ۴۰)',
        colorName: 'یاسی پاستلی',
        colorHex: '#C9A2C7',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۱ (۳۶ تا ۴۰)',
        price: 1120000,
        originalPrice: 1290000,
        stock: 9,
        image: wrapDressSvg,
      },
      {
        id: 'yas-plum-s2',
        label: 'ارغوانی ملایم · سایز ۲ (۴۲ تا ۴۴)',
        colorName: 'ارغوانی ملایم',
        colorHex: '#9B6E9A',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۲ (۴۲ تا ۴۴)',
        price: 1120000,
        stock: 4,
        image: wrapDressSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'وال نخی لطیف و خنک' },
      { label: 'برش کمر', value: 'بند چپ‌وراستی قابل تنظیم' },
      { label: 'قد پیراهن', value: 'حدود ۹۵ سانتی‌متر' },
    ],
    faqs: [],
  },
  {
    id: 'cuteche-skirt-denim',
    title: 'دامن جین میدی چاک‌دار کیوتچه مدل آسمان',
    englishModel: 'Cuteche Sky Denim Skirt',
    brandName: 'Cuteche Style',
    categoryId: 'skirts',
    categoryLabel: 'دامن',
    image: denimSkirtSvg,
    gallery: [denimSkirtSvg],
    hasVariants: false,
    isSpecialOffer: true,
    bestSellerRank: 8,
    shortDescription:
      'دامن جین راسته میدی با چاک جلوی متعادل، جیب کاربردی و دوخت صنعتی تمیز.',
    fullDescription:
      'دامن جین آسمان از جین ۱۰ اونس سبک و بدون آبرفت طراحی شده تا در تمام فصل‌ها همراه شومیز، کراپ و بافت‌های دخترانه قابل استفاده باشد.',
    variants: [
      {
        id: 'denim-sky-std',
        label: 'آبی جین کلاسیک · سایز استاندارد (۳۸ تا ۴۰)',
        colorName: 'آبی جین',
        colorHex: '#6F94C2',
        optionGroupLabel: 'سایز نمونه',
        optionValue: 'سایز ۳۸ تا ۴۰',
        price: 960000,
        originalPrice: 1120000,
        stock: 13,
        image: denimSkirtSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'جین کتان ۱۰ اونس سبک' },
      { label: 'قد دامن', value: 'حدود ۸۵ سانتی‌متر با چاک جلو' },
      { label: 'بسته‌شدن', value: 'زیپ فلزی و دکمه پرچی برنجی' },
    ],
    faqs: [
      {
        question: 'آیا پارچه جین کشسانی دارد؟',
        answer: 'درصد کمی الیاف لاکرا در بافت جین باعث راحتی بیشتر هنگام حرکت و نشستن می‌شود.',
      },
    ],
  },
  {
    id: 'cuteche-crop-gereh',
    title: 'کراپ آستین‌بلند گره‌دار کیوتچه مدل دلبر',
    englishModel: 'Cuteche Delbar Tie Crop',
    brandName: 'Cuteche Style',
    categoryId: 'crops',
    categoryLabel: 'کراپ',
    image: bowCropSvg,
    gallery: [bowCropSvg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'کراپ آستین‌بلند کبریتی با بند گره‌ای سرخابی در لبه پایین، مناسب فصل بهار و پاییز.',
    fullDescription:
      'مدل دلبر با ترکیب رنگ نود هلویی و اکسسوری گره رز پررنگ، جلوه‌ای دخترانه و جوان‌پسند برای استایل کژوال می‌سازد.',
    variants: [
      {
        id: 'delbar-peach-free',
        label: 'نود کرم · فری‌سایز (۳۶ تا ۴۲)',
        colorName: 'نود کرم',
        colorHex: '#F2D1C2',
        optionGroupLabel: 'سایزبندی',
        optionValue: 'فری‌سایز (۳۶ تا ۴۲)',
        price: 620000,
        stock: 12,
        image: bowCropSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'پنبه کبریتی با گرماژ متوسط' },
      { label: 'آستین', value: 'بلند و جذب با سرآستین تمیز' },
      { label: 'قد کراپ', value: 'حدود ۴۶ سانتی‌متر' },
    ],
    faqs: [],
  },
  {
    id: 'cuteche-acc-bowset',
    title: 'ست اکسسوری مو، اسکرانچی و پاپیون ساتن کیوتچه',
    englishModel: 'Cuteche Satin Hair Bow Set',
    brandName: 'Cuteche Style',
    categoryId: 'sets',
    categoryLabel: 'ست و اکسسوری',
    image: silkBowSetSvg,
    gallery: [silkBowSetSvg],
    hasVariants: false,
    shortDescription:
      'پکیج تکمیل‌کننده استایل دخترانه شامل کش موی اسکرانچی، گیره پاپیون ساتن و سنجاق مرواریدی.',
    fullDescription:
      'برای تکمیل استایل لباس‌های کیوتچه، این ست اکسسوری از پارچه‌های باقی‌مانده و هم‌رنگ کالکشن اصلی با دوخت ظریف آماده شده است.',
    variants: [
      {
        id: 'bowset-rose',
        label: 'پک سه عددی · تم صورتی رز کیوتچه',
        colorName: 'صورتی رز',
        colorHex: '#EC366B',
        optionGroupLabel: 'محتویات پک',
        optionValue: 'اسکرانچی + پاپیون + گیره مرواریدی',
        price: 265000,
        originalPrice: 320000,
        stock: 22,
        image: silkBowSetSvg,
      },
    ],
    specs: [
      { label: 'اقلام پک (نمونه)', value: '۱ کش اسکرانچی، ۱ گیره پاپیون ساتن و ۱ گیره مرواریدی' },
      { label: 'جنس', value: 'ساتن ابریشم لطیف ضدگره‌خوردگی مو' },
      { label: 'هماهنگی رنگ', value: 'هم‌ست با پیراهن و کراپ‌های صورتی کیوتچه' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
