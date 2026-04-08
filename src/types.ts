export type BloodGroup = 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';

export interface BloodDonor {
  id: string;
  name: string;
  bloodGroup: BloodGroup;
  phone: string;
  address: string;
  lastDonationDate?: string; // ISO date string
  verified: boolean;
}

export interface Product {
  id: string;
  category: string; // 'buy_sell'
  productCategory: string; // e.g., 'Motorcycle'
  condition: 'New' | 'Used';
  name: string;
  price: number;
  description: string;
  image: string;
  sellerName: string;
  sellerPhone: string;
  sellerWhatsapp?: string;
  sellerAddress: string;
  createdAt: string;
  verified: boolean;
}

export interface Job {
  id: string;
  category: string; // 'job'
  organizationName: string;
  positionName: string;
  vacancyCount: string;
  educationalQualification: string;
  salary: string;
  experienceDetails: string;
  deadline: string;
  phone: string;
  address: string;
  image?: string;
  createdAt: string;
  verified: boolean;
}

export interface MatrimonialProfile {
  id: string;
  category: string; // 'bride_groom'
  fullName: string;
  gender: 'Male' | 'Female';
  birthYear: string;
  religion: string;
  maritalStatus: string;
  education: string;
  profession: string;
  familyDetails: string;
  partnerPreference: string;
  address: string;
  phone: string;
  image?: string;
  createdAt: string;
  verified: boolean;
}

export interface GhotokProfile {
  id: string;
  category: string; // 'matchmaker'
  name: string;
  phone: string;
  address: string;
  experience: string;
  totalMarriages: string;
  age: string;
  image?: string;
  createdAt: string;
  verified: boolean;
}

export interface AmbulanceProfile {
  id: string;
  category: string; // 'ambulance'
  providerName: string;
  phone: string;
  address: string;
  image?: string;
  createdAt: string;
  verified: boolean;
}

export interface ChefButcherProfile {
  id: string;
  category: string; // 'butcher_cook'
  name: string;
  phone: string;
  address: string;
  workType: 'কসাই' | 'বাবুর্চি';
  image?: string;
  createdAt: string;
  verified: boolean;
}

export interface CleaningWorkerProfile {
  id: string;
  category: string; // 'cleaning'
  name: string;
  phone: string;
  address: string;
  role: string; // e.g., 'টয়লেট পরিষ্কারক'
  image?: string;
  createdAt: string;
  verified: boolean;
}

export interface DirectoryItem {
  id: string;
  category: string;
  name: string;
  phone: string;
  address?: string;
  description?: string;
  longDescription?: string;
  tableData?: { name: string; designation: string; phone: string }[];
  image?: string;
  email?: string;
  verified: boolean;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
  description?: string;
}

export interface Section {
  id: string;
  title: string;
  categories: string[]; // array of category IDs
}

export interface SiteSettings {
  name: string;
  logoText: string;
  logoIcon?: string;
  introText: string;
  introImage?: string;
  mapUrl?: string;
}

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  name: 'গফরগাঁও হেল্প জোন',
  logoText: 'G',
  introText: `গফরগাঁও উপজেলা বাংলাদেশের ময়মনসিংহ জেলার একটি ঐতিহ্যবাহী ও প্রশাসনিক এলাকা। এটি ময়মনসিংহ শহর থেকে প্রায় ৩০ কিলোমিটার দক্ষিণে এবং ঢাকা থেকে প্রায় ৮০ কিলোমিটার উত্তরে অবস্থিত। ব্রহ্মপুত্র নদের তীরে অবস্থিত এই উপজেলাটি তার উর্বর মাটি, বিখ্যাত বেগুন এবং সমৃদ্ধ ইতিহাসের জন্য সুপরিচিত।

গফরগাঁওয়ের অর্থনীতি প্রধানত কৃষিভিত্তিক হলেও বর্তমানে ব্যবসা-বাণিজ্যেও এটি অনেক এগিয়ে। এখানকার মানুষ অত্যন্ত অতিথিপরায়ণ এবং সংস্কৃতিমনা। ব্রহ্মপুত্র নদের মনোরম দৃশ্য এবং গ্রামীণ পরিবেশ গফরগাঁওকে এক অনন্য রূপ দান করেছে।`,
  introImage: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
  mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d58156.44474744744!2d90.5165435!3d24.432456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x37560f89e8f8f8f9%3A0x8f8f8f8f8f8f8f8f!2sGafargaon!5e0!3m2!1sen!2sbd!4v1620000000000!5m2!1sen!2sbd'
};

