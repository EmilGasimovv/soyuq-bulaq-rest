import {
  Camera,
  Clock,
  Droplet,
  Droplets,
  Flame,
  House,
  Leaf,
  MapPin,
  Phone,
} from 'lucide-react';
import type {
  AboutContent,
  BrandInfo,
  CabinetsContent,
  ContactContent,
  FooterContent,
  HeroSlide,
  NavItem,
  ReservationSpaceOption,
  MenuContent,
  VenueContent,
} from '@/types';

export const BRAND: BrandInfo = {
  name: 'Soyuqbulaq',
  homeLabel: 'Soyuqbulaq — ana səhifə',
};

/** Order and labels match the navbar in the SVG mockup. */
export const NAV_ITEMS: readonly NavItem[] = [
  { id: 'haqqimizda', label: 'Haqqımızda', href: '#haqqimizda' },
  { id: 'kabinetler', label: 'Kabinetlər', href: '#kabinetler' },
  { id: 'mekan', label: 'Məkan', href: '#mekan' },
  { id: 'menyu', label: 'Menyu haqqında', href: '#menyu' },
  { id: 'elaqe', label: 'Əlaqə', href: '#elaqe' },
] as const;

/**
 * Shared WhatsApp line (menu enquiries + contact CTA). Matches the phone shown
 * in the Section 05 mockup. TODO(content): replace with the real number.
 */
const WHATSAPP_NUMBER = '994501234567';

/** Official Instagram account (Section 05 contact list + footer). */
const INSTAGRAM = {
  handle: '@soyuqbulaq_qabala',
  href: 'https://www.instagram.com/soyuqbulaq_qabala/',
} as const;

export const NAV_CTA_LABEL = 'Rezerv et';

/**
 * TODO(content): confirm the real list of bookable spaces with the client —
 * the mockup only shows the navbar, so these are provisional.
 */
export const RESERVATION_SPACES: readonly ReservationSpaceOption[] = [
  { value: 'main-hall', label: 'Əsas zal' },
  { value: 'private-cabinet', label: 'Kabinet' },
  { value: 'terrace', label: 'Terras' },
] as const;

export const RESERVATION_GUEST_LIMITS = { min: 1, max: 20 } as const;

/**
 * Hero slider (SVG mockup: 1280×800 stage, indicator "01 / 04").
 * TODO(content): drop the final photography into `public/images/hero/` and
 * confirm labels/alt text with the client.
 */
export const HERO_SLIDES: readonly HeroSlide[] = [
  {
    id: 'hall',
    label: 'Əsas zal',
    image: { src: '/images/hero/main photo 1.jpg', alt: 'Soyuqbulaq restoranının əsas zalı' },
  },
  {
    id: 'cabinet',
    label: 'Kabinetlər',
    image: { src: '/images/hero/main photo 2.jpg', alt: 'Qonaqlar üçün özəl kabinet' },
  },
  {
    id: 'terrace',
    label: 'Terras',
    image: { src: '/images/hero/main photo 3.jpg', alt: 'Açıq havada terras' },
  },
  {
    id: 'cuisine',
    label: 'Mətbəx',
    image: { src: '/images/hero/main photo 4.jpg', alt: 'Milli mətbəxdən təqdimat' },
  },
] as const;

/** Time each slide stays on screen while autoplaying. */
export const HERO_AUTOPLAY_MS = 7000;

export const HERO_LABELS = {
  region: 'Soyuqbulaq qalereyası',
  prev: 'Əvvəlki slayd',
  next: 'Növbəti slayd',
  slide: 'Slayd',
} as const;

/**
 * Section 01 — "Hekayəmiz və fəlsəfəmiz" (SVG mockup: about section).
 * TODO(content): body copy was reconstructed from the mockup's outlined text —
 * confirm the final wording with the client. Drop the photo shown in the
 * mockup into `public/images/about/spring.jpg`.
 */
