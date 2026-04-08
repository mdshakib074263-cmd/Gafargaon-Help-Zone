import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { X } from 'lucide-react';
import { DirectoryItem, Category, SiteSettings, BloodDonor, Product, Job, MatrimonialProfile, GhotokProfile, AmbulanceProfile, ChefButcherProfile, CleaningWorkerProfile } from '../types';
import { UpazilaProfile } from './UpazilaProfile';
import { BloodDonationPage } from './BloodDonationPage';
import { CollapsibleCard } from './CollapsibleCard';
import { DirectoryCard } from './DirectoryCard';
import { ShopPage } from './ShopPage';
import { SellForm } from './SellForm';
import { JobPage } from './JobPage';
import { JobForm } from './JobForm';
import { MatrimonialPage } from './MatrimonialPage';
import { GhotokPage } from './GhotokPage';
import { AmbulancePage } from './AmbulancePage';
import { ChefButcherPage } from './ChefButcherPage';
import CleaningPage from './CleaningPage';
import { EmergencyAlert } from './EmergencyAlert';
import { DirectoryForm } from './DirectoryForm';
import { cn } from '../lib/utils';

interface CategoryPageProps {
  data: DirectoryItem[];
  onAddData: (item: DirectoryItem) => void;
  categories: Record<string, Category>;
  settings: SiteSettings;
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

export const CategoryPage = ({ 
  data, 
  onAddData,
  categories, 
  settings, 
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
}: CategoryPageProps) => {
  const { id } = useParams();
  const [showSellForm, setShowSellForm] = React.useState(false);
  const [showJobForm, setShowJobForm] = React.useState(false);
  const [showDirectoryForm, setShowDirectoryForm] = React.useState(false);
  const category = categories[id || ''];
  const items = data.filter(item => {
    if (id === 'kazi_office' || id === 'kazi_office_marriage') {
      return item.category === 'kazi_office' || item.category === 'kazi_office_marriage';
    }
    return item.category === id;
  });

  if (!category) return <div className="p-10 text-center">Category not found</div>;

  const isCollapsible = id === 'union' || id === 'municipality' || id === 'upazila';

  const getAlertMessage = () => {
    switch(id) {
      case 'restaurant': return "রেস্টুরেন্টের বিস্তারিত তথ্য যোগ করতে এখানে ক্লিক করুন";
      case 'ladies_parlor': return "ছবি সহ লেডিস বিউটি পার্লারের বিস্তারিত তথ্য যোগ করতে এখানে ক্লিক করুন";
      case 'gents_parlor': return "জেন্টস পার্লারের বিস্তারিত তথ্য যোগ করতে এখানে ক্লিক করুন";
      case 'hotel': return "আবাসিক হোটেলের বিস্তারিত তথ্য যোগ করতে এখানে ক্লিক করুন";
      case 'gym': return "জিমের বিস্তারিত তথ্য যোগ করতে এখানে ক্লিক করুন";
      case 'famous': return "প্রসিদ্ধ ব্যক্তির বিস্তারিত তথ্য যোগ করতে এখানে ক্লিক করুন";
      case 'cleaning_worker': return "পরিচ্ছন্নতা বা বাথরুম পরিষ্কারের তথ্য যোগ করতে এখানে ক্লিক করুন";
      case 'butcher_cook': return "আপনি একজন বাবুর্চি বা কসাই হলে আপনার তথ্য যোগ করতে এখানে ক্লিক করুন";
      default: return null;
    }
  };

  const alertMessage = getAlertMessage();

  return (
    <div className="max-w-xl mx-auto px-4 py-8 pb-32">
      <div className={cn(
        "bg-white p-4 rounded-2xl border border-slate-100 shadow-sm mb-6 flex items-center gap-4",
        (id === 'kazi_office' || id === 'kazi_office_marriage') && "bg-transparent border-none shadow-none px-0"
      )}>
        <Link to="/" className="p-2 text-slate-400 hover:text-indigo-600">
          <X size={24} />
        </Link>
        <h1 className={cn(
          "text-xl font-bold text-indigo-900",
          (id === 'kazi_office' || id === 'kazi_office_marriage') && "text-3xl font-black text-[#1e3a8a] ml-2"
        )}>
          {category.name}
        </h1>
      </div>

      {alertMessage && id !== 'butcher_cook' && id !== 'cleaning_worker' && (
        <EmergencyAlert 
          message={alertMessage} 
          onClick={() => setShowDirectoryForm(true)} 
        />
      )}

      {id === 'upazila' ? (
        <UpazilaProfile settings={settings} />
      ) : id === 'blood' ? (
        <BloodDonationPage donors={donors} setDonors={setDonors} />
      ) : id === 'buy_sell' ? (
        <>
          <ShopPage 
            products={products} 
            onSellClick={() => setShowSellForm(true)} 
          />
          {showSellForm && (
            <SellForm 
              onClose={() => setShowSellForm(false)} 
              onSubmit={(newProduct) => setProducts([newProduct, ...products])}
            />
          )}
        </>
      ) : id === 'job' ? (
        <>
          <JobPage 
            jobs={jobs} 
            onPostClick={() => setShowJobForm(true)} 
          />
          {showJobForm && (
            <JobForm 
              onClose={() => setShowJobForm(false)} 
              onSubmit={(newJob) => setJobs([newJob, ...jobs])}
            />
          )}
        </>
      ) : id === 'bride_groom' ? (
        <MatrimonialPage profiles={matrimonialProfiles} setProfiles={setMatrimonialProfiles} />
      ) : id === 'matchmaker' ? (
        <GhotokPage profiles={ghotokProfiles} setProfiles={setGhotokProfiles} />
      ) : id === 'ambulance' ? (
        <AmbulancePage profiles={ambulanceProfiles} setProfiles={setAmbulanceProfiles} />
      ) : id === 'butcher_cook' ? (
        <ChefButcherPage profiles={chefButcherProfiles} setProfiles={setChefButcherProfiles} />
      ) : (id === 'cleaning_worker' || id === 'cleaning') ? (
        <CleaningPage profiles={cleaningWorkers} setProfiles={setCleaningWorkers} />
      ) : (
        <>
          {items.map(item => (
            isCollapsible ? (
              <CollapsibleCard key={item.id} item={item} />
            ) : (
              <DirectoryCard key={item.id} item={item} />
            )
          ))}
          
          {items.length === 0 && (
            <div className="text-center py-20 text-slate-400 italic">
              এই ক্যাটাগরিতে কোনো তথ্য পাওয়া যায়নি।
            </div>
          )}
        </>
      )}

      {showDirectoryForm && (
        <DirectoryForm 
          categoryName={category.name}
          onClose={() => setShowDirectoryForm(false)}
          onSubmit={(newItem) => {
            newItem.category = id || '';
            onAddData(newItem);
          }}
        />
      )}
    </div>
  );
};