export const INITIAL_CATEGORIES: Record<string, Category> = {
  // Introduction
  upazila: { id: 'upazila', name: 'উপজেলা পরিচিতি', icon: 'https://cdn-icons-png.flaticon.com/512/1533/1533506.png', color: 'bg-green-50' },
  municipality: { id: 'municipality', name: 'পৌরসভা', icon: 'https://cdn-icons-png.flaticon.com/512/1533/1533506.png', color: 'bg-green-50' },
  union: { id: 'union', name: 'ইউনিয়ন', icon: 'https://cdn-icons-png.flaticon.com/512/1533/1533506.png', color: 'bg-green-50' },
  
  // Emergency
  fire: { id: 'fire', name: 'ফায়ার সার্ভিস', icon: 'https://cdn-icons-png.flaticon.com/512/785/785116.png', color: 'bg-blue-50' },
  police: { id: 'police', name: 'থানা পুলিশ', icon: 'https://cdn-icons-png.flaticon.com/512/2563/2563350.png', color: 'bg-blue-50' },
  admin: { id: 'admin', name: 'প্রশাসন', icon: 'https://cdn-icons-png.flaticon.com/512/1533/1533506.png', color: 'bg-blue-50' },
  
  // Health
  doctor: { id: 'doctor', name: 'ডাক্তার', icon: 'https://cdn-icons-png.flaticon.com/512/3774/3774299.png', color: 'bg-teal-50' },
  ambulance: { id: 'ambulance', name: 'অ্যাম্বুলেন্স', icon: 'https://cdn-icons-png.flaticon.com/512/3448/3448512.png', color: 'bg-teal-50' },
  hospital: { id: 'hospital', name: 'হাসপাতাল', icon: 'https://cdn-icons-png.flaticon.com/512/4320/4320337.png', color: 'bg-teal-50' },
  
  // Public Service
  journalist: { id: 'journalist', name: 'সাংবাদিক', icon: 'https://cdn-icons-png.flaticon.com/512/2583/2583130.png', color: 'bg-purple-50' },
  lawyer: { id: 'lawyer', name: 'আইনজীবী', icon: 'https://cdn-icons-png.flaticon.com/512/3503/3503816.png', color: 'bg-purple-50' },
  famous: { id: 'famous', name: 'প্রসিদ্ধ ব্যক্তি', icon: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png', color: 'bg-purple-50' },
  
  // Lists
  freedom: { id: 'freedom', name: 'মুক্তিযোদ্ধা', icon: 'https://cdn-icons-png.flaticon.com/512/1022/1022215.png', color: 'bg-red-50' },
  voter: { id: 'voter', name: 'ভোটার তালিকা', icon: 'https://cdn-icons-png.flaticon.com/512/2633/2633813.png', color: 'bg-red-50' },
  education: { id: 'education', name: 'স্কুল কলেজ', icon: 'https://cdn-icons-png.flaticon.com/512/2997/2997314.png', color: 'bg-red-50' },

  // Travel
  spots: { id: 'spots', name: 'দর্শনীয় স্থান', icon: 'https://cdn-icons-png.flaticon.com/512/2942/2942001.png', color: 'bg-orange-50' },
  restaurant: { id: 'restaurant', name: 'রেস্টুরেন্ট', icon: 'https://cdn-icons-png.flaticon.com/512/2737/2737034.png', color: 'bg-orange-50' },
  hotel: { id: 'hotel', name: 'আবাসিক হোটেল', icon: 'https://cdn-icons-png.flaticon.com/512/2983/2983973.png', color: 'bg-orange-50' },

  // Finance & Courier
  courier: { id: 'courier', name: 'কুরিয়ার', icon: 'https://cdn-icons-png.flaticon.com/512/2830/2830312.png', color: 'bg-indigo-50' },
  bank: { id: 'bank', name: 'ব্যাংক', icon: 'https://cdn-icons-png.flaticon.com/512/2830/2830284.png', color: 'bg-indigo-50' },
  rent: { id: 'rent', name: 'গাড়ি ভাড়া', icon: 'https://cdn-icons-png.flaticon.com/512/3066/3066256.png', color: 'bg-indigo-50' },
  
  // Customer Service
  broadband: { id: 'broadband', name: 'ব্রডব্যান্ড', icon: 'https://cdn-icons-png.flaticon.com/512/2885/2885430.png', color: 'bg-cyan-50' },
  cleaning: { id: 'cleaning', name: 'পরিচ্ছন্নতা', icon: 'https://cdn-icons-png.flaticon.com/512/2954/2954893.png', color: 'bg-cyan-50' },
  electricity: { id: 'electricity', name: 'বিদ্যুৎ', icon: 'https://cdn-icons-png.flaticon.com/512/2731/2731636.png', color: 'bg-cyan-50' },

  // Beauty & Fit
  gym: { id: 'gym', name: 'জিম', icon: 'https://cdn-icons-png.flaticon.com/512/2964/2964514.png', color: 'bg-pink-50' },
  ladies_parlor: { id: 'ladies_parlor', name: 'লেডিস পার্লার', icon: 'https://cdn-icons-png.flaticon.com/512/2707/2707142.png', color: 'bg-pink-50' },
  gents_parlor: { id: 'gents_parlor', name: 'জেন্টস পার্লার', icon: 'https://cdn-icons-png.flaticon.com/512/2707/2707131.png', color: 'bg-pink-50' },

  // Office & Market
  office: { id: 'office', name: 'অফিস', icon: 'https://cdn-icons-png.flaticon.com/512/2830/2830305.png', color: 'bg-amber-50' },
  kazi_office: { id: 'kazi_office', name: 'কাজী অফিস', icon: 'https://cdn-icons-png.flaticon.com/512/2912/2912761.png', color: 'bg-amber-50' },
  market: { id: 'market', name: 'হাট বাজার', icon: 'https://cdn-icons-png.flaticon.com/512/2830/2830316.png', color: 'bg-amber-50' },

  // Technician & Travel
  butcher_cook: { id: 'butcher_cook', name: 'কসাই ও বাবুর্চি', icon: 'https://cdn-icons-png.flaticon.com/512/2913/2913564.png', color: 'bg-emerald-50' },
  cleaning_worker: { id: 'cleaning_worker', name: 'পরিচ্ছন্ন কর্মী', icon: 'https://cdn-icons-png.flaticon.com/512/2954/2954893.png', color: 'bg-cyan-50' },
  technician: { id: 'technician', name: 'সকল মিস্ত্রি', icon: 'https://cdn-icons-png.flaticon.com/512/2912/2912778.png', color: 'bg-emerald-50' },
  air_travel: { id: 'air_travel', name: 'এয়ার ট্রাভেল', icon: 'https://cdn-icons-png.flaticon.com/512/2912/2912791.png', color: 'bg-emerald-50' },

  // IT & Calculator
  graphics: { id: 'graphics', name: 'গ্রাফিক্স', icon: 'https://cdn-icons-png.flaticon.com/512/2912/2912767.png', color: 'bg-lime-50' },
  tuition: { id: 'tuition', name: 'টিউশন', icon: 'https://cdn-icons-png.flaticon.com/512/2912/2912773.png', color: 'bg-lime-50' },
  calculator: { id: 'calculator', name: 'ক্যালকুলেটর', icon: 'https://cdn-icons-png.flaticon.com/512/2912/2912784.png', color: 'bg-lime-50' },

  // IT & Instruments
  cyber_expert: { id: 'cyber_expert', name: 'Cyber Expert', icon: 'https://cdn-icons-png.flaticon.com/512/2912/2912797.png', color: 'bg-sky-50' },
  video: { id: 'video', name: 'ভিডিও', icon: 'https://cdn-icons-png.flaticon.com/512/2912/2912803.png', color: 'bg-sky-50' },
  band_party: { id: 'band_party', name: 'ব্যান্ডপার্টি', icon: 'https://cdn-icons-png.flaticon.com/512/2912/2912809.png', color: 'bg-sky-50' },

  // Pride & Rent
  successful_child: { id: 'successful_child', name: 'কৃতি সন্তান', icon: 'https://cdn-icons-png.flaticon.com/512/2912/2912815.png', color: 'bg-violet-50' },
  house_rent: { id: 'house_rent', name: 'বাসা ভাড়া', icon: 'https://cdn-icons-png.flaticon.com/512/2912/2912821.png', color: 'bg-violet-50' },

  // Marriage
  bride_groom: { id: 'bride_groom', name: 'পাত্রপাত্রী', icon: 'https://cdn-icons-png.flaticon.com/512/2912/2912827.png', color: 'bg-yellow-50' },
  matchmaker: { id: 'matchmaker', name: 'ঘটক', icon: 'https://cdn-icons-png.flaticon.com/512/2912/2912833.png', color: 'bg-yellow-50' },
  kazi_office_marriage: { id: 'kazi_office_marriage', name: 'কাজী অফিস', icon: 'https://cdn-icons-png.flaticon.com/512/2912/2912761.png', color: 'bg-yellow-50' },

  // Blood & Commerce
  blood: { id: 'blood', name: 'ব্লাড ব্যাংক', icon: 'https://cdn-icons-png.flaticon.com/512/869/869025.png', color: 'bg-rose-50' },
  buy_sell: { id: 'buy_sell', name: 'ক্রয়বিক্রয়', icon: 'https://cdn-icons-png.flaticon.com/512/2912/2912839.png', color: 'bg-rose-50' },
  job: { id: 'job', name: 'চাকরি', icon: 'https://cdn-icons-png.flaticon.com/512/2912/2912845.png', color: 'bg-rose-50' },
};

export const INITIAL_SECTIONS: Section[] = [
  { id: '1', title: 'গফরগাঁও পরিচিতি', categories: ['upazila', 'municipality', 'union'] },
  { id: '2', title: 'জরুরি সেবা', categories: ['fire', 'police', 'admin'] },
  { id: '3', title: 'স্বাস্থ্য সেবা', categories: ['doctor', 'ambulance', 'hospital'] },
  { id: '4', title: 'জনসেবা', categories: ['journalist', 'lawyer', 'famous'] },
  { id: '5', title: 'প্রয়োজনীয় তালিকা', categories: ['freedom', 'voter', 'education'] },
  { id: '6', title: 'ভ্রমণ ও বাসস্থান', categories: ['spots', 'restaurant', 'hotel'] },
  { id: '7', title: 'কুরিয়ার ও ব্যাংক', categories: ['courier', 'bank', 'rent'] },
  { id: '8', title: 'গ্রাহক সেবা', categories: ['broadband', 'cleaning_worker', 'electricity'] },
  { id: '9', title: 'বিউটি এন্ড ফিট', categories: ['gym', 'ladies_parlor', 'gents_parlor'] },
  { id: '10', title: 'অফিস ও হাটবাজার', categories: ['office', 'kazi_office', 'market'] },
  { id: '11', title: 'মিস্ত্রি ও ট্রাভেল', categories: ['butcher_cook', 'technician', 'air_travel'] },
  { id: '12', title: 'আইটি ও ক্যালকুলেটর', categories: ['graphics', 'tuition', 'calculator'] },
  { id: '13', title: 'আইটি ও বাদ্যযন্ত্র', categories: ['cyber_expert', 'video', 'band_party'] },
  { id: '14', title: 'গফরগাঁও এর গর্ব ও ভাড়া', categories: ['successful_child', 'house_rent', 'famous'] },
  { id: '15', title: 'বিবাহ', categories: ['bride_groom', 'matchmaker', 'kazi_office_marriage'] },
  { id: '16', title: 'ব্লাড ও ক্রয়বিক্রয়', categories: ['blood', 'buy_sell', 'job'] },
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod1',
    category: 'buy_sell',
    productCategory: 'মোটরসাইকেল',
    condition: 'Used',
    name: 'হিরো ফ্যাশন এক্স প্রো ১২৫সিসি।',
    price: 65000,
    description: 'ইমারজেন্সি মোটরসাইকেল বিক্রি করব। হিরো ফ্যাশন এক্স প্রো ১২৫সিসি।',
    image: 'https://images.unsplash.com/photo-1558981403-c5f91ad9308b?auto=format&fit=crop&w=800&q=80',
    sellerName: 'হাফেজ মাওলানা আবু নাঈম ওবাইদী',
    sellerPhone: '01762462320',
    sellerAddress: 'গফরগাঁও ময়মনসিংহ',
    createdAt: new Date().toISOString(),
    verified: true
  }
];

