import React from 'react';
import { 
  BadgeCheck, 
  MapPin, 
  Phone,
  Mail
} from 'lucide-react';
import { DirectoryItem } from '../types';

export const DoctorCard: React.FC<{ item: DirectoryItem }> = ({ item }) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden mb-6 flex flex-col sm:flex-row items-center p-4 gap-4">
      <div className="w-24 h-24 sm:w-32 sm:h-32 flex-shrink-0 rounded-full overflow-hidden border-2 border-slate-100">
        <img 
          src={item.image || 'https://cdn-icons-png.flaticon.com/512/3774/3774299.png'} 
          alt={item.name} 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>
      
      <div className="flex-grow text-center sm:text-left">
        <div className="flex items-center justify-center sm:justify-start gap-2 mb-1">
          <h3 className="text-xl font-bold text-slate-800">{item.name}</h3>
          {item.verified && <BadgeCheck size={20} className="text-[#0ea5e9]" fill="currentColor" stroke="white" strokeWidth={1.5} />}
        </div>
        <p className="text-indigo-600 font-medium mb-1">{item.description}</p>
        <p className="text-slate-500 text-sm mb-3">{item.phone}</p>
        
        <a 
          href={`tel:${item.phone}`}
          className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-all"
        >
          <Phone size={16} />
          কল করুন
        </a>
      </div>
    </div>
  );
};

export const RestaurantCard: React.FC<{ item: DirectoryItem }> = ({ item }) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden mb-6">
      <div className="h-48 overflow-hidden">
        <img 
          src={item.image || 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80'} 
          alt={item.name} 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>
      
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-slate-800">{item.name}</h3>
          <a href={`tel:${item.phone}`} className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors">
            <Phone size={20} />
          </a>
        </div>
        <div className="flex items-center gap-1.5 text-slate-400 text-xs mb-4">
          <MapPin size={14} />
          <span>{item.address}</span>
        </div>
        <div className="flex justify-between items-center pt-3 border-t border-slate-50">
          <p className="font-bold text-slate-700">{item.phone}</p>
          <button className="text-indigo-600 text-sm font-bold hover:underline">মেনু দেখুন</button>
        </div>
      </div>
    </div>
  );
};

export const PoliceCard: React.FC<{ item: DirectoryItem }> = ({ item }) => {
  const getIcon = () => {
    const name = item.name.toLowerCase();
    if (name.includes('হাইওয়ে')) {
      return 'https://cdn-icons-png.flaticon.com/512/2555/2555013.png'; // Police car
    }
    if (name.includes('তদন্ত')) {
      return 'https://cdn-icons-png.flaticon.com/512/954/954591.png'; // Magnifying glass
    }
    if (name.includes('ডিউটি')) {
      return 'https://cdn-icons-png.flaticon.com/512/3059/3059590.png'; // Phone/Duty
    }
    return 'https://cdn-icons-png.flaticon.com/512/2563/2563350.png'; // Police officer
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-4 mb-4 flex items-center gap-4 hover:shadow-md transition-shadow">
      <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center flex-shrink-0 border border-slate-100">
        <img 
          src={item.image || getIcon()} 
          alt="" 
          className="w-10 h-10 object-contain"
          referrerPolicy="no-referrer"
        />
      </div>
      
      <div className="flex-grow">
        <h3 className="text-lg font-bold text-indigo-900 leading-tight">{item.name}</h3>
        <p className="text-slate-400 text-xs mt-1 font-bold">
          {item.description || item.address} {item.phone ? `• ${item.phone}` : ''}
        </p>
      </div>
      
      {item.phone && (
        <a 
          href={`tel:${item.phone}`}
          className="w-11 h-11 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 transition-all active:scale-90"
        >
          <Phone size={20} />
        </a>
      )}
    </div>
  );
};

