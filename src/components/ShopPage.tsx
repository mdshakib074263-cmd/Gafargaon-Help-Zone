import React, { useState } from 'react';
import { Product } from '../types';
import { Phone, MapPin, User, Tag, Info, ShoppingCart, MessageCircle } from 'lucide-react';
import { ProductDetails } from './ProductDetails';

interface ShopPageProps {
  products: Product[];
  onSellClick: () => void;
}

export const ShopPage = ({ products, onSellClick }: ShopPageProps) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const categories = ['সব ক্যাটাগরি', 'মোটরসাইকেল', 'মোবাইল', 'ইলেকট্রনিক্স', 'আসবাবপত্র', 'অন্যান্য'];
  
  const filteredProducts = selectedCategory === 'all' || selectedCategory === 'সব ক্যাটাগরি'
    ? products 
    : products.filter(p => p.productCategory === selectedCategory);

  if (selectedProduct) {
    return (
      <ProductDetails 
        product={selectedProduct} 
        allProducts={products}
        onBack={() => setSelectedProduct(null)}
        onProductClick={(p) => setSelectedProduct(p)}
      />
    );
  }

  return (
    <div className="space-y-4">
      {/* Announcement Box */}
      <div className="bg-white p-4 rounded-xl border-2 border-[#006666] shadow-sm text-center">
        <h2 className="text-xl font-bold text-[#0066cc] mb-1">বিক্রয় বার্তা</h2>
        <p className="text-sm font-bold text-slate-800">
          • নতুন অথবা পুরাতন আপনার যেকোনো জিনিসপত্র বিক্রি করতে{' '}
          <button 
            onClick={onSellClick}
            className="text-red-600 hover:underline"
          >
            এখানে ক্লিক করুন
          </button>
        </p>
      </div>

      {/* Category Filter */}
      <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
        <h3 className="text-sm font-bold text-[#0066cc] whitespace-nowrap">ক্যাটাগরি:</h3>
        <select 
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="flex-1 p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none text-slate-700 text-sm font-medium"
        >
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {/* Product List */}
      <div className="grid grid-cols-2 gap-3">
        {filteredProducts.map(product => (
          <div 
            key={product.id} 
            onClick={() => setSelectedProduct(product)}
            className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col cursor-pointer active:scale-95 transition-transform"
          >
            {/* Product Image */}
            <div className="aspect-square w-full overflow-hidden bg-slate-100">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Product Details Section */}
            <div className="p-2 relative flex-1 flex flex-col">
              <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-[#ef4444] text-white px-2 py-0.5 rounded-full text-[8px] font-bold shadow-sm">
                বিস্তারিত
              </div>

              <div className="mt-1 flex flex-wrap justify-center gap-1 mb-1">
                <span className="bg-[#3498db] text-white px-1.5 py-0.5 rounded-full text-[8px] font-bold">
                  {product.productCategory}
                </span>
                <span className="bg-[#f39c12] text-white px-1.5 py-0.5 rounded-full text-[8px] font-bold">
                  {product.condition === 'Used' ? 'ব্যবহৃত' : 'নতুন'}
                </span>
              </div>

              <div className="text-center space-y-0.5 flex-1">
                <h3 className="text-[11px] font-black text-slate-800 leading-tight line-clamp-2">
                  {product.name}
                </h3>
                <p className="text-sm font-black text-[#27ae60]">
                  ৳ {product.price.toLocaleString()}
                </p>
                <div className="w-full border-t border-dashed border-slate-200 my-1"></div>
                
                <div className="flex items-center justify-center gap-2 mt-1">
                  <div className="bg-red-50 text-red-600 p-1 rounded-md">
                    <ShoppingCart size={12} />
                  </div>
                  <div className="bg-green-50 text-green-600 p-1 rounded-md">
                    <MessageCircle size={12} />
                  </div>
                  <div className="bg-blue-50 text-blue-600 p-1 rounded-md">
                    <Phone size={12} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}

        {filteredProducts.length === 0 && (
          <div className="col-span-full text-center py-10 text-slate-400 italic bg-white rounded-2xl border border-slate-100">
            এই ক্যাটাগরিতে কোনো পণ্য পাওয়া যায়নি।
          </div>
        )}
      </div>
    </div>
  );
};