export const INITIAL_JOBS: Job[] = [
  {
    id: 'job1',
    category: 'job',
    organizationName: 'যে কোনো কাজ করতে চাই',
    positionName: 'যে কোনো কাজ করতে পারবো',
    vacancyCount: '1',
    educationalQualification: 'HHC',
    salary: 'আলোচনা সাপেক্ষে',
    experienceDetails: 'মোটামুটি সব কাজ এ পারি',
    deadline: '2026-04-30',
    phone: '01617016169',
    address: 'গফরগাঁও বা ময়মনসিংহ হলে ভালো হয়',
    createdAt: new Date().toISOString(),
    verified: true
  }
];

export const INITIAL_MATRIMONIAL: MatrimonialProfile[] = [
  {
    id: 'mat1',
    category: 'bride_groom',
    fullName: 'জাহিদ হাসান তছলিম',
    gender: 'Male',
    birthYear: '2004',
    religion: 'ইসলাম',
    maritalStatus: 'অবিবাহিত',
    education: 'HSC',
    profession: 'চাকরিজীবী',
    familyDetails: 'সবাই',
    partnerPreference: 'দিনদারওয়ালা',
    address: 'গফরগাঁও, ময়মনসিংহ',
    phone: '01720941337',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
    createdAt: new Date().toISOString(),
    verified: true
  }
];

