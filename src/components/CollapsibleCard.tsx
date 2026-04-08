import React, { useState } from 'react';
import { 
  ChevronDown,
  Phone
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { DirectoryItem } from '../types';
import { cn } from '../lib/utils';

export const CollapsibleCard: React.FC<{ item: DirectoryItem }> = ({ item }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="mb-4">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "w-full text-left p-5 rounded-xl shadow-md transition-all flex justify-between items-center",
          isOpen ? "bg-[#6366f1] text-white rounded-b-none" : "bg-[#6366f1] text-white hover:bg-[#4f46e5]"
        )}
      >
        <span className="font-bold text-lg">{item.name}</span>
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }}>
          <ChevronDown size={24} />
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="bg-[#f8fafc] p-6 rounded-b-xl border-x border-b border-slate-200 shadow-inner">
              {item.image && (
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-48 object-cover rounded-xl mb-6 shadow-sm"
                  referrerPolicy="no-referrer"
                />
              )}
              
              {item.longDescription && (
                <div className="mb-6 text-slate-700 leading-relaxed whitespace-pre-wrap text-[15px]">
                  {item.longDescription}
                </div>
              )}
              
              {item.tableData && item.tableData.length > 0 && (
                <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200">
                      <tr>
                        <th className="px-4 py-3">ক্রমিক</th>
                        <th className="px-4 py-3">নাম</th>
                        <th className="px-4 py-3">পদবি</th>
                        <th className="px-4 py-3">মোবাইল</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {item.tableData.map((row, idx) => (
                        <tr key={idx} className="hover:bg-slate-50 transition-colors">
                          <td className="px-4 py-3 text-slate-500">{idx + 1}</td>
                          <td className="px-4 py-3 font-bold text-slate-800">{row.name}</td>
                          <td className="px-4 py-3 text-slate-600">{row.designation}</td>
                          <td className="px-4 py-3">
                            <a href={`tel:${row.phone}`} className="text-indigo-600 font-bold hover:underline">
                              {row.phone}
                            </a>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