export const ABOUT_CONTENT: AboutContent = {
  id: 'haqqimizda',
  index: '01',
  eyebrow: 'Hekayəmiz və fəlsəfəmiz',
  title: 'Dağ bulağının zümzüməsi altında təbii kulinariya sənəti.',
  lead:
    '“Soyuqbulaq adını dağların qoynundan süzülən buz kimi bulaq suyundan alır. Burada hər yemək təbiətin özündən ilham alır: yerli fermerlərin məhsulları, köz üzərində yavaş-yavaş bişən ət və qədim reseptlərin sadə ləzzəti bir süfrədə birləşir.”',
  philosophy: {
    label: 'Bizim fəlsəfəmiz:',
    text:
      'süni əlavələr olmadan, mənbəyə sadiq qalaraq hazırlanan sağlam və dadlı yemək. Hər qonağa isti münasibət, hər fəslə təzə menyu, hər süfrəyə dağ havasının təravəti.',
  },
  features: [
    { id: 'local', label: '100% Yerli məhsul', icon: Leaf },
    { id: 'spring', label: 'Təbii bulaq suyu', icon: Droplet },
    { id: 'fire', label: 'Köz ocağı', icon: Flame },
  ],
  image: {
    src: '/images/about/spring.jpg',
    alt: 'Meşənin içindən axan dağ bulağı',
  },
  imageCaption: 'Mənbə: Soyuqbulaq dağ dərəsi',
  highlights: [
    {
      id: 'water',
      title: '100% Təbii su',
      description:
        'Bütün yeməklərimiz və içkilərimiz birbaşa mənbədən gələn təmiz bulaq suyu ilə hazırlanır.',
      icon: Droplets,
    },
    {
      id: 'cuisine',
      title: 'Xüsusi Azərbaycan kulinariyası',
      description:
        'Nəsillərdən-nəsillərə ötürülən reseptlər müasir təqdimatla, mövsümi məhsullarla yenidən canlanır.',
      icon: House,
    },
    {
      id: 'calm',
      title: 'Tam rahat dinclik',
      description:
        'Şəhər səs-küyündən uzaq, təbiətin qoynunda tələsmədən keçirəcəyiniz sakit və xoş anlar.',
      icon: Clock,
    },
  ],
} as const;

/**
 * Section 02 — "Özəl məkanlar" (SVG mockup: 2×2 cabinet cards).
 * TODO(content): titles, badges and capacities were decoded from the mockup;
 * descriptions and feature chips are approximations — confirm with the client.
 * Drop photos into `public/images/cabinets/`.
 */
export const CABINETS_CONTENT: CabinetsContent = {
  id: 'kabinetler',
  index: '02',
  eyebrow: 'Özəl məkanlar',
  title: 'Sakitlik və Məhrəmlik Üçün Ayrılmış Kabinetlər',
  lead:
    'Hər bir kabinet məxsusi dizayn, səssiz mühit və fərdi xidmətlə hazırlanıb. İşgüzar görüşlər, ailə məclisləri və xüsusi tədbirlər üçün ideal seçimdir.',
  ctaLabel: 'Bu kabineti rezerv et',
  cabinets: [
    {
      id: 'bulaq',
      badge: 'Kabin #1',
      capacity: '4-6 nəfər',
      title: 'Bulaq Kabineti',
      description:
        'Bulaq səsinin eşidildiyi, təbii daş və ağac detallarla bəzədilmiş kiçik və isti məkan. Romantik şam yeməkləri üçün idealdır.',
      features: ['Bulaq mənzərəsi', 'Təbii işıq', 'Fərdi ofisiant'],
      image: { src: '/images/cabinets/bulaq.jpg', alt: 'Bulaq kabinetinin interyeri' },
    },
    {
      id: 'mese',
      badge: 'Kabin #2',
      capacity: '8-12 nəfər',
      title: 'Meşə Kabineti',
      description:
        'Meşə mənzərəsinə açılan geniş pəncərələr, rahat oturacaqlar və sakit atmosfer. Dost məclisləri və işgüzar görüşlər üçün uyğundur.',
      features: ['Meşə mənzərəsi', 'Kamin', 'Səs izolyasiyası'],
      image: { src: '/images/cabinets/mese.jpg', alt: 'Meşə kabinetinin interyeri' },
    },
    {
      id: 'selale',
      badge: 'Kabin #3',
      capacity: '6-8 nəfər',
      title: 'Şəlalə / Bağ Kabineti',
      description:
        'Bağın yaşıllığı və şəlalənin təravəti ilə əhatə olunmuş yarıaçıq məkan. İsti aylarda açıq havada süfrə keyfiyyəti.',
      features: ['Bağ çıxışı', 'Yarıaçıq terras', 'Mövsümi menyu'],
      image: { src: '/images/cabinets/selale.jpg', alt: 'Şəlalə və bağ kabineti' },
    },
    {
      id: 'aile',
      badge: 'VIP salon',
      capacity: '15-25 nəfər',
      title: 'Ailəvi Böyük Zal',
      description:
        'Böyük ailə məclisləri, ad günləri və xüsusi tədbirlər üçün geniş zal. Fərdi menyu və tədbir təşkilatçılığı xidməti mövcuddur.',
      features: ['Fərdi menyu', 'Səs sistemi', 'Tədbir təşkili'],
      image: { src: '/images/cabinets/aile.jpg', alt: 'Ailəvi böyük zal' },
    },
  ],
} as const;
/**
 * Section 03 — "Məkan ətrafında" (SVG mockup: 5-tile bento gallery).
 * TODO(content): title and captions were decoded from the mockup's outlined
 * text; the lead paragraph is approximated — confirm with the client.
 * Drop photos into `public/images/venue/`.
 */