export const INITIAL_GHOTOK: GhotokProfile[] = [
  {
    id: 'ghotok1',
    category: 'matchmaker',
    name: 'রফিকুল ইসলাম (রফিক)',
    phone: '01732-744160',
    address: 'গফরগাঁও, উথুরা',
    experience: '৭',
    totalMarriages: '১২০',
    age: '৩৮',
    image: '',
    createdAt: new Date().toISOString(),
    verified: true
  }
];

export const INITIAL_AMBULANCE: AmbulanceProfile[] = [
  {
    id: 'amb1',
    category: 'ambulance',
    providerName: 'গফরগাঁও সরকারি হাসপাতাল',
    phone: '01756-759506',
    address: 'গফরগাঁও সদর',
    createdAt: new Date().toISOString(),
    verified: true
  },
  {
    id: 'amb2',
    category: 'ambulance',
    providerName: 'গফরগাঁও মাস্টার হাসপাতাল',
    phone: '01711-123456',
    address: 'গফরগাঁও বাসস্ট্যান্ড',
    createdAt: new Date().toISOString(),
    verified: true
  }
];

export const INITIAL_CHEF_BUTCHER: ChefButcherProfile[] = [
  {
    id: 'cb1',
    category: 'butcher_cook',
    name: 'নুরুল ইসলাম',
    phone: '01709158834',
    address: 'তামাট বাজার',
    workType: 'কসাই',
    createdAt: new Date().toISOString(),
    verified: true
  }
];

export const INITIAL_CLEANING_WORKERS: CleaningWorkerProfile[] = [
  {
    id: 'cw1',
    category: 'cleaning_worker',
    name: 'মোঃ খলিল',
    phone: '01885-418135',
    address: 'গফরগাঁও',
    role: 'টয়লেট পরিষ্কারক',
    createdAt: new Date().toISOString(),
    verified: true
  },
  {
    id: 'cw2',
    category: 'cleaning_worker',
    name: 'সোরহাব',
    phone: '01317-732478',
    address: 'গফরগাঁও',
    role: 'মটার দিয়ে টয়লেট পরিষ্কারক',
    createdAt: new Date().toISOString(),
    verified: true
  }
];

