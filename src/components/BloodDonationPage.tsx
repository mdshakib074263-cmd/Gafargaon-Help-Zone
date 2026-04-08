import React, { useState } from 'react';
import { 
  Search, 
  Plus, 
  Droplets, 
  Users, 
  User, 
  BadgeCheck, 
  Phone, 
  Edit2, 
  X,
  MapPin,
  Heart,
  Activity
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BloodDonor, BloodGroup } from '../types';
import { cn } from '../lib/utils';

interface BloodDonationPageProps {
  donors: BloodDonor[];
  setDonors: (donors: BloodDonor[]) => void;
}

export const BloodDonationPage = ({ donors, setDonors }: BloodDonationPageProps) => {
  const [selectedGroup, setSelectedGroup] = useState<BloodGroup | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [showUpdateModal, setShowUpdateModal] = useState<string | null>(null);

  const bloodGroups: BloodGroup[] = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

  const getStatus = (lastDate?: string) => {
    if (!lastDate) return { label: 'তথ্য নেই', color: 'bg-slate-100 text-slate-600', ready: true };
    const last = new Date(lastDate);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - last.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays >= 90) {
      return { label: 'রক্তদানের সময় হয়েছে', color: 'bg-emerald-500 text-white', ready: true, days: diffDays };
    } else {
      const remaining = 90 - diffDays;
      return { label: `${remaining} দিন বাকি`, color: 'bg-rose-500 text-white', ready: false, days: diffDays };
    }
  };

  const filteredDonors = donors.filter(d => {
    const matchesGroup = selectedGroup === 'All' || d.bloodGroup === selectedGroup;
    const matchesSearch = d.name.toLowerCase().includes(searchQuery.toLowerCase()) || d.phone.includes(searchQuery);
    return matchesGroup && matchesSearch;
  });

  const stats = {
    total: donors.length,
    ready: donors.filter(d => getStatus(d.lastDonationDate).ready).length,
    notReady: donors.filter(d => d.lastDonationDate && !getStatus(d.lastDonationDate).ready).length,
    noInfo: donors.filter(d => !d.lastDonationDate).length,
    byGroup: bloodGroups.reduce((acc, group) => {
      acc[group] = donors.filter(d => d.bloodGroup === group).length;
      return acc;
    }, {} as Record<BloodGroup, number>)
  };

  const handleRegister = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newDonor: BloodDonor = {
      id: Math.random().toString(36).substr(2, 9),
      name: formData.get('name') as string,
      bloodGroup: formData.get('bloodGroup') as BloodGroup,
      phone: formData.get('phone') as string,
      address: formData.get('address') as string,
      lastDonationDate: formData.get('lastDate') as string || undefined,
      verified: false
    };
    setDonors([...donors, newDonor]);
    setShowRegisterModal(false);
  };

  const handleUpdateDate = (id: string, date: string) => {
    setDonors(donors.map(d => d.id === id ? { ...d, lastDonationDate: date } : d));
    setShowUpdateModal(null);
  };

  return (
    <div className="space-y-3 animate-in fade-in duration-700 pb-24 bg-[#f8fafc] -mx-4 px-4 pt-3">
      {/* Header - Ultra Compact */}
      <div className="text-center space-y-2">
        <h1 className="text-xl font-bold text-[#1e3a8a] tracking-tight">গফরগাঁও ব্লাড ব্যাংক</h1>
        
        <div className="w-full bg-[#1e293b] text-white py-2 px-4 rounded-lg flex items-center justify-center gap-2 shadow-sm">
          <Users size={16} className="text-blue-400" />
          <span className="font-bold text-xs">মোট ডোনার: {stats.total} জন</span>
        </div>

        <div className="flex items-center justify-center gap-1 text-rose-600 font-bold text-[11px]">
          <Droplets size={12} className="fill-rose-600" />
          <span>ব্লাড গ্রুপ সিলেক্ট করুন</span>
        </div>
      </div>

      {/* Floating Registration Button - Smaller */}
      <div className="fixed bottom-20 right-4 z-50">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setShowRegisterModal(true)}
          className="bg-rose-600 text-white p-3 rounded-full shadow-xl flex items-center justify-center border-2 border-white/20"
        >
          <Plus size={20} />
        </motion.button>
      </div>

      {/* Blood Group Grid - Ultra Compact */}
      <div className="bg-white p-2 rounded-xl shadow-sm border border-slate-100">
        <div className="grid grid-cols-3 gap-1.5">
          <button 
            onClick={() => setSelectedGroup('All')}
            className={cn(
              "p-1.5 rounded-lg border transition-all flex flex-col items-center justify-center gap-0.5 min-h-[50px]",
              selectedGroup === 'All' ? "border-blue-500 bg-blue-50/30" : "border-slate-100 bg-white"
            )}
          >
            <div className="text-[9px] font-bold text-slate-600">সকল</div>
            <div className="bg-slate-800 text-white text-[9px] px-1.5 py-0.5 rounded font-bold">{stats.total}</div>
          </button>
          {bloodGroups.map(group => (
            <button 
              key={group}
              onClick={() => setSelectedGroup(group)}
              className={cn(
                "p-1.5 rounded-lg border transition-all flex flex-col items-center justify-center gap-0.5 min-h-[50px]",
                selectedGroup === group ? "border-blue-500 bg-blue-50/30" : "border-slate-100 bg-white"
              )}
            >
              <div className="text-xs font-bold text-slate-800">{group}</div>
              <div className="bg-slate-800 text-white text-[9px] px-1.5 py-0.5 rounded font-bold">{stats.byGroup[group]}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Status Summary Cards - Ultra Compact */}
      <div className="grid grid-cols-3 gap-1.5">
        <div className="bg-white border border-slate-100 p-1.5 rounded-lg flex flex-col items-center gap-0.5 shadow-sm">
          <span className="text-[8px] font-bold text-slate-500 text-center leading-tight">সময় হয়েছে</span>
          <div className="bg-emerald-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
            {stats.ready}
          </div>
        </div>
        <div className="bg-white border border-slate-100 p-1.5 rounded-lg flex flex-col items-center gap-0.5 shadow-sm">
          <span className="text-[8px] font-bold text-slate-500 text-center leading-tight">সময় হয়নি</span>
          <div className="bg-rose-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
            {stats.notReady}
          </div>
        </div>
        <div className="bg-white border border-slate-100 p-1.5 rounded-lg flex flex-col items-center gap-0.5 shadow-sm">
          <span className="text-[8px] font-bold text-slate-500 text-center leading-tight">তথ্য নেই</span>
          <div className="bg-slate-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
            {stats.noInfo}
          </div>
        </div>
      </div>

      {/* Search Section - Ultra Compact */}
      <div className="bg-white p-2 rounded-xl shadow-sm border border-slate-100 flex gap-1.5">
        <input 
          type="text" 
          placeholder="নাম বা মোবাইল দিয়ে খুঁজুন" 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="flex-grow px-3 py-2 bg-slate-50 rounded-lg border border-slate-100 focus:border-blue-500 outline-none transition-all text-[10px] font-medium"
        />
        <button className="bg-blue-600 text-white px-3 py-2 rounded-lg flex items-center justify-center shadow-md active:scale-95 transition-all">
          <Search size={14} />
        </button>
      </div>

      {/* Donors List - Ultra Compact Cards */}
      <div className="space-y-2">
        <AnimatePresence mode="popLayout">
          {filteredDonors.length > 0 ? (
            filteredDonors.map((donor, index) => {
              const status = getStatus(donor.lastDonationDate);
              return (
                <motion.div 
                  key={donor.id}
                  layout
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ delay: index * 0.02 }}
                  className="bg-white rounded-lg border border-slate-100 overflow-hidden shadow-sm"
                >
                  <div className="p-3 space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center text-slate-400">
                        <User size={18} />
                      </div>
                      <div className="flex-grow">
                        <div className="flex items-center gap-1">
                          <h3 className="font-bold text-xs text-slate-800">{donor.name}</h3>
                          {donor.verified && <BadgeCheck size={14} className="text-[#0ea5e9]" fill="currentColor" stroke="white" strokeWidth={1.5} />}
                        </div>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <span className="text-[9px] font-bold text-rose-600 bg-rose-50 px-1.5 py-0.5 rounded border border-rose-100">
                            {donor.bloodGroup}
                          </span>
                          <span className={cn(
                            "text-[9px] font-bold px-1.5 py-0.5 rounded",
                            status.ready ? "bg-emerald-50 text-emerald-600 border border-emerald-100" : "bg-rose-50 text-rose-600 border border-rose-100"
                          )}>
                            {status.label}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-1.5 text-[10px]">
                      <div className="bg-slate-50 p-1.5 rounded-md border border-slate-100">
                        <div className="text-slate-400 font-bold mb-0.5">ফোন</div>
                        <div className="text-slate-800 font-bold">{donor.phone}</div>
                      </div>
                      <div className="bg-slate-50 p-1.5 rounded-md border border-slate-100">
                        <div className="text-slate-400 font-bold mb-0.5">ঠিকানা</div>
                        <div className="text-slate-800 font-bold truncate">{donor.address}</div>
                      </div>
                    </div>

                    <div className="flex gap-1.5">
                      <a 
                        href={`tel:${donor.phone}`}
                        className="flex-grow flex items-center justify-center gap-1.5 bg-emerald-600 text-white py-1.5 rounded-md font-bold text-[10px] shadow-sm active:scale-95 transition-all"
                      >
                        <Phone size={12} /> কল
                      </a>
                      <button 
                        onClick={() => setShowUpdateModal(donor.id)}
                        className="flex-grow flex items-center justify-center gap-1.5 bg-blue-600 text-white py-1.5 rounded-md font-bold text-[10px] shadow-sm active:scale-95 transition-all"
                      >
                        <Edit2 size={12} /> আপডেট
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })
          ) : (
            <div className="py-8 text-center space-y-1 bg-white rounded-xl border border-dashed border-slate-200">
              <p className="font-bold text-slate-400 text-[10px]">কোনো ডোনার পাওয়া যায়নি</p>
            </div>
          )}
        </AnimatePresence>
      </div>

      {/* Registration Modal - Ultra Compact matching reference image */}
      <AnimatePresence>
        {showRegisterModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-2 bg-slate-900/60 backdrop-blur-sm overflow-y-auto">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white w-full max-w-md rounded-2xl p-4 space-y-3 shadow-2xl relative"
            >
              <button 
                onClick={() => setShowRegisterModal(false)} 
                className="absolute top-3 right-3 w-6 h-6 bg-slate-100 rounded-full flex items-center justify-center text-slate-400"
              >
                <X size={14} />
              </button>

              <div className="text-center">
                <h2 className="text-lg font-bold text-[#1e3a8a] tracking-tight">ডোনার রেজিস্ট্রেশন</h2>
              </div>

              {/* Urgent Message Box - Ultra Compact */}
              <div className="bg-[#f0f9ff] border border-[#0ea5e9] p-2 rounded-lg space-y-1">
                <h4 className="text-[#0ea5e9] font-bold text-center text-sm">জরুরি বার্তা</h4>
                <div className="flex gap-1.5">
                  <div className="w-1 h-1 bg-slate-800 rounded-full mt-1 flex-shrink-0" />
                  <p className="text-[9px] text-slate-800 leading-tight font-bold">
                    আপনি যদি কখনো রক্ত দিয়ে না থাকেন বা সর্বশেষ কবে রক্তদান করেছেন মনে নেই, তবে সর্বশেষ রক্তদানের তারিখ আজ থেকে ৩ মাস পূর্বের তারিখ সিলেক্ট করুন।
                  </p>
                </div>
              </div>

              {/* Registration Form Card - Ultra Compact */}
              <div className="bg-white border border-slate-100 rounded-xl p-3 shadow-sm space-y-3">
                <div className="flex flex-col items-center gap-1">
                  <div className="flex items-center gap-2">
                    <Heart size={20} className="text-rose-500 fill-rose-500" />
                    <h3 className="text-sm font-bold text-rose-500">ব্লাড ডোনার রেজিস্ট্রেশন ফর্ম</h3>
                  </div>
                  <div className="w-full h-px bg-slate-100 mt-0.5" />
                </div>

                <form onSubmit={handleRegister} className="space-y-2.5">
                  {/* Full Name */}
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5">
                      <div className="bg-[#0ea5e9] p-1.5 rounded-full text-white">
                        <User size={12} />
                      </div>
                      <label className="text-[11px] font-bold text-slate-700">পূর্ণ নাম:</label>
                    </div>
                    <input 
                      name="name" 
                      required 
                      placeholder="আপনার পূর্ণ নাম লিখুন" 
                      className="w-full px-3 py-2 bg-white rounded-lg border border-slate-200 focus:border-blue-500 outline-none transition-all text-[11px] font-medium placeholder:text-slate-300" 
                    />
                  </div>

                  {/* Mobile Number */}
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5">
                      <div className="bg-[#22c55e] p-1.5 rounded-full text-white">
                        <Phone size={12} />
                      </div>
                      <label className="text-[11px] font-bold text-slate-700">মোবাইল নম্বর:</label>
                    </div>
                    <input 
                      name="phone" 
                      required 
                      type="tel" 
                      placeholder="০১XXXXXXXXX" 
                      className="w-full px-3 py-2 bg-white rounded-lg border border-slate-200 focus:border-blue-500 outline-none transition-all text-[11px] font-medium placeholder:text-slate-300" 
                    />
                  </div>

                  {/* Blood Group */}
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5">
                      <div className="bg-[#ef4444] p-1.5 rounded-full text-white">
                        <Droplets size={12} />
                      </div>
                      <label className="text-[11px] font-bold text-slate-700">রক্তের গ্রুপ:</label>
                    </div>
                    <div className="relative">
                      <select 
                        name="bloodGroup" 
                        required 
                        className="w-full px-3 py-2 bg-white rounded-lg border border-slate-200 focus:border-blue-500 outline-none transition-all text-[11px] font-bold text-slate-700 appearance-none"
                      >
                        <option value="">-- নির্বাচন করুন --</option>
                        {bloodGroups.map(g => <option key={g} value={g}>{g}</option>)}
                      </select>
                      <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                        <Plus size={12} className="rotate-45" />
                      </div>
                    </div>
                  </div>

                  {/* Address */}
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5">
                      <div className="bg-amber-500 p-1.5 rounded-full text-white">
                        <MapPin size={12} />
                      </div>
                      <label className="text-[11px] font-bold text-slate-700">ঠিকানা:</label>
                    </div>
                    <input 
                      name="address" 
                      required 
                      placeholder="আপনার এলাকা বা গ্রাম" 
                      className="w-full px-3 py-2 bg-white rounded-lg border border-slate-200 focus:border-blue-500 outline-none transition-all text-[11px] font-medium placeholder:text-slate-300" 
                    />
                  </div>

                  {/* Last Donation Date */}
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5">
                      <div className="bg-slate-500 p-1.5 rounded-full text-white">
                        <Activity size={12} />
                      </div>
                      <label className="text-[11px] font-bold text-slate-700">সর্বশেষ রক্তদানের তারিখ:</label>
                    </div>
                    <input 
                      name="lastDate" 
                      type="date" 
                      className="w-full px-3 py-2 bg-white rounded-lg border border-slate-200 focus:border-blue-500 outline-none transition-all text-[11px] font-bold text-slate-700" 
                    />
                  </div>

                  <button 
                    type="submit" 
                    className="w-full bg-rose-600 text-white py-3 rounded-lg font-bold text-sm shadow-md hover:bg-rose-700 transition-all active:scale-[0.98] mt-2"
                  >
                    নিবন্ধন সম্পন্ন করুন
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        )}

        {/* Update Modal - Ultra Compact */}
        {showUpdateModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white w-full max-w-xs rounded-xl p-4 space-y-4 shadow-2xl"
            >
              <div className="flex justify-between items-center">
                <h3 className="text-sm font-bold text-slate-800">তারিখ আপডেট</h3>
                <button onClick={() => setShowUpdateModal(null)} className="text-slate-400"><X size={16} /></button>
              </div>

              <div className="space-y-3">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-500">নতুন তারিখ দিন</label>
                  <input 
                    type="date" 
                    id="updateDateInput"
                    defaultValue={donors.find(d => d.id === showUpdateModal)?.lastDonationDate}
                    className="w-full p-2.5 bg-slate-50 rounded-lg border border-slate-200 focus:border-blue-500 outline-none transition-all text-xs font-bold text-slate-700" 
                  />
                </div>
                <button 
                  onClick={() => {
                    const date = (document.getElementById('updateDateInput') as HTMLInputElement).value;
                    if (date) handleUpdateDate(showUpdateModal, date);
                  }}
                  className="w-full bg-blue-600 text-white py-2.5 rounded-lg font-bold text-xs shadow-md hover:bg-blue-700 transition-all"
                >
                  আপডেট করুন
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
