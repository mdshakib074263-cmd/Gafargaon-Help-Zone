import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Building2, Briefcase, Users, GraduationCap, DollarSign, Info, Calendar, Phone, MapPin, Image as ImageIcon } from 'lucide-react';
import { Job } from '../types';

interface JobFormProps {
  onClose: () => void;
  onSubmit: (job: Job) => void;
}

export const JobForm = ({ onClose, onSubmit }: JobFormProps) => {
  const [formData, setFormData] = useState<Partial<Job>>({
    organizationName: '',
    positionName: '',
    vacancyCount: '',
    educationalQualification: '',
    salary: '',
    experienceDetails: '',
    deadline: '',
    phone: '',
    address: '',
    category: 'job',
    verified: false
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newJob: Job = {
      ...formData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      verified: false
    } as Job;
    onSubmit(newJob);
    onClose();
  };

  const inputClasses = "w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all outline-none bg-slate-50";
  const labelClasses = "flex items-center gap-2 text-sm font-bold text-slate-700 mb-2";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="bg-white w-full max-w-xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
      >
        {/* Header */}
        <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-white sticky top-0 z-10">
          <h2 className="text-2xl font-black text-indigo-900">নিয়োগ বিজ্ঞপ্তি প্রকাশ</h2>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <X size={24} className="text-slate-400" />
          </button>
        </div>

        <div className="overflow-y-auto p-6 space-y-6">
          <div className="bg-green-50 border border-green-100 p-4 rounded-2xl">
            <p className="text-green-800 font-medium text-sm flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              আপনার প্রকাশ করা নিয়োগ বিজ্ঞপ্তি ১ মাস পর অটোমেটিক ডিলিট হয়ে যাবে।
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className={labelClasses}>
                <Building2 size={18} className="text-blue-500" />
                প্রতিষ্ঠানের নাম:
              </label>
              <input 
                required
                type="text"
                placeholder="উদাহরণ: এবিসি কোম্পানি"
                className={inputClasses}
                value={formData.organizationName}
                onChange={e => setFormData({...formData, organizationName: e.target.value})}
              />
            </div>

            <div>
              <label className={labelClasses}>
                <Briefcase size={18} className="text-green-500" />
                পদের নাম:
              </label>
              <input 
                required
                type="text"
                placeholder="উদাহরণ: সিনিয়র ডেভেলপার"
                className={inputClasses}
                value={formData.positionName}
                onChange={e => setFormData({...formData, positionName: e.target.value})}
              />
            </div>

            <div>
              <label className={labelClasses}>
                <Users size={18} className="text-rose-500" />
                পদসংখ্যা:
              </label>
              <input 
                required
                type="text"
                placeholder="উদাহরণ: ৫"
                className={inputClasses}
                value={formData.vacancyCount}
                onChange={e => setFormData({...formData, vacancyCount: e.target.value})}
              />
            </div>

            <div>
              <label className={labelClasses}>
                <GraduationCap size={18} className="text-amber-500" />
                শিক্ষাগত যোগ্যতা:
              </label>
              <textarea 
                required
                placeholder="উদাহরণ: বিএসসি ইন কম্পিউটার সায়েন্স"
                className={`${inputClasses} resize-none h-24`}
                value={formData.educationalQualification}
                onChange={e => setFormData({...formData, educationalQualification: e.target.value})}
              />
            </div>

            <div>
              <label className={labelClasses}>
                বেতন:
              </label>
              <input 
                required
                type="text"
                placeholder="উদাহরণ: ২৫,০০০ - ৩৫,০০০ টাকা"
                className={inputClasses}
                value={formData.salary}
                onChange={e => setFormData({...formData, salary: e.target.value})}
              />
            </div>

            <div>
              <label className={labelClasses}>
                <Info size={18} className="text-slate-500" />
                অভিজ্ঞতা ও বিস্তারিত:
              </label>
              <textarea 
                required
                placeholder="অভিজ্ঞতা ও কাজের বিবরণ..."
                className={`${inputClasses} resize-none h-32`}
                value={formData.experienceDetails}
                onChange={e => setFormData({...formData, experienceDetails: e.target.value})}
              />
            </div>

            <div>
              <label className={labelClasses}>
                <Calendar size={18} className="text-slate-500" />
                আবেদনের শেষ তারিখ:
              </label>
              <input 
                required
                type="date"
                className={inputClasses}
                value={formData.deadline}
                onChange={e => setFormData({...formData, deadline: e.target.value})}
              />
            </div>

            <div>
              <label className={labelClasses}>
                <Phone size={18} className="text-green-600" />
                নাম্বার:
              </label>
              <input 
                required
                type="tel"
                placeholder="উদাহরণ: +৮৮০ ১৭০০০০০ ০০০"
                className={inputClasses}
                value={formData.phone}
                onChange={e => setFormData({...formData, phone: e.target.value})}
              />
            </div>

            <div>
              <label className={labelClasses}>
                <MapPin size={18} className="text-rose-600" />
                ঠিকানা:
              </label>
              <textarea 
                required
                placeholder="উদাহরণ: গফরগাঁও"
                className={`${inputClasses} resize-none h-24`}
                value={formData.address}
                onChange={e => setFormData({...formData, address: e.target.value})}
              />
            </div>

            <div>
              <label className={labelClasses}>
                <ImageIcon size={18} className="text-sky-500" />
                সার্কুলারের ছবি আপলোড (যদি থাকে):
              </label>
              <div className="border-2 border-dashed border-slate-200 rounded-2xl p-8 text-center bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer">
                <input type="file" className="hidden" id="job-image" />
                <label htmlFor="job-image" className="cursor-pointer">
                  <ImageIcon size={48} className="mx-auto text-slate-300 mb-2" />
                  <p className="text-slate-500 font-medium">Choose File</p>
                  <p className="text-slate-400 text-xs mt-1">No file chosen</p>
                </label>
              </div>
            </div>

            <button 
              type="submit"
              className="w-full bg-[#FF5722] text-white py-4 rounded-2xl font-black text-xl shadow-lg shadow-orange-200 hover:bg-[#F4511E] transition-all active:scale-95 mt-4"
            >
              জমা দিন
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
};
