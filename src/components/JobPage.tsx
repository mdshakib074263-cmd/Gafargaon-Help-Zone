import React from 'react';
import { motion } from 'motion/react';
import { Megaphone, Briefcase, User, Phone, MapPin, Calendar, GraduationCap, DollarSign, Users, Info, Tag } from 'lucide-react';
import { Job } from '../types';

interface JobPageProps {
  jobs: Job[];
  onPostClick: () => void;
}

export const JobPage = ({ jobs, onPostClick }: JobPageProps) => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-black text-indigo-900 drop-shadow-sm">
          চাকরির খবর-নিয়োগ বিজ্ঞপ্তি
        </h2>
      </div>

      {/* Announcement Box */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-3xl border-2 border-orange-400 p-6 text-center shadow-lg relative overflow-hidden"
      >
        <div className="relative z-10">
          <div className="flex justify-center mb-4">
            <div className="bg-orange-100 p-3 rounded-2xl">
              <Megaphone className="text-orange-600 w-8 h-8" />
            </div>
          </div>
          <h3 className="text-xl font-bold text-indigo-900 mb-6 leading-relaxed">
            আপনার প্রতিষ্ঠানের নিয়োগ বিজ্ঞপ্তি প্রকাশ করতে
          </h3>
          <button 
            onClick={onPostClick}
            className="bg-[#006699] text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-3 mx-auto hover:bg-[#005580] transition-all shadow-md active:scale-95"
          >
            <span className="text-xl">👉</span>
            এখানে ক্লিক করুন
          </button>
        </div>
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-24 h-24 bg-orange-50 rounded-full -mr-12 -mt-12 opacity-50" />
        <div className="absolute bottom-0 left-0 w-16 h-16 bg-orange-50 rounded-full -ml-8 -mb-8 opacity-50" />
      </motion.div>

      {/* Job List */}
      <div className="space-y-8">
        {jobs.map((job) => (
          <motion.div
            key={job.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-[2rem] border border-slate-200 shadow-xl overflow-hidden"
          >
            {/* Job Header */}
            <div className="p-6 text-center bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
              <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center mx-auto mb-3">
                <Briefcase className="text-white w-8 h-8" />
              </div>
              <h4 className="text-xl font-black leading-tight">
                {job.organizationName}
              </h4>
              <p className="text-blue-100 text-sm font-bold mt-1">নিয়োগ বিজ্ঞপ্তি</p>
            </div>

            {/* Job Content */}
            <div className="p-4 sm:p-6">
              <div className="overflow-hidden rounded-2xl border border-slate-100 shadow-inner bg-slate-50/30">
                <table className="w-full text-left border-collapse">
                  <tbody>
                    <tr className="border-b border-slate-100">
                      <td className="p-3 bg-slate-50/80 w-1/3 font-black text-slate-600 text-xs uppercase tracking-wider flex items-center gap-2">
                        <Tag size={14} className="text-blue-500" />
                        পদের নাম
                      </td>
                      <td className="p-3 text-slate-800 font-black text-sm">{job.positionName}</td>
                    </tr>
                    <tr className="border-b border-slate-100">
                      <td className="p-3 bg-slate-50/80 font-black text-slate-600 text-xs uppercase tracking-wider flex items-center gap-2">
                        <Users size={14} className="text-blue-500" />
                        পদসংখ্যা
                      </td>
                      <td className="p-3 text-slate-800 font-bold text-sm">{job.vacancyCount}</td>
                    </tr>
                    <tr className="border-b border-slate-100">
                      <td className="p-3 bg-slate-50/80 font-black text-slate-600 text-xs uppercase tracking-wider flex items-center gap-2">
                        <GraduationCap size={14} className="text-blue-500" />
                        যোগ্যতা
                      </td>
                      <td className="p-3 text-slate-800 font-bold text-sm">{job.educationalQualification}</td>
                    </tr>
                    <tr className="border-b border-slate-100">
                      <td className="p-3 bg-slate-50/80 font-black text-slate-600 text-xs uppercase tracking-wider flex items-center gap-2">
                        <DollarSign size={14} className="text-blue-500" />
                        বেতন
                      </td>
                      <td className="p-3 text-emerald-600 font-black text-sm">{job.salary}</td>
                    </tr>
                    <tr className="border-b border-slate-100">
                      <td className="p-3 bg-slate-50/80 font-black text-slate-600 text-xs uppercase tracking-wider flex items-center gap-2">
                        <Calendar size={14} className="text-blue-500" />
                        শেষ তারিখ
                      </td>
                      <td className="p-3 text-rose-600 font-black text-sm">{job.deadline}</td>
                    </tr>
                    <tr className="border-b border-slate-100">
                      <td className="p-3 bg-slate-50/80 font-black text-slate-600 text-xs uppercase tracking-wider flex items-center gap-2">
                        <Phone size={14} className="text-blue-500" />
                        মোবাইল
                      </td>
                      <td className="p-3">
                        <a href={`tel:${job.phone}`} className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-700 rounded-lg font-black text-sm hover:bg-blue-100 transition-colors">
                          <Phone size={12} /> {job.phone}
                        </a>
                      </td>
                    </tr>
                    <tr className="border-b border-slate-100">
                      <td className="p-3 bg-slate-50/80 font-black text-slate-600 text-xs uppercase tracking-wider flex items-center gap-2">
                        <MapPin size={14} className="text-blue-500" />
                        ঠিকানা
                      </td>
                      <td className="p-3 text-slate-800 font-bold text-sm">{job.address}</td>
                    </tr>
                    <tr>
                      <td className="p-3 bg-slate-50/80 font-black text-slate-600 text-xs uppercase tracking-wider flex items-center gap-2">
                        <Info size={14} className="text-blue-500" />
                        বিস্তারিত
                      </td>
                      <td className="p-3 text-slate-600 font-bold text-[11px] leading-relaxed">
                        {job.experienceDetails}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
