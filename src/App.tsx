import React, { useState, useEffect } from 'react';
import { 
  BrowserRouter as Router, 
  Routes, 
  Route, 
  Navigate
} from 'react-router-dom';
import { 
  DirectoryItem, 
  Category, 
  Section, 
  SiteSettings, 
  INITIAL_CATEGORIES, 
  INITIAL_SECTIONS, 
  INITIAL_DATA, 
  INITIAL_PRODUCTS,
  INITIAL_JOBS,
  INITIAL_MATRIMONIAL,
  INITIAL_GHOTOK,
  INITIAL_AMBULANCE,
  INITIAL_CHEF_BUTCHER,
  INITIAL_CLEANING_WORKERS,
  DEFAULT_SITE_SETTINGS,
  BloodDonor,
  Product,
  Job,
  MatrimonialProfile,
  GhotokProfile,
  AmbulanceProfile,
  ChefButcherProfile,
  CleaningWorkerProfile
} from './types';

// Components
import { Navbar, Sidebar, BottomNav } from './components/Layout';
import { Home } from './components/Home';
import { CategoryPage } from './components/CategoryPage';
import { Login } from './components/Login';
import { AdminPanel } from './components/AdminPanel';
import { ScrollToTop } from './components/ScrollToTop';

const App = () => {
  const [data, setData] = useState<DirectoryItem[]>(() => {
    const saved = localStorage.getItem('gafargaon_data_v2');
    return saved ? JSON.parse(saved) : INITIAL_DATA;
  });

  // Migration: Ensure new Kazi data is added if missing
  useEffect(() => {
    const hasKaziData = data.some(item => item.id === 'kz1');
    if (!hasKaziData) {
      const kaziData = INITIAL_DATA.filter(item => item.id.startsWith('kz'));
      setData(prev => [...prev, ...kaziData]);
    }
  }, []);

  const [categories, setCategories] = useState<Record<string, Category>>(() => {
    const saved = localStorage.getItem('gafargaon_categories_v2');
    const loaded = saved ? JSON.parse(saved) : INITIAL_CATEGORIES;
    // Ensure upazila is always present
    if (!loaded.upazila) {
      loaded.upazila = INITIAL_CATEGORIES.upazila;
    }
    return loaded;
  });

  const [sections, setSections] = useState<Section[]>(() => {
    const saved = localStorage.getItem('gafargaon_sections_v2');
    const loaded = saved ? JSON.parse(saved) : INITIAL_SECTIONS;
    // Ensure upazila is in the first section if it exists
    if (loaded.length > 0 && !loaded[0].categories.includes('upazila')) {
      loaded[0].categories = ['upazila', ...loaded[0].categories];
    }
    return loaded;
  });

  const [settings, setSettings] = useState<SiteSettings>(() => {
    const saved = localStorage.getItem('gafargaon_settings');
    return saved ? JSON.parse(saved) : DEFAULT_SITE_SETTINGS;
  });

  const [donors, setDonors] = useState<BloodDonor[]>(() => {
    const saved = localStorage.getItem('gafargaon_donors');
    return saved ? JSON.parse(saved) : [];
  });

  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('gafargaon_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [jobs, setJobs] = useState<Job[]>(() => {
    const saved = localStorage.getItem('gafargaon_jobs');
    return saved ? JSON.parse(saved) : INITIAL_JOBS;
  });

  const [matrimonialProfiles, setMatrimonialProfiles] = useState<MatrimonialProfile[]>(() => {
    const saved = localStorage.getItem('gafargaon_matrimonial');
    return saved ? JSON.parse(saved) : INITIAL_MATRIMONIAL;
  });

  const [ghotokProfiles, setGhotokProfiles] = useState<GhotokProfile[]>(() => {
    const saved = localStorage.getItem('gafargaon_ghotok');
    return saved ? JSON.parse(saved) : INITIAL_GHOTOK;
  });

  const [ambulanceProfiles, setAmbulanceProfiles] = useState<AmbulanceProfile[]>(() => {
    const saved = localStorage.getItem('gafargaon_ambulance');
    return saved ? JSON.parse(saved) : INITIAL_AMBULANCE;
  });

  const [chefButcherProfiles, setChefButcherProfiles] = useState<ChefButcherProfile[]>(() => {
    const saved = localStorage.getItem('gafargaon_chef_butcher');
    return saved ? JSON.parse(saved) : INITIAL_CHEF_BUTCHER;
  });

  const [cleaningWorkers, setCleaningWorkers] = useState<CleaningWorkerProfile[]>(() => {
    const saved = localStorage.getItem('gafargaon_cleaning_workers');
    return saved ? JSON.parse(saved) : INITIAL_CLEANING_WORKERS;
  });

  const [isAdmin, setIsAdmin] = useState(() => localStorage.getItem('gafargaon_admin') === 'true');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('gafargaon_data_v2', JSON.stringify(data));
  }, [data]);

  useEffect(() => {
    localStorage.setItem('gafargaon_categories_v2', JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    localStorage.setItem('gafargaon_sections_v2', JSON.stringify(sections));
  }, [sections]);

  useEffect(() => {
    localStorage.setItem('gafargaon_settings', JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem('gafargaon_donors', JSON.stringify(donors));
  }, [donors]);

  useEffect(() => {
    localStorage.setItem('gafargaon_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('gafargaon_jobs', JSON.stringify(jobs));
  }, [jobs]);

  useEffect(() => {
    localStorage.setItem('gafargaon_matrimonial', JSON.stringify(matrimonialProfiles));
  }, [matrimonialProfiles]);

  useEffect(() => {
    localStorage.setItem('gafargaon_ghotok', JSON.stringify(ghotokProfiles));
  }, [ghotokProfiles]);

  useEffect(() => {
    localStorage.setItem('gafargaon_ambulance', JSON.stringify(ambulanceProfiles));
  }, [ambulanceProfiles]);

  useEffect(() => {
    localStorage.setItem('gafargaon_chef_butcher', JSON.stringify(chefButcherProfiles));
  }, [chefButcherProfiles]);

  useEffect(() => {
    localStorage.setItem('gafargaon_cleaning_workers', JSON.stringify(cleaningWorkers));
  }, [cleaningWorkers]);

  const handleAddData = (newItem: DirectoryItem) => setData([...data, newItem]);
  const handleDeleteData = (id: string) => setData(data.filter(item => item.id !== id));
  const handleUpdateData = (updatedItem: DirectoryItem) => {
    setData(data.map(item => item.id === updatedItem.id ? updatedItem : item));
  };
  
  const handleLogin = () => {
    setIsAdmin(true);
    localStorage.setItem('gafargaon_admin', 'true');
  };

  const handleLogout = () => {
    setIsAdmin(false);
    localStorage.removeItem('gafargaon_admin');
  };

  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-[#f8fafc] font-sans selection:bg-indigo-100 selection:text-indigo-900">
        <Navbar onOpenSidebar={() => setIsSidebarOpen(true)} settings={settings} />
        <Sidebar 
          isOpen={isSidebarOpen} 
          onClose={() => setIsSidebarOpen(false)} 
          isAdmin={isAdmin}
          onLogout={handleLogout}
          settings={settings}
        />
        
        <main className="pb-32">
          <Routes>
            <Route path="/" element={<Home sections={sections} categories={categories} settings={settings} />} />
            <Route path="/category/:id" element={<CategoryPage data={data} onAddData={handleAddData} categories={categories} settings={settings} donors={donors} setDonors={setDonors} products={products} setProducts={setProducts} jobs={jobs} setJobs={setJobs} matrimonialProfiles={matrimonialProfiles} setMatrimonialProfiles={setMatrimonialProfiles} ghotokProfiles={ghotokProfiles} setGhotokProfiles={setGhotokProfiles} ambulanceProfiles={ambulanceProfiles} setAmbulanceProfiles={setAmbulanceProfiles} chefButcherProfiles={chefButcherProfiles} setChefButcherProfiles={setChefButcherProfiles} cleaningWorkers={cleaningWorkers} setCleaningWorkers={setCleaningWorkers} />} />
            <Route path="/login" element={<Login onLogin={handleLogin} isAdmin={isAdmin} />} />
            <Route 
              path="/admin" 
              element={
                isAdmin ? (
                  <AdminPanel 
                    data={data} 
                    onAdd={handleAddData} 
                    onDelete={handleDeleteData}
                    onUpdate={handleUpdateData}
                    categories={categories}
                    onUpdateCategories={setCategories}
                    sections={sections}
                    onUpdateSections={setSections}
                    settings={settings}
                    onUpdateSettings={setSettings}
                    donors={donors}
                    setDonors={setDonors}
                    products={products}
                    setProducts={setProducts}
                    jobs={jobs}
                    setJobs={setJobs}
                    matrimonialProfiles={matrimonialProfiles}
                    setMatrimonialProfiles={setMatrimonialProfiles}
                    ghotokProfiles={ghotokProfiles}
                    setGhotokProfiles={setGhotokProfiles}
                    ambulanceProfiles={ambulanceProfiles}
                    setAmbulanceProfiles={setAmbulanceProfiles}
                    chefButcherProfiles={chefButcherProfiles}
                    setChefButcherProfiles={setChefButcherProfiles}
                    cleaningWorkers={cleaningWorkers}
                    setCleaningWorkers={setCleaningWorkers}
                  />
                ) : (
                  <Navigate to="/login" />
                )
              } 
            />
          </Routes>
        </main>

        <BottomNav isAdmin={isAdmin} />
      </div>
    </Router>
  );
};

export default App;
