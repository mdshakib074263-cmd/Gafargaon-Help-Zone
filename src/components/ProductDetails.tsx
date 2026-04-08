import React from 'react';
import { Product } from '../types';
import { Phone, MessageCircle, ShoppingCart, ArrowLeft, MapPin, User, Tag, Clock } from 'lucide-react';
import { motion } from 'motion/react';

interface ProductDetailsProps {
  product: Product;
  allProducts: Product[];
  onBack: () => void;
  onProductClick: (product: Product) => void;
}

export const ProductDetails = ({ product, allProducts, onBack, onProductClick }: ProductDetailsProps) => {
  const relatedProducts = allProducts
    .filter(p => p.id !== product.id && p.productCategory === product.productCategory)
    .slice(0, 4);

  const handleCall = () => {
    window.location.href = `tel:${product.sellerPhone}`;
  };

  const formatWhatsAppNumber = (num: string) => {
    const cleanNum = num.replace(/\D/g, '');
    if (cleanNum.startsWith('0') && cleanNum.length === 11) {
      return '88' + cleanNum;
    }
    return cleanNum;
  };

  const handleWhatsApp = () => {
    const whatsappNumber = formatWhatsAppNumber(product.sellerWhatsapp || product.sellerPhone);
    const message = encodeURIComponent(`আসসালামু আলাইকুম, আমি আপনার এই পণ্যটি কিনতে আগ্রহী: ${product.name}\nমূল্য: ৳ ${product.price}\nলিঙ্ক: ${window.location.href}`);
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank');
  };

  const handleOrderNow = () => {
    const whatsappNumber = formatWhatsAppNumber(product.sellerWhatsapp || product.sellerPhone);
    const message = encodeURIComponent(`আসসালামু আলাইকুম, আমি এই পণ্যটি অর্ডার করতে চাই:\nপণ্য: ${product.name}\nমূল্য: ৳ ${product.price}`);
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank');
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-slate-50 min-h-screen pb-20"
    >
      {/* Header */}
      <div className="bg-white sticky top-0 z-10 border-b border-slate-100 px-4 py-3 flex items-center gap-4">
        <button onClick={onBack} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
          <ArrowLeft size={24} className="text-slate-700" />
        </button>
        <h1 className="text-lg font-black text-slate-800 truncate">পণ্যের বিস্তারিত</h1>
      </div>

      <div className="max-w-2xl mx-auto">
        {/* Product Image */}
        <div className="bg-white aspect-square w-full overflow-hidden">
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-contain"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Product Info */}
        <div className="bg-white p-5 space-y-4 shadow-sm">
          <div className="flex flex-wrap gap-2">
            <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider">
              {product.productCategory}
            </span>
            <span className="bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider">
              {product.condition === 'Used' ? 'ব্যবহৃত' : 'নতুন'}
            </span>
          </div>

          <h2 className="text-2xl font-black text-slate-800 leading-tight">
            {product.name}
          </h2>

          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-[#27ae60]">৳ {product.price.toLocaleString()}</span>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 gap-3 pt-4">
            <button 
              onClick={handleOrderNow}
              className="w-full py-4 bg-[#ff4757] text-white rounded-2xl font-black text-lg shadow-lg shadow-red-100 flex items-center justify-center gap-3 hover:bg-[#ff6b81] transition-all active:scale-[0.98]"
            >
              <ShoppingCart size={24} />
              অর্ডার করুন
            </button>
            
            <div className="grid grid-cols-2 gap-3">
              <button 
                onClick={handleCall}
                className="py-4 bg-[#2f3542] text-white rounded-2xl font-black flex items-center justify-center gap-2 hover:bg-[#57606f] transition-all active:scale-[0.98]"
              >
                <Phone size={20} />
                কল করুন
              </button>
              <button 
                onClick={handleWhatsApp}
                className="py-4 bg-[#2ecc71] text-white rounded-2xl font-black flex items-center justify-center gap-2 hover:bg-[#27ae60] transition-all active:scale-[0.98]"
              >
                <MessageCircle size={20} />
                হোয়াটসঅ্যাপ
              </button>
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="mt-4 bg-white p-5 shadow-sm">
          <h3 className="text-lg font-black text-slate-800 mb-3 border-b border-slate-100 pb-2 flex items-center gap-2">
            <Tag size={20} className="text-indigo-500" />
            পণ্যের বিবরণ
          </h3>
          <p className="text-slate-600 leading-relaxed whitespace-pre-wrap font-medium">
            {product.description}
          </p>
        </div>

        {/* Seller Info */}
        <div className="mt-4 bg-white p-5 shadow-sm">
          <h3 className="text-lg font-black text-slate-800 mb-4 border-b border-slate-100 pb-2 flex items-center gap-2">
            <User size={20} className="text-indigo-500" />
            বিক্রেতার তথ্য
          </h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-500">
                <User size={20} />
              </div>
              <div>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">নাম</p>
                <p className="font-black text-slate-700">{product.sellerName}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-500">
                <MapPin size={20} />
              </div>
              <div>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">ঠিকানা</p>
                <p className="font-black text-slate-700">{product.sellerAddress}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-500">
                <Clock size={20} />
              </div>
              <div>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">পোস্ট করা হয়েছে</p>
                <p className="font-black text-slate-700">{new Date(product.createdAt).toLocaleDateString('bn-BD')}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-4 p-5">
            <h3 className="text-lg font-black text-slate-800 mb-4 flex items-center gap-2">
              <ShoppingCart size={20} className="text-indigo-500" />
              সম্পর্কিত পণ্য
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {relatedProducts.map(p => (
                <div 
                  key={p.id} 
                  onClick={() => onProductClick(p)}
                  className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col cursor-pointer active:scale-95 transition-transform"
                >
                  <div className="aspect-square w-full overflow-hidden bg-slate-100">
                    <img 
                      src={p.image} 
                      alt={p.name} 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="p-2 text-center">
                    <h4 className="text-[10px] font-black text-slate-800 line-clamp-1">{p.name}</h4>
                    <p className="text-xs font-black text-[#27ae60]">৳ {p.price}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};
