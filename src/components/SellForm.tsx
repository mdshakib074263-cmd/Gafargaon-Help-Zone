import React, { useState } from 'react';
import { Product } from '../types';
import { X, Upload, CheckCircle2 } from 'lucide-react';

interface SellFormProps {
  onClose: () => void;
  onSubmit: (product: Product) => void;
}

export const SellForm = ({ onClose, onSubmit }: SellFormProps) => {
  const [formData, setFormData] = useState({
    sellerName: '',
    sellerPhone: '',
    sellerWhatsapp: '',
    sellerAddress: '',
    productCategory: '',
    name: '',
    condition: 'Used' as 'New' | 'Used',
    price: '',
    description: '',
    image: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newProduct: Product = {
      id: Math.random().toString(36).substr(2, 9),
      category: 'buy_sell',
      productCategory: formData.productCategory,
      condition: formData.condition,
      name: formData.name,
      price: Number(formData.price),
      description: formData.description,
      image: formData.image || 'https://images.unsplash.com/photo-1558981403-c5f91ad9308b?auto=format&fit=crop&w=800&q=80',
      sellerName: formData.sellerName,
      sellerPhone: formData.sellerPhone,
      sellerWhatsapp: formData.sellerWhatsapp,
      sellerAddress: formData.sellerAddress,
      createdAt: new Date().toISOString(),
      verified: false
    };
    onSubmit(newProduct);
    setIsSubmitted(true);
    setTimeout(() => {
      onClose();
    }, 2000);
  };

  if (isSubmitted) {
    return (
      <div className="fixed inset-0 bg-white z-[100] flex flex-col items-center justify-center p-6 text-center">
        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
          <CheckCircle2 size={48} />
        </div>
        <h2 className="text-2xl font-black text-slate-800 mb-2">সফলভাবে জমা দেওয়া হয়েছে!</h2>
        <p className="text-slate-500 font-medium">আপনার পণ্যটি পর্যালোচনার পর প্রকাশ করা হবে।</p>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-white z-[100] overflow-y-auto">
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-black text-[#003366]">পণ্য বিক্রয়ের ফর্ম</h1>
          <button onClick={onClose} className="p-2 text-red-500 hover:bg-red-50 rounded-xl transition-colors">
            <X size={28} className="text-red-500" />
          </button>
        </div>

        <p className="text-slate-600 font-bold mb-8">আপনার পণ্য বিক্রয় করতে নিচের ফর্মটি পূরণ করুন</p>

        <form onSubmit={handleSubmit} className="space-y-10 pb-20">
          {/* Personal Info */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
            <h2 className="text-xl font-black text-[#003366] mb-4">ব্যক্তিগত তথ্য</h2>
            
            <div className="space-y-2">
              <label className="block text-sm font-black text-slate-700">আপনার নাম <span className="text-red-500">*</span></label>
              <input 
                required
                type="text"
                placeholder="আপনার পূর্ণ নাম"
                value={formData.sellerName}
                onChange={(e) => setFormData({...formData, sellerName: e.target.value})}
                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none font-medium"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-black text-slate-700">মোবাইল নাম্বার <span className="text-red-500">*</span></label>
              <input 
                required
                type="tel"
                placeholder="01XXXXXXXXX"
                value={formData.sellerPhone}
                onChange={(e) => setFormData({...formData, sellerPhone: e.target.value})}
                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none font-medium"
              />
              <p className="text-[10px] text-slate-400 font-bold mt-1">১১ ডিজিটের মোবাইল নাম্বার দিন (বাংলাদেশি ফরম্যাট)</p>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-black text-slate-700">হোয়াটসঅ্যাপ নাম্বার (ঐচ্ছিক)</label>
              <input 
                type="tel"
                placeholder="01XXXXXXXXX"
                value={formData.sellerWhatsapp}
                onChange={(e) => setFormData({...formData, sellerWhatsapp: e.target.value})}
                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none font-medium"
              />
              <p className="text-[10px] text-slate-400 font-bold mt-1">অর্ডার গ্রহণের জন্য আপনার হোয়াটসঅ্যাপ নাম্বার দিন</p>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-black text-slate-700">ঠিকানা <span className="text-red-500">*</span></label>
              <textarea 
                required
                placeholder="আপনার সম্পূর্ণ ঠিকানা"
                value={formData.sellerAddress}
                onChange={(e) => setFormData({...formData, sellerAddress: e.target.value})}
                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none font-medium h-32 resize-none"
              />
            </div>
          </div>

          {/* Product Info */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
            <h2 className="text-xl font-black text-[#003366] mb-4">পণ্যের বিবরণ</h2>

            <div className="space-y-2">
              <label className="block text-sm font-black text-slate-700">পণ্যের ক্যাটাগরি <span className="text-red-500">*</span></label>
              <select 
                required
                value={formData.productCategory}
                onChange={(e) => setFormData({...formData, productCategory: e.target.value})}
                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none font-medium"
              >
                <option value="">-- ক্যাটাগরি নির্বাচন করুন --</option>
                <option value="মোটরসাইকেল">মোটরসাইকেল</option>
                <option value="মোবাইল">মোবাইল</option>
                <option value="ইলেকট্রনিক্স">ইলেকট্রনিক্স</option>
                <option value="আসবাবপত্র">আসবাবপত্র</option>
                <option value="অন্যান্য">অন্যান্য</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-black text-slate-700">পণ্যের নাম <span className="text-red-500">*</span></label>
              <input 
                required
                type="text"
                placeholder="উদাহরণ: Samsung Galaxy S23"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none font-medium"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-black text-slate-700">পণ্যের অবস্থা <span className="text-red-500">*</span></label>
              <select 
                required
                value={formData.condition}
                onChange={(e) => setFormData({...formData, condition: e.target.value as 'New' | 'Used'})}
                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none font-medium"
              >
                <option value="">-- অবস্থা নির্বাচন করুন --</option>
                <option value="New">নতুন</option>
                <option value="Used">ব্যবহৃত</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-black text-slate-700">মূল্য (টাকায়) <span className="text-red-500">*</span></label>
              <input 
                required
                type="number"
                placeholder="উদাহরণ: 25000"
                value={formData.price}
                onChange={(e) => setFormData({...formData, price: e.target.value})}
                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none font-medium"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-black text-slate-700">বিস্তারিত বিবরণ <span className="text-red-500">*</span></label>
              <textarea 
                required
                placeholder="পণ্যের বিস্তারিত বিবরণ দিন"
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none font-medium h-40 resize-none"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-black text-slate-700">পণ্যের ছবি <span className="text-red-500">*</span></label>
              <div className="relative">
                <input 
                  type="file"
                  accept="image/*"
                  className="hidden"
                  id="product-image"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      // In a real app, we'd upload this. For now, we'll use a placeholder or local URL
                      setFormData({...formData, image: URL.createObjectURL(file)});
                    }
                  }}
                />
                <label 
                  htmlFor="product-image"
                  className="w-full p-8 border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center gap-3 cursor-pointer hover:bg-slate-50 transition-colors"
                >
                  <Upload className="text-slate-400" size={32} />
                  <span className="text-slate-500 font-bold">Choose File</span>
                </label>
              </div>
              <p className="text-[10px] text-slate-400 font-bold mt-2 uppercase tracking-wider">সর্বোচ্চ 2MB সাইজের ছবি (JPEG, PNG, WEBP)</p>
            </div>
          </div>

          <button 
            type="submit"
            className="w-full py-5 bg-[#0066cc] text-white rounded-xl font-black text-lg shadow-lg shadow-blue-100 hover:bg-blue-700 transition-all active:scale-[0.98]"
          >
            আপনার তথ্য জমা দিন
          </button>
        </form>
      </div>
    </div>
  );
};
