
export interface NewsItem {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  date: string;
  imageUrl: string;
  views: number;
}

export interface Announcement {
  id: string;
  title: string;
  date: string;
  type: 'PENTING' | 'UMUM' | 'ACARA';
}

export enum Category {
  PEMERINTAHAN = 'Pemerintahan',
  EKONOMI = 'Ekonomi',
  SOSIAL = 'Sosial',
  PENDIDIKAN = 'Pendidikan',
  WISATA = 'Wisata',
  INFRASTRUKTUR = 'Infrastruktur'
}
