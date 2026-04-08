import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Phone, 
  MapPin, 
  Plus, 
  CheckCircle, 
  AlertCircle,
  X,
  ChevronRight,
  Info
} from 'lucide-react';
import { AmbulanceProfile } from '../types';
import { EmergencyAlert } from './EmergencyAlert';

interface AmbulancePageProps {
  profiles: AmbulanceProfile[];
  setProfiles: (profiles: AmbulanceProfile[]) => void;
}

export const AmbulancePage = ({ profiles, setProfiles }: AmbulancePageProps) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedProfile, setSelectedProfile] = useState<AmbulanceProfile | null>(null);
  const [newProfile, setNewProfile] = useState<Partial<AmbulanceProfile>>({
    category: 'ambulance',
    verified: true
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newProfile.providerName && newProfile.phone) {
      const profile: AmbulanceProfile = {
        ...newProfile,
        id: Date.now().toString(),
        createdAt: new Date().toISOString()
      } as AmbulanceProfile;
      setProfiles([profile, ...profiles]);
      setShowAddModal(false);
      setNewProfile({ category: 'ambulance', verified: true });
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <h1 className="text-2xl font-bold text-slate-800">অ্যাম্বুলেন্স</h1>
        <button
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2 bg-indigo-600 text-white text-sm font-bold rounded-lg hover:bg-indigo-700 transition-all flex items-center gap-2"
        >
          <Plus size={18} /> তথ্য যোগ করুন
        </button>
      </div>

      {/* Alert */}
      <EmergencyAlert 
        message="এম্বুলেন্স ও লাশবাহী গাড়ির তথ্য যোগ করতে এখানে ক্লিক করুন" 
        onClick={() => setShowAddModal(true)} 
      />

      {/* Profiles List */}
      <div className="divide-y divide-slate-100 bg-white rounded-xl border border-slate-200 overflow-hidden">
        {profiles.map((profile) => (
          <div
            key={profile.id}
            className="p-4 flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
          >
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-slate-900 truncate">
                  {profile.providerName}
                </h3>
                {profile.verified && (
                  <CheckCircle size={14} className="text-emerald-500 shrink-0" />
                )}
              </div>
              <p className="text-slate-500 text-sm mt-0.5">{profile.address}</p>
              <p className="text-indigo-600 text-sm font-bold mt-1">{profile.phone}</p>
            </div>

            <a 
              href={`tel:${profile.phone}`}
              className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center hover:bg-indigo-600 hover:text-white transition-all shrink-0"
              title="কল করুন"
            >
              <Phone size={18} />
            </a>
          </div>
        ))}

        {profiles.length === 0 && (
          <div className="text-center py-20 text-slate-400 italic bg-white rounded-3xl border border-dashed border-slate-200">
            কোনো অ্যাম্বুলেন্স তথ্য পাওয়া যায়নি।
          </div>
        )}
      </div>

      {/* Add Modal */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAddModal(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-md bg-white rounded-[2.5rem] shadow-2xl overflow-hidden"
            >
              <div className="p-8">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-black text-slate-800">তথ্য যোগ করুন</h2>
                  <button onClick={() => setShowAddModal(false)} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                    <X size={24} />
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">প্রতিষ্ঠানের নাম</label>
                    <input 
                      type="text" 
                      required
                      placeholder="যেমন: গফরগাঁও সরকারি হাসপাতাল"
                      value={newProfile.providerName || ''}
                      onChange={(e) => setNewProfile({...newProfile, providerName: e.target.value})}
                      className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-indigo-500/20 transition-all font-medium"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">মোবাইল নম্বর</label>
                    <input 
                      type="text" 
                      required
                      placeholder="017XX-XXXXXX"
                      value={newProfile.phone || ''}
                      onChange={(e) => setNewProfile({...newProfile, phone: e.target.value})}
                      className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-indigo-500/20 transition-all font-medium"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">ঠিকানা</label>
                    <input 
                      type="text" 
                      placeholder="ঠিকানা লিখুন"
                      value={newProfile.address || ''}
                      onChange={(e) => setNewProfile({...newProfile, address: e.target.value})}
                      className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-indigo-500/20 transition-all font-medium"
                    />
                  </div>
                  
                  <button 
                    type="submit" 
                    className="w-full py-5 bg-indigo-600 text-white font-black rounded-2xl shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all active:scale-[0.98] flex items-center justify-center gap-2 mt-4"
                  >
                    <Plus size={20} /> তথ্য সেভ করুন
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Details Modal */}
      <AnimatePresence>
        {selectedProfile && (
          <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProfile(null)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 100 }}
              className="relative w-full max-w-lg bg-white rounded-t-[2.5rem] sm:rounded-[2.5rem] shadow-2xl overflow-hidden"
            >
              <div className="p-8">
                <div className="flex justify-between items-start mb-8">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-[#26A69A] rounded-2xl flex items-center justify-center shadow-lg shadow-teal-100">
                      <img 
                        src="https://cdn-icons-png.flaticon.com/512/3448/3448512.png" 
                        alt="Ambulance"
                        className="w-10 h-10 brightness-0 invert"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div>
                      <h2 className="text-2xl font-black text-slate-800">অ্যাম্বুলেন্স</h2>
                      {selectedProfile.verified && (
                        <span className="inline-flex items-center gap-1 text-emerald-600 text-xs font-black uppercase tracking-widest mt-1">
                          <CheckCircle size={12} /> ভেরিফাইড সার্ভিস
                        </span>
                      )}
                    </div>
                  </div>
                  <button onClick={() => setSelectedProfile(null)} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                    <X size={24} />
                  </button>
                </div>

                <div className="space-y-6">
                  <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                    <p className="text-sm font-black text-slate-400 uppercase tracking-widest mb-2">প্রতিষ্ঠানের নাম</p>
                    <p className="text-xl font-bold text-slate-800">{selectedProfile.providerName}</p>
                  </div>

                  <div className="grid grid-cols-1 gap-4">
                    <a 
                      href={`tel:${selectedProfile.phone}`}
                      className="flex items-center justify-between p-6 bg-indigo-50 rounded-3xl border border-indigo-100 group hover:bg-indigo-600 transition-all"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-indigo-600 shadow-sm">
                          <Phone size={24} />
                        </div>
                        <div>
                          <p className="text-xs font-black text-indigo-400 uppercase tracking-widest group-hover:text-indigo-200">কল করুন</p>
                          <p className="text-lg font-black text-indigo-900 group-hover:text-white">{selectedProfile.phone}</p>
                        </div>
                      </div>
                      <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-indigo-600 opacity-0 group-hover:opacity-100 transition-all">
                        <ChevronRight size={20} />
                      </div>
                    </a>

                    <div className="flex items-center gap-4 p-6 bg-slate-50 rounded-3xl border border-slate-100">
                      <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-slate-400 shadow-sm">
                        <MapPin size={24} />
                      </div>
                      <div>
                        <p className="text-xs font-black text-slate-400 uppercase tracking-widest">ঠিকানা</p>
                        <p className="text-lg font-bold text-slate-800">{selectedProfile.address}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-4 bg-amber-50 rounded-2xl border border-amber-100">
                    <AlertCircle className="text-amber-500 shrink-0" size={20} />
                    <p className="text-xs font-bold text-amber-700 leading-relaxed">
                      জরুরি প্রয়োজনে সরাসরি কল করুন। সেবার মান যাচাই করে লেনদেন করবেন।
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
