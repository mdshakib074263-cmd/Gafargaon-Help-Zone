import React, { useState } from 'react';
import { 
  Plus, 
  Trash2, 
  LayoutDashboard, 
  Database, 
  Tags, 
  Layers, 
  Droplet, 
  Settings, 
  ChevronRight, 
  Search, 
  Filter, 
  BarChart3,
  BadgeCheck,
  AlertCircle,
  Phone,
  Mail,
  MapPin,
  Image as ImageIcon,
  FileText,
  User,
  Users,
  MoreVertical,
  ArrowRight,
  X,
  Calendar,
  Edit2,
  History,
  ShoppingBag,
  Briefcase,
  GraduationCap,
  DollarSign,
  Info,
  Heart,
  Award
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { 
  DirectoryItem, 
  Category, 
  Section, 
  SiteSettings, 
  BloodDonor, 
  BloodGroup,
  Product,
  Job,
  MatrimonialProfile,
  GhotokProfile,
  AmbulanceProfile,
  ChefButcherProfile,
  CleaningWorkerProfile
} from '../types';

interface AdminPanelProps {
  data: DirectoryItem[];
  onAdd: (item: DirectoryItem) => void;
  onDelete: (id: string) => void;
  onUpdate: (item: DirectoryItem) => void;
  categories: Record<string, Category>;
  onUpdateCategories: (cats: Record<string, Category>) => void;
  sections: Section[];
  onUpdateSections: (secs: Section[]) => void;
  settings: SiteSettings;
  onUpdateSettings: (settings: SiteSettings) => void;
  donors: BloodDonor[];
  setDonors: (donors: BloodDonor[]) => void;
  products: Product[];
  setProducts: (products: Product[]) => void;
  jobs: Job[];
  setJobs: (jobs: Job[]) => void;
  matrimonialProfiles: MatrimonialProfile[];
  setMatrimonialProfiles: (profiles: MatrimonialProfile[]) => void;
  ghotokProfiles: GhotokProfile[];
  setGhotokProfiles: (profiles: GhotokProfile[]) => void;
  ambulanceProfiles: AmbulanceProfile[];
  setAmbulanceProfiles: (profiles: AmbulanceProfile[]) => void;
  chefButcherProfiles: ChefButcherProfile[];
  setChefButcherProfiles: (profiles: ChefButcherProfile[]) => void;
  cleaningWorkers: CleaningWorkerProfile[];
  setCleaningWorkers: (profiles: CleaningWorkerProfile[]) => void;
}

type Tab = 'dashboard' | 'entries' | 'categories' | 'sections' | 'category_management' | 'blood' | 'products' | 'jobs' | 'matrimonial' | 'ghotok' | 'ambulance' | 'chef_butcher' | 'cleaning_worker' | 'settings';

export const AdminPanel = ({ 
  data, 
  onAdd, 
  onDelete, 
  onUpdate,
  categories, 
  onUpdateCategories,
  sections,
  onUpdateSections,
  settings,
  onUpdateSettings,
  donors,
  setDonors,
  products,
  setProducts,
  jobs,
  setJobs,
  matrimonialProfiles,
  setMatrimonialProfiles,
  ghotokProfiles,
  setGhotokProfiles,
  ambulanceProfiles,
  setAmbulanceProfiles,
  chefButcherProfiles,
  setChefButcherProfiles,
  cleaningWorkers,
  setCleaningWorkers
}: AdminPanelProps) => {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [selectedCategoryTab, setSelectedCategoryTab] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<string | null>(null);
  const [editingDonor, setEditingDonor] = useState<string | null>(null);
  const [editingCategory, setEditingCategory] = useState<string | null>(null);
  const [editingProduct, setEditingProduct] = useState<string | null>(null);
  const [editingJob, setEditingJob] = useState<string | null>(null);
  const [editingMatrimonial, setEditingMatrimonial] = useState<string | null>(null);
  const [editingGhotok, setEditingGhotok] = useState<string | null>(null);
  const [editingAmbulance, setEditingAmbulance] = useState<string | null>(null);
  const [editingChefButcher, setEditingChefButcher] = useState<string | null>(null);

  const handleAddCleaningWorker = (e: React.FormEvent) => {
    e.preventDefault();
    if (newCleaningWorker.name && newCleaningWorker.phone) {
      if (editingCleaningWorker) {
        setCleaningWorkers(cleaningWorkers.map(p => p.id === editingCleaningWorker ? { ...p, ...newCleaningWorker } as CleaningWorkerProfile : p));
        setEditingCleaningWorker(null);
      } else {
        const profile: CleaningWorkerProfile = {
          ...newCleaningWorker,
          id: Date.now().toString(),
          createdAt: new Date().toISOString(),
        } as CleaningWorkerProfile;
        setCleaningWorkers([profile, ...cleaningWorkers]);
      }
      setNewCleaningWorker({ category: 'cleaning_worker', verified: true });
    }
  };

  const handleEditCleaningWorker = (profile: CleaningWorkerProfile) => {
    setNewCleaningWorker(profile);
    setEditingCleaningWorker(profile.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cancelEditCleaningWorker = () => {
    setEditingCleaningWorker(null);
    setNewCleaningWorker({ category: 'cleaning_worker', verified: true });
  };

  // Form States
  const [newItem, setNewItem] = useState<Partial<DirectoryItem>>({
    category: Object.keys(categories)[0],
    verified: true,
    longDescription: '',
    tableData: []
  });
  const [newDonor, setNewDonor] = useState<Partial<BloodDonor>>({
    bloodGroup: 'A+',
    verified: true
  });
  const [newProduct, setNewProduct] = useState<Partial<Product>>({
    productCategory: 'অন্যান্য',
    condition: 'Used'
  });
  const [newJob, setNewJob] = useState<Partial<Job>>({
    category: 'job',
    verified: true
  });
  const [newMatrimonial, setNewMatrimonial] = useState<Partial<MatrimonialProfile>>({
    category: 'bride_groom',
    gender: 'Male',
    religion: 'ইসলাম',
    maritalStatus: 'অবিবাহিত',
    education: 'HSC',
    verified: true
  });
  const [newGhotok, setNewGhotok] = useState<Partial<GhotokProfile>>({
    category: 'matchmaker',
    verified: true
  });
  const [newAmbulance, setNewAmbulance] = useState<Partial<AmbulanceProfile>>({
    category: 'ambulance',
    verified: true
  });
  const [newChefButcher, setNewChefButcher] = useState<Partial<ChefButcherProfile>>({
    category: 'butcher_cook',
    workType: 'কসাই',
    verified: true
  });
  const [newCleaningWorker, setNewCleaningWorker] = useState<Partial<CleaningWorkerProfile>>({
    category: 'cleaning_worker',
    verified: true
  });
  const [editingCleaningWorker, setEditingCleaningWorker] = useState<string | null>(null);
  const [newTableRow, setNewTableRow] = useState({ name: '', designation: '', phone: '' });
  const [newCat, setNewCat] = useState<Partial<Category>>({
    id: '',
    name: '',
    icon: 'https://cdn-icons-png.flaticon.com/512/1533/1533506.png',
    color: 'bg-slate-50'
  });
  const [newSection, setNewSection] = useState<Partial<Section>>({
    title: '',
    categories: []
  });

  const handleAddEntry = (e: React.FormEvent) => {
    e.preventDefault();
    if (newItem.name && (newItem.phone || newItem.longDescription)) {
      if (editingItem) {
        onUpdate({
          ...newItem,
          id: editingItem,
        } as DirectoryItem);
        setEditingItem(null);
      } else {
        onAdd({
          ...newItem,
          id: Date.now().toString(),
        } as DirectoryItem);
      }
      setNewItem({ category: Object.keys(categories)[0], verified: true, longDescription: '', tableData: [] });
    }
  };

  const handleEditEntry = (item: DirectoryItem) => {
    setNewItem(item);
    setEditingItem(item.id);
    // Scroll to form on mobile
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cancelEdit = () => {
    setEditingItem(null);
    setNewItem({ category: Object.keys(categories)[0], verified: true, longDescription: '', tableData: [] });
  };

  const handleAddDonor = (e: React.FormEvent) => {
    e.preventDefault();
    if (newDonor.name && newDonor.phone) {
      if (editingDonor) {
        setDonors(donors.map(d => d.id === editingDonor ? { ...newDonor, id: editingDonor } as BloodDonor : d));
        setEditingDonor(null);
      } else {
        setDonors([...donors, { ...newDonor, id: Date.now().toString(), verified: true } as BloodDonor]);
      }
      setNewDonor({ bloodGroup: 'A+', verified: true });
    }
  };

  const handleEditDonor = (donor: BloodDonor) => {
    setNewDonor(donor);
    setEditingDonor(donor.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cancelEditDonor = () => {
    setEditingDonor(null);
    setNewDonor({ bloodGroup: 'A+', verified: true });
  };

  const addTableRow = () => {
    if (newTableRow.name && newTableRow.designation && newTableRow.phone) {
      setNewItem({
        ...newItem,
        tableData: [...(newItem.tableData || []), { ...newTableRow }]
      });
      setNewTableRow({ name: '', designation: '', phone: '' });
    }
  };

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (newCat.id && newCat.name) {
      if (editingCategory && editingCategory !== newCat.id) {
        // If ID changed, we need to replace the old key
        const newCats = { ...categories };
        delete newCats[editingCategory];
        newCats[newCat.id] = newCat as Category;
        onUpdateCategories(newCats);
      } else {
        onUpdateCategories({
          ...categories,
          [newCat.id]: newCat as Category
        });
      }
      setEditingCategory(null);
      setNewCat({ id: '', name: '', icon: 'https://cdn-icons-png.flaticon.com/512/1533/1533506.png', color: 'bg-slate-50' });
    }
  };

  const handleEditCategory = (cat: Category) => {
    setNewCat(cat);
    setEditingCategory(cat.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cancelEditCategory = () => {
    setEditingCategory(null);
    setNewCat({ id: '', name: '', icon: 'https://cdn-icons-png.flaticon.com/512/1533/1533506.png', color: 'bg-slate-50' });
  };

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (newProduct.name && newProduct.price) {
      if (editingProduct) {
        setProducts(products.map(p => p.id === editingProduct ? { ...p, ...newProduct } as Product : p));
        setEditingProduct(null);
      } else {
        const product: Product = {
          ...newProduct,
          id: Date.now().toString(),
          createdAt: new Date().toISOString()
        } as Product;
        setProducts([product, ...products]);
      }
      setNewProduct({ productCategory: 'অন্যান্য', condition: 'Used' });
    }
  };

  const handleEditProduct = (product: Product) => {
    setNewProduct(product);
    setEditingProduct(product.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cancelEditProduct = () => {
    setEditingProduct(null);
    setNewProduct({ productCategory: 'অন্যান্য', condition: 'Used' });
  };

  const handleAddJob = (e: React.FormEvent) => {
    e.preventDefault();
    if (newJob.organizationName && newJob.positionName) {
      if (editingJob) {
        setJobs(jobs.map(j => j.id === editingJob ? { ...j, ...newJob } as Job : j));
        setEditingJob(null);
      } else {
        const job: Job = {
          ...newJob,
          id: Date.now().toString(),
          createdAt: new Date().toISOString(),
          verified: true
        } as Job;
        setJobs([job, ...jobs]);
      }
      setNewJob({ category: 'job', verified: true });
    }
  };

  const handleEditJob = (job: Job) => {
    setNewJob(job);
    setEditingJob(job.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cancelEditJob = () => {
    setEditingJob(null);
    setNewJob({ category: 'job', verified: true });
  };

  const handleAddMatrimonial = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMatrimonial.fullName && newMatrimonial.phone) {
      if (editingMatrimonial) {
        setMatrimonialProfiles(matrimonialProfiles.map(p => p.id === editingMatrimonial ? { ...p, ...newMatrimonial } as MatrimonialProfile : p));
        setEditingMatrimonial(null);
      } else {
        const profile: MatrimonialProfile = {
          ...newMatrimonial,
          id: Date.now().toString(),
          createdAt: new Date().toISOString()
        } as MatrimonialProfile;
        setMatrimonialProfiles([profile, ...matrimonialProfiles]);
      }
      setNewMatrimonial({ category: 'bride_groom', gender: 'Male', religion: 'ইসলাম', maritalStatus: 'অবিবাহিত', education: 'HSC', verified: true });
    }
  };

  const handleEditMatrimonial = (profile: MatrimonialProfile) => {
    setNewMatrimonial(profile);
    setEditingMatrimonial(profile.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cancelEditMatrimonial = () => {
    setEditingMatrimonial(null);
    setNewMatrimonial({ category: 'bride_groom', gender: 'Male', religion: 'ইসলাম', maritalStatus: 'অবিবাহিত', education: 'HSC', verified: true });
  };

  const handleAddGhotok = (e: React.FormEvent) => {
    e.preventDefault();
    if (newGhotok.name && newGhotok.phone) {
      if (editingGhotok) {
        setGhotokProfiles(ghotokProfiles.map(p => p.id === editingGhotok ? { ...p, ...newGhotok } as GhotokProfile : p));
        setEditingGhotok(null);
      } else {
        const profile: GhotokProfile = {
          ...newGhotok,
          id: Date.now().toString(),
          createdAt: new Date().toISOString()
        } as GhotokProfile;
        setGhotokProfiles([profile, ...ghotokProfiles]);
      }
      setNewGhotok({ category: 'matchmaker', verified: true });
    }
  };

  const handleEditGhotok = (profile: GhotokProfile) => {
    setNewGhotok(profile);
    setEditingGhotok(profile.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cancelEditGhotok = () => {
    setEditingGhotok(null);
    setNewGhotok({ category: 'matchmaker', verified: true });
  };

  const handleAddAmbulance = (e: React.FormEvent) => {
    e.preventDefault();
    if (newAmbulance.providerName && newAmbulance.phone) {
      if (editingAmbulance) {
        setAmbulanceProfiles(ambulanceProfiles.map(p => p.id === editingAmbulance ? { ...p, ...newAmbulance } as AmbulanceProfile : p));
        setEditingAmbulance(null);
      } else {
        const profile: AmbulanceProfile = {
          ...newAmbulance,
          id: Date.now().toString(),
          createdAt: new Date().toISOString()
        } as AmbulanceProfile;
        setAmbulanceProfiles([profile, ...ambulanceProfiles]);
      }
      setNewAmbulance({ category: 'ambulance', verified: true });
    }
  };

  const handleEditAmbulance = (profile: AmbulanceProfile) => {
    setNewAmbulance(profile);
    setEditingAmbulance(profile.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cancelEditAmbulance = () => {
    setEditingAmbulance(null);
    setNewAmbulance({ category: 'ambulance', verified: true });
  };

  const handleAddChefButcher = (e: React.FormEvent) => {
    e.preventDefault();
    if (newChefButcher.name && newChefButcher.phone) {
      if (editingChefButcher) {
        setChefButcherProfiles(chefButcherProfiles.map(p => p.id === editingChefButcher ? { ...p, ...newChefButcher } as ChefButcherProfile : p));
        setEditingChefButcher(null);
      } else {
        const profile: ChefButcherProfile = {
          ...newChefButcher,
          id: Date.now().toString(),
          createdAt: new Date().toISOString()
        } as ChefButcherProfile;
        setChefButcherProfiles([profile, ...chefButcherProfiles]);
      }
      setNewChefButcher({ category: 'butcher_cook', workType: 'কসাই', verified: true });
    }
  };

  const handleEditChefButcher = (profile: ChefButcherProfile) => {
    setNewChefButcher(profile);
    setEditingChefButcher(profile.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cancelEditChefButcher = () => {
    setEditingChefButcher(null);
    setNewChefButcher({ category: 'butcher_cook', workType: 'কসাই', verified: true });
  };

  const handleAddSection = (e: React.FormEvent) => {
    e.preventDefault();
    if (newSection.title) {
      onUpdateSections([...sections, { ...newSection, id: Date.now().toString(), categories: [] } as Section]);
      setNewSection({ title: '', categories: [] });
    }
  };

  const menuItems = [
    { id: 'dashboard', label: 'ড্যাশবোর্ড', icon: LayoutDashboard, color: 'text-blue-500' },
    { id: 'entries', label: 'তথ্য ম্যানেজমেন্ট', icon: Database, color: 'text-indigo-500' },
    { id: 'categories', label: 'ক্যাটাগরি লিস্ট', icon: Tags, color: 'text-emerald-500' },
    { id: 'sections', label: 'সেকশন বিন্যাস', icon: Layers, color: 'text-orange-500' },
    { id: 'category_management', label: 'ক্যাটাগরি ম্যানেজমেন্ট', icon: Users, color: 'text-purple-500' },
    { id: 'settings', label: 'সাইট সেটিংস', icon: Settings, color: 'text-slate-500' },
  ];

  const categoryDataTabs = [
    { id: 'blood', label: 'ব্লাড ব্যাংক', icon: Droplet, color: 'text-rose-500' },
    { id: 'products', label: 'শপ/পণ্য', icon: ShoppingBag, color: 'text-purple-500' },
    { id: 'jobs', label: 'চাকরি', icon: Briefcase, color: 'text-blue-600' },
    { id: 'matrimonial', label: 'পাত্রপাত্রী', icon: Heart, color: 'text-rose-500' },
    { id: 'ghotok', label: 'ঘটক', icon: Award, color: 'text-indigo-500' },
    { id: 'ambulance', label: 'অ্যাম্বুলেন্স', icon: Phone, color: 'text-teal-500' },
    { id: 'chef_butcher', label: 'কসাই ও বাবুর্চি', icon: Users, color: 'text-emerald-500' },
    { id: 'cleaning_worker', label: 'পরিচ্ছন্ন কর্মী', icon: Droplet, color: 'text-cyan-500' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row">
      {/* Mobile Header */}
      <div className="lg:hidden bg-white border-b border-slate-200 px-4 py-4 flex items-center justify-between sticky top-0 z-40">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-black">A</div>
          <h1 className="font-black text-slate-800">Admin Panel</h1>
        </div>
        <button 
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="p-2 bg-slate-100 rounded-xl text-slate-600"
        >
          {isSidebarOpen ? <X size={20} /> : <BarChart3 size={20} className="rotate-90" />}
        </button>
      </div>

      {/* Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-50 w-72 bg-white border-r border-slate-200 transform transition-transform duration-300 lg:relative lg:translate-x-0",
        isSidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="h-full flex flex-col p-6">
          <div className="hidden lg:flex items-center gap-3 mb-10 px-2">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-indigo-100">A</div>
            <div>
              <h1 className="font-black text-slate-800 leading-tight">Admin Panel</h1>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Gafargaon Help Zone</p>
            </div>
          </div>

          <nav className="flex-1 space-y-1 overflow-y-auto pr-2 custom-scrollbar">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id as Tab);
                    setIsSidebarOpen(false);
                  }}
                  className={cn(
                    "w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl font-bold transition-all group",
                    isActive 
                      ? "bg-indigo-600 text-white shadow-lg shadow-indigo-100" 
                      : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
                  )}
                >
                  <Icon size={20} className={cn("transition-colors", isActive ? "text-white" : item.color)} />
                  <span className="flex-1 text-left">{item.label}</span>
                  {isActive && <motion.div layoutId="active-pill" className="w-1.5 h-1.5 bg-white rounded-full" />}
                </button>
              );
            })}
          </nav>

          <div className="mt-auto pt-6 border-t border-slate-100">
            <div className="bg-slate-50 rounded-2xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-indigo-600 shadow-sm">
                <User size={20} />
              </div>
              <div className="flex-1 overflow-hidden">
                <p className="text-sm font-bold text-slate-800 truncate">Administrator</p>
                <p className="text-[10px] font-bold text-slate-400 uppercase">Super Admin</p>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 lg:p-10 overflow-y-auto">
        <div className="max-w-5xl mx-auto">
          <AnimatePresence mode="wait">
            {activeTab === 'dashboard' && (
              <motion.div 
                key="dashboard"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-8"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-3xl font-black text-slate-800">স্বাগতম, এডমিন!</h2>
                    <p className="text-slate-500 font-medium">আজকের গফরগাঁও হেল্প জোনের সংক্ষিপ্ত চিত্র</p>
                  </div>
                  <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-2xl border border-slate-200 shadow-sm">
                    <Calendar size={18} className="text-indigo-600" />
                    <span className="font-bold text-slate-700">{new Date().toLocaleDateString('bn-BD', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {[
                    { label: 'মোট তথ্য', value: data.length, icon: Database, color: 'bg-blue-500' },
                    { label: 'রক্তদাতা', value: donors.length, icon: Droplet, color: 'bg-rose-500' },
                    { label: 'ক্যাটাগরি', value: Object.keys(categories).length, icon: Tags, color: 'bg-emerald-500' },
                    { label: 'সেকশন', value: sections.length, icon: Layers, color: 'bg-orange-500' },
                  ].map((stat, i) => (
                    <div key={i} className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-shadow group">
                      <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center text-white mb-4 shadow-lg", stat.color)}>
                        <stat.icon size={24} />
                      </div>
                      <p className="text-slate-400 font-bold text-sm uppercase tracking-wider">{stat.label}</p>
                      <h3 className="text-3xl font-black text-slate-800 mt-1">{stat.value}</h3>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
                    <h3 className="text-xl font-black text-slate-800 mb-6 flex items-center gap-2">
                      <History size={20} className="text-indigo-600" />
                      সাম্প্রতিক তথ্যসমূহ
                    </h3>
                    <div className="space-y-4">
                      {data.slice(0, 5).map(item => (
                        <div key={item.id} className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl hover:bg-slate-100 transition-colors cursor-pointer group">
                          <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-indigo-600 shadow-sm">
                            {item.image ? <img src={item.image} className="w-full h-full object-cover rounded-xl" /> : <FileText size={20} />}
                          </div>
                          <div className="flex-1">
                            <p className="font-bold text-slate-800">{item.name}</p>
                            <p className="text-xs text-slate-400 font-bold">{categories[item.category]?.name}</p>
                          </div>
                          <ChevronRight size={18} className="text-slate-300 group-hover:text-indigo-600 transition-colors" />
                        </div>
                      ))}
                    </div>
                    <button 
                      onClick={() => setActiveTab('entries')}
                      className="w-full mt-6 py-4 border-2 border-dashed border-slate-200 text-slate-400 font-bold rounded-2xl hover:border-indigo-200 hover:text-indigo-600 transition-all flex items-center justify-center gap-2"
                    >
                      সব তথ্য দেখুন <ArrowRight size={18} />
                    </button>
                  </div>

                  <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
                    <h3 className="text-xl font-black text-slate-800 mb-6 flex items-center gap-2">
                      <Droplet size={20} className="text-rose-600" />
                      নতুন রক্তদাতা
                    </h3>
                    <div className="space-y-4">
                      {donors.slice(0, 5).map(donor => (
                        <div key={donor.id} className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl">
                          <div className="w-12 h-12 bg-rose-100 rounded-xl flex items-center justify-center text-rose-600 font-black">
                            {donor.bloodGroup}
                          </div>
                          <div className="flex-1">
                            <p className="font-bold text-slate-800">{donor.name}</p>
                            <p className="text-xs text-slate-400 font-bold">{donor.phone}</p>
                          </div>
                          <div className="px-3 py-1 bg-white rounded-full text-[10px] font-black text-emerald-500 border border-emerald-100">VERIFIED</div>
                        </div>
                      ))}
                    </div>
                    <button 
                      onClick={() => setActiveTab('blood')}
                      className="w-full mt-6 py-4 border-2 border-dashed border-slate-200 text-slate-400 font-bold rounded-2xl hover:border-rose-200 hover:text-rose-600 transition-all flex items-center justify-center gap-2"
                    >
                      ব্লাড ব্যাংক ম্যানেজ করুন <ArrowRight size={18} />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'entries' && (
              <motion.div 
                key="entries"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8"
              >
                <div className="lg:col-span-5 space-y-6">
                  <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm sticky top-24">
                    <h2 className="text-2xl font-black text-slate-800 mb-6">
                      {editingItem ? 'তথ্য আপডেট করুন' : 'নতুন তথ্য যোগ করুন'}
                    </h2>
                    <form onSubmit={handleAddEntry} className="space-y-5">
                      <div className="space-y-1.5">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">ক্যাটাগরি</label>
                        <select 
                          value={newItem.category}
                          onChange={(e) => setNewItem({...newItem, category: e.target.value})}
                          className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-indigo-500/20 transition-all font-bold text-slate-700"
                        >
                          {Object.values(categories).map(cat => (
                            <option key={cat.id} value={cat.id}>{cat.name}</option>
                          ))}
                        </select>
                      </div>
                      
                      <div className="space-y-1.5">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">নাম / শিরোনাম</label>
                        <input 
                          type="text" 
                          placeholder="নাম লিখুন"
                          value={newItem.name || ''}
                          onChange={(e) => setNewItem({...newItem, name: e.target.value})}
                          className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:bg-white focus:ring-2 ring-indigo-500/20 transition-all font-medium"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">মোবাইল</label>
                          <input 
                            type="text" 
                            placeholder="ফোন নম্বর"
                            value={newItem.phone || ''}
                            onChange={(e) => setNewItem({...newItem, phone: e.target.value})}
                            className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:bg-white focus:ring-2 ring-indigo-500/20 transition-all font-medium"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">ঠিকানা</label>
                          <input 
                            type="text" 
                            placeholder="অবস্থান"
                            value={newItem.address || ''}
                            onChange={(e) => setNewItem({...newItem, address: e.target.value})}
                            className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:bg-white focus:ring-2 ring-indigo-500/20 transition-all font-medium"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">ইমেইল (ঐচ্ছিক)</label>
                        <input 
                          type="email" 
                          placeholder="example@mail.com"
                          value={newItem.email || ''}
                          onChange={(e) => setNewItem({...newItem, email: e.target.value})}
                          className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:bg-white focus:ring-2 ring-indigo-500/20 transition-all font-medium"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">ছবি ইউআরএল</label>
                        <input 
                          type="text" 
                          placeholder="https://..."
                          value={newItem.image || ''}
                          onChange={(e) => setNewItem({...newItem, image: e.target.value})}
                          className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:bg-white focus:ring-2 ring-indigo-500/20 transition-all font-medium"
                        />
                      </div>

                      <div className="flex items-center gap-3 p-4 bg-blue-50/50 rounded-2xl border border-blue-100/50">
                        <input 
                          type="checkbox" 
                          id="verified"
                          checked={newItem.verified || false}
                          onChange={(e) => setNewItem({...newItem, verified: e.target.checked})}
                          className="w-5 h-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                        />
                        <label htmlFor="verified" className="text-sm font-bold text-slate-700 cursor-pointer flex items-center gap-2">
                          <BadgeCheck size={20} className="text-[#0ea5e9]" fill="currentColor" stroke="white" strokeWidth={1.5} />
                          ভেরিফাইড প্রোফাইল (টিক চিহ্ন দেখাবে)
                        </label>
                      </div>

                      {(newItem.category === 'union' || newItem.category === 'municipality' || newItem.category === 'upazila') && (
                        <div className="space-y-1.5">
                          <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">বিস্তারিত বর্ণনা</label>
                          <textarea 
                            placeholder="বিস্তারিত তথ্য লিখুন..."
                            value={newItem.longDescription || ''}
                            onChange={(e) => setNewItem({...newItem, longDescription: e.target.value})}
                            className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:bg-white focus:ring-2 ring-indigo-500/20 transition-all font-medium resize-none"
                            rows={4}
                          />
                        </div>
                      )}

                      <div className="flex gap-3">
                        {editingItem && (
                          <button 
                            type="button" 
                            onClick={cancelEdit}
                            className="flex-1 py-5 bg-slate-100 text-slate-600 font-black rounded-2xl hover:bg-slate-200 transition-all active:scale-[0.98]"
                          >
                            বাতিল
                          </button>
                        )}
                        <button type="submit" className="flex-[2] py-5 bg-indigo-600 text-white font-black rounded-2xl shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all active:scale-[0.98] flex items-center justify-center gap-2">
                          {editingItem ? <Edit2 size={20} /> : <Plus size={20} />}
                          {editingItem ? 'আপডেট করুন' : 'তথ্য সেভ করুন'}
                        </button>
                      </div>
                    </form>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
                    <div className="p-6 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
                      <h2 className="font-black text-slate-800">বর্তমান তথ্যসমূহ ({data.length})</h2>
                      <div className="relative">
                        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input 
                          type="text" 
                          placeholder="সার্চ করুন..."
                          className="pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 ring-indigo-500/20 w-48"
                        />
                      </div>
                    </div>
                    <div className="divide-y divide-slate-100">
                      {data.map(item => (
                        <div key={item.id} className="p-5 flex justify-between items-center hover:bg-slate-50 transition-colors group">
                          <div className="flex items-center gap-4">
                            <div className="w-14 h-14 bg-slate-100 rounded-2xl overflow-hidden border border-slate-200 flex-shrink-0">
                              {item.image ? (
                                <img src={item.image} alt="" className="w-full h-full object-cover" />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center text-slate-400"><FileText size={20} /></div>
                              )}
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <p className="font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">{item.name}</p>
                                {item.verified && <BadgeCheck size={16} className="text-[#0ea5e9]" fill="currentColor" stroke="white" strokeWidth={1.5} />}
                              </div>
                              <div className="flex items-center gap-2 mt-0.5">
                                <span className="text-[10px] font-black text-indigo-500 bg-indigo-50 px-2 py-0.5 rounded-md uppercase tracking-wider">
                                  {categories[item.category]?.name}
                                </span>
                                {item.phone && <span className="text-xs text-slate-400 font-medium flex items-center gap-1"><Phone size={10} /> {item.phone}</span>}
                                {item.email && <span className="text-xs text-slate-400 font-medium flex items-center gap-1"><Mail size={10} /> {item.email}</span>}
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <button 
                              onClick={() => handleEditEntry(item)}
                              className="p-3 text-red-500 hover:bg-red-500 hover:text-white border-2 border-red-100 rounded-2xl transition-all shadow-sm active:scale-95"
                              title="এডিট করুন"
                            >
                              <Edit2 size={18} />
                            </button>
                            <button 
                              onClick={() => onDelete(item.id)} 
                              className="p-3 text-red-600 hover:bg-red-600 hover:text-white border-2 border-red-100 rounded-2xl transition-all shadow-sm active:scale-95"
                              title="ডিলিট করুন"
                            >
                              <Trash2 size={18} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'categories' && (
              <motion.div 
                key="categories"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8"
              >
                <div className="lg:col-span-5">
                  <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm sticky top-24">
                    <h2 className="text-2xl font-black text-slate-800 mb-6">
                      {editingCategory ? 'ক্যাটাগরি আপডেট করুন' : 'নতুন ক্যাটাগরি'}
                    </h2>
                    <form onSubmit={handleAddCategory} className="space-y-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">আইডি (Unique ID)</label>
                        <input 
                          type="text" 
                          placeholder="যেমন: hospital"
                          value={newCat.id || ''}
                          onChange={(e) => setNewCat({...newCat, id: e.target.value})}
                          className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-indigo-500/20 transition-all font-medium"
                          disabled={!!editingCategory}
                        />
                        {editingCategory && <p className="text-[10px] text-slate-400 mt-1 font-bold">আইডি পরিবর্তন করা যাবে না</p>}
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">ক্যাটাগরি নাম</label>
                        <input 
                          type="text" 
                          placeholder="যেমন: হাসপাতাল"
                          value={newCat.name || ''}
                          onChange={(e) => setNewCat({...newCat, name: e.target.value})}
                          className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-indigo-500/20 transition-all font-medium"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">আইকন ইউআরএল</label>
                        <input 
                          type="text" 
                          placeholder="https://..."
                          value={newCat.icon || ''}
                          onChange={(e) => setNewCat({...newCat, icon: e.target.value})}
                          className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-indigo-500/20 transition-all font-medium"
                        />
                      </div>
                      <div className="flex gap-3">
                        {editingCategory && (
                          <button 
                            type="button" 
                            onClick={cancelEditCategory}
                            className="flex-1 py-5 bg-slate-100 text-slate-600 font-black rounded-2xl hover:bg-slate-200 transition-all active:scale-[0.98]"
                          >
                            বাতিল
                          </button>
                        )}
                        <button type="submit" className="flex-[2] py-5 bg-emerald-600 text-white font-black rounded-2xl shadow-xl shadow-emerald-100 hover:bg-emerald-700 transition-all active:scale-[0.98] flex items-center justify-center gap-2">
                          {editingCategory ? <Edit2 size={20} /> : <Plus size={20} />}
                          {editingCategory ? 'আপডেট করুন' : 'ক্যাটাগরি সেভ করুন'}
                        </button>
                      </div>
                    </form>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
                    <div className="p-6 bg-slate-50 border-b border-slate-100">
                      <h2 className="font-black text-slate-800">বর্তমান ক্যাটাগরি ({Object.keys(categories).length})</h2>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-slate-100">
                      {Object.values(categories).map(cat => (
                        <div key={cat.id} className="bg-white p-6 flex items-center justify-between group hover:bg-slate-50 transition-colors">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm border border-slate-100">
                              <img src={cat.icon} alt="" className="w-8 h-8 object-contain" />
                            </div>
                            <div>
                              <p className="font-bold text-slate-800">{cat.name}</p>
                              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{cat.id}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <button 
                              onClick={() => handleEditCategory(cat)}
                              className="p-3 text-red-500 hover:bg-red-500 hover:text-white border-2 border-red-100 rounded-2xl transition-all shadow-sm active:scale-95"
                              title="এডিট করুন"
                            >
                              <Edit2 size={18} />
                            </button>
                            <button 
                              onClick={() => {
                                const newCats = { ...categories };
                                delete newCats[cat.id];
                                onUpdateCategories(newCats);
                              }} 
                              className="p-3 text-red-600 hover:bg-red-600 hover:text-white border-2 border-red-100 rounded-2xl transition-all shadow-sm active:scale-95"
                              title="ডিলিট করুন"
                            >
                              <Trash2 size={18} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'sections' && (
              <motion.div 
                key="sections"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8"
              >
                <div className="lg:col-span-5">
                  <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm sticky top-24">
                    <h2 className="text-2xl font-black text-slate-800 mb-6">নতুন সেকশন</h2>
                    <form onSubmit={handleAddSection} className="space-y-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">সেকশন টাইটেল</label>
                        <input 
                          type="text" 
                          placeholder="যেমন: জরুরি সেবা"
                          value={newSection.title || ''}
                          onChange={(e) => setNewSection({...newSection, title: e.target.value})}
                          className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-indigo-500/20 transition-all font-medium"
                        />
                      </div>
                      <button type="submit" className="w-full py-5 bg-orange-600 text-white font-black rounded-2xl shadow-xl shadow-orange-100 hover:bg-orange-700 transition-all active:scale-[0.98] flex items-center justify-center gap-2">
                        <Plus size={20} /> সেকশন সেভ করুন
                      </button>
                    </form>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <div className="space-y-6">
                    {sections.map(section => (
                      <div key={section.id} className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
                        <div className="p-6 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
                          <h3 className="font-black text-slate-800 text-lg">{section.title}</h3>
                          <button 
                            onClick={() => onUpdateSections(sections.filter(s => s.id !== section.id))}
                            className="p-2.5 text-red-600 hover:bg-red-100 rounded-xl transition-colors"
                            title="ডিলিট করুন"
                          >
                            <Trash2 size={18} className="text-red-600" />
                          </button>
                        </div>
                        <div className="p-6">
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">ক্যাটাগরি নির্বাচন করুন</p>
                          <div className="flex flex-wrap gap-2 max-h-64 overflow-y-auto p-1 custom-scrollbar">
                            {Object.values(categories).map(cat => {
                              const isIncluded = section.categories.includes(cat.id);
                              return (
                                <button 
                                  key={cat.id}
                                  onClick={() => {
                                    const newSections = sections.map(s => {
                                      if (s.id === section.id) {
                                        return {
                                          ...s,
                                          categories: isIncluded 
                                            ? s.categories.filter(id => id !== cat.id)
                                            : [...s.categories, cat.id]
                                        };
                                      }
                                      return s;
                                    });
                                    onUpdateSections(newSections);
                                  }}
                                  className={cn(
                                    "px-4 py-2 rounded-xl text-xs font-bold border transition-all flex items-center gap-2",
                                    isIncluded
                                      ? "bg-indigo-600 border-indigo-600 text-white shadow-md shadow-indigo-100"
                                      : "bg-white border-slate-200 text-slate-500 hover:border-indigo-200"
                                  )}
                                >
                                  {isIncluded && <BadgeCheck size={12} />}
                                  {cat.name}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'category_management' && (
              <motion.div 
                key="category_management"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-8"
              >
                {!selectedCategoryTab ? (
                  <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
                    <div className="p-8 border-b border-slate-50">
                      <h2 className="text-2xl font-black text-slate-800">ক্যাটাগরি ম্যানেজমেন্ট</h2>
                      <p className="text-slate-500 font-medium">নিচের তালিকা থেকে একটি ক্যাটাগরি নির্বাচন করুন</p>
                    </div>
                    <div className="divide-y divide-slate-50">
                      {categoryDataTabs.map((tab) => (
                        <button
                          key={tab.id}
                          onClick={() => setSelectedCategoryTab(tab.id as any)}
                          className="w-full p-6 flex items-center justify-between hover:bg-slate-50 transition-all group"
                        >
                          <div className="flex items-center gap-6">
                            <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-md transition-transform group-hover:scale-110", tab.color.replace('text-', 'bg-'))}>
                              <tab.icon size={24} />
                            </div>
                            <div className="text-left">
                              <h3 className="text-lg font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">{tab.label}</h3>
                              <p className="text-slate-400 text-sm font-medium">এই ক্যাটাগরির সকল তথ্য ম্যানেজ করুন</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 text-slate-300 group-hover:text-indigo-600 transition-colors">
                            <span className="text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity">ম্যানেজ করুন</span>
                            <ArrowRight size={20} />
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <button 
                      onClick={() => setSelectedCategoryTab(null)}
                      className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 font-bold transition-colors mb-4"
                    >
                      <ArrowRight size={18} className="rotate-180" /> ফিরে যান
                    </button>
                    
                    {selectedCategoryTab === 'blood' && (
                      <motion.div 
                        key="blood"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="grid grid-cols-1 lg:grid-cols-12 gap-8"
                      >
                <div className="lg:col-span-5">
                  <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm sticky top-24">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="p-3 bg-rose-50 rounded-2xl text-rose-600">
                        {editingDonor ? <Edit2 size={24} /> : <Plus size={24} />}
                      </div>
                      <h2 className="text-2xl font-black text-slate-800">
                        {editingDonor ? 'ডোনার আপডেট করুন' : 'নতুন রক্তদাতা'}
                      </h2>
                    </div>
                    <form onSubmit={handleAddDonor} className="space-y-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">রক্তদাতার নাম</label>
                        <input 
                          type="text" 
                          placeholder="নাম লিখুন"
                          value={newDonor.name || ''}
                          onChange={(e) => setNewDonor({...newDonor, name: e.target.value})}
                          className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-rose-500/20 transition-all font-medium"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">রক্তের গ্রুপ</label>
                          <select 
                            value={newDonor.bloodGroup}
                            onChange={(e) => setNewDonor({...newDonor, bloodGroup: e.target.value as BloodGroup})}
                            className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-rose-500/20 transition-all font-bold text-slate-700 appearance-none"
                          >
                            {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(g => <option key={g} value={g}>{g}</option>)}
                          </select>
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">মোবাইল</label>
                          <input 
                            type="tel" 
                            placeholder="ফোন নম্বর"
                            value={newDonor.phone || ''}
                            onChange={(e) => setNewDonor({...newDonor, phone: e.target.value})}
                            className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-rose-500/20 transition-all font-medium"
                          />
                        </div>
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">ঠিকানা</label>
                        <input 
                          type="text" 
                          placeholder="অবস্থান"
                          value={newDonor.address || ''}
                          onChange={(e) => setNewDonor({...newDonor, address: e.target.value})}
                          className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-rose-500/20 transition-all font-medium"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">সর্বশেষ রক্তদানের তারিখ</label>
                        <input 
                          type="date" 
                          value={newDonor.lastDonationDate || ''}
                          onChange={(e) => setNewDonor({...newDonor, lastDonationDate: e.target.value})}
                          className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-rose-500/20 transition-all font-medium"
                        />
                      </div>
                      <div className="flex items-center gap-3 p-4 bg-rose-50/50 rounded-2xl border border-rose-100/50">
                        <input 
                          type="checkbox" 
                          id="donor-verified"
                          checked={newDonor.verified || false}
                          onChange={(e) => setNewDonor({...newDonor, verified: e.target.checked})}
                          className="w-5 h-5 rounded border-slate-300 text-rose-600 focus:ring-rose-500"
                        />
                        <label htmlFor="donor-verified" className="text-sm font-bold text-slate-700 cursor-pointer flex items-center gap-2">
                          <BadgeCheck size={20} className="text-[#0ea5e9]" fill="currentColor" stroke="white" strokeWidth={1.5} />
                          ভেরিফাইড ডোনার (টিক চিহ্ন দেখাবে)
                        </label>
                      </div>
                      <div className="flex gap-3">
                        {editingDonor && (
                          <button 
                            type="button" 
                            onClick={cancelEditDonor}
                            className="flex-1 py-5 bg-slate-100 text-slate-600 font-black rounded-2xl hover:bg-slate-200 transition-all active:scale-[0.98]"
                          >
                            বাতিল
                          </button>
                        )}
                        <button type="submit" className="flex-[2] py-5 bg-red-600 text-white font-black rounded-2xl shadow-xl shadow-red-100 hover:bg-red-700 transition-all active:scale-[0.98] flex items-center justify-center gap-2">
                          {editingDonor ? <Edit2 size={20} /> : <Plus size={20} />}
                          {editingDonor ? 'আপডেট করুন' : 'ডোনার সেভ করুন'}
                        </button>
                      </div>
                    </form>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
                    <div className="p-6 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
                      <h2 className="font-black text-slate-800">বর্তমান রক্তদাতাসমূহ ({donors.length})</h2>
                      <div className="flex gap-2">
                        <div className="p-2 bg-rose-100 text-rose-600 rounded-lg text-[10px] font-black uppercase tracking-widest">
                          রক্তদাতা তালিকা
                        </div>
                      </div>
                    </div>
                    <div className="divide-y divide-slate-100">
                      {donors.length > 0 ? donors.map(donor => (
                        <div key={donor.id} className="p-6 flex justify-between items-center hover:bg-slate-50 transition-colors group">
                          <div className="flex items-center gap-5">
                            <div className="w-16 h-16 bg-gradient-to-br from-rose-500 to-rose-600 rounded-2xl flex flex-col items-center justify-center text-white shadow-lg shadow-rose-100">
                              <span className="text-xs font-black opacity-70 uppercase tracking-tighter">Group</span>
                              <span className="text-xl font-black leading-none">{donor.bloodGroup}</span>
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <p className="font-black text-slate-800 text-lg leading-tight">{donor.name}</p>
                                {donor.verified && <BadgeCheck size={16} className="text-[#0ea5e9]" fill="currentColor" stroke="white" strokeWidth={1.5} />}
                              </div>
                              <div className="flex items-center gap-3 mt-1">
                                <span className="text-xs text-slate-400 font-bold flex items-center gap-1">
                                  <Phone size={12} /> {donor.phone}
                                </span>
                                <span className="text-xs text-slate-400 font-bold flex items-center gap-1">
                                  <MapPin size={12} /> {donor.address}
                                </span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <button 
                              onClick={() => handleEditDonor(donor)}
                              className="p-3 text-red-500 hover:bg-red-500 hover:text-white border-2 border-red-100 rounded-2xl transition-all shadow-sm active:scale-95"
                              title="এডিট করুন"
                            >
                              <Edit2 size={20} />
                            </button>
                            <button 
                              onClick={() => setDonors(donors.filter(d => d.id !== donor.id))}
                              className="p-3 text-red-600 hover:bg-red-600 hover:text-white border-2 border-red-100 rounded-2xl transition-all shadow-sm active:scale-95"
                              title="ডিলিট করুন"
                            >
                              <Trash2 size={20} />
                            </button>
                          </div>
                        </div>
                      )) : (
                        <div className="p-20 text-center space-y-3">
                          <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto text-slate-300">
                            <Users size={32} />
                          </div>
                          <p className="font-bold text-slate-400">কোনো ডোনার পাওয়া যায়নি</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

                    {selectedCategoryTab === 'products' && (
              <motion.div 
                key="products"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8"
              >
                <div className="lg:col-span-5">
                  <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm sticky top-24">
                    <h2 className="text-2xl font-black text-slate-800 mb-6">
                      {editingProduct ? 'পণ্য আপডেট করুন' : 'নতুন পণ্য যোগ করুন'}
                    </h2>
                    <form onSubmit={handleAddProduct} className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">পণ্যের নাম</label>
                          <input 
                            required
                            type="text" 
                            placeholder="যেমন: পালসার ১৫০ সিসি"
                            value={newProduct.name || ''}
                            onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                            className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-indigo-500/20 transition-all font-medium"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">মূল্য (৳)</label>
                          <input 
                            required
                            type="number" 
                            placeholder="যেমন: ১২০০০০"
                            value={newProduct.price || ''}
                            onChange={(e) => setNewProduct({...newProduct, price: Number(e.target.value)})}
                            className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-indigo-500/20 transition-all font-medium"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">ক্যাটাগরি</label>
                          <select 
                            value={newProduct.productCategory || 'অন্যান্য'}
                            onChange={(e) => setNewProduct({...newProduct, productCategory: e.target.value})}
                            className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-indigo-500/20 transition-all font-medium"
                          >
                            {['মোটরসাইকেল', 'মোবাইল', 'ইলেকট্রনিক্স', 'আসবাবপত্র', 'অন্যান্য'].map(cat => (
                              <option key={cat} value={cat}>{cat}</option>
                            ))}
                          </select>
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">অবস্থা</label>
                          <select 
                            value={newProduct.condition || 'Used'}
                            onChange={(e) => setNewProduct({...newProduct, condition: e.target.value as 'New' | 'Used'})}
                            className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-indigo-500/20 transition-all font-medium"
                          >
                            <option value="New">নতুন (New)</option>
                            <option value="Used">ব্যবহৃত (Used)</option>
                          </select>
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">পণ্যের ছবি ইউআরএল</label>
                        <input 
                          type="text" 
                          placeholder="https://..."
                          value={newProduct.image || ''}
                          onChange={(e) => setNewProduct({...newProduct, image: e.target.value})}
                          className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-indigo-500/20 transition-all font-medium"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">পণ্যের বিবরণ</label>
                        <textarea 
                          rows={3}
                          placeholder="পণ্যের বিস্তারিত তথ্য লিখুন..."
                          value={newProduct.description || ''}
                          onChange={(e) => setNewProduct({...newProduct, description: e.target.value})}
                          className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-indigo-500/20 transition-all font-medium resize-none"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">বিক্রেতার নাম</label>
                          <input 
                            type="text" 
                            placeholder="নাম"
                            value={newProduct.sellerName || ''}
                            onChange={(e) => setNewProduct({...newProduct, sellerName: e.target.value})}
                            className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-indigo-500/20 transition-all font-medium"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">মোবাইল নাম্বার</label>
                          <input 
                            type="text" 
                            placeholder="০১৭XXXXXXXX"
                            value={newProduct.sellerPhone || ''}
                            onChange={(e) => setNewProduct({...newProduct, sellerPhone: e.target.value})}
                            className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-indigo-500/20 transition-all font-medium"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">হোয়াটসঅ্যাপ নাম্বার</label>
                        <input 
                          type="text" 
                          placeholder="০১৭XXXXXXXX"
                          value={newProduct.sellerWhatsapp || ''}
                          onChange={(e) => setNewProduct({...newProduct, sellerWhatsapp: e.target.value})}
                          className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-indigo-500/20 transition-all font-medium"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">বিক্রেতার ঠিকানা</label>
                        <input 
                          type="text" 
                          placeholder="ঠিকানা"
                          value={newProduct.sellerAddress || ''}
                          onChange={(e) => setNewProduct({...newProduct, sellerAddress: e.target.value})}
                          className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-indigo-500/20 transition-all font-medium"
                        />
                      </div>

                      <div className="flex gap-3">
                        {editingProduct && (
                          <button 
                            type="button" 
                            onClick={cancelEditProduct}
                            className="flex-1 py-5 bg-slate-100 text-slate-600 font-black rounded-2xl hover:bg-slate-200 transition-all active:scale-[0.98]"
                          >
                            বাতিল
                          </button>
                        )}
                        <button type="submit" className="flex-[2] py-5 bg-indigo-600 text-white font-black rounded-2xl shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all active:scale-[0.98] flex items-center justify-center gap-2">
                          {editingProduct ? <Edit2 size={20} /> : <Plus size={20} />}
                          {editingProduct ? 'আপডেট করুন' : 'পণ্য সেভ করুন'}
                        </button>
                      </div>
                    </form>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
                    <div className="p-6 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
                      <h2 className="font-black text-slate-800">বর্তমান পণ্যসমূহ ({products.length})</h2>
                    </div>
                    <div className="divide-y divide-slate-100">
                      {products.length > 0 ? products.map(product => (
                        <div key={product.id} className="p-6 flex justify-between items-center hover:bg-slate-50 transition-colors group">
                          <div className="flex items-center gap-5">
                            <div className="w-16 h-16 bg-slate-100 rounded-2xl overflow-hidden border border-slate-200 flex-shrink-0">
                              {product.image ? (
                                <img src={product.image} alt="" className="w-full h-full object-cover" />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center text-slate-400"><ImageIcon size={24} /></div>
                              )}
                            </div>
                            <div>
                              <p className="font-black text-slate-800 text-lg leading-tight">{product.name}</p>
                              <div className="flex items-center gap-2 mt-1">
                                <span className="text-[10px] font-black text-indigo-500 bg-indigo-50 px-2 py-0.5 rounded-md uppercase tracking-wider">
                                  {product.productCategory}
                                </span>
                                <span className="text-sm font-black text-emerald-600">৳ {product.price.toLocaleString()}</span>
                              </div>
                              <p className="text-xs text-slate-400 font-bold mt-1">বিক্রেতা: {product.sellerName}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <button 
                              onClick={() => handleEditProduct(product)}
                              className="p-3 text-red-500 hover:bg-red-500 hover:text-white border-2 border-red-100 rounded-2xl transition-all shadow-sm active:scale-95"
                              title="এডিট করুন"
                            >
                              <Edit2 size={20} />
                            </button>
                            <button 
                              onClick={() => setProducts(products.filter(p => p.id !== product.id))}
                              className="p-3 text-red-600 hover:bg-red-600 hover:text-white border-2 border-red-100 rounded-2xl transition-all shadow-sm active:scale-95"
                              title="ডিলিট করুন"
                            >
                              <Trash2 size={20} />
                            </button>
                          </div>
                        </div>
                      )) : (
                        <div className="p-20 text-center text-slate-400 italic">
                          কোনো পণ্য পাওয়া যায়নি।
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

                    {selectedCategoryTab === 'jobs' && (
              <motion.div 
                key="jobs"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8"
              >
                <div className="lg:col-span-5">
                  <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm sticky top-24">
                    <h2 className="text-2xl font-black text-slate-800 mb-6">
                      {editingJob ? 'চাকরি আপডেট করুন' : 'নতুন নিয়োগ বিজ্ঞপ্তি'}
                    </h2>
                    <form onSubmit={handleAddJob} className="space-y-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">প্রতিষ্ঠানের নাম</label>
                        <input 
                          type="text" 
                          placeholder="যেমন: এবিসি কোম্পানি"
                          value={newJob.organizationName || ''}
                          onChange={(e) => setNewJob({...newJob, organizationName: e.target.value})}
                          className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-indigo-500/20 transition-all font-medium"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">পদের নাম</label>
                        <input 
                          type="text" 
                          placeholder="যেমন: সিনিয়র ডেভেলপার"
                          value={newJob.positionName || ''}
                          onChange={(e) => setNewJob({...newJob, positionName: e.target.value})}
                          className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-indigo-500/20 transition-all font-medium"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">পদসংখ্যা</label>
                          <input 
                            type="text" 
                            placeholder="যেমন: ৫"
                            value={newJob.vacancyCount || ''}
                            onChange={(e) => setNewJob({...newJob, vacancyCount: e.target.value})}
                            className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-indigo-500/20 transition-all font-medium"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">বেতন</label>
                          <input 
                            type="text" 
                            placeholder="যেমন: ২০,০০০ - ৩০,০০০"
                            value={newJob.salary || ''}
                            onChange={(e) => setNewJob({...newJob, salary: e.target.value})}
                            className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-indigo-500/20 transition-all font-medium"
                          />
                        </div>
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">শিক্ষাগত যোগ্যতা</label>
                        <input 
                          type="text" 
                          placeholder="যেমন: বিএসসি"
                          value={newJob.educationalQualification || ''}
                          onChange={(e) => setNewJob({...newJob, educationalQualification: e.target.value})}
                          className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-indigo-500/20 transition-all font-medium"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">আবেদনের শেষ তারিখ</label>
                        <input 
                          type="date" 
                          value={newJob.deadline || ''}
                          onChange={(e) => setNewJob({...newJob, deadline: e.target.value})}
                          className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-indigo-500/20 transition-all font-medium"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">মোবাইল</label>
                        <input 
                          type="text" 
                          placeholder="ফোন নম্বর"
                          value={newJob.phone || ''}
                          onChange={(e) => setNewJob({...newJob, phone: e.target.value})}
                          className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-indigo-500/20 transition-all font-medium"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">ঠিকানা</label>
                        <input 
                          type="text" 
                          placeholder="যেমন: গফরগাঁও"
                          value={newJob.address || ''}
                          onChange={(e) => setNewJob({...newJob, address: e.target.value})}
                          className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-indigo-500/20 transition-all font-medium"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">অভিজ্ঞতা ও বিস্তারিত</label>
                        <textarea 
                          rows={3}
                          placeholder="বিস্তারিত তথ্য লিখুন..."
                          value={newJob.experienceDetails || ''}
                          onChange={(e) => setNewJob({...newJob, experienceDetails: e.target.value})}
                          className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-indigo-500/20 transition-all font-medium resize-none"
                        />
                      </div>

                      <div className="flex gap-3">
                        {editingJob && (
                          <button 
                            type="button" 
                            onClick={cancelEditJob}
                            className="flex-1 py-5 bg-slate-100 text-slate-600 font-black rounded-2xl hover:bg-slate-200 transition-all active:scale-[0.98]"
                          >
                            বাতিল
                          </button>
                        )}
                        <button type="submit" className="flex-[2] py-5 bg-[#FF5722] text-white font-black rounded-2xl shadow-xl shadow-orange-100 hover:bg-[#F4511E] transition-all active:scale-[0.98] flex items-center justify-center gap-2">
                          {editingJob ? <Edit2 size={20} /> : <Plus size={20} />}
                          {editingJob ? 'আপডেট করুন' : 'নিয়োগ বিজ্ঞপ্তি সেভ করুন'}
                        </button>
                      </div>
                    </form>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
                    <div className="p-6 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
                      <h2 className="font-black text-slate-800">বর্তমান নিয়োগ বিজ্ঞপ্তি ({jobs.length})</h2>
                    </div>
                    <div className="divide-y divide-slate-100">
                      {jobs.length > 0 ? jobs.map(job => (
                        <div key={job.id} className="p-6 flex justify-between items-center hover:bg-slate-50 transition-colors group">
                          <div className="flex items-center gap-5">
                            <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 flex-shrink-0">
                              <Briefcase size={24} />
                            </div>
                            <div>
                              <p className="font-black text-slate-800 text-lg leading-tight">{job.organizationName}</p>
                              <p className="text-sm font-bold text-indigo-600 mt-0.5">{job.positionName}</p>
                              <div className="flex items-center gap-3 mt-1.5">
                                <span className="text-xs text-slate-400 font-bold flex items-center gap-1"><Users size={12} /> {job.vacancyCount}</span>
                                <span className="text-xs text-slate-400 font-bold flex items-center gap-1"><Calendar size={12} /> {job.deadline}</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <button 
                              onClick={() => handleEditJob(job)}
                              className="p-3 text-red-500 hover:bg-red-500 hover:text-white border-2 border-red-100 rounded-2xl transition-all shadow-sm active:scale-95"
                              title="এডিট করুন"
                            >
                              <Edit2 size={20} />
                            </button>
                            <button 
                              onClick={() => setJobs(jobs.filter(j => j.id !== job.id))}
                              className="p-3 text-red-600 hover:bg-red-600 hover:text-white border-2 border-red-100 rounded-2xl transition-all shadow-sm active:scale-95"
                              title="ডিলিট করুন"
                            >
                              <Trash2 size={20} />
                            </button>
                          </div>
                        </div>
                      )) : (
                        <div className="p-20 text-center text-slate-400 italic">
                          কোনো নিয়োগ বিজ্ঞপ্তি পাওয়া যায়নি।
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

                    {selectedCategoryTab === 'matrimonial' && (
              <motion.div 
                key="matrimonial"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8"
              >
                <div className="lg:col-span-5">
                  <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm sticky top-24">
                    <h2 className="text-2xl font-black text-slate-800 mb-6">
                      {editingMatrimonial ? 'প্রোফাইল আপডেট করুন' : 'নতুন পাত্রপাত্রী যোগ করুন'}
                    </h2>
                    <form onSubmit={handleAddMatrimonial} className="space-y-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">পূর্ণ নাম</label>
                        <input 
                          type="text" 
                          placeholder="নাম লিখুন"
                          value={newMatrimonial.fullName || ''}
                          onChange={(e) => setNewMatrimonial({...newMatrimonial, fullName: e.target.value})}
                          className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-indigo-500/20 transition-all font-medium"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">লিঙ্গ</label>
                          <select 
                            value={newMatrimonial.gender}
                            onChange={(e) => setNewMatrimonial({...newMatrimonial, gender: e.target.value as 'Male' | 'Female'})}
                            className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-indigo-500/20 transition-all font-medium appearance-none"
                          >
                            <option value="Male">পুরুষ</option>
                            <option value="Female">মহিলা</option>
                          </select>
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">জন্ম সন</label>
                          <input 
                            type="number" 
                            placeholder="যেমন: ১৯৯৫"
                            value={newMatrimonial.birthYear || ''}
                            onChange={(e) => setNewMatrimonial({...newMatrimonial, birthYear: e.target.value})}
                            className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-indigo-500/20 transition-all font-medium"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">ধর্ম</label>
                          <select 
                            value={newMatrimonial.religion}
                            onChange={(e) => setNewMatrimonial({...newMatrimonial, religion: e.target.value})}
                            className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-indigo-500/20 transition-all font-medium appearance-none"
                          >
                            <option value="ইসলাম">ইসলাম</option>
                            <option value="হিন্দু">হিন্দু</option>
                            <option value="খ্রিস্টান">খ্রিস্টান</option>
                            <option value="বৌদ্ধ">বৌদ্ধ</option>
                          </select>
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">বৈবাহিক অবস্থা</label>
                          <select 
                            value={newMatrimonial.maritalStatus}
                            onChange={(e) => setNewMatrimonial({...newMatrimonial, maritalStatus: e.target.value})}
                            className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-indigo-500/20 transition-all font-medium appearance-none"
                          >
                            <option value="অবিবাহিত">অবিবাহিত</option>
                            <option value="বিবাহিত">বিবাহিত</option>
                            <option value="বিপত্নীক/বিধবা">বিপত্নীক/বিধবা</option>
                            <option value="ডিভোর্সড">ডিভোর্সড</option>
                          </select>
                        </div>
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">শিক্ষাগত যোগ্যতা</label>
                        <select 
                          value={newMatrimonial.education}
                          onChange={(e) => setNewMatrimonial({...newMatrimonial, education: e.target.value})}
                          className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-indigo-500/20 transition-all font-medium appearance-none"
                        >
                          <option value="SSC">SSC</option>
                          <option value="HSC">HSC</option>
                          <option value="Honours">Honours</option>
                          <option value="Masters">Masters</option>
                          <option value="Diploma">Diploma</option>
                          <option value="Other">অন্যান্য</option>
                        </select>
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">পেশা</label>
                        <input 
                          type="text" 
                          placeholder="পেশা লিখুন"
                          value={newMatrimonial.profession || ''}
                          onChange={(e) => setNewMatrimonial({...newMatrimonial, profession: e.target.value})}
                          className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-indigo-500/20 transition-all font-medium"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">মোবাইল</label>
                        <input 
                          type="text" 
                          placeholder="ফোন নম্বর"
                          value={newMatrimonial.phone || ''}
                          onChange={(e) => setNewMatrimonial({...newMatrimonial, phone: e.target.value})}
                          className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-indigo-500/20 transition-all font-medium"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">ঠিকানা</label>
                        <input 
                          type="text" 
                          placeholder="ঠিকানা লিখুন"
                          value={newMatrimonial.address || ''}
                          onChange={(e) => setNewMatrimonial({...newMatrimonial, address: e.target.value})}
                          className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-indigo-500/20 transition-all font-medium"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">পরিবারের সদস্য ও সঙ্গী পছন্দ</label>
                        <textarea 
                          rows={3}
                          placeholder="বিস্তারিত তথ্য লিখুন..."
                          value={newMatrimonial.familyDetails || ''}
                          onChange={(e) => setNewMatrimonial({...newMatrimonial, familyDetails: e.target.value})}
                          className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-indigo-500/20 transition-all font-medium resize-none"
                        />
                      </div>
                      <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl">
                        <input 
                          type="checkbox" 
                          id="mat-verified"
                          checked={newMatrimonial.verified}
                          onChange={(e) => setNewMatrimonial({...newMatrimonial, verified: e.target.checked})}
                          className="w-5 h-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                        />
                        <label htmlFor="mat-verified" className="text-sm font-bold text-slate-700">ভেরিফাইড প্রোফাইল</label>
                      </div>

                      <div className="flex gap-3">
                        {editingMatrimonial && (
                          <button 
                            type="button" 
                            onClick={cancelEditMatrimonial}
                            className="flex-1 py-5 bg-slate-100 text-slate-600 font-black rounded-2xl hover:bg-slate-200 transition-all active:scale-[0.98]"
                          >
                            বাতিল
                          </button>
                        )}
                        <button type="submit" className="flex-[2] py-5 bg-[#FF5722] text-white font-black rounded-2xl shadow-xl shadow-orange-100 hover:bg-[#F4511E] transition-all active:scale-[0.98] flex items-center justify-center gap-2">
                          {editingMatrimonial ? <Edit2 size={20} /> : <Plus size={20} />}
                          {editingMatrimonial ? 'আপডেট করুন' : 'প্রোফাইল সেভ করুন'}
                        </button>
                      </div>
                    </form>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
                    <div className="p-6 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
                      <h2 className="font-black text-slate-800">বর্তমান প্রোফাইলসমূহ ({matrimonialProfiles.length})</h2>
                    </div>
                    <div className="divide-y divide-slate-100">
                      {matrimonialProfiles.length > 0 ? matrimonialProfiles.map(profile => (
                        <div key={profile.id} className="p-6 flex justify-between items-center hover:bg-slate-50 transition-colors group">
                          <div className="flex items-center gap-5">
                            <div className="w-14 h-14 bg-rose-100 rounded-2xl flex items-center justify-center text-rose-600 flex-shrink-0">
                              <Heart size={24} />
                            </div>
                            <div>
                              <p className="font-black text-slate-800 text-lg leading-tight">{profile.fullName}</p>
                              <p className="text-sm font-bold text-indigo-600 mt-0.5">{profile.gender === 'Male' ? 'পাত্র' : 'পাত্রী'} • {profile.religion}</p>
                              <div className="flex items-center gap-3 mt-1.5">
                                <span className="text-xs text-slate-400 font-bold flex items-center gap-1"><MapPin size={12} /> {profile.address}</span>
                                {profile.verified && <span className="text-xs text-emerald-600 font-black flex items-center gap-1"><BadgeCheck size={12} /> ভেরিফাইড</span>}
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <button 
                              onClick={() => handleEditMatrimonial(profile)}
                              className="p-3 text-red-500 hover:bg-red-500 hover:text-white border-2 border-red-100 rounded-2xl transition-all shadow-sm active:scale-95"
                              title="এডিট করুন"
                            >
                              <Edit2 size={20} />
                            </button>
                            <button 
                              onClick={() => setMatrimonialProfiles(matrimonialProfiles.filter(p => p.id !== profile.id))}
                              className="p-3 text-red-600 hover:bg-red-600 hover:text-white border-2 border-red-100 rounded-2xl transition-all shadow-sm active:scale-95"
                              title="ডিলিট করুন"
                            >
                              <Trash2 size={20} />
                            </button>
                          </div>
                        </div>
                      )) : (
                        <div className="p-20 text-center text-slate-400 italic">
                          কোনো প্রোফাইল পাওয়া যায়নি।
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

                    {selectedCategoryTab === 'ghotok' && (
              <motion.div 
                key="ghotok"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8"
              >
                <div className="lg:col-span-5">
                  <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm sticky top-24">
                    <h2 className="text-2xl font-black text-slate-800 mb-6">
                      {editingGhotok ? 'ঘটক আপডেট করুন' : 'নতুন ঘটক যোগ করুন'}
                    </h2>
                    <form onSubmit={handleAddGhotok} className="space-y-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">ঘটকের নাম</label>
                        <input 
                          type="text" 
                          placeholder="নাম লিখুন"
                          value={newGhotok.name || ''}
                          onChange={(e) => setNewGhotok({...newGhotok, name: e.target.value})}
                          className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-indigo-500/20 transition-all font-medium"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">মোবাইল</label>
                        <input 
                          type="text" 
                          placeholder="ফোন নম্বর"
                          value={newGhotok.phone || ''}
                          onChange={(e) => setNewGhotok({...newGhotok, phone: e.target.value})}
                          className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-indigo-500/20 transition-all font-medium"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">ঠিকানা</label>
                        <input 
                          type="text" 
                          placeholder="ঠিকানা লিখুন"
                          value={newGhotok.address || ''}
                          onChange={(e) => setNewGhotok({...newGhotok, address: e.target.value})}
                          className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-indigo-500/20 transition-all font-medium"
                        />
                      </div>
                      <div className="grid grid-cols-3 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">অভিজ্ঞতা</label>
                          <input 
                            type="text" 
                            placeholder="বছর"
                            value={newGhotok.experience || ''}
                            onChange={(e) => setNewGhotok({...newGhotok, experience: e.target.value})}
                            className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-indigo-500/20 transition-all font-medium"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">বিবাহ</label>
                          <input 
                            type="text" 
                            placeholder="সংখ্যা"
                            value={newGhotok.totalMarriages || ''}
                            onChange={(e) => setNewGhotok({...newGhotok, totalMarriages: e.target.value})}
                            className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-indigo-500/20 transition-all font-medium"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">বয়স</label>
                          <input 
                            type="text" 
                            placeholder="বয়স"
                            value={newGhotok.age || ''}
                            onChange={(e) => setNewGhotok({...newGhotok, age: e.target.value})}
                            className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-indigo-500/20 transition-all font-medium"
                          />
                        </div>
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">ছবি ইউআরএল</label>
                        <input 
                          type="text" 
                          placeholder="https://..."
                          value={newGhotok.image || ''}
                          onChange={(e) => setNewGhotok({...newGhotok, image: e.target.value})}
                          className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-indigo-500/20 transition-all font-medium"
                        />
                      </div>
                      <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl">
                        <input 
                          type="checkbox" 
                          id="ghotok-verified"
                          checked={newGhotok.verified}
                          onChange={(e) => setNewGhotok({...newGhotok, verified: e.target.checked})}
                          className="w-5 h-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                        />
                        <label htmlFor="ghotok-verified" className="text-sm font-bold text-slate-700">ভেরিফাইড ঘটক</label>
                      </div>

                      <div className="flex gap-3">
                        {editingGhotok && (
                          <button 
                            type="button" 
                            onClick={cancelEditGhotok}
                            className="flex-1 py-5 bg-slate-100 text-slate-600 font-black rounded-2xl hover:bg-slate-200 transition-all active:scale-[0.98]"
                          >
                            বাতিল
                          </button>
                        )}
                        <button type="submit" className="flex-[2] py-5 bg-indigo-600 text-white font-black rounded-2xl shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all active:scale-[0.98] flex items-center justify-center gap-2">
                          {editingGhotok ? <Edit2 size={20} /> : <Plus size={20} />}
                          {editingGhotok ? 'আপডেট করুন' : 'ঘটক সেভ করুন'}
                        </button>
                      </div>
                    </form>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
                    <div className="p-6 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
                      <h2 className="font-black text-slate-800">বর্তমান ঘটকসমূহ ({ghotokProfiles.length})</h2>
                    </div>
                    <div className="divide-y divide-slate-100">
                      {ghotokProfiles.length > 0 ? ghotokProfiles.map(profile => (
                        <div key={profile.id} className="p-6 flex justify-between items-center hover:bg-slate-50 transition-colors group">
                          <div className="flex items-center gap-5">
                            <div className="w-14 h-14 bg-indigo-100 rounded-2xl flex items-center justify-center text-indigo-600 flex-shrink-0">
                              <Award size={24} />
                            </div>
                            <div>
                              <p className="font-black text-slate-800 text-lg leading-tight">{profile.name}</p>
                              <p className="text-sm font-bold text-slate-400 mt-0.5">{profile.experience} বছরের অভিজ্ঞতা • {profile.totalMarriages} বিবাহ সম্পন্ন</p>
                              <div className="flex items-center gap-3 mt-1.5">
                                <span className="text-xs text-slate-400 font-bold flex items-center gap-1"><MapPin size={12} /> {profile.address}</span>
                                {profile.verified && <span className="text-xs text-emerald-600 font-black flex items-center gap-1"><BadgeCheck size={12} /> ভেরিফাইড</span>}
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <button 
                              onClick={() => handleEditGhotok(profile)}
                              className="p-3 text-red-500 hover:bg-red-500 hover:text-white border-2 border-red-100 rounded-2xl transition-all shadow-sm active:scale-95"
                              title="এডিট করুন"
                            >
                              <Edit2 size={20} />
                            </button>
                            <button 
                              onClick={() => setGhotokProfiles(ghotokProfiles.filter(p => p.id !== profile.id))}
                              className="p-3 text-red-600 hover:bg-red-600 hover:text-white border-2 border-red-100 rounded-2xl transition-all shadow-sm active:scale-95"
                              title="ডিলিট করুন"
                            >
                              <Trash2 size={20} />
                            </button>
                          </div>
                        </div>
                      )) : (
                        <div className="p-20 text-center text-slate-400 italic">
                          কোনো ঘটক পাওয়া যায়নি।
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

                    {selectedCategoryTab === 'ambulance' && (
              <motion.div 
                key="ambulance"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8"
              >
                <div className="lg:col-span-5">
                  <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm sticky top-24">
                    <h2 className="text-2xl font-black text-slate-800 mb-6">
                      {editingAmbulance ? 'অ্যাম্বুলেন্স আপডেট করুন' : 'নতুন অ্যাম্বুলেন্স যোগ করুন'}
                    </h2>
                    <form onSubmit={handleAddAmbulance} className="space-y-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">প্রতিষ্ঠানের নাম</label>
                        <input 
                          type="text" 
                          placeholder="নাম লিখুন"
                          value={newAmbulance.providerName || ''}
                          onChange={(e) => setNewAmbulance({...newAmbulance, providerName: e.target.value})}
                          className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-indigo-500/20 transition-all font-medium"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">মোবাইল</label>
                        <input 
                          type="text" 
                          placeholder="ফোন নম্বর"
                          value={newAmbulance.phone || ''}
                          onChange={(e) => setNewAmbulance({...newAmbulance, phone: e.target.value})}
                          className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-indigo-500/20 transition-all font-medium"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">ঠিকানা</label>
                        <input 
                          type="text" 
                          placeholder="ঠিকানা লিখুন"
                          value={newAmbulance.address || ''}
                          onChange={(e) => setNewAmbulance({...newAmbulance, address: e.target.value})}
                          className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-indigo-500/20 transition-all font-medium"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">ছবি ইউআরএল</label>
                        <input 
                          type="text" 
                          placeholder="https://..."
                          value={newAmbulance.image || ''}
                          onChange={(e) => setNewAmbulance({...newAmbulance, image: e.target.value})}
                          className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-indigo-500/20 transition-all font-medium"
                        />
                      </div>
                      <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl">
                        <input 
                          type="checkbox" 
                          id="amb-verified"
                          checked={newAmbulance.verified}
                          onChange={(e) => setNewAmbulance({...newAmbulance, verified: e.target.checked})}
                          className="w-5 h-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                        />
                        <label htmlFor="amb-verified" className="text-sm font-bold text-slate-700">ভেরিফাইড সার্ভিস</label>
                      </div>

                      <div className="flex gap-3">
                        {editingAmbulance && (
                          <button 
                            type="button" 
                            onClick={cancelEditAmbulance}
                            className="flex-1 py-5 bg-slate-100 text-slate-600 font-black rounded-2xl hover:bg-slate-200 transition-all active:scale-[0.98]"
                          >
                            বাতিল
                          </button>
                        )}
                        <button type="submit" className="flex-[2] py-5 bg-teal-600 text-white font-black rounded-2xl shadow-xl shadow-teal-100 hover:bg-teal-700 transition-all active:scale-[0.98] flex items-center justify-center gap-2">
                          {editingAmbulance ? <Edit2 size={20} /> : <Plus size={20} />}
                          {editingAmbulance ? 'আপডেট করুন' : 'সেভ করুন'}
                        </button>
                      </div>
                    </form>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
                    <div className="p-6 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
                      <h2 className="font-black text-slate-800">বর্তমান অ্যাম্বুলেন্সসমূহ ({ambulanceProfiles.length})</h2>
                    </div>
                    <div className="divide-y divide-slate-100">
                      {ambulanceProfiles.length > 0 ? ambulanceProfiles.map(profile => (
                        <div key={profile.id} className="p-6 flex justify-between items-center hover:bg-slate-50 transition-colors group">
                          <div className="flex items-center gap-5">
                            <div className="w-14 h-14 bg-teal-100 rounded-2xl flex items-center justify-center text-teal-600 flex-shrink-0">
                              <Phone size={24} />
                            </div>
                            <div>
                              <p className="font-black text-slate-800 text-lg leading-tight">{profile.providerName}</p>
                              <p className="text-sm font-bold text-slate-400 mt-0.5">{profile.phone}</p>
                              <div className="flex items-center gap-3 mt-1.5">
                                <span className="text-xs text-slate-400 font-bold flex items-center gap-1"><MapPin size={12} /> {profile.address}</span>
                                {profile.verified && <span className="text-xs text-emerald-600 font-black flex items-center gap-1"><BadgeCheck size={12} /> ভেরিফাইড</span>}
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <button 
                              onClick={() => handleEditAmbulance(profile)}
                              className="p-3 text-red-500 hover:bg-red-500 hover:text-white border-2 border-red-100 rounded-2xl transition-all shadow-sm active:scale-95"
                              title="এডিট করুন"
                            >
                              <Edit2 size={20} />
                            </button>
                            <button 
                              onClick={() => setAmbulanceProfiles(ambulanceProfiles.filter(p => p.id !== profile.id))}
                              className="p-3 text-red-600 hover:bg-red-600 hover:text-white border-2 border-red-100 rounded-2xl transition-all shadow-sm active:scale-95"
                              title="ডিলিট করুন"
                            >
                              <Trash2 size={20} />
                            </button>
                          </div>
                        </div>
                      )) : (
                        <div className="p-20 text-center text-slate-400 italic">
                          কোনো তথ্য পাওয়া যায়নি।
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

                    {selectedCategoryTab === 'chef_butcher' && (
              <motion.div 
                key="chef_butcher"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8"
              >
                <div className="lg:col-span-5">
                  <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm sticky top-24">
                    <h2 className="text-2xl font-black text-slate-800 mb-6">
                      {editingChefButcher ? 'প্রোফাইল আপডেট করুন' : 'নতুন প্রোফাইল যোগ করুন'}
                    </h2>
                    <form onSubmit={handleAddChefButcher} className="space-y-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">নাম</label>
                        <input 
                          type="text" 
                          placeholder="নাম লিখুন"
                          value={newChefButcher.name || ''}
                          onChange={(e) => setNewChefButcher({...newChefButcher, name: e.target.value})}
                          className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-indigo-500/20 transition-all font-medium"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">মোবাইল</label>
                        <input 
                          type="text" 
                          placeholder="ফোন নম্বর"
                          value={newChefButcher.phone || ''}
                          onChange={(e) => setNewChefButcher({...newChefButcher, phone: e.target.value})}
                          className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-indigo-500/20 transition-all font-medium"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">ঠিকানা</label>
                        <input 
                          type="text" 
                          placeholder="ঠিকানা লিখুন"
                          value={newChefButcher.address || ''}
                          onChange={(e) => setNewChefButcher({...newChefButcher, address: e.target.value})}
                          className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-indigo-500/20 transition-all font-medium"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">কাজের ধরন</label>
                        <select 
                          value={newChefButcher.workType || 'কসাই'}
                          onChange={(e) => setNewChefButcher({...newChefButcher, workType: e.target.value as any})}
                          className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-indigo-500/20 transition-all font-medium"
                        >
                          <option value="কসাই">কসাই</option>
                          <option value="বাবুর্চি">বাবুর্চি</option>
                        </select>
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">ছবি ইউআরএল</label>
                        <input 
                          type="text" 
                          placeholder="https://..."
                          value={newChefButcher.image || ''}
                          onChange={(e) => setNewChefButcher({...newChefButcher, image: e.target.value})}
                          className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-indigo-500/20 transition-all font-medium"
                        />
                      </div>
                      <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl">
                        <input 
                          type="checkbox" 
                          id="cb-verified"
                          checked={newChefButcher.verified}
                          onChange={(e) => setNewChefButcher({...newChefButcher, verified: e.target.checked})}
                          className="w-5 h-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                        />
                        <label htmlFor="cb-verified" className="text-sm font-bold text-slate-700">ভেরিফাইড প্রোফাইল</label>
                      </div>

                      <div className="flex gap-3">
                        {editingChefButcher && (
                          <button 
                            type="button" 
                            onClick={cancelEditChefButcher}
                            className="flex-1 py-5 bg-slate-100 text-slate-600 font-black rounded-2xl hover:bg-slate-200 transition-all active:scale-[0.98]"
                          >
                            বাতিল
                          </button>
                        )}
                        <button type="submit" className="flex-[2] py-5 bg-emerald-600 text-white font-black rounded-2xl shadow-xl shadow-emerald-100 hover:bg-emerald-700 transition-all active:scale-[0.98] flex items-center justify-center gap-2">
                          {editingChefButcher ? <Edit2 size={20} /> : <Plus size={20} />}
                          {editingChefButcher ? 'আপডেট করুন' : 'সেভ করুন'}
                        </button>
                      </div>
                    </form>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
                    <div className="p-6 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
                      <h2 className="font-black text-slate-800">বর্তমান প্রোফাইলসমূহ ({chefButcherProfiles.length})</h2>
                    </div>
                    <div className="divide-y divide-slate-100">
                      {chefButcherProfiles.length > 0 ? chefButcherProfiles.map(profile => (
                        <div key={profile.id} className="p-6 flex justify-between items-center hover:bg-slate-50 transition-colors group">
                          <div className="flex items-center gap-5">
                            <div className="w-14 h-14 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600 flex-shrink-0">
                              <Users size={24} />
                            </div>
                            <div>
                              <p className="font-black text-slate-800 text-lg leading-tight">{profile.name}</p>
                              <p className="text-sm font-bold text-slate-400 mt-0.5">{profile.phone} • {profile.workType}</p>
                              <div className="flex items-center gap-3 mt-1.5">
                                <span className="text-xs text-slate-400 font-bold flex items-center gap-1"><MapPin size={12} /> {profile.address}</span>
                                {profile.verified && <span className="text-xs text-emerald-600 font-black flex items-center gap-1"><BadgeCheck size={12} /> ভেরিফাইড</span>}
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <button 
                              onClick={() => handleEditChefButcher(profile)}
                              className="p-3 text-red-500 hover:bg-red-500 hover:text-white border-2 border-red-100 rounded-2xl transition-all shadow-sm active:scale-95"
                              title="এডিট করুন"
                            >
                              <Edit2 size={20} />
                            </button>
                            <button 
                              onClick={() => setChefButcherProfiles(chefButcherProfiles.filter(p => p.id !== profile.id))}
                              className="p-3 text-red-600 hover:bg-red-600 hover:text-white border-2 border-red-100 rounded-2xl transition-all shadow-sm active:scale-95"
                              title="ডিলিট করুন"
                            >
                              <Trash2 size={20} />
                            </button>
                          </div>
                        </div>
                      )) : (
                        <div className="p-20 text-center text-slate-400 italic">
                          কোনো তথ্য পাওয়া যায়নি।
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                      </motion.div>
                    )}

                    {selectedCategoryTab === 'cleaning_worker' && (
                      <motion.div 
                        key="cleaning_worker"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="grid grid-cols-1 lg:grid-cols-12 gap-8"
                      >
                        <div className="lg:col-span-5">
                          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm sticky top-24">
                            <h2 className="text-2xl font-black text-slate-800 mb-6">
                              {editingCleaningWorker ? 'কর্মী আপডেট করুন' : 'নতুন পরিচ্ছন্ন কর্মী'}
                            </h2>
                            <form onSubmit={handleAddCleaningWorker} className="space-y-4">
                              <div className="space-y-1.5">
                                <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">নাম</label>
                                <input 
                                  type="text" 
                                  placeholder="নাম লিখুন"
                                  value={newCleaningWorker.name || ''}
                                  onChange={(e) => setNewCleaningWorker({...newCleaningWorker, name: e.target.value})}
                                  className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-indigo-500/20 transition-all font-medium"
                                />
                              </div>
                              <div className="space-y-1.5">
                                <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">মোবাইল</label>
                                <input 
                                  type="text" 
                                  placeholder="ফোন নম্বর"
                                  value={newCleaningWorker.phone || ''}
                                  onChange={(e) => setNewCleaningWorker({...newCleaningWorker, phone: e.target.value})}
                                  className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-indigo-500/20 transition-all font-medium"
                                />
                              </div>
                              <div className="space-y-1.5">
                                <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">ঠিকানা</label>
                                <input 
                                  type="text" 
                                  placeholder="ঠিকানা লিখুন"
                                  value={newCleaningWorker.address || ''}
                                  onChange={(e) => setNewCleaningWorker({...newCleaningWorker, address: e.target.value})}
                                  className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-indigo-500/20 transition-all font-medium"
                                />
                              </div>
                              <div className="space-y-1.5">
                                <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">কাজের ধরন/রোল</label>
                                <input 
                                  type="text" 
                                  placeholder="যেমন: টয়লেট পরিষ্কারক"
                                  value={newCleaningWorker.role || ''}
                                  onChange={(e) => setNewCleaningWorker({...newCleaningWorker, role: e.target.value})}
                                  className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-indigo-500/20 transition-all font-medium"
                                />
                              </div>
                              <div className="space-y-1.5">
                                <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">ছবি ইউআরএল</label>
                                <input 
                                  type="text" 
                                  placeholder="https://..."
                                  value={newCleaningWorker.image || ''}
                                  onChange={(e) => setNewCleaningWorker({...newCleaningWorker, image: e.target.value})}
                                  className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-indigo-500/20 transition-all font-medium"
                                />
                              </div>
                              <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl">
                                <input 
                                  type="checkbox" 
                                  id="cw-verified"
                                  checked={newCleaningWorker.verified}
                                  onChange={(e) => setNewCleaningWorker({...newCleaningWorker, verified: e.target.checked})}
                                  className="w-5 h-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                                />
                                <label htmlFor="cw-verified" className="text-sm font-bold text-slate-700">ভেরিফাইড কর্মী</label>
                              </div>

                              <div className="flex gap-3">
                                {editingCleaningWorker && (
                                  <button 
                                    type="button" 
                                    onClick={cancelEditCleaningWorker}
                                    className="flex-1 py-5 bg-slate-100 text-slate-600 font-black rounded-2xl hover:bg-slate-200 transition-all active:scale-[0.98]"
                                  >
                                    বাতিল
                                  </button>
                                )}
                                <button type="submit" className="flex-[2] py-5 bg-cyan-600 text-white font-black rounded-2xl shadow-xl shadow-cyan-100 hover:bg-cyan-700 transition-all active:scale-[0.98] flex items-center justify-center gap-2">
                                  {editingCleaningWorker ? <Edit2 size={20} /> : <Plus size={20} />}
                                  {editingCleaningWorker ? 'আপডেট করুন' : 'সেভ করুন'}
                                </button>
                              </div>
                            </form>
                          </div>
                        </div>

                        <div className="lg:col-span-7">
                          <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
                            <div className="p-6 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
                              <h2 className="font-black text-slate-800">বর্তমান কর্মীসমূহ ({cleaningWorkers.length})</h2>
                            </div>
                            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                              {cleaningWorkers.length > 0 ? cleaningWorkers.map(profile => (
                                <div key={profile.id} className="bg-slate-50 rounded-[2rem] p-6 border-2 border-transparent hover:border-cyan-500 transition-all group relative">
                                  <div className="flex flex-col items-center text-center">
                                    <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center text-cyan-600 mb-4 shadow-sm group-hover:scale-110 transition-transform">
                                      {profile.image ? (
                                        <img src={profile.image} alt="" className="w-full h-full object-cover rounded-2xl" />
                                      ) : (
                                        <Droplet size={32} />
                                      )}
                                    </div>
                                    <h4 className="font-black text-slate-800 text-lg leading-tight mb-1">{profile.name}</h4>
                                    <p className="text-xs font-bold text-cyan-600 uppercase tracking-widest mb-4">{profile.role}</p>
                                    
                                    <div className="w-full space-y-2 text-left mb-6">
                                      <div className="flex items-center gap-2 text-xs text-slate-500 font-bold">
                                        <Phone size={14} className="text-slate-300" />
                                        {profile.phone}
                                      </div>
                                      <div className="flex items-center gap-2 text-xs text-slate-500 font-bold">
                                        <MapPin size={14} className="text-slate-300" />
                                        {profile.address}
                                      </div>
                                    </div>

                                    <div className="flex items-center justify-between w-full pt-4 border-t border-slate-200">
                                      <div className="flex items-center gap-1">
                                        {profile.verified ? (
                                          <span className="text-[10px] font-black text-cyan-600 flex items-center gap-1 bg-cyan-50 px-2 py-1 rounded-lg">
                                            <BadgeCheck size={10} /> ভেরিফাইড
                                          </span>
                                        ) : (
                                          <span className="text-[10px] font-black text-slate-400 flex items-center gap-1 bg-slate-100 px-2 py-1 rounded-lg">
                                            <Info size={10} /> পেন্ডিং
                                          </span>
                                        )}
                                      </div>
                                      <div className="flex items-center gap-2">
                                        <button 
                                          onClick={() => handleEditCleaningWorker(profile)}
                                          className="p-2.5 text-blue-600 hover:bg-blue-600 hover:text-white bg-white rounded-xl transition-all shadow-sm active:scale-95"
                                        >
                                          <Edit2 size={16} />
                                        </button>
                                        <button 
                                          onClick={() => setCleaningWorkers(cleaningWorkers.filter(p => p.id !== profile.id))}
                                          className="p-2.5 text-red-600 hover:bg-red-600 hover:text-white bg-white rounded-xl transition-all shadow-sm active:scale-95"
                                        >
                                          <Trash2 size={16} />
                                        </button>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              )) : (
                                <div className="col-span-full py-20 text-center text-slate-400 italic">
                                  কোনো তথ্য পাওয়া যায়নি।
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </div>
                )}
              </motion.div>
            )}

            {activeTab === 'settings' && (
              <motion.div 
                key="settings"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="max-w-4xl"
              >
                <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
                  <h2 className="text-2xl font-black text-slate-800 mb-8">সাইট কনফিগারেশন</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="space-y-6">
                      <div className="space-y-1.5">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">সাইটের নাম</label>
                        <input 
                          type="text" 
                          value={settings.name}
                          onChange={(e) => onUpdateSettings({...settings, name: e.target.value})}
                          className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-indigo-500/20 transition-all font-bold text-slate-700"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">লোগো টেক্সট</label>
                        <input 
                          type="text" 
                          value={settings.logoText}
                          onChange={(e) => onUpdateSettings({...settings, logoText: e.target.value})}
                          className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-indigo-500/20 transition-all font-bold text-slate-700"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">লোগো আইকন ইউআরএল</label>
                        <input 
                          type="text" 
                          value={settings.logoIcon || ''}
                          onChange={(e) => onUpdateSettings({...settings, logoIcon: e.target.value})}
                          className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-indigo-500/20 transition-all font-medium"
                        />
                      </div>
                    </div>
                    <div className="space-y-6">
                      <div className="space-y-1.5">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">পরিচিতি টেক্সট</label>
                        <textarea 
                          rows={5}
                          value={settings.introText}
                          onChange={(e) => onUpdateSettings({...settings, introText: e.target.value})}
                          className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-indigo-500/20 transition-all font-medium resize-none"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">ম্যাপ এমবেড ইউআরএল</label>
                        <input 
                          type="text" 
                          value={settings.mapUrl || ''}
                          onChange={(e) => onUpdateSettings({...settings, mapUrl: e.target.value})}
                          className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-indigo-500/20 transition-all font-medium"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="mt-12 pt-8 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-2 text-amber-500">
                      <AlertCircle size={18} />
                      <p className="text-xs font-bold uppercase tracking-widest">বিপজ্জনক জোন</p>
                    </div>
                    <button 
                      onClick={() => {
                        if (window.confirm('আপনি কি নিশ্চিত যে আপনি সমস্ত তথ্য মুছে ফেলে ডিফল্ট সেটিংসে ফিরে যেতে চান?')) {
                          localStorage.clear();
                          window.location.reload();
                        }
                      }}
                      className="px-8 py-4 bg-red-50 text-red-600 font-black rounded-2xl hover:bg-red-100 transition-all border border-red-100 flex items-center gap-2"
                    >
                      <Trash2 size={18} /> সব তথ্য মুছুন
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
};