export const VENUE_CONTENT: VenueContent = {
  id: 'mekan',
  index: '03',
  eyebrow: 'Məkan ətrafında',
  title: 'Qəbələ Təbiətinin İncə Detalları',
  lead:
    'Daş cığırlar, axar sular və hər guşədə hiss olunan təbiətin təravəti — burada hər addım şəhərdən uzaq, dağ havası ilə dolu bir sakitlikdir.',
  gallery: [
    {
      id: 'area-1',
      size: 'wide',
      caption: 'Qəbələ təbiəti detalı',
      image: { src: '/images/cabinets/area%201.jpg', alt: 'Qəbələ təbiətinin incə detalı' },
    },
    {
      id: 'area-2',
      size: 'tall',
      caption: 'Qəbələ təbiəti detalı',
      image: { src: '/images/cabinets/area%202.jpg', alt: 'Qəbələ təbiətinin incə detalı' },
    },
    {
      id: 'area-3',
      size: 'standard',
      caption: 'Qəbələ təbiəti detalı',
      image: { src: '/images/cabinets/area%203.jpg', alt: 'Qəbələ təbiətinin incə detalı' },
    },
    {
      id: 'area-4',
      size: 'standard',
      caption: 'Qəbələ təbiəti detalı',
      image: { src: '/images/cabinets/area%204.jpg', alt: 'Qəbələ təbiətinin incə detalı' },
    },
    {
      id: 'area',
      size: 'standard',
      caption: 'Qəbələ təbiəti detalı',
      image: { src: '/images/cabinets/area.jpg', alt: 'Qəbələ təbiətinin incə detalı' },
    },
  ],
} as const;

/**
 * Section 04 — "Menyu haqqında fəlsəfəmiz" (SVG mockup: single white card).
 * Copy decoded verbatim from the mockup's outlined text.
 */
