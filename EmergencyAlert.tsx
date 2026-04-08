import React from 'react';

interface EmergencyAlertProps {
  message: string;
  onClick?: () => void;
}

export const EmergencyAlert = ({ message, onClick }: EmergencyAlertProps) => {
  const parts = message.split('এখানে ক্লিক করুন');
  
  return (
    <div className="bg-white border-2 border-indigo-500 rounded-xl p-4 mb-6 shadow-sm">
      <h2 className="text-lg font-bold text-indigo-600 mb-2 text-center">জরুরি বার্তা</h2>
      <div className="flex items-start gap-2">
        <span className="text-slate-900">•</span>
        <p className="text-slate-800 font-bold text-sm leading-relaxed">
          {parts[0]}
          <button 
            onClick={onClick}
            className="text-red-600 hover:underline cursor-pointer font-bold inline-block mx-1"
          >
            এখানে ক্লিক করুন
          </button>
          {parts[1]}
        </p>
      </div>
    </div>
  );
};