export const INITIAL_DATA: DirectoryItem[] = [
  // --- Upazila Info ---
  {
    id: 'upazila1',
    category: 'upazila',
    name: 'গফরগাঁও উপজেলা পরিচিতি',
    phone: '',
    address: 'গফরগাঁও, ময়মনসিংহ',
    description: 'গফরগাঁও উপজেলার সংক্ষিপ্ত ইতিহাস ও ভৌগোলিক অবস্থান।',
    longDescription: `গফরগাঁও উপজেলা বাংলাদেশের ময়মনসিংহ জেলার একটি প্রশাসনিক এলাকা। এটি ময়মনসিংহ শহর থেকে প্রায় ৩০ কিলোমিটার দক্ষিণে এবং ঢাকা থেকে প্রায় ৮০ কিলোমিটার উত্তরে অবস্থিত। ব্রহ্মপুত্র নদের তীরে অবস্থিত এই উপজেলাটি তার উর্বর মাটি, বিখ্যাত বেগুন এবং সমৃদ্ধ ইতিহাসের জন্য সুপরিচিত।

গফরগাঁওয়ের অর্থনীতি প্রধানত কৃষিভিত্তিক হলেও বর্তমানে ব্যবসা-বাণিজ্যেও এটি অনেক এগিয়ে। এখানকার মানুষ অত্যন্ত অতিথিপরায়ণ এবং সংস্কৃতিমনা। ব্রহ্মপুত্র নদের মনোরম দৃশ্য এবং গ্রামীণ পরিবেশ গফরগাঁওকে এক অনন্য রূপ দান করেছে।`,
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
    verified: true,
  },
  // --- Administration ---
  {
    id: 'admin1',
    category: 'admin',
    name: 'উপজেলা নির্বাহী অফিসার (ইউএনও)',
    phone: '01713-160123',
    email: 'unogafargaon@mopa.gov.bd',
    address: 'উপজেলা পরিষদ কমপ্লেক্স, গফরগাঁও',
    description: 'উপজেলা প্রশাসনের প্রধান কর্মকর্তা।',
    image: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png',
    verified: true,
  },
  {
    id: 'admin2',
    category: 'admin',
    name: 'উপজেলা চেয়ারম্যান',
    phone: '01711-123456',
    email: 'chairman.gafargaon@gmail.com',
    address: 'গফরগাঁও উপজেলা পরিষদ',
    description: 'নির্বাচিত জনপ্রতিনিধি।',
    image: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png',
    verified: true,
  },
  {
    id: 'admin3',
    category: 'admin',
    name: 'সহকারী কমিশনার (ভূমি)',
    phone: '01713-160124',
    email: 'aclandgafargaon@gmail.com',
    address: 'উপজেলা ভূমি অফিস, গফরগাঁও',
    description: 'ভূমি সংক্রান্ত সেবার জন্য।',
    image: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png',
    verified: true,
  },

  // --- Emergency ---
  {
    id: 'police1',
    category: 'police',
    name: 'ওসি গফরগাঁও',
    phone: '01320-104567',
    address: 'গফরগাঁও মডেল থানা',
    description: 'অফিসার ইন চার্জ',
    verified: true,
  },
  {
    id: 'police2',
    category: 'police',
    name: 'ওসি হাইওয়ে',
    phone: '01320-104590',
    address: 'ভরাডোবা হাইওয়ে',
    description: 'হাইওয়ে পুলিশ ফাঁড়ি',
    verified: true,
  },
  {
    id: 'police3',
    category: 'police',
    name: 'ডিউটি অফিসার',
    phone: '01320-104568',
    address: 'গফরগাঁও মডেল থানা',
    description: 'জরুরি সহায়তার জন্য',
    verified: true,
  },
  {
    id: 'police4',
    category: 'police',
    name: 'ওসি (তদন্ত)',
    phone: '01320-104569',
    address: 'গফরগাঁও মডেল থানা',
    description: 'তদন্ত বিভাগ',
    verified: true,
  },
  {
    id: 'fire1',
    category: 'fire',
    name: 'গফরগাঁও ফায়ার সার্ভিস',
    phone: '01711-123456',
    address: 'স্টেশন রোড, গফরগাঁও',
    description: 'অগ্নি নির্বাপক ও উদ্ধার সেবা।',
    verified: true,
  },

  // --- Health ---
  {
    id: 'hosp1',
    category: 'hospital',
    name: 'গফরগাঁও উপজেলা স্বাস্থ্য কমপ্লেক্স',
    phone: '01713-327245',
    address: 'গফরগাঁও সদর',
    description: 'সরকারি হাসপাতাল ও জরুরি বিভাগ।',
    verified: true,
  },
  {
    id: 'hosp2',
    category: 'hospital',
    name: 'জেনারেল হাসপাতাল (প্রাইভেট)',
    phone: '01712-123456',
    address: 'গফরগাঁও বাজার',
    description: 'উন্নত চিকিৎসা সেবা।',
    verified: true,
  },
  {
    id: 'doc1',
    category: 'doctor',
    name: 'ডাঃ মুশফিকুর রহমান',
    description: 'নবজাতক ও শিশু রোগ বিশেষজ্ঞ',
    phone: '01712-288455',
    image: 'https://img.freepik.com/free-vector/doctor-character-background_1270-84.jpg',
    verified: true
  },
  {
    id: 'doc2',
    category: 'doctor',
    name: 'ডাঃ জাকারিয়া রুবেল',
    description: 'ওরাল অ্যান্ড ডেন্টাল সার্জন',
    phone: '01952-532442',
    image: 'https://img.freepik.com/free-photo/doctor-with-stethoscope-hands-hospital-background_1150-20005.jpg',
    verified: true
  },

  // --- Education ---
  {
    id: 'edu1',
    category: 'education',
    name: 'গফরগাঁও সরকারি কলেজ',
    address: 'গফরগাঁও সদর',
    description: 'স্থাপিত: ১৯৭২ সাল। EIIN: 111354',
    phone: '09025-56001',
    image: 'https://images.unsplash.com/photo-1541339907198-e08756ebafe3?auto=format&fit=crop&w=800&q=80',
    verified: true
  },
  {
    id: 'edu2',
    category: 'education',
    name: 'গফরগাঁও ইসলামিয়া সরকারি হাই স্কুল',
    address: 'গফরগাঁও বাজার',
    description: 'ঐতিহ্যবাহী সরকারি উচ্চ বিদ্যালয়।',
    phone: '01711-000000',
    image: 'https://images.unsplash.com/photo-1523050853064-80357588702e?auto=format&fit=crop&w=800&q=80',
    verified: true
  },
  {
    id: 'edu3',
    category: 'education',
    name: 'খায়রুল্লাহ সরকারি বালিকা উচ্চ বিদ্যালয়',
    address: 'গফরগাঁও সদর',
    description: 'নারী শিক্ষার অন্যতম বিদ্যাপীঠ।',
    phone: '01711-111111',
    verified: true
  },

  // --- Banks ---
  {
    id: 'bank1',
    category: 'bank',
    name: 'সোনালী ব্যাংক পিএলসি',
    address: 'গফরগাঁও শাখা, গফরগাঁও বাজার',
    phone: '09025-56005',
    description: 'সরকারি ব্যাংক সেবা।',
    verified: true
  },
  {
    id: 'bank2',
    category: 'bank',
    name: 'ডাচ-বাংলা ব্যাংক (এজেন্ট ব্যাংকিং)',
    address: 'গফরগাঁও সদর',
    phone: '01711-222222',
    description: 'দ্রুত ও নিরাপদ ব্যাংকিং।',
    verified: true
  },
  {
    id: 'bank3',
    category: 'bank',
    name: 'ইসলামী ব্যাংক বাংলাদেশ লিমিটেড',
    address: 'গফরগাঁও শাখা',
    phone: '01711-333333',
    description: 'শরীয়াহ ভিত্তিক ব্যাংকিং।',
    verified: true
  },

  // --- Restaurants ---
  {
    id: 'res1',
    category: 'restaurant',
    name: 'হোটেল সেভেন স্টার',
    address: 'গফরগাঁও বাজার, গফরগাঁও',
    phone: '01711-222222',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
    description: 'সুস্বাদু দেশি ও বিদেশি খাবার।',
    verified: true
  },
  {
    id: 'res2',
    category: 'restaurant',
    name: 'ক্যাফে ডি গফরগাঁও',
    address: 'স্টেশন রোড, গফরগাঁও',
    phone: '01711-444444',
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80',
    description: 'ফাস্ট ফুড ও কফি শপ।',
    verified: true
  },

  // --- Tourist Spots ---
  {
    id: 'spot1',
    category: 'spots',
    name: 'ব্রহ্মপুত্র নদের পাড়',
    address: 'গফরগাঁও সদর',
    phone: '',
    description: 'প্রাকৃতিক সৌন্দর্যের এক অপরূপ লীলাভূমি। বিকেলে ভ্রমণের জন্য সেরা জায়গা।',
    image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80',
    verified: true
  },
  {
    id: 'spot2',
    category: 'spots',
    name: 'গফরগাঁও রেলওয়ে স্টেশন',
    address: 'গফরগাঁও সদর',
    phone: '',
    description: 'ঐতিহাসিক ও ব্যস্ততম একটি রেলওয়ে স্টেশন।',
    image: 'https://images.unsplash.com/photo-1474487056217-766af30cd4bf?auto=format&fit=crop&w=800&q=80',
    verified: true
  },

  // --- Famous Personalities ---
  {
    id: 'fam1',
    category: 'famous',
    name: 'শহীদ আলতাফ মাহমুদ',
    phone: '',
    description: 'বিখ্যাত সুরকার ও সংস্কৃতিকর্মী। তিনি "আমার ভাইয়ের রক্তে রাঙানো একুশে ফেব্রুয়ারি" গানের সুরকার।',
    image: 'https://upload.wikimedia.org/wikipedia/bn/thumb/6/6e/Altaf_Mahmud.jpg/220px-Altaf_Mahmud.jpg',
    verified: true
  },
  {
    id: 'fam2',
    category: 'famous',
    name: 'মওলানা শামসুল হুদা পাঁচবাগী',
    phone: '',
    description: 'বিশিষ্ট ইসলামী চিন্তাবিদ ও সমাজ সংস্কারক।',
    verified: true
  },

  // --- Unions ---
  { 
    id: 'u1', 
    category: 'union', 
    name: '১নং গফরগাঁও ইউনিয়ন পরিষদ', 
    phone: '01711-000001', 
    address: 'গফরগাঁও ইউনিয়ন', 
    description: 'ইউনিয়ন পরিষদ কার্যালয়', 
    longDescription: `ময়মনসিংহ জেলার গফরগাঁও উপজেলার ১নং গফরগাঁও ইউনিয়ন। এই ইউনিয়নে প্রায় ৩০ হাজার জনগণ বসবাস করছে।
ক) নাম - ১নং গফরগাঁও।
খ) আয়তন - ২৫.৫০ (বর্গ কিঃ মিঃ)
গ) লোকসংখ্যা - ৩০,০০০ জন (প্রায়)
ঘ) গ্রামের সংখ্যা - ১৫টি।
ঙ) মৌজার সংখ্যা - ১০টি।
চ) হাট/বাজার সংখ্যা - ৩টি।
ছ) যোগাযোগ মাধ্যম - সিএনজি/রিক্সা।
জ) শিক্ষা হার - ৪৫%।`,
    tableData: [
      { name: 'মোঃ আব্দুল হাই', designation: 'ইউপি চেয়ারম্যান', phone: '01711-000001' },
      { name: 'মোঃ রফিকুল ইসলাম', designation: 'ইউপি সচিব', phone: '01711-000002' }
    ],
    verified: true 
  },
  { id: 'u2', category: 'union', name: '২নং পঞ্চবাগ ইউনিয়ন পরিষদ', phone: '01711-000002', address: 'পঞ্চবাগ', description: 'ইউনিয়ন পরিষদ কার্যালয়', verified: true },
  { id: 'u3', category: 'union', name: '৩নং সালটিয়া ইউনিয়ন পরিষদ', phone: '01711-000003', address: 'সালটিয়া', description: 'ইউনিয়ন পরিষদ কার্যালয়', verified: true },
  { id: 'u4', category: 'union', name: '৪নং টাঙ্গাব ইউনিয়ন পরিষদ', phone: '01711-000004', address: 'টাঙ্গাব', description: 'ইউনিয়ন পরিষদ কার্যালয়', verified: true },
  { id: 'u5', category: 'union', name: '৫নং দত্তেরবাজার ইউনিয়ন পরিষদ', phone: '01711-000005', address: 'দত্তেরবাজার', description: 'ইউনিয়ন পরিষদ কার্যালয়', verified: true },
  { id: 'u6', category: 'union', name: '৬নং লংগাইর ইউনিয়ন পরিষদ', phone: '01711-000006', address: 'লংগাইর', description: 'ইউনিয়ন পরিষদ কার্যালয়', verified: true },
  { id: 'u7', category: 'union', name: '৭নং পাগলা ইউনিয়ন পরিষদ', phone: '01711-000007', address: 'পাগলা', description: 'ইউনিয়ন পরিষদ কার্যালয়', verified: true },
  { id: 'u8', category: 'union', name: '৮নং মশাখালী ইউনিয়ন পরিষদ', phone: '01711-000008', address: 'মশাখালী', description: 'ইউনিয়ন পরিষদ কার্যালয়', verified: true },
  { id: 'u9', category: 'union', name: '৯নং রাওনা ইউনিয়ন পরিষদ', phone: '01711-000009', address: 'রাওনা', description: 'ইউনিয়ন পরিষদ কার্যালয়', verified: true },
  { id: 'u10', category: 'union', name: '১০নং উস্থি ইউনিয়ন পরিষদ', phone: '01711-000010', address: 'উস্থি', description: 'ইউনিয়ন পরিষদ কার্যালয়', verified: true },
  { id: 'u11', category: 'union', name: '১১নং চরআলগী ইউনিয়ন পরিষদ', phone: '01711-000011', address: 'চরআলগী', description: 'ইউনিয়ন পরিষদ কার্যালয়', verified: true },
  { id: 'u12', category: 'union', name: '১২নং নিগুয়ারী ইউনিয়ন পরিষদ', phone: '01711-000012', address: 'নিগুয়ারী', description: 'ইউনিয়ন পরিষদ কার্যালয়', verified: true },
  { id: 'u13', category: 'union', name: '১৩নং পাইথল ইউনিয়ন পরিষদ', phone: '01711-000013', address: 'পাইথল', description: 'ইউনিয়ন পরিষদ কার্যালয়', verified: true },
  { id: 'u14', category: 'union', name: '১৪নং যশোরা ইউনিয়ন পরিষদ', phone: '01711-000014', address: 'যশোরা', description: 'ইউনিয়ন পরিষদ কার্যালয়', verified: true },
  { id: 'u15', category: 'union', name: '১৫নং বারবারিয়া ইউনিয়ন পরিষদ', phone: '01711-000015', address: 'বারবারিয়া', description: 'ইউনিয়ন পরিষদ কার্যালয়', verified: true },

  // --- New Categories Data ---
  { id: 'cour1', category: 'courier', name: 'এসএ পরিবহন', phone: '01711-111111', address: 'গফরগাঁও বাজার', description: 'কুরিয়ার ও পার্সেল সার্ভিস', verified: true },
  { id: 'bb1', category: 'broadband', name: 'গফরগাঁও অনলাইন', phone: '01711-222222', address: 'স্টেশন রোড', description: 'উচ্চগতির ইন্টারনেট সেবা', verified: true },
  { id: 'cl1', category: 'cleaning', name: 'পরিচ্ছন্ন গফরগাঁও', phone: '01711-333333', address: 'পৌরসভা এলাকা', description: 'বাসাবাড়ি ও অফিস পরিষ্কার সেবা', verified: true },
  { id: 'elec1', category: 'electricity', name: 'পল্লী বিদ্যুৎ অফিস', phone: '01711-444444', address: 'গফরগাঁও সদর', description: 'বিদ্যুৎ অভিযোগ ও সেবা', verified: true },
  { id: 'gym1', category: 'gym', name: 'ফিটনেস জোন', phone: '01711-555555', address: 'গফরগাঁও বাজার', description: 'আধুনিক জিম ও ফিটনেস সেন্টার', verified: true },
  { id: 'lp1', category: 'ladies_parlor', name: 'রূপসী বিউটি পার্লার', phone: '01711-666666', address: 'সদর রোড', description: 'নারীদের রূপচর্চা কেন্দ্র', verified: true },
  { id: 'gp1', category: 'gents_parlor', name: 'স্মার্ট জেন্টস পার্লার', phone: '01711-777777', address: 'স্টেশন রোড', description: 'পুরুষদের আধুনিক সেলুন', verified: true },
  { id: 'off1', category: 'office', name: 'উপজেলা কৃষি অফিস', phone: '01711-888888', address: 'উপজেলা কমপ্লেক্স', description: 'কৃষি বিষয়ক সেবা', verified: true },
  { id: 'kz1', category: 'kazi_office', name: 'কাজী ভালুকা সদর', phone: '01711-462338', address: 'ভালুকা পৌরসভা, পশ্চিম বাজার', description: 'বিবাহ ও তালাক নিবন্ধন', verified: true },
  { id: 'kz2', category: 'kazi_office', name: 'কাজী মোহাম্মদ আলী শেখ', phone: '01718-186767', address: 'ভালুকা মেজর ভিটা', description: 'বিবাহ ও তালাক নিবন্ধন', verified: true },
  { id: 'kz3', category: 'kazi_office', name: 'আশরাফুল কাজী', phone: '01715-470995', address: 'মেদুয়ারী ইউনিয়ন', description: 'বিবাহ ও তালাক নিবন্ধন', verified: true },
  { id: 'kz4', category: 'kazi_office', name: 'কাজী আবুল হোসেন', phone: '01716-815857', address: 'মল্লিকবাড়ী ইউনিয়ন', description: 'বিবাহ ও তালাক নিবন্ধন', verified: true },
  { id: 'mkt1', category: 'market', name: 'গফরগাঁও মধ্য বাজার', phone: '', address: 'গফরগাঁও সদর', description: 'প্রধান পাইকারি ও খুচরা বাজার', verified: true },
  { id: 'bc1', category: 'butcher_cook', name: 'মালেক বাবুর্চি', phone: '01711-000111', address: 'গফরগাঁও', description: 'অনুষ্ঠানের রান্নার কারিগর', verified: true },
  { id: 'tech1', category: 'technician', name: 'ইলেকট্রিশিয়ান রহিম', phone: '01711-000222', address: 'গফরগাঁও', description: 'সকল প্রকার ইলেকট্রিক কাজ', verified: true },
  { id: 'air1', category: 'air_travel', name: 'গফরগাঁও ট্রাভেলস', phone: '01711-000333', address: 'স্টেশন রোড', description: 'এয়ার টিকিট ও ভিসা প্রসেসিং', verified: true },
  { id: 'gfx1', category: 'graphics', name: 'ক্রিয়েটিভ ডিজাইন', phone: '01711-000444', address: 'গফরগাঁও বাজার', description: 'গ্রাফিক্স ও প্রিন্টিং সেবা', verified: true },
  { id: 'tui1', category: 'tuition', name: 'গফরগাঁও কোচিং সেন্টার', phone: '01711-000555', address: 'সদর রোড', description: 'মানসম্মত শিক্ষা ও টিউটর', verified: true },
  { id: 'calc1', category: 'calculator', name: 'হিসাব রক্ষক', phone: '01711-000666', address: 'গফরগাঁও', description: 'আয়কর ও ভ্যাট পরামর্শক', verified: true },
  { id: 'cyb1', category: 'cyber_expert', name: 'আইটি সলিউশন', phone: '01711-000777', address: 'গফরগাঁও', description: 'সাইবার নিরাপত্তা ও আইটি সাপোর্ট', verified: true },
  { id: 'vid1', category: 'video', name: 'ড্রিম স্টুডিও', phone: '01711-000888', address: 'গফরগাঁও বাজার', description: 'ভিডিও ও ফটোগ্রাফি সেবা', verified: true },
  { id: 'band1', category: 'band_party', name: 'গফরগাঁও ব্যান্ড পার্টি', phone: '01711-000999', address: 'গফরগাঁও', description: 'বিবাহ ও অনুষ্ঠানের বাদ্যযন্ত্র', verified: true },
  { id: 'sc1', category: 'successful_child', name: 'মেধাবী শিক্ষার্থী তালিকা', phone: '', address: 'গফরগাঁও', description: 'উপজেলার কৃতি সন্তানদের তথ্য', verified: true },
  { id: 'hr1', category: 'house_rent', name: 'টু-লেট গফরগাঁও', phone: '01711-111222', address: 'গফরগাঁও', description: 'বাসা ও দোকান ভাড়া তথ্য', verified: true },
  { id: 'bg1', category: 'bride_groom', name: 'পাত্র-পাত্রী সন্ধান', phone: '01711-111333', address: 'গফরগাঁও', description: 'বিবাহের জন্য পাত্র-পাত্রী', verified: true },
  { id: 'mm1', category: 'matchmaker', name: 'ঘটক ঘটকালি', phone: '01711-111444', address: 'গফরগাঁও', description: 'পারিবারিক ঘটকালি সেবা', verified: true },
  { id: 'bs1', category: 'buy_sell', name: 'গফরগাঁও বেচাকেনা', phone: '01711-111555', address: 'গফরগাঁও', description: 'পুরাতন পণ্য ক্রয়-বিক্রয়', verified: true },
  { id: 'job1', category: 'job', name: 'চাকরি খবর', phone: '01711-111666', address: 'গফরগাঁও', description: 'স্থানীয় চাকরির নিয়োগ বিজ্ঞপ্তি', verified: true },
];