export const MENU_CONTENT: MenuContent = {
  id: 'menyu',
  index: '04',
  eyebrow: 'Mövsümi qastronomiya',
  title: 'Menyu haqqında fəlsəfəmiz',
  body:
    'Süfrəmizə gələn hər təam mövsümün və dağ təbiətinin bəxşişidir. Ətlərimiz sübh tezdən Qəbələnin yüksək dağ kəndlərindən seçilir, heç bir dondurulmuş ərzaqdan istifadə edilmir. Göyərtilər meşə ətəklərindən əllə toplanır, şorbalar və çaylar isə canlı bulaq suyu ilə qaynadılır. Menyudakı qiymətlər və cari günün xüsusi təamları barədə WhatsApp üzərindən anında ətraflı məlumat əldə edə bilərsiniz.',
  categoriesLabel: 'Menyu kateqoriyaları',
  // Chip labels decoded verbatim from the mockup's outlined text.
  categories: [
    { id: 'all', label: 'Hamısı' },
    { id: 'hot-dishes', label: 'İsti təamlar' },
    { id: 'kebab-grill', label: 'Kabab və manqal' },
    { id: 'breakfast', label: 'Səhər yeməyi' },
    { id: 'tea-drinks', label: 'Çay və sərin içkilər' },
  ],
  askLabel: 'WhatsApp-da soruş',
  whatsappNumber: WHATSAPP_NUMBER,
  emptyLabel: 'Bu kateqoriyada hələ təam yoxdur.',
  /**
   * SVG mockup: 3×2 dish grid. Category labels and the button label are
   * decoded from the mockup; titles, meta and descriptions are approximations.
   * TODO(content): confirm dishes with the client and add photos to
   * `public/images/menu/`.
   */
  dishes: [
    {
      id: 'food-1',
      category: 'hot-dishes',
      categoryLabel: 'İsti təam',
      meta: '',
      title: 'Menyu təamı 1',
      description: '',
      image: { src: '/images/menu/food%201.jpg', alt: 'Soyuqbulaq menyu təamı 1' },
    },
    {
      id: 'food-2',
      category: 'kebab-grill',
      categoryLabel: 'Kabab və manqal',
      meta: '',
      title: 'Menyu təamı 2',
      description: '',
      image: { src: '/images/menu/food%202.jpg', alt: 'Soyuqbulaq menyu təamı 2' },
    },
    {
      id: 'food-3',
      category: 'breakfast',
      categoryLabel: 'Səhər yeməyi',
      meta: '',
      title: 'Menyu təamı 3',
      description: '',
      image: { src: '/images/menu/food%203.jpg', alt: 'Soyuqbulaq menyu təamı 3' },
    },
    {
      id: 'food-4',
      category: 'tea-drinks',
      categoryLabel: 'Çay və sərin içkilər',
      meta: '',
      title: 'Menyu təamı 4',
      description: '',
      image: { src: '/images/menu/food%204.jpg', alt: 'Soyuqbulaq menyu təamı 4' },
    },
    {
      id: 'food-5',
      category: 'hot-dishes',
      categoryLabel: 'İsti təam',
      meta: '',
      title: 'Menyu təamı 5',
      description: '',
      image: { src: '/images/menu/food%205.jpg', alt: 'Soyuqbulaq menyu təamı 5' },
    },
    {
      id: 'food-6',
      category: 'kebab-grill',
      categoryLabel: 'Kabab və manqal',
      meta: '',
      title: 'Menyu təamı 6',
      description: '',
      image: { src: '/images/menu/food%206.jpg', alt: 'Soyuqbulaq menyu təamı 6' },
    },
    {
      id: 'food-7',
      category: 'breakfast',
      categoryLabel: 'Səhər yeməyi',
      meta: '',
      title: 'Menyu təamı 7',
      description: '',
      image: { src: '/images/menu/food%207.jpg', alt: 'Soyuqbulaq menyu təamı 7' },
    },
    {
      id: 'food-8',
      category: 'tea-drinks',
      categoryLabel: 'Çay və sərin içkilər',
      meta: '',
      title: 'Menyu təamı 8',
      description: '',
      image: { src: '/images/menu/food%208.jpg', alt: 'Soyuqbulaq menyu təamı 8' },
    },
    {
      id: 'food-9',
      category: 'hot-dishes',
      categoryLabel: 'İsti təam',
      meta: '',
      title: 'Menyu təamı 9',
      description: '',
      image: { src: '/images/menu/food%209.jpg', alt: 'Soyuqbulaq menyu təamı 9' },
    },
    {
      id: 'food-10',
      category: 'kebab-grill',
      categoryLabel: 'Kabab və manqal',
      meta: '',
      title: 'Menyu təamı 10',
      description: '',
      image: { src: '/images/menu/food%2010.jpg', alt: 'Soyuqbulaq menyu təamı 10' },
    },
    {
      id: 'food-11',
      category: 'breakfast',
      categoryLabel: 'Səhər yeməyi',
      meta: '',
      title: 'Menyu təamı 11',
      description: '',
      image: { src: '/images/menu/food%2011.jpg', alt: 'Soyuqbulaq menyu təamı 11' },
    },
    {
      id: 'food-12',
      category: 'tea-drinks',
      categoryLabel: 'Çay və sərin içkilər',
      meta: '',
      title: 'Menyu təamı 12',
      description: '',
      image: { src: '/images/menu/food%2012.jpg', alt: 'Soyuqbulaq menyu təamı 12' },
    },
  ],
} as const;

/**
 * Section 05 — "Bizimlə əlaqə" (SVG mockup: two side-by-side cards).
 * Copy decoded verbatim from the mockup's outlined text.
 * TODO(content): confirm phone and Instagram handle with the client.
 * Map: Google Maps embed of the "Soyuq Bulaq Qabala Restaurant" listing.
 */
