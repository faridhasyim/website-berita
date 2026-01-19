
import { NewsItem, Announcement, Category } from './types';

export const MOCK_NEWS: NewsItem[] = [
  {
    id: '1',
    title: 'Pemerintah Kabupaten Batang Raih Penghargaan Pelayanan Publik Terbaik 2024',
    excerpt: 'Keberhasilan ini merupakan buah dari transformasi digital yang dilakukan secara masif di seluruh instansi.',
    content: 'Pemerintah Kabupaten Batang kembali mengukir prestasi gemilang di tingkat nasional...',
    category: Category.PEMERINTAHAN,
    author: 'Diskominfo Batang',
    date: '15 Okt 2024',
    imageUrl: 'https://picsum.photos/seed/batang1/800/500',
    views: 1250
  },
  {
    id: '2',
    title: 'Festival Angkringan Batang 2024: Meningkatkan Ekonomi Kreatif Lokal',
    excerpt: 'Ratusan pedagang angkringan memadati Jalan Veteran dalam upaya mempromosikan kuliner khas Batang.',
    content: 'Festival ini resmi dibuka oleh Pj Bupati Batang dengan pemotongan tumpeng...',
    category: Category.WISATA,
    author: 'Bagian Humas',
    date: '14 Okt 2024',
    imageUrl: 'https://picsum.photos/seed/batang2/800/500',
    views: 850
  },
  {
    id: '3',
    title: 'Progres Kawasan Industri Terpadu Batang (KITB) Capai 85 Persen',
    excerpt: 'Pembangunan infrastruktur dasar terus dikebut guna menyambut investor baru di akhir tahun.',
    content: 'KITB menjadi harapan baru bagi masyarakat Batang untuk mendapatkan lapangan kerja...',
    category: Category.EKONOMI,
    author: 'Bappeda',
    date: '13 Okt 2024',
    imageUrl: 'https://picsum.photos/seed/batang3/800/500',
    views: 2100
  },
  {
    id: '4',
    title: 'Inovasi "Sikat Batang" Mudahkan Layanan Kesehatan Bagi Masyarakat Terpencil',
    excerpt: 'Program kesehatan jemput bola ini menyasar desa-desa di lereng Gunung Prau.',
    content: 'Dinas Kesehatan Kabupaten Batang meluncurkan armada khusus...',
    category: Category.SOSIAL,
    author: 'Dinkes Batang',
    date: '12 Okt 2024',
    imageUrl: 'https://picsum.photos/seed/batang4/800/500',
    views: 620
  }
];

export const MOCK_ANNOUNCEMENTS: Announcement[] = [
  { id: '1', title: 'Seleksi CPNS Tahun 2024 Lingkungan Pemkab Batang', date: '10 Okt 2024', type: 'PENTING' },
  { id: '2', title: 'Jadwal Pemadaman Listrik Bergilir Area Batang Kota', date: '11 Okt 2024', type: 'UMUM' },
  { id: '3', title: 'Peringatan Hari Jadi Kabupaten Batang ke-58', date: '12 Okt 2024', type: 'ACARA' }
];