export const AdminCard: React.FC<{ item: DirectoryItem }> = ({ item }) => {
  return (
    <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 mb-6 flex flex-col sm:flex-row items-center gap-6 hover:shadow-md transition-shadow">
      <div className="w-32 h-32 bg-yellow-100 rounded-full flex items-center justify-center flex-shrink-0 border-4 border-white shadow-sm overflow-hidden">
        <img 
          src={item.image || 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png'} 
          alt={item.name} 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>
      
      <div className="flex-grow text-center sm:text-left">
        <h3 className="text-2xl font-bold text-indigo-900 mb-2">{item.name}</h3>
        
        <div className="space-y-2">
          {item.phone && (
            <div className="flex items-center justify-center sm:justify-start gap-2 text-slate-600 font-medium">
              <Phone size={16} className="text-indigo-500" />
              <span>{item.phone}</span>
            </div>
          )}
          
          {item.email && (
            <div className="flex items-center justify-center sm:justify-start gap-2 text-slate-500 text-sm">
              <Mail size={16} className="text-indigo-400" />
              <span className="break-all">{item.email}</span>
            </div>
          )}
        </div>

        <div className="mt-4 flex flex-wrap justify-center sm:justify-start gap-2">
          {item.phone && (
            <a 
              href={`tel:${item.phone}`}
              className="px-4 py-2 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-all text-sm flex items-center gap-2"
            >
              <Phone size={14} />
              কল করুন
            </a>
          )}
          {item.email && (
            <a 
              href={`mailto:${item.email}`}
              className="px-4 py-2 bg-slate-100 text-slate-700 font-bold rounded-xl hover:bg-slate-200 transition-all text-sm flex items-center gap-2"
            >
              <Mail size={14} />
              ইমেইল
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export const KaziCard: React.FC<{ item: DirectoryItem }> = ({ item }) => {
  return (
    <div className="bg-white rounded-[1.5rem] border border-slate-100 shadow-sm p-4 mb-4 flex items-center gap-4 hover:shadow-md transition-shadow">
      <div className="w-20 h-20 bg-slate-50 rounded-2xl flex items-center justify-center flex-shrink-0 border border-slate-100 overflow-hidden">
        <img 
          src={item.image || 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png'} 
          alt="" 
          className="w-12 h-12 object-contain opacity-70"
          referrerPolicy="no-referrer"
        />
      </div>
      
      <div className="flex-grow">
        <div className="flex items-center gap-1.5 mb-1">
          <h3 className="text-[1.1rem] font-black text-slate-800 leading-tight">{item.name}</h3>
          {item.verified && (
            <BadgeCheck size={18} className="text-[#0ea5e9] flex-shrink-0" fill="currentColor" stroke="white" strokeWidth={1.5} />
          )}
        </div>
        <p className="text-slate-400 text-[11px] font-bold leading-tight mb-1">{item.address || item.description}</p>
        <p className="text-slate-700 text-base font-black tracking-tight">{item.phone}</p>
      </div>
      
      {item.phone && (
        <a 
          href={`tel:${item.phone}`}
          className="w-14 h-14 bg-[#00a884] rounded-full flex items-center justify-center text-white shadow-lg shadow-emerald-100 hover:bg-[#008f70] transition-all active:scale-90 flex-shrink-0"
        >
          <Phone size={24} fill="currentColor" />
        </a>
      )}
    </div>
  );
};

export const DirectoryCard: React.FC<{ item: DirectoryItem }> = ({ item }) => {
  if (item.category === 'doctor') return <DoctorCard item={item} />;
  if (item.category === 'restaurant') return <RestaurantCard item={item} />;
  if (item.category === 'police') return <PoliceCard item={item} />;
  if (item.category === 'admin') return <AdminCard item={item} />;
  if (item.category === 'kazi_office' || item.category === 'kazi_office_marriage') return <KaziCard item={item} />;

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden mb-6">
      {item.image && (
        <div className="h-48 overflow-hidden">
          <img 
            src={item.image} 
            alt={item.name} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      )}
      
      <div className="p-6 text-center">
        {!item.image && item.verified && (
          <div className="flex justify-center mb-2">
            <BadgeCheck size={24} className="text-[#0ea5e9]" fill="currentColor" stroke="white" strokeWidth={1.5} />
          </div>
        )}
        <h3 className="text-xl font-bold text-slate-800 mb-2">{item.name}</h3>
        
        {item.description && (
          <p className="text-slate-500 text-sm mb-4 whitespace-pre-wrap">
            {item.description}
          </p>
        )}

        {item.address && (
          <div className="flex items-center justify-center gap-1.5 text-slate-400 text-xs mb-4">
            <MapPin size={14} />
            <span>{item.address}</span>
          </div>
        )}

        {item.phone && (
          <div className="flex flex-col gap-3">
            <p className="text-lg font-bold text-slate-700">{item.phone}</p>
            <a 
              href={`tel:${item.phone}`}
              className="w-full py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-all flex items-center justify-center gap-2"
            >
              <Phone size={18} />
              কল করুন
            </a>
          </div>
        )}

        {item.longDescription && !item.phone && (
          <div className="mt-2 text-left bg-slate-50 p-3 rounded-xl text-slate-600 text-sm">
            {item.longDescription}
          </div>
        )}
      </div>
    </div>
  );
};
