import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Plus, User, Phone, MapPin, Info, Image as ImageIcon } from 'lucide-react';
import { DirectoryItem } from '../types';

interface DirectoryFormProps {
  categoryName: string;
  onClose: () => void;
  onSubmit: (item: DirectoryItem) => void;
}

export const DirectoryForm = ({ categoryName, onClose, onSubmit }: DirectoryFormProps) => {
  const [formData, setFormData] = useState<Partial<DirectoryItem>>({
    name: '',
    phone: '',
    address: '',
    description: '',
    verified: false
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.phone) {
      const newItem: DirectoryItem = {
        ...formData,
        id: Date.now().toString(),
        verified: false
      } as DirectoryItem;
      onSubmit(newItem);
      onClose();
    }
  };

  const inputClasses = "w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-indigo-500/20 transition-all font-medium";
  const labelClasses = "text-xs font-black text-slate-400 uppercase tracking-widest ml-1 mb-1.5 block";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="relative w-full max-w-md bg-white rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
      >
        <div className="p-8 border-b border-slate-50 flex justify-between items-center bg-white sticky top-0 z-10">
          <h2 className="text-2xl font-black text-slate-800">তথ্য যোগ করুন</h2>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <X size={24} />
          </button>
        </div>

        <div className="overflow-y-auto p-8 space-y-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className={labelClasses}>নাম</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" 
                  required
                  placeholder="নাম লিখুন"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className={`${inputClasses} pl-12`}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className={labelClasses}>মোবাইল নম্বর</label>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" 
                  required
                  placeholder="017XX-XXXXXX"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className={`${inputClasses} pl-12`}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className={labelClasses}>ঠিকানা</label>
              <div className="relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" 
                  placeholder="ঠিকানা লিখুন"
                  value={formData.address}
                  onChange={(e) => setFormData({...formData, address: e.target.value})}
                  className={`${inputClasses} pl-12`}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className={labelClasses}>বিস্তারিত (ঐচ্ছিক)</label>
              <div className="relative">
                <Info className="absolute left-4 top-4 text-slate-400" size={18} />
                <textarea 
                  placeholder="বিস্তারিত তথ্য লিখুন..."
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  className={`${inputClasses} pl-12 resize-none h-32 pt-4`}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className={labelClasses}>ছবি আপলোড (যদি থাকে)</label>
              <div className="border-2 border-dashed border-slate-100 rounded-2xl p-6 text-center bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer">
                <ImageIcon size={32} className="mx-auto text-slate-300 mb-2" />
                <p className="text-slate-400 text-xs font-bold">Choose File</p>
              </div>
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
  );
};