export const CONTACT_CONTENT: ContactContent = {
  id: 'elaqe',
  index: '05',
  eyebrow: 'Bizimlə əlaqə',
  title: 'Sizi dağ havası və bulaq sərinliyinə dəvət edirik.',
  lead:
    'Kabinetlərimizin sayı məhduddur və hər qonağa xüsusi qayğı göstərmək üçün öncədən zəng və ya WhatsApp vasitəsilə rezervasiya etməyiniz tövsiyə olunur.',
  details: [
    {
      id: 'address',
      label: 'Ünvan:',
      value: 'Qəbələ rayonu, Dağ meşəsi ərazisi, Soyuq Bulaq yolu, Azərbaycan',
      icon: MapPin,
    },
    {
      id: 'hours',
      label: 'İş saatları:',
      value: 'Hər gün: 10:00 – 23:30 (Mətbəx: 22:30-dək)',
      icon: Clock,
    },
    {
      id: 'phone',
      label: 'Əlaqə nömrəsi:',
      value: '+994 (50) 123 45 67',
      href: `tel:+${WHATSAPP_NUMBER}`,
      icon: Phone,
      tone: 'accent',
    },
    {
      id: 'instagram',
      label: 'Instagram:',
      value: INSTAGRAM.handle,
      href: INSTAGRAM.href,
      icon: Camera,
      tone: 'accent',
    },
  ],
  whatsapp: {
    label: 'WhatsApp İlə Canlı Əlaqə',
    number: WHATSAPP_NUMBER,
    message: 'Salam! Soyuqbulaqda rezervasiya etmək istəyirəm.',
  },
  location: {
    eyebrow: 'Məkanın koordinatları',
    coordinates: { lat: 41.0097, lng: 47.8807 },
    placeName: 'Soyuq Bulaq Qabala Restaurant',
    mapEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3010.7096990036!2d47.880692775858506!3d41.00972677135043!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4038476795703ca9%3A0x87b7b7d6974766c!2sSoyuq%20Bulaq%20Qabala%20Restaurant!5e0!3m2!1saz!2saz!4v1796024315333!5m2!1saz!2saz',
    mapTitle: 'Soyuqbulaq restoranının Google xəritəsində yeri',
    directions: {
      title: 'Marşrut və Gəliş Qeydi:',
      text:
        'Qeyd: Məkana yaxınlaşarkən asfalt yoldan meşə zolağına keçiddəki xüsusi taxta istiqamət lövhələrimizi izləyin. Avtomobillər üçün rahat parkinq zonası mövcuddur.',
    },
    routeCtaLabel: 'Google Maps-də Marşrutu Aç',
  },
} as const;

/**
 * Site footer (SVG mockup: 1280×454, three columns + legal bar).
 * Copy decoded verbatim from the mockup's outlined text.
 * TODO(content): the footer hours (11:00 – 23:00, kitchen until 22:00) differ
 * from Section 05 (10:00 – 23:30, kitchen until 22:30) — confirm with the client.
 * TODO(content): point the legal links at the real pages once they exist.
 */
export const FOOTER_CONTENT: FooterContent = {
  wordmark: 'soyuqbulaq_qabala',
  description:
    'Qəbələnin büllur dağ çeşməsi kənarında yerləşən eko-restoran. Təbiətin ritmi, sakit dağ arxitekturası və yerli təbii inqrediyentlərlə təqdim olunan yüksək kulinariya sənəti.',
  location: 'Qəbələ, Soyuqbulaq Dağ Silsiləsi',
  navTitle: 'Bölmələr',
  navLinks: [
    { id: 'haqqimizda', label: 'Haqqımızda' },
    { id: 'kabinetler', label: 'Özəl Dağ Kabinetləri' },
    { id: 'mekan', label: 'Məkan və Təbiət' },
    { id: 'menyu', label: 'Mövsümi Qastronomiya' },
    { id: 'elaqe', label: 'Əlaqə & Marşrut' },
  ],
  hoursTitle: 'Qonaq qəbulu & rezervasiya',
  hours: ['Hər gün: 11:00 – 23:00', 'Mətbəx sifarişi: 22:00-dək'],
  social: { label: 'Rəsmi sosial şəbəkə', handle: INSTAGRAM.handle, href: INSTAGRAM.href },
  copyrightHolder: 'Soyuqbulaq Qəbələ.',
  rightsNotice: 'Bütün hüquqlar qorunur.',
  legalLinks: [
    { id: 'privacy', label: 'Məxfilik Siyasəti', href: '/mexfilik-siyaseti' },
    { id: 'terms', label: 'Xidmət şərtləri', href: '/xidmet-sertleri' },
  ],
} as const;
