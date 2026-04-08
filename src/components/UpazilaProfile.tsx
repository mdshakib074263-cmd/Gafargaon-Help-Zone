import React from 'react';
import { 
  Map as MapIcon, 
  Users, 
  Home as HomeIcon, 
  Globe, 
  MapPin, 
  History, 
  LayoutDashboard, 
  Train, 
  Droplet, 
  Info 
} from 'lucide-react';
import { motion } from 'motion/react';
import { SiteSettings } from '../types';

interface UpazilaProfileProps {
  settings: SiteSettings;
}

export const UpazilaProfile = ({ settings }: UpazilaProfileProps) => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Hero Section */}
      <div className="relative h-80 rounded-[3rem] overflow-hidden shadow-2xl group">
        <img 
          src={settings.introImage} 
          alt="Gafargaon" 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <span className="bg-indigo-600 text-white px-4 py-1 rounded-full text-sm font-bold mb-3 inline-block">ময়মনসিংহ জেলা</span>
            <h2 className="text-4xl font-black text-white mb-2">গফরগাঁও উপজেলা</h2>
            <p className="text-slate-200 text-lg max-w-lg line-clamp-2">ঐতিহ্য, সংস্কৃতি ও সমৃদ্ধির এক অনন্য জনপদ।</p>
          </motion.div>
        </div>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'আয়তন', value: '৪০১.১৬', unit: 'বর্গ কিমি', icon: MapIcon, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'জনসংখ্যা', value: '৪,৩০,০০০+', unit: 'জন', icon: Users, color: 'text-indigo-600', bg: 'bg-indigo-50' },
          { label: 'ইউনিয়ন', value: '১৫', unit: 'টি', icon: HomeIcon, color: 'text-emerald-600', bg: 'bg-emerald-50' },
          { label: 'পৌরসভা', value: '০১', unit: 'টি', icon: Globe, color: 'text-amber-600', bg: 'bg-amber-50' },
        ].map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 * i }}
            className={`${stat.bg} p-6 rounded-[2rem] border border-white shadow-sm flex flex-col items-center text-center`}
          >
            <div className={`${stat.color} mb-3`}>
              <stat.icon size={24} />
            </div>
            <div className="text-2xl font-black text-slate-800">{stat.value}</div>
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">{stat.label} ({stat.unit})</div>
          </motion.div>
        ))}
      </div>

      {/* Map Section */}
      <div className="bg-white rounded-[3rem] border border-slate-100 shadow-xl overflow-hidden">
        <div className="p-8 border-b border-slate-50 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-200">
              <MapPin size={24} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-800">ভৌগোলিক অবস্থান</h3>
              <p className="text-slate-500 text-sm">গফরগাঁও উপজেলার ম্যাপ ও অবস্থান</p>
            </div>
          </div>
        </div>
        <div className="aspect-[16/10] w-full bg-slate-100">
          <iframe 
            src={settings.mapUrl} 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen 
            loading="lazy"
            title="Gafargaon Map"
            className="grayscale hover:grayscale-0 transition-all duration-500"
          ></iframe>
        </div>
      </div>

      {/* Detailed Info Sections */}
      <div className="grid gap-6">
        {[
          { 
            title: 'ইতিহাস ও ঐতিহ্য', 
            icon: History, 
            content: 'গফরগাঁওয়ের ইতিহাস অত্যন্ত প্রাচীন। ব্রিটিশ বিরোধী আন্দোলন থেকে শুরু করে মহান মুক্তিযুদ্ধ পর্যন্ত এই অঞ্চলের মানুষের গৌরবোজ্জ্বল ভূমিকা রয়েছে। গফরগাঁওয়ের বেগুন (গোল বেগুন) সারা দেশে বিখ্যাত। এখানকার মানুষ অত্যন্ত অতিথিপরায়ণ এবং সংস্কৃতিমনা।',
            color: 'bg-purple-50',
            iconColor: 'text-purple-600'
          },
          { 
            title: 'প্রশাসনিক কাঠামো', 
            icon: LayoutDashboard, 
            content: 'গফরগাঁও উপজেলায় ১টি পৌরসভা ও ১৫টি ইউনিয়ন রয়েছে। গফরগাঁও থানা এবং পাগলা থানা - এই দুটি থানার মাধ্যমে পুরো উপজেলার আইনশৃঙ্খলা পরিস্থিতি নিয়ন্ত্রণ করা হয়। উপজেলা প্রশাসন ও পরিষদ গফরগাঁও সদরে অবস্থিত।',
            color: 'bg-blue-50',
            iconColor: 'text-blue-600'
          },
          { 
            title: 'যোগাযোগ ব্যবস্থা', 
            icon: Train, 
            content: 'গফরগাঁও রেলওয়ে স্টেশনটি এই অঞ্চলের অন্যতম প্রধান যোগাযোগ কেন্দ্র। ঢাকা থেকে ময়মনসিংহগামী প্রায় সব ট্রেনই এখানে যাত্রা বিরতি দেয়। সড়ক পথেও গফরগাঁওয়ের সাথে ঢাকা ও ময়মনসিংহের ভালো যোগাযোগ রয়েছে।',
            color: 'bg-orange-50',
            iconColor: 'text-orange-600'
          },
          { 
            title: 'অর্থনীতি ও কৃষি', 
            icon: Droplet, 
            content: 'ব্রহ্মপুত্র নদের তীরে অবস্থিত হওয়ায় এখানকার মাটি অত্যন্ত উর্বর। প্রধান ফসলের মধ্যে রয়েছে ধান, পাট এবং বিখ্যাত গফরগাঁওয়ের বেগুন। বর্তমানে ব্যবসা-বাণিজ্যেও এই উপজেলা অনেক সমৃদ্ধি লাভ করেছে।',
            color: 'bg-emerald-50',
            iconColor: 'text-emerald-600'
          }
        ].map((section, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className={`${section.color} p-8 rounded-[2.5rem] border border-white shadow-sm flex gap-6`}
          >
            <div className={`w-14 h-14 shrink-0 rounded-2xl bg-white flex items-center justify-center ${section.iconColor} shadow-sm`}>
              <section.icon size={28} />
            </div>
            <div>
              <h4 className="text-xl font-bold text-slate-800 mb-2">{section.title}</h4>
              <p className="text-slate-600 leading-relaxed">{section.content}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Footer Note */}
      <div className="bg-slate-900 p-10 rounded-[3rem] text-center text-white">
        <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <Info size={32} className="text-indigo-400" />
        </div>
        <h3 className="text-2xl font-bold mb-4">গফরগাঁও হেল্প জোন</h3>
        <p className="text-slate-400 max-w-md mx-auto leading-relaxed">
          আমাদের লক্ষ্য গফরগাঁও উপজেলার সকল তথ্য এক জায়গায় পৌঁছে দেওয়া। যেকোনো তথ্যের জন্য আমাদের সাথে থাকুন।
        </p>
      </div>
    </div>
  );
};
