import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Phone, 
  MapPin, 
  User, 
  Award, 
  Heart, 
  Calendar, 
  Plus, 
  X, 
  CheckCircle2, 
  ShieldCheck, 
  Lock, 
  Info,
  Camera,
  ArrowRight
} from 'lucide-react';
import { GhotokProfile } from '../types';

interface GhotokPageProps {
  profiles: GhotokProfile[];
  setProfiles: (profiles: GhotokProfile[]) => void;
}

export const GhotokPage = ({ profiles, setProfiles }: GhotokPageProps) => {
  const [showForm, setShowForm] = useState(false);
  const [selectedProfile, setSelectedProfile] = useState<GhotokProfile | null>(null);

  const handleAddProfile = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newProfile: GhotokProfile = {
      id: Math.random().toString(36).substr(2, 9),
      category: 'matchmaker',
      name: formData.get('name') as string,
      address: formData.get('address') as string,
      phone: formData.get('phone') as string,
      experience: formData.get('experience') as string,
      totalMarriages: formData.get('totalMarriages') as string,
      age: formData.get('age') as string,
      image: '',
      createdAt: new Date().toISOString(),
      verified: false
    };
    setProfiles([newProfile, ...profiles]);
    setShowForm(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <h1 className="text-2xl font-bold text-slate-800">ঘটক</h1>
        <button
          onClick={() => setShowForm(true)}
          className="px-4 py-2 bg-indigo-600 text-white text-sm font-bold rounded-lg hover:bg-indigo-700 transition-all flex items-center gap-2"
        >
          <Plus size={18} /> তথ্য যোগ করুন
        </button>
      </div>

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
                  {profile.name}
                </h3>
                {profile.verified && (
                  <CheckCircle2 size={14} className="text-emerald-500 shrink-0" />
                )}
              </div>
              <div className="flex items-center gap-3 text-slate-500 text-sm mt-1">
                <span>অভিজ্ঞতা: {profile.experience} বছর</span>
                <span>বিবাহ: {profile.totalMarriages}টি</span>
              </div>
              <p className="text-slate-500 text-sm mt-0.5 truncate">{profile.address}</p>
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
              <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-indigo-50/50">
                <h3 className="text-xl font-bold text-indigo-900">ঘটক রেজিস্ট্রেশন ফর্ম</h3>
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
                    className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-indigo-500 focus:bg-white outline-none transition-all text-slate-800"
                    placeholder="আপনার পূর্ণ নাম লিখুন"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-bold text-slate-700 ml-1">ঠিকানা *</label>
                  <textarea 
                    name="address" 
                    required 
                    rows={2}
                    className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-indigo-500 focus:bg-white outline-none transition-all text-slate-800 resize-none"
                    placeholder="আপনার বর্তমান ঠিকানা লিখুন"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-sm font-bold text-slate-700 ml-1">মোবাইল নাম্বার *</label>
                    <input 
                      name="phone" 
                      required 
                      className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-indigo-500 focus:bg-white outline-none transition-all text-slate-800"
                      placeholder="017xx-xxxxxx"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-bold text-slate-700 ml-1">অভিজ্ঞতা (বছর) *</label>
                    <input 
                      name="experience" 
                      required 
                      type="number"
                      className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-indigo-500 focus:bg-white outline-none transition-all text-slate-800"
                      placeholder="যেমন: ৫"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-sm font-bold text-slate-700 ml-1">মোট বিবাহ সম্পূর্ণ *</label>
                    <input 
                      name="totalMarriages" 
                      required 
                      type="number"
                      className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-indigo-500 focus:bg-white outline-none transition-all text-slate-800"
                      placeholder="যেমন: ৫০"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-bold text-slate-700 ml-1">ঘটকের বয়স *</label>
                    <input 
                      name="age" 
                      required 
                      type="number"
                      className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-indigo-500 focus:bg-white outline-none transition-all text-slate-800"
                      placeholder="যেমন: ৪০"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-bold text-slate-700 ml-1">ছবি</label>
                  <div className="w-full h-32 rounded-2xl bg-slate-50 border-2 border-dashed border-slate-200 flex flex-col items-center justify-center text-slate-400 gap-2 cursor-pointer hover:bg-slate-100 transition-colors">
                    <Camera size={32} strokeWidth={1.5} />
                    <span className="text-xs font-medium">ছবি আপলোড করুন (ঐচ্ছিক)</span>
                  </div>
                </div>

                <button 
                  type="submit"
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-5 rounded-2xl font-bold text-lg shadow-lg shadow-indigo-200 transition-all active:scale-[0.98] mt-4"
                >
                  সাবমিট
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Profile Details Modal */}
      <AnimatePresence>
        {selectedProfile && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-4 bg-slate-900/60 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="bg-white w-full max-w-md h-full sm:h-auto sm:rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col"
            >
              <div className="relative h-80 bg-slate-100">
                {selectedProfile.image ? (
                  <img 
                    src={selectedProfile.image} 
                    alt={selectedProfile.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 gap-2">
                    <User size={64} strokeWidth={1} />
                    <span className="text-sm font-medium">কোনো ছবি নেই</span>
                  </div>
                )}
                <button 
                  onClick={() => setSelectedProfile(null)}
                  className="absolute top-6 right-6 p-2 bg-black/20 backdrop-blur-md text-white rounded-full hover:bg-black/40 transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="p-8 space-y-8 overflow-y-auto">
                <div className="text-center space-y-2">
                  <h3 className="text-3xl font-bold text-slate-800">{selectedProfile.name}</h3>
                  <div className="flex items-center justify-center gap-2 text-indigo-600 font-bold">
                    <ShieldCheck size={20} />
                    <span>ভেরিফাইড ঘটক</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-indigo-50 p-4 rounded-3xl text-center space-y-1">
                    <Award className="mx-auto text-indigo-600" size={24} />
                    <span className="block text-indigo-900 font-bold text-xl">{selectedProfile.experience}</span>
                    <span className="text-[10px] text-indigo-400 uppercase font-bold">অভিজ্ঞতা</span>
                  </div>
                  <div className="bg-emerald-50 p-4 rounded-3xl text-center space-y-1">
                    <Heart className="mx-auto text-emerald-600" size={24} />
                    <span className="block text-emerald-900 font-bold text-xl">{selectedProfile.totalMarriages}</span>
                    <span className="text-[10px] text-emerald-400 uppercase font-bold">বিবাহ</span>
                  </div>
                  <div className="bg-amber-50 p-4 rounded-3xl text-center space-y-1">
                    <Calendar className="mx-auto text-amber-600" size={24} />
                    <span className="block text-amber-900 font-bold text-xl">{selectedProfile.age}</span>
                    <span className="text-[10px] text-amber-400 uppercase font-bold">বয়স</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start gap-4 p-5 bg-slate-50 rounded-3xl">
                    <div className="p-3 bg-white rounded-2xl shadow-sm text-indigo-600">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">বর্তমান ঠিকানা</span>
                      <p className="text-slate-700 font-medium">{selectedProfile.address}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-5 bg-slate-50 rounded-3xl">
                    <div className="p-3 bg-white rounded-2xl shadow-sm text-indigo-600">
                      <Phone size={24} />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">মোবাইল নাম্বার</span>
                      <p className="text-slate-700 font-medium">{selectedProfile.phone}</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-2 text-slate-400 text-xs font-medium">
                    <Lock size={14} />
                    <span>১০০% গোপনীয়তা</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-400 text-xs font-medium">
                    <CheckCircle2 size={14} />
                    <span>নিরাপদ যোগাযোগ</span>
                  </div>
                </div>

                <a 
                  href={`tel:${selectedProfile.phone}`}
                  className="flex items-center justify-center gap-3 w-full bg-indigo-600 hover:bg-indigo-700 text-white py-5 rounded-[2rem] font-bold text-xl shadow-xl shadow-indigo-100 transition-all active:scale-95"
                >
                  <Phone size={24} fill="currentColor" />
                  সরাসরি কল করুন
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
