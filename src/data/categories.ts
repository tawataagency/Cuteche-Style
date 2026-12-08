export type CategoryId =
  | 'all'
  | 'dresses'
  | 'crops'
  | 'skirts'
  | 'blouses'
  | 'sets';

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
    description: 'نمایش تمام مدل‌های طراحی و دوخت اختصاصی کیوتچه',
  },
  {
    id: 'dresses',
    title: 'پیراهن',
    shortTitle: 'پیراهن',
    description: 'پیراهن‌های میدی و کوتاه دخترانه با دوخت تمیز و الگوی اختصاصی',
  },
  {
    id: 'crops',
    title: 'کراپ',
    shortTitle: 'کراپ',
    description: 'کراپ‌تاپ‌های کبریتی، پاپیونی و آستین‌بلند برای استایل روزمره',
  },
  {
    id: 'skirts',
    title: 'دامن',
    shortTitle: 'دامن',
    description: 'دامن‌های پلیسه و جین خوش‌فرم مناسب ست‌کردن با شومیز و کراپ',
  },
  {
    id: 'blouses',
    title: 'شومیز',
    shortTitle: 'شومیز',
    description: 'شومیزهای لینن و ساتن سبک با برش دقیق و رنگ‌های ملایم',
  },
  {
    id: 'sets',
    title: 'ست و اکسسوری',
    shortTitle: 'ست‌ها',
    description: 'ست‌های دو تکه آماده و اکسسوری‌های هماهنگ استایل دخترانه',
  },
];
