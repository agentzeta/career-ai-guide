
import React from 'react';

interface ResumeTemplateVisualProps {
  templateId: string;
  className?: string;
}

const ResumeTemplateVisual: React.FC<ResumeTemplateVisualProps> = ({ templateId, className = "" }) => {
  const getTemplateVisual = (id: string) => {
    switch (id) {
      case 'modern-minimal':
        return (
          <div className={`bg-white p-6 border-l-4 border-blue-500 h-full ${className}`}>
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                  <div className="w-8 h-8 bg-blue-500 rounded-full"></div>
                </div>
                <div className="space-y-2">
                  <div className="h-5 bg-gray-800 rounded w-32"></div>
                  <div className="h-4 bg-gray-500 rounded w-40"></div>
                  <div className="h-3 bg-blue-500 rounded w-36"></div>
                </div>
              </div>
              <div className="border-t border-gray-200 pt-4 space-y-3">
                <div className="h-4 bg-blue-600 rounded w-28 font-semibold"></div>
                <div className="space-y-2">
                  <div className="h-3 bg-gray-400 rounded w-full"></div>
                  <div className="h-3 bg-gray-400 rounded w-5/6"></div>
                  <div className="h-3 bg-gray-400 rounded w-4/5"></div>
                </div>
              </div>
              <div className="space-y-3">
                <div className="h-4 bg-blue-600 rounded w-32"></div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <div className="h-3 bg-gray-600 rounded w-20"></div>
                    <div className="h-2 bg-gray-300 rounded w-16"></div>
                  </div>
                  <div className="space-y-1">
                    <div className="h-3 bg-gray-600 rounded w-24"></div>
                    <div className="h-2 bg-gray-300 rounded w-20"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      
      case 'executive-classic':
        return (
          <div className={`bg-white p-6 border-t-4 border-gray-700 h-full ${className}`}>
            <div className="space-y-4">
              <div className="text-center space-y-3 border-b border-gray-300 pb-4">
                <div className="h-6 bg-gray-800 rounded w-36 mx-auto"></div>
                <div className="h-4 bg-gray-500 rounded w-44 mx-auto"></div>
                <div className="h-3 bg-gray-400 rounded w-40 mx-auto"></div>
              </div>
              <div className="space-y-3">
                <div className="h-4 bg-gray-700 rounded w-32 uppercase tracking-wide"></div>
                <div className="space-y-2 pl-4">
                  <div className="h-3 bg-gray-400 rounded w-full"></div>
                  <div className="h-3 bg-gray-400 rounded w-11/12"></div>
                  <div className="h-3 bg-gray-400 rounded w-5/6"></div>
                </div>
              </div>
              <div className="space-y-3">
                <div className="h-4 bg-gray-700 rounded w-28 uppercase tracking-wide"></div>
                <div className="space-y-2 pl-4">
                  <div className="flex justify-between">
                    <div className="h-3 bg-gray-600 rounded w-24"></div>
                    <div className="h-3 bg-gray-400 rounded w-16"></div>
                  </div>
                  <div className="h-2 bg-gray-300 rounded w-3/4"></div>
                </div>
              </div>
            </div>
          </div>
        );
      
      case 'creative-bold':
        return (
          <div className={`bg-gradient-to-br from-purple-50 to-pink-50 p-6 h-full ${className}`}>
            <div className="space-y-4">
              <div className="flex items-start space-x-4">
                <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center">
                  <div className="w-8 h-8 bg-white rounded-full"></div>
                </div>
                <div className="space-y-2 flex-1">
                  <div className="h-5 bg-purple-700 rounded w-32"></div>
                  <div className="h-4 bg-pink-500 rounded w-40"></div>
                  <div className="flex space-x-2">
                    <div className="h-3 bg-purple-400 rounded w-16"></div>
                    <div className="h-3 bg-pink-400 rounded w-20"></div>
                  </div>
                </div>
              </div>
              <div className="bg-white/50 rounded-lg p-4 space-y-3">
                <div className="h-4 bg-purple-600 rounded w-24"></div>
                <div className="space-y-2">
                  <div className="h-3 bg-gray-500 rounded w-full"></div>
                  <div className="h-3 bg-gray-500 rounded w-4/5"></div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-purple-100 rounded-lg p-3 space-y-2">
                  <div className="h-3 bg-purple-600 rounded w-20"></div>
                  <div className="space-y-1">
                    <div className="h-2 bg-purple-400 rounded w-16"></div>
                    <div className="h-2 bg-purple-400 rounded w-12"></div>
                  </div>
                </div>
                <div className="bg-pink-100 rounded-lg p-3 space-y-2">
                  <div className="h-3 bg-pink-600 rounded w-16"></div>
                  <div className="space-y-1">
                    <div className="h-2 bg-pink-400 rounded w-14"></div>
                    <div className="h-2 bg-pink-400 rounded w-18"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      
      case 'startup-modern':
        return (
          <div className={`bg-white p-6 border-2 border-emerald-300 rounded-lg h-full ${className}`}>
            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <div className="space-y-2">
                  <div className="h-5 bg-emerald-700 rounded w-28"></div>
                  <div className="h-4 bg-gray-600 rounded w-36"></div>
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 bg-emerald-500 rounded-full"></div>
                    <div className="h-3 bg-emerald-600 rounded w-24"></div>
                  </div>
                </div>
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                  <div className="w-6 h-6 bg-emerald-500 rounded"></div>
                </div>
              </div>
              <div className="bg-emerald-50 border-l-4 border-emerald-400 p-4 space-y-2">
                <div className="h-4 bg-emerald-600 rounded w-20"></div>
                <div className="space-y-1">
                  <div className="h-3 bg-emerald-400 rounded w-full"></div>
                  <div className="h-3 bg-emerald-400 rounded w-5/6"></div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div className="h-4 bg-emerald-600 rounded w-20"></div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <div className="h-3 bg-gray-600 rounded w-16"></div>
                      <div className="h-3 bg-gray-400 rounded w-12"></div>
                    </div>
                    <div className="h-2 bg-gray-300 rounded w-full"></div>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="h-4 bg-emerald-600 rounded w-16"></div>
                  <div className="space-y-1">
                    <div className="h-2 bg-gray-400 rounded w-full"></div>
                    <div className="h-2 bg-gray-400 rounded w-3/4"></div>
                    <div className="h-2 bg-gray-400 rounded w-1/2"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      
      case 'academic-formal':
        return (
          <div className={`bg-white p-6 h-full ${className}`}>
            <div className="space-y-4">
              <div className="text-center border-b-2 border-indigo-300 pb-4">
                <div className="h-6 bg-indigo-800 rounded w-32 mx-auto mb-2"></div>
                <div className="h-4 bg-gray-600 rounded w-40 mx-auto mb-1"></div>
                <div className="h-3 bg-gray-500 rounded w-36 mx-auto"></div>
              </div>
              <div className="space-y-3">
                <div className="h-4 bg-indigo-700 rounded w-28 border-b border-indigo-300"></div>
                <div className="pl-6 space-y-2">
                  <div className="h-3 bg-gray-500 rounded w-full"></div>
                  <div className="h-3 bg-gray-500 rounded w-11/12"></div>
                  <div className="h-3 bg-gray-500 rounded w-5/6"></div>
                  <div className="h-3 bg-gray-500 rounded w-4/5"></div>
                </div>
              </div>
              <div className="space-y-3">
                <div className="h-4 bg-indigo-700 rounded w-32 border-b border-indigo-300"></div>
                <div className="pl-6 space-y-2">
                  <div className="flex justify-between">
                    <div className="h-3 bg-gray-600 rounded w-20"></div>
                    <div className="h-3 bg-gray-400 rounded w-16"></div>
                  </div>
                  <div className="h-2 bg-gray-400 rounded w-3/4"></div>
                  <div className="h-2 bg-gray-400 rounded w-1/2"></div>
                </div>
              </div>
              <div className="space-y-3">
                <div className="h-4 bg-indigo-700 rounded w-36 border-b border-indigo-300"></div>
                <div className="pl-6 space-y-1">
                  <div className="h-2 bg-gray-400 rounded w-2/3"></div>
                  <div className="h-2 bg-gray-400 rounded w-1/2"></div>
                  <div className="h-2 bg-gray-400 rounded w-3/5"></div>
                </div>
              </div>
            </div>
          </div>
        );
      
      case 'designer-portfolio':
        return (
          <div className={`bg-gradient-to-br from-pink-50 to-rose-50 p-6 h-full ${className}`}>
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="w-18 h-18 bg-gradient-to-br from-pink-500 to-rose-500 rounded-2xl flex items-center justify-center">
                  <div className="w-8 h-8 bg-white rounded-lg"></div>
                </div>
                <div className="space-y-2">
                  <div className="h-5 bg-pink-700 rounded w-32"></div>
                  <div className="h-4 bg-rose-500 rounded w-36"></div>
                  <div className="h-3 bg-pink-400 rounded w-28"></div>
                </div>
              </div>
              <div className="bg-white/70 rounded-xl p-4">
                <div className="grid grid-cols-3 gap-3 mb-4">
                  <div className="aspect-square bg-gradient-to-br from-pink-300 to-rose-300 rounded-lg"></div>
                  <div className="aspect-square bg-gradient-to-br from-rose-300 to-pink-400 rounded-lg"></div>
                  <div className="aspect-square bg-gradient-to-br from-pink-400 to-rose-400 rounded-lg"></div>
                </div>
                <div className="h-3 bg-pink-600 rounded w-24 mb-2"></div>
                <div className="space-y-1">
                  <div className="h-2 bg-gray-500 rounded w-full"></div>
                  <div className="h-2 bg-gray-500 rounded w-4/5"></div>
                </div>
              </div>
              <div className="space-y-3">
                <div className="h-4 bg-rose-600 rounded w-20"></div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="h-2 bg-gray-400 rounded"></div>
                  <div className="h-2 bg-gray-400 rounded"></div>
                  <div className="h-2 bg-gray-400 rounded"></div>
                  <div className="h-2 bg-gray-400 rounded"></div>
                </div>
              </div>
            </div>
          </div>
        );
      
      default:
        return (
          <div className={`bg-gray-100 p-6 h-full ${className}`}>
            <div className="space-y-4">
              <div className="h-5 bg-gray-500 rounded w-28"></div>
              <div className="space-y-2">
                <div className="h-3 bg-gray-400 rounded w-full"></div>
                <div className="h-3 bg-gray-400 rounded w-3/4"></div>
                <div className="h-3 bg-gray-400 rounded w-1/2"></div>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="aspect-[3/4] overflow-hidden rounded-lg border border-gray-200 shadow-sm">
      {getTemplateVisual(templateId)}
    </div>
  );
};

export default ResumeTemplateVisual;
