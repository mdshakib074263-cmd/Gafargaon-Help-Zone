import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Phone, 
  MapPin, 
  User, 
  Plus, 
  X, 
  CheckCircle2, 
  ChevronDown,
  Info,
  Lock,
  Users
} from 'lucide-react';
import { ChefButcherProfile } from '../types';
import { EmergencyAlert } from './EmergencyAlert';
import { cn } from '../lib/utils';

interface ChefButcherPageProps {
  profiles: ChefButcherProfile[];
  setProfiles: (profiles: ChefButcherProfile[]) => void;
}

export const ChefButcherPage = ({ profiles, setProfiles }: ChefButcherPageProps) => {
  const [showForm, setShowForm] = useState(false);
  const [filter, setFilter] = useState<'সকল' | 'কসাই' | 'বাবুর্চি'>('সকল');

  const handleAddProfile = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newProfile: ChefButcherProfile = {
      id: Math.random().toString(36).substr(2, 9),
      category: 'butcher_cook',
      name: formData.get('name') as string,
      address: formData.get('address') as string,
      phone: formData.get('phone') as string,
      workType: formData.get('workType') as 'কসাই' | 'বাবুর্চি',
      createdAt: new Date().toISOString(),
      verified: false
    };
    setProfiles([newProfile, ...profiles]);
    setShowForm(false);
    alert('আপনার তথ্য সফলভাবে জমা দেওয়া হয়েছে। এডমিন ভেরিফাই করার পর এটি তালিকায় দেখা যাবে।');
  };

  const filteredProfiles = profiles.filter(p => {
    if (filter === 'সকল') return true;
    return p.workType === filter;
  });

  // Sort verified ones to the top
  const sortedProfiles = [...filteredProfiles].sort((a, b) => (b.verified ? 1 : 0) - (a.verified ? 1 : 0));

  return (
    <div className="max-w-md mx-auto px-4 space-y-6">
      {/* Emergency Alert */}
      <div className="mt-4">
        <EmergencyAlert 
          message="তথ্য যোগ করতে এখানে ক্লিক করুন"
          onClick={() => setShowForm(true)}
        />
      </div>

      {/* Filter Section */}
      <div className="bg-white p-4 rounded-2xl border-2 border-cyan-500 shadow-md">
        <h3 className="text-center text-xs font-black text-slate-500 uppercase tracking-widest mb-3">ধরন সিলেক্ট করুন</h3>
        <div className="relative">
          <select 
            value={filter}
            onChange={(e) => setFilter(e.target.value as any)}
            className="w-full appearance-none bg-slate-50 border-2 border-slate-100 rounded-xl px-4 py-2.5 font-bold text-slate-700 outline-none focus:border-cyan-500 transition-all text-sm"
          >
            <option value="সকল">সব কাজ</option>
            <option value="কসাই">কসাই</option>
            <option value="বাবুর্চি">বাবুর্চি</option>
          </select>
          <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-cyan-500">
            <ChevronDown size={18} />
          </div>
        </div>
      </div>

      {/* Header */}
      <div className="bg-gradient-to-r from-cyan-600 to-blue-600 p-4 rounded-2xl shadow-md border-b-2 border-blue-800">
        <h3 className="text-center text-sm font-black text-white tracking-widest uppercase">বাবুর্চি ও কসাই তালিকা</h3>
      </div>

      {/* Profiles List */}
      <div className="space-y-4">
        {sortedProfiles.length > 0 ? (
          sortedProfiles.map((profile, index) => (
            <motion.div
              key={profile.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className={cn(
                "bg-white rounded-[2rem] border-2 overflow-hidden shadow-lg relative transition-all active:scale-[0.98]",
                profile.verified ? "border-blue-400" : "border-slate-100 opacity-90"
              )}
            >
              {/* Status Badge */}
              <div className={cn(
                "absolute top-4 right-4 px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest flex items-center gap-1 shadow-sm",
                profile.verified ? "bg-blue-500 text-white" : "bg-slate-100 text-slate-400"
              )}>
                {profile.verified ? (
                  <><CheckCircle2 size={10} /> Verified</>
                ) : (
                  <><Info size={10} /> Pending</>
                )}
              </div>

              <div className="p-6 flex flex-col items-center">
                {/* Avatar/Icon */}
                <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-4 border-2 border-slate-100 shadow-inner relative">
                  {profile.workType === 'কসাই' ? (
                    <img src="https://cdn-icons-png.flaticon.com/512/2913/2913564.png" className="w-10 h-10 opacity-80" alt="Butcher" />
                  ) : (
                    <img src="https://cdn-icons-png.flaticon.com/512/3448/3448099.png" className="w-10 h-10 opacity-80" alt="Chef" />
                  )}
                  {!profile.verified && (
                    <div className="absolute inset-0 bg-slate-900/5 backdrop-blur-[1px] rounded-full flex items-center justify-center">
                      <Lock size={16} className="text-white/40" />
                    </div>
                  )}
                </div>

                <h3 className="text-xl font-black text-slate-800 mb-4 text-center">
                  {profile.name}
                </h3>

                {/* Data Table */}
                <div className="w-full border border-slate-100 rounded-2xl overflow-hidden bg-slate-50/50">
                  <table className="w-full text-xs">
                    <tbody>
                      <tr className="border-b border-white">
                        <td className="bg-white/50 p-3 font-black text-slate-400 w-[35%] border-r border-white uppercase tracking-tighter">মোবাইল:</td>
                        <td className="p-3 font-black text-blue-600 text-base">{profile.phone}</td>
                      </tr>
                      <tr className="border-b border-white">
                        <td className="bg-white/50 p-3 font-black text-slate-400 w-[35%] border-r-white uppercase tracking-tighter">ঠিকানা:</td>
                        <td className="p-3 font-bold text-slate-700">{profile.address}</td>
                      </tr>
                      <tr>
                        <td className="bg-white/50 p-3 font-black text-slate-400 w-[35%] border-r border-white uppercase tracking-tighter">ধরন:</td>
                        <td className="p-3 font-bold text-slate-700">{profile.workType}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* Call Button */}
                <a 
                  href={profile.verified ? `tel:${profile.phone}` : '#'}
                  onClick={(e) => !profile.verified && e.preventDefault()}
                  className={cn(
                    "mt-5 w-full py-4 rounded-2xl font-black text-lg flex items-center justify-center gap-3 shadow-md transition-all active:scale-95",
                    profile.verified 
                      ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-blue-100" 
                      : "bg-slate-100 text-slate-300 cursor-not-allowed"
                  )}
                >
                  <Phone size={18} fill="currentColor" />
                  {profile.verified ? 'কল করুন' : 'অপেক্ষমান'}
                </a>
              </div>
            </motion.div>
          ))
        ) : (
          <div className="text-center py-20 bg-white rounded-[2rem] border-2 border-dashed border-slate-200">
            <Users size={32} className="mx-auto text-slate-200 mb-4" />
            <p className="text-slate-300 font-black text-sm tracking-widest uppercase">No Data Found</p>
          </div>
        )}
      </div>

      {/* Registration Form Modal */}
      <AnimatePresence>
        {showForm && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-white w-full max-w-md rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
            >
              <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-cyan-50">
                <h3 className="text-xl font-bold text-cyan-900">তথ্য যোগ করুন</h3>
                <button onClick={() => setShowForm(false)} className="p-2 hover:bg-white rounded-full transition-colors">
                  <X size={24} className="text-slate-400" />
                </button>
              </div>

              <form onSubmit={handleAddProfile} className="p-6 space-y-5 overflow-y-auto">
                <div className="space-y-1.5">
                  <label className="text-sm font-bold text-slate-700 ml-1">নাম *</label>
                  <input 
                    name="name" 
                    required 
                    className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-cyan-500 focus:bg-white outline-none transition-all text-slate-800"
                    placeholder="আপনার পূর্ণ নাম লিখুন"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-bold text-slate-700 ml-1">ঠিকানা *</label>
                  <textarea 
                    name="address" 
                    required 
                    rows={2}
                    className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-cyan-500 focus:bg-white outline-none transition-all text-slate-800 resize-none"
                    placeholder="আপনার বর্তমান ঠিকানা লিখুন"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-bold text-slate-700 ml-1">মোবাইল নাম্বার *</label>
                  <input 
                    name="phone" 
                    required 
                    className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-cyan-500 focus:bg-white outline-none transition-all text-slate-800"
                    placeholder="017xx-xxxxxx"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-bold text-slate-700 ml-1">কাজের ধরন *</label>
                  <select 
                    name="workType"
                    required
                    className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-cyan-500 focus:bg-white outline-none transition-all text-slate-800 appearance-none"
                  >
                    <option value="কসাই">কসাই</option>
                    <option value="বাবুর্চি">বাবুর্চি</option>
                  </select>
                </div>

                <button 
                  type="submit"
                  className="w-full bg-cyan-500 hover:bg-cyan-600 text-white py-5 rounded-2xl font-bold text-lg shadow-lg shadow-cyan-100 transition-all active:scale-[0.98] mt-4"
                >
                  সাবমিট
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
