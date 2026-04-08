import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, 
  UserPlus, 
  Users, 
  MessageCircle, 
  ChevronLeft, 
  Phone, 
  MapPin, 
  GraduationCap, 
  Briefcase, 
  Calendar, 
  User, 
  BadgeCheck,
  Filter,
  Search,
  ArrowRight,
  X,
  ShieldCheck,
  Lock,
  Star,
  Sparkles
} from 'lucide-react';
import { MatrimonialProfile } from '../types';
import { cn } from '../lib/utils';

interface MatrimonialPageProps {
  profiles: MatrimonialProfile[];
  setProfiles: React.Dispatch<React.SetStateAction<MatrimonialProfile[]>>;
}

type ViewState = 'landing' | 'form' | 'list' | 'details';

export const MatrimonialPage: React.FC<MatrimonialPageProps> = ({ profiles, setProfiles }) => {
  const [view, setView] = useState<ViewState>('landing');
  const [selectedProfile, setSelectedProfile] = useState<MatrimonialProfile | null>(null);
  const [filter, setFilter] = useState('সকল');
  const [showNotice, setShowNotice] = useState(false);
  const [newProfile, setNewProfile] = useState<Partial<MatrimonialProfile>>({
    gender: 'Male',
    religion: 'ইসলাম',
    maritalStatus: 'অবিবাহিত',
    education: 'HSC'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const profile: MatrimonialProfile = {
      ...newProfile,
      id: Date.now().toString(),
      category: 'bride_groom',
      createdAt: new Date().toISOString(),
      verified: true
    } as MatrimonialProfile;
    
    setProfiles([profile, ...profiles]);
    setView('list');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filteredProfiles = profiles.filter(p => {
    if (filter === 'সকল') return true;
    return p.gender === (filter === 'পাত্র' ? 'Male' : 'Female');
  });

  return (
    <div className="min-h-screen bg-[#fafafa] pb-24 font-sans text-slate-900">
      <AnimatePresence mode="wait">
        {view === 'landing' && (
          <motion.div 
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-12 pb-12"
          >
            {/* Elegant Hero Section - Warm Organic Aesthetic */}
            <div className="relative pt-16 pb-12 px-6 overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-full bg-[#fdfbf7] -z-10" />
              <div className="absolute -top-24 -right-24 w-64 h-64 bg-orange-100/50 rounded-full blur-3xl" />
              <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-blue-100/50 rounded-full blur-3xl" />
              
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center space-y-6"
              >
                <div className="flex justify-center">
                  <div className="px-4 py-1 bg-white border border-orange-100 rounded-full shadow-sm flex items-center gap-2">
                    <Heart size={14} className="text-orange-400 fill-orange-400" />
                    <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">গফরগাঁও ম্যাট্রিমনি</span>
                  </div>
                </div>
                
                <h1 className="text-5xl font-serif italic text-slate-900 leading-tight">
                  খুঁজুন আপনার <br /> 
                  <span className="text-blue-600 not-italic font-sans font-black">জীবনসঙ্গী</span>
                </h1>
                
                <p className="text-slate-500 text-sm max-w-[260px] mx-auto leading-relaxed font-medium italic">
                  "আপনার সুন্দর ভবিষ্যতের শুরু হোক আমাদের সাথে"
                </p>
              </motion.div>
            </div>

            {/* Action Tiles - Bento Style */}
            <div className="px-6 grid grid-cols-12 gap-4 max-w-md mx-auto">
              <motion.button
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  setShowNotice(true);
                  setView('form');
                }}
                className="col-span-12 bg-white p-6 rounded-[2rem] shadow-xl shadow-slate-200/50 border border-slate-100 flex items-center justify-between group"
              >
                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-100 group-hover:rotate-6 transition-transform">
                    <UserPlus size={28} />
                  </div>
                  <div className="text-left">
                    <h4 className="text-lg font-black text-slate-900">রেজিস্ট্রেশন করুন</h4>
                    <p className="text-[10px] text-slate-400 font-bold">সহজেই তথ্য যোগ করুন</p>
                  </div>
                </div>
                <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-300 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                  <ArrowRight size={20} />
                </div>
              </motion.button>

              <motion.button
                whileTap={{ scale: 0.98 }}
                onClick={() => setView('list')}
                className="col-span-12 bg-white p-6 rounded-[2rem] shadow-xl shadow-slate-200/50 border border-slate-100 flex items-center justify-between group"
              >
                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 bg-cyan-500 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-cyan-100 group-hover:-rotate-6 transition-transform">
                    <Users size={28} />
                  </div>
                  <div className="text-left">
                    <h4 className="text-lg font-black text-slate-900">পাত্রপাত্রীর তালিকা</h4>
                    <p className="text-[10px] text-slate-400 font-bold">সবগুলো প্রোফাইল দেখুন</p>
                  </div>
                </div>
                <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-300 group-hover:bg-cyan-50 group-hover:text-cyan-600 transition-colors">
                  <ArrowRight size={20} />
                </div>
              </motion.button>
            </div>

            {/* Quick Stats / Trust */}
            <div className="px-6 grid grid-cols-3 gap-3">
              {[
                { label: 'সদস্য', value: '৫০০+', color: 'text-blue-600' },
                { label: 'সফলতা', value: '১০০+', color: 'text-orange-600' },
                { label: 'নিরাপদ', value: '১০০%', color: 'text-green-600' }
              ].map((stat, i) => (
                <div key={i} className="bg-white/50 backdrop-blur-sm border border-white rounded-2xl p-3 text-center shadow-sm">
                  <p className={cn("text-lg font-black mb-0.5", stat.color)}>{stat.value}</p>
                  <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Featured Profiles - Elegant Horizontal Scroll */}
            {profiles.length > 0 && (
              <div className="space-y-4">
                <div className="px-6 flex items-center justify-between">
                  <h3 className="text-lg font-black text-slate-900">নতুন প্রোফাইল</h3>
                  <button onClick={() => setView('list')} className="text-blue-600 text-[10px] font-black uppercase tracking-widest">সবগুলো</button>
                </div>
                
                <div className="flex gap-4 overflow-x-auto px-6 pb-4 no-scrollbar">
                  {profiles.slice(0, 6).map((profile) => (
                    <motion.div
                      key={profile.id}
                      onClick={() => setSelectedProfile(profile)}
                      className="min-w-[140px] bg-white rounded-[2rem] p-2 shadow-lg shadow-slate-200/50 border border-slate-50 shrink-0"
                    >
                      <div className="relative aspect-[4/5] rounded-[1.5rem] overflow-hidden mb-3">
                        {profile.image ? (
                          <img src={profile.image} className="w-full h-full object-cover" alt="" />
                        ) : (
                          <div className="w-full h-full bg-slate-50 flex items-center justify-center text-slate-200">
                            <User size={32} />
                          </div>
                        )}
                        <div className="absolute top-2 left-2">
                          <span className={cn(
                            "px-2 py-0.5 rounded-full text-[8px] font-black text-white uppercase",
                            profile.gender === 'Male' ? "bg-blue-500" : "bg-orange-500"
                          )}>
                            {profile.gender === 'Male' ? 'পাত্র' : 'পাত্রী'}
                          </span>
                        </div>
                      </div>
                      <div className="px-2 pb-2 text-center">
                        <h4 className="text-xs font-black text-slate-900 truncate mb-0.5">{profile.fullName}</h4>
                        <p className="text-[9px] text-slate-400 font-bold truncate">{profile.profession}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
            {/* Simple Trust Section - Integrated */}
            <div className="px-6 py-12 bg-slate-50 rounded-t-[3rem] space-y-8 mt-12">
              <div className="text-center space-y-1">
                <h4 className="text-lg font-black text-slate-900">কেন আমাদের বেছে নেবেন?</h4>
                <p className="text-xs text-slate-400 font-bold">নিরাপদ ও বিশ্বস্ত ম্যাট্রিমনি সার্ভিস</p>
              </div>
              
              <div className="grid grid-cols-1 gap-4">
                {[
                  { icon: ShieldCheck, label: 'নিরাপদ প্ল্যাটফর্ম', desc: 'আপনার তথ্য আমাদের কাছে নিরাপদ', color: 'blue' },
                  { icon: BadgeCheck, label: 'ভেরিফাইড প্রোফাইল', desc: 'প্রতিটি প্রোফাইল যাচাইকৃত', color: 'orange' }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 p-4 bg-white rounded-2xl shadow-sm border border-slate-100">
                    <div className={cn(
                      "w-10 h-10 rounded-xl flex items-center justify-center",
                      item.color === 'blue' ? "bg-blue-50 text-blue-600" : "bg-orange-50 text-orange-600"
                    )}>
                      <item.icon size={20} />
                    </div>
                    <div>
                      <h5 className="text-sm font-black text-slate-800">{item.label}</h5>
                      <p className="text-[10px] text-slate-400 font-bold">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {view === 'form' && (
          <motion.div 
            key="form"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="px-6 py-8 max-w-md mx-auto"
          >
            <div className="flex items-center gap-4 mb-8">
              <button 
                onClick={() => setView('landing')}
                className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-blue-600 shadow-md border border-slate-100"
              >
                <ChevronLeft size={20} />
              </button>
              <h2 className="text-2xl font-bold text-blue-900 tracking-tight">পাত্রপাত্রীর রেজিস্ট্রেশন ফর্ম</h2>
            </div>

            <div className="bg-white rounded-[2rem] shadow-xl border border-slate-100 overflow-hidden">
              <form onSubmit={handleSubmit} className="p-8 space-y-6">
                <div className="space-y-2">
                  <label className="text-base font-bold text-slate-800 ml-1">পূর্ণ নাম *</label>
                  <input 
                    required
                    type="text" 
                    value={newProfile.fullName || ''}
                    onChange={e => setNewProfile({...newProfile, fullName: e.target.value})}
                    className="w-full bg-white border border-slate-200 rounded-xl p-4 text-sm font-medium focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition-all shadow-sm"
                    placeholder="আপনার নাম লিখুন"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-base font-bold text-slate-800 ml-1">লিঙ্গ *</label>
                  <div className="relative">
                    <select 
                      required
                      value={newProfile.gender}
                      onChange={e => setNewProfile({...newProfile, gender: e.target.value as 'Male' | 'Female'})}
                      className="w-full bg-white border border-slate-200 rounded-xl p-4 text-sm font-medium focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition-all shadow-sm appearance-none"
                    >
                      <option value="Male">পুরুষ</option>
                      <option value="Female">মহিলা</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                      <ChevronLeft size={16} className="-rotate-90" />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-base font-bold text-slate-800 ml-1">জন্ম সন *</label>
                  <input 
                    required
                    type="number" 
                    value={newProfile.birthYear || ''}
                    onChange={e => setNewProfile({...newProfile, birthYear: e.target.value})}
                    className="w-full bg-white border border-slate-200 rounded-xl p-4 text-sm font-medium focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition-all shadow-sm"
                    placeholder="যেমন: ১৯৯৫"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-base font-bold text-slate-800 ml-1">ধর্ম *</label>
                  <div className="relative">
                    <select 
                      required
                      value={newProfile.religion}
                      onChange={e => setNewProfile({...newProfile, religion: e.target.value})}
                      className="w-full bg-white border border-slate-200 rounded-xl p-4 text-sm font-medium focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition-all shadow-sm appearance-none"
                    >
                      <option value="ইসলাম">ইসলাম</option>
                      <option value="হিন্দু">হিন্দু</option>
                      <option value="খ্রিস্টান">খ্রিস্টান</option>
                      <option value="বৌদ্ধ">বৌদ্ধ</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                      <ChevronLeft size={16} className="-rotate-90" />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-base font-bold text-slate-800 ml-1">বৈবাহিক অবস্থা *</label>
                  <div className="relative">
                    <select 
                      required
                      value={newProfile.maritalStatus}
                      onChange={e => setNewProfile({...newProfile, maritalStatus: e.target.value})}
                      className="w-full bg-white border border-slate-200 rounded-xl p-4 text-sm font-medium focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition-all shadow-sm appearance-none"
                    >
                      <option value="অবিবাহিত">অবিবাহিত</option>
                      <option value="বিবাহিত">বিবাহিত</option>
                      <option value="বিপত্নীক/বিধবা">বিপত্নীক/বিধবা</option>
                      <option value="ডিভোর্সড">ডিভোর্সড</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                      <ChevronLeft size={16} className="-rotate-90" />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-base font-bold text-slate-800 ml-1">শিক্ষাগত যোগ্যতা *</label>
                  <div className="relative">
                    <select 
                      required
                      value={newProfile.education}
                      onChange={e => setNewProfile({...newProfile, education: e.target.value})}
                      className="w-full bg-white border border-slate-200 rounded-xl p-4 text-sm font-medium focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition-all shadow-sm appearance-none"
                    >
                      <option value="SSC">SSC</option>
                      <option value="HSC">HSC</option>
                      <option value="Honours">Honours</option>
                      <option value="Masters">Masters</option>
                      <option value="Diploma">Diploma</option>
                      <option value="Other">অন্যান্য</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                      <ChevronLeft size={16} className="-rotate-90" />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-base font-bold text-slate-800 ml-1">পেশা *</label>
                  <input 
                    required
                    type="text" 
                    value={newProfile.profession || ''}
                    onChange={e => setNewProfile({...newProfile, profession: e.target.value})}
                    className="w-full bg-white border border-slate-200 rounded-xl p-4 text-sm font-medium focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition-all shadow-sm"
                    placeholder="আপনার পেশা"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-base font-bold text-slate-800 ml-1">পরিবারে কে কে আছেন *</label>
                  <textarea 
                    required
                    value={newProfile.familyDetails || ''}
                    onChange={e => setNewProfile({...newProfile, familyDetails: e.target.value})}
                    className="w-full bg-white border border-slate-200 rounded-xl p-4 text-sm font-medium focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition-all shadow-sm min-h-[100px]"
                    placeholder="পরিবারের সদস্যদের সম্পর্কে লিখুন"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-base font-bold text-slate-800 ml-1">যেমন সঙ্গী পছন্দ *</label>
                  <textarea 
                    required
                    value={newProfile.partnerPreference || ''}
                    onChange={e => setNewProfile({...newProfile, partnerPreference: e.target.value})}
                    className="w-full bg-white border border-slate-200 rounded-xl p-4 text-sm font-medium focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition-all shadow-sm min-h-[100px]"
                    placeholder="আপনার পছন্দের জীবনসঙ্গীর বৈশিষ্ট্যগুলো লিখুন"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-base font-bold text-slate-800 ml-1">ঠিকানা *</label>
                  <textarea 
                    required
                    value={newProfile.address || ''}
                    onChange={e => setNewProfile({...newProfile, address: e.target.value})}
                    className="w-full bg-white border border-slate-200 rounded-xl p-4 text-sm font-medium focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition-all shadow-sm min-h-[80px]"
                    placeholder="গ্রাম, ইউনিয়ন, উপজেলা, জেলা"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-base font-bold text-slate-800 ml-1">মোবাইল নম্বর *</label>
                  <input 
                    required
                    type="tel" 
                    value={newProfile.phone || ''}
                    onChange={e => setNewProfile({...newProfile, phone: e.target.value})}
                    className="w-full bg-white border border-slate-200 rounded-xl p-4 text-sm font-medium focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition-all shadow-sm"
                    placeholder="০১৭XXXXXXXX"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-base font-bold text-slate-800 ml-1">ছবি (লিঙ্ক)</label>
                  <input 
                    type="text" 
                    value={newProfile.image || ''}
                    onChange={e => setNewProfile({...newProfile, image: e.target.value})}
                    className="w-full bg-white border border-slate-200 rounded-xl p-4 text-sm font-medium focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition-all shadow-sm"
                    placeholder="ছবির URL (ঐচ্ছিক)"
                  />
                </div>

                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full py-5 bg-blue-600 text-white font-bold text-lg rounded-xl shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all"
                >
                  রেজিস্ট্রেশন সম্পন্ন করুন
                </motion.button>
              </form>
            </div>
          </motion.div>
        )}

        {view === 'list' && (
          <motion.div 
            key="list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="px-4 py-6 max-w-md mx-auto space-y-6"
          >
            {/* Header Section */}
            <div className="space-y-6">
              <div className="flex items-center">
                <button 
                  onClick={() => setView('landing')}
                  className="w-9 h-9 bg-white rounded-full flex items-center justify-center text-blue-600 shadow-sm border border-slate-100"
                >
                  <ChevronLeft size={18} />
                </button>
              </div>

              {/* Notice Box - Compact */}
              <div className="bg-white border border-blue-100 rounded-2xl p-4 shadow-sm">
                <h4 className="text-blue-600 font-black text-center text-base mb-2">জরুরী বার্তা</h4>
                <ul className="space-y-2 text-[11px] font-bold text-slate-700">
                  <li className="flex gap-2">
                    <span className="text-blue-500">•</span>
                    <span>পাত্রপাত্রীর তথ্য যোগ করতে <button onClick={() => setView('form')} className="text-red-500 underline">এখানে ক্লিক করুন</button></span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-blue-500">•</span>
                    <span>তথ্য <span className="text-green-600">ডিলিট</span> করতে প্রোফাইলের স্ক্রিনশট নিয়ে এডমিনকে <span className="text-red-500">মেসেজ দিন</span></span>
                  </li>
                </ul>
              </div>

              {/* Title - Compact */}
              <div className="text-center space-y-2">
                <h2 className="text-2xl font-black text-blue-900">পাত্রপাত্রীর তালিকা</h2>
                <div className="h-1 w-20 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto rounded-full" />
              </div>

              {/* Filter - Compact */}
              <div className="flex items-center justify-center gap-3">
                <p className="text-xs font-bold text-slate-500 shrink-0">ফিল্টার:</p>
                <div className="relative flex-1 max-w-[150px]">
                  <select
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-xl py-2 px-3 text-xs font-bold shadow-sm appearance-none focus:ring-2 focus:ring-blue-50 text-slate-600"
                  >
                    {['সকল', 'পাত্র', 'পাত্রী'].map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                    <ChevronLeft size={14} className="-rotate-90" />
                  </div>
                </div>
              </div>
            </div>

            {/* Profile List - Compact Mobile Design */}
            <div className="space-y-4">
              {filteredProfiles.length === 0 ? (
                <div className="text-center py-16 bg-white rounded-3xl shadow-inner border border-slate-50">
                  <Users size={40} className="mx-auto mb-3 text-slate-100" />
                  <p className="text-slate-400 font-bold text-sm">কোনো প্রোফাইল পাওয়া যায়নি</p>
                </div>
              ) : (
                filteredProfiles.map(profile => (
                  <motion.div 
                    key={profile.id}
                    layout
                    className="bg-white rounded-2xl shadow-md border border-slate-100 overflow-hidden flex flex-col"
                  >
                    {/* Top Info Section - Compact */}
                    <div className="p-4 flex gap-3 items-center bg-slate-50/50 border-b border-slate-100">
                      <div className="w-14 h-14 rounded-xl overflow-hidden border border-white shadow-sm shrink-0 bg-white">
                        {profile.image ? (
                          <img src={profile.image} className="w-full h-full object-cover" alt="" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-slate-300">
                            <User size={24} strokeWidth={1.5} />
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1 mb-0.5">
                          <h3 className="text-base font-black text-slate-900 truncate">{profile.fullName}</h3>
                          {profile.verified && (
                            <BadgeCheck size={16} className="text-blue-500 shrink-0" fill="currentColor" stroke="white" />
                          )}
                        </div>
                        <div className="flex flex-wrap gap-1">
                          <span className="px-1.5 py-0.5 bg-blue-50 text-blue-600 text-[8px] font-black rounded uppercase">
                            {profile.profession}
                          </span>
                          <span className="px-1.5 py-0.5 bg-slate-100 text-slate-600 text-[8px] font-black rounded">
                            {new Date().getFullYear() - parseInt(profile.birthYear)} বছর
                          </span>
                          <span className="px-1.5 py-0.5 bg-indigo-50 text-indigo-600 text-[8px] font-black rounded">
                            {profile.religion}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Details Grid - Compact */}
                    <div className="p-4 space-y-4 bg-white">
                      <div className="grid grid-cols-2 gap-x-4 gap-y-3">
                        {[
                          { label: 'অবস্থা', value: profile.maritalStatus, icon: Heart, color: 'text-purple-500' },
                          { label: 'শিক্ষা', value: profile.education, icon: GraduationCap, color: 'text-blue-500' },
                          { label: 'পরিবার', value: profile.familyDetails, icon: Users, color: 'text-indigo-500' },
                          { label: 'ঠিকানা', value: profile.address, icon: MapPin, color: 'text-slate-500' }
                        ].map((item, i) => (
                          <div key={i} className="flex flex-col gap-0.5">
                            <div className="flex items-center gap-1 opacity-50">
                              <item.icon size={10} className={item.color} />
                              <span className="text-[8px] font-black uppercase tracking-widest text-slate-500">
                                {item.label}
                              </span>
                            </div>
                            <span className="text-[11px] font-bold text-slate-700 truncate">
                              {item.value}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Call Button - Compact */}
                      <div className="pt-1">
                        <motion.a
                          whileTap={{ scale: 0.98 }}
                          href={`tel:${profile.phone}`}
                          className="w-full py-2.5 bg-blue-600 text-white font-black rounded-xl flex items-center justify-center gap-2 text-xs shadow-md shadow-blue-50 hover:bg-blue-700 transition-colors"
                        >
                          <Phone size={14} /> সরাসরি কল করুন
                        </motion.a>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Profile Details Modal - Matching Screenshot */}
      <AnimatePresence>
        {selectedProfile && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-white"
          >
            <motion.div 
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 50, opacity: 0 }}
              className="w-full h-full max-w-md flex flex-col bg-white overflow-y-auto no-scrollbar"
            >
              {/* Top Image Section */}
              <div className="relative w-full aspect-[4/5] overflow-hidden rounded-b-[4rem]">
                {selectedProfile.image ? (
                  <img src={selectedProfile.image} className="w-full h-full object-cover" alt="" />
                ) : (
                  <div className="w-full h-full bg-slate-100 flex items-center justify-center text-slate-300">
                    <User size={120} strokeWidth={1} />
                  </div>
                )}
                
                {/* Close Button */}
                <button 
                  onClick={() => setSelectedProfile(null)}
                  className="absolute top-8 right-8 w-12 h-12 bg-black/30 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/20 shadow-lg"
                >
                  <X size={24} />
                </button>

                {/* Gender Badge */}
                <div className="absolute bottom-10 left-10">
                  <div className="px-6 py-2.5 bg-blue-500 rounded-2xl text-white text-sm font-bold shadow-xl">
                    {selectedProfile.gender === 'Male' ? 'পাত্র' : 'পাত্রী'}
                  </div>
                </div>
              </div>

              {/* Info Section */}
              <div className="flex-1 px-8 py-12 space-y-10 text-center">
                <div className="space-y-4">
                  <div className="flex items-center justify-center gap-3">
                    <h2 className="text-4xl font-black text-slate-900 leading-tight">
                      {selectedProfile.fullName}
                    </h2>
                    {selectedProfile.verified && (
                      <BadgeCheck size={28} className="text-blue-500" fill="currentColor" stroke="white" />
                    )}
                  </div>
                  <p className="text-blue-600 font-bold text-xl tracking-[0.3em] uppercase">
                    {selectedProfile.profession}
                  </p>
                  <div className="w-16 h-1 bg-blue-100 mx-auto rounded-full" />
                </div>

                {/* Stats Cards - Matching Screenshot */}
                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-white p-8 rounded-[3rem] flex flex-col items-center gap-4 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] border border-slate-50">
                    <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600">
                      <Calendar size={28} />
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">বয়স</p>
                      <p className="text-xl font-bold text-slate-900">
                        {new Date().getFullYear() - parseInt(selectedProfile.birthYear)} বছর
                      </p>
                    </div>
                  </div>
                  <div className="bg-white p-8 rounded-[3rem] flex flex-col items-center gap-4 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] border border-slate-50">
                    <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600">
                      <Star size={28} />
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">ধর্ম</p>
                      <p className="text-xl font-bold text-slate-900">{selectedProfile.religion}</p>
                    </div>
                  </div>
                </div>

                {/* Details List */}
                <div className="space-y-12 text-left">
                  {[
                    { title: 'বৈবাহিক অবস্থা', content: selectedProfile.maritalStatus, icon: Heart },
                    { title: 'শিক্ষাগত যোগ্যতা', content: selectedProfile.education, icon: GraduationCap },
                    { title: 'পরিবারের বিবরণ', content: selectedProfile.familyDetails, icon: Users },
                    { title: 'পছন্দের জীবনসঙ্গী', content: selectedProfile.partnerPreference, icon: Sparkles },
                    { title: 'ঠিকানা', content: selectedProfile.address, icon: MapPin }
                  ].map((item, i) => (
                    <div key={i} className="flex gap-6 group">
                      <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                        <item.icon size={24} />
                      </div>
                      <div className="space-y-1.5 pt-1">
                        <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-widest">{item.title}</h4>
                        <p className="text-lg font-bold text-slate-800 leading-relaxed">{item.content}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Contact Section */}
                <div className="pt-8">
                  <motion.a
                    whileTap={{ scale: 0.95 }}
                    href={`tel:${selectedProfile.phone}`}
                    className="w-full py-6 bg-blue-600 text-white rounded-3xl flex items-center justify-center gap-4 font-black text-lg shadow-2xl shadow-blue-200"
                  >
                    <Phone size={24} /> সরাসরি কল করুন
                  </motion.a>
                  <p className="mt-6 text-slate-400 font-bold text-sm tracking-widest">
                    {selectedProfile.phone}
                  </p>
                </div>

                <button 
                  onClick={() => setSelectedProfile(null)}
                  className="w-full py-8 text-slate-300 font-black text-xs uppercase tracking-[0.4em] hover:text-blue-600 transition-colors"
                >
                  বন্ধ করুন
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Notice Modal */}
      <AnimatePresence>
        {showNotice && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center px-6 bg-slate-900/60 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white w-full max-w-sm rounded-[2.5rem] shadow-2xl overflow-hidden p-8 relative"
            >
              <button 
                onClick={() => setShowNotice(false)}
                className="absolute top-6 right-6 text-slate-400 hover:text-slate-600 transition-colors"
              >
                <X size={24} />
              </button>
              
              <div className="text-center space-y-6">
                <h3 className="text-3xl font-bold text-slate-900">নোটিশ</h3>
                
                <p className="text-slate-600 font-medium leading-relaxed">
                  পাত্রপাত্রীর এই ফিচারটি মজা করার জন্য ব্যবহার করবেন না। যদি কেউ মজা করে ভুয়া তথ্য জমা দেন তবে তার IP চিরদিনের জন্য ব্লক করে দেওয়া হবে। তিনি আর গফরগাঁও Apps ব্যবহার করতে পারবেন না ধন্যবাদ।
                </p>
                
                <button 
                  onClick={() => setShowNotice(false)}
                  className="w-full py-4 bg-blue-600 text-white font-bold rounded-2xl shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all"
                >
                  ঠিক আছে
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
