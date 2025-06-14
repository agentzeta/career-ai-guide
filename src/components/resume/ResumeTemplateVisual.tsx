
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
          <div className={`bg-white p-4 border-l-4 border-blue-500 ${className}`}>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gray-200 rounded-full"></div>
                <div className="space-y-1">
                  <div className="h-4 bg-gray-800 rounded w-24"></div>
                  <div className="h-3 bg-gray-400 rounded w-32"></div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="h-3 bg-blue-500 rounded w-20"></div>
                <div className="h-2 bg-gray-300 rounded w-full"></div>
                <div className="h-2 bg-gray-300 rounded w-3/4"></div>
              </div>
              <div className="space-y-2">
                <div className="h-3 bg-blue-500 rounded w-24"></div>
                <div className="space-y-1">
                  <div className="h-2 bg-gray-300 rounded w-1/2"></div>
                  <div className="h-2 bg-gray-300 rounded w-1/3"></div>
                </div>
              </div>
            </div>
          </div>
        );
      
      case 'executive-classic':
        return (
          <div className={`bg-white p-4 border-t-4 border-gray-600 ${className}`}>
            <div className="space-y-3">
              <div className="text-center space-y-2">
                <div className="h-4 bg-gray-800 rounded w-32 mx-auto"></div>
                <div className="h-3 bg-gray-400 rounded w-40 mx-auto"></div>
              </div>
              <div className="border-t border-gray-200 pt-3 space-y-2">
                <div className="h-3 bg-gray-600 rounded w-28"></div>
                <div className="h-2 bg-gray-300 rounded w-full"></div>
                <div className="h-2 bg-gray-300 rounded w-5/6"></div>
              </div>
              <div className="border-t border-gray-200 pt-3 space-y-2">
                <div className="h-3 bg-gray-600 rounded w-24"></div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="h-2 bg-gray-300 rounded"></div>
                  <div className="h-2 bg-gray-300 rounded"></div>
                </div>
              </div>
            </div>
          </div>
        );
      
      case 'creative-bold':
        return (
          <div className={`bg-gradient-to-br from-purple-50 to-pink-50 p-4 ${className}`}>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-400 rounded-lg"></div>
                <div className="space-y-1 flex-1">
                  <div className="h-4 bg-purple-600 rounded w-28"></div>
                  <div className="h-3 bg-pink-400 rounded w-36"></div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="h-3 bg-purple-500 rounded w-20"></div>
                <div className="h-2 bg-gray-400 rounded w-full"></div>
                <div className="h-2 bg-gray-400 rounded w-4/5"></div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <div className="h-3 bg-pink-500 rounded w-16"></div>
                  <div className="space-y-1">
                    <div className="h-2 bg-gray-400 rounded"></div>
                    <div className="h-2 bg-gray-400 rounded w-3/4"></div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="h-3 bg-purple-500 rounded w-20"></div>
                  <div className="space-y-1">
                    <div className="h-2 bg-gray-400 rounded"></div>
                    <div className="h-2 bg-gray-400 rounded w-2/3"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      
      case 'startup-modern':
        return (
          <div className={`bg-white p-4 border-2 border-emerald-200 ${className}`}>
            <div className="space-y-3">
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <div className="h-4 bg-emerald-600 rounded w-24"></div>
                  <div className="h-3 bg-gray-400 rounded w-32"></div>
                </div>
                <div className="w-10 h-10 bg-emerald-100 rounded-full"></div>
              </div>
              <div className="bg-emerald-50 p-2 rounded space-y-1">
                <div className="h-2 bg-emerald-300 rounded w-full"></div>
                <div className="h-2 bg-emerald-300 rounded w-4/5"></div>
              </div>
              <div className="flex space-x-4">
                <div className="flex-1 space-y-2">
                  <div className="h-3 bg-emerald-500 rounded w-16"></div>
                  <div className="space-y-1">
                    <div className="h-2 bg-gray-300 rounded"></div>
                    <div className="h-2 bg-gray-300 rounded w-3/4"></div>
                  </div>
                </div>
                <div className="flex-1 space-y-2">
                  <div className="h-3 bg-emerald-500 rounded w-20"></div>
                  <div className="space-y-1">
                    <div className="h-2 bg-gray-300 rounded"></div>
                    <div className="h-2 bg-gray-300 rounded w-2/3"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      
      case 'academic-formal':
        return (
          <div className={`bg-white p-4 ${className}`}>
            <div className="space-y-3">
              <div className="text-center border-b-2 border-indigo-200 pb-2">
                <div className="h-4 bg-indigo-800 rounded w-28 mx-auto mb-1"></div>
                <div className="h-3 bg-gray-400 rounded w-36 mx-auto"></div>
              </div>
              <div className="space-y-2">
                <div className="h-3 bg-indigo-600 rounded w-24 underline"></div>
                <div className="pl-4 space-y-1">
                  <div className="h-2 bg-gray-300 rounded w-full"></div>
                  <div className="h-2 bg-gray-300 rounded w-5/6"></div>
                  <div className="h-2 bg-gray-300 rounded w-4/5"></div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="h-3 bg-indigo-600 rounded w-28 underline"></div>
                <div className="pl-4 space-y-1">
                  <div className="h-2 bg-gray-300 rounded w-3/4"></div>
                  <div className="h-2 bg-gray-300 rounded w-1/2"></div>
                </div>
              </div>
            </div>
          </div>
        );
      
      case 'designer-portfolio':
        return (
          <div className={`bg-gradient-to-br from-pink-50 to-rose-50 p-4 ${className}`}>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-14 h-14 bg-gradient-to-br from-pink-400 to-rose-400 rounded-full"></div>
                <div className="space-y-1">
                  <div className="h-4 bg-pink-600 rounded w-28"></div>
                  <div className="h-3 bg-rose-400 rounded w-32"></div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div className="h-12 bg-pink-200 rounded"></div>
                <div className="h-12 bg-rose-200 rounded"></div>
                <div className="h-12 bg-pink-300 rounded"></div>
              </div>
              <div className="space-y-2">
                <div className="h-3 bg-pink-500 rounded w-20"></div>
                <div className="h-2 bg-gray-400 rounded w-full"></div>
                <div className="h-2 bg-gray-400 rounded w-3/4"></div>
              </div>
            </div>
          </div>
        );
      
      default:
        return (
          <div className={`bg-gray-100 p-4 ${className}`}>
            <div className="space-y-3">
              <div className="h-4 bg-gray-400 rounded w-24"></div>
              <div className="space-y-2">
                <div className="h-2 bg-gray-300 rounded w-full"></div>
                <div className="h-2 bg-gray-300 rounded w-3/4"></div>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="aspect-[3/4] overflow-hidden rounded-lg border-2 border-gray-200">
      {getTemplateVisual(templateId)}
    </div>
  );
};

export default ResumeTemplateVisual;
