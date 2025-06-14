
import React from 'react';

interface ResumeTemplateVisualProps {
  templateId: string;
  className?: string;
  isPreview?: boolean;
}

const ResumeTemplateVisual: React.FC<ResumeTemplateVisualProps> = ({ 
  templateId, 
  className = "",
  isPreview = false 
}) => {
  const getTemplateVisual = (id: string) => {
    const sampleData = {
      name: "Sarah Johnson",
      title: "Senior Software Engineer",
      email: "sarah.johnson@email.com",
      phone: "(555) 123-4567",
      location: "San Francisco, CA",
      skills: ["JavaScript", "React", "Node.js", "Python", "AWS"],
      experience: [
        {
          company: "Tech Corp",
          role: "Senior Software Engineer",
          duration: "2021 - Present",
          description: "Led development of cloud-based applications"
        },
        {
          company: "StartupXYZ",
          role: "Full Stack Developer",
          duration: "2019 - 2021",
          description: "Built scalable web applications"
        }
      ],
      education: {
        degree: "B.S. Computer Science",
        school: "University of California",
        year: "2019"
      }
    };

    const previewSize = isPreview ? "text-xs" : "text-[8px]";
    const headerSize = isPreview ? "text-sm" : "text-[10px]";
    const nameSize = isPreview ? "text-base" : "text-xs";

    switch (id) {
      case 'modern':
        return (
          <div className={`bg-white p-6 border-l-4 border-blue-500 h-full ${className}`}>
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                  <div className="w-8 h-8 bg-blue-500 rounded-full"></div>
                </div>
                <div className="space-y-1">
                  <div className={`font-bold text-gray-800 ${nameSize}`}>{sampleData.name}</div>
                  <div className={`text-gray-600 ${previewSize}`}>{sampleData.title}</div>
                  <div className={`text-blue-500 ${previewSize}`}>{sampleData.email}</div>
                </div>
              </div>
              <div className="border-t border-gray-200 pt-4 space-y-3">
                <div className={`text-blue-600 font-semibold ${headerSize}`}>EXPERIENCE</div>
                <div className="space-y-2">
                  {sampleData.experience.map((exp, i) => (
                    <div key={i} className="space-y-1">
                      <div className="flex justify-between">
                        <div className={`font-medium text-gray-800 ${previewSize}`}>{exp.role}</div>
                        <div className={`text-gray-500 ${previewSize}`}>{exp.duration}</div>
                      </div>
                      <div className={`text-gray-600 ${previewSize}`}>{exp.company}</div>
                      <div className={`text-gray-500 ${previewSize}`}>{exp.description}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="space-y-3">
                <div className={`text-blue-600 font-semibold ${headerSize}`}>SKILLS</div>
                <div className="flex flex-wrap gap-1">
                  {sampleData.skills.map((skill, i) => (
                    <span key={i} className={`bg-blue-100 text-blue-700 px-2 py-1 rounded ${previewSize}`}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      
      case 'executive':
        return (
          <div className={`bg-white p-6 border-t-4 border-gray-700 h-full ${className}`}>
            <div className="space-y-4">
              <div className="text-center space-y-2 border-b border-gray-300 pb-4">
                <div className={`font-bold text-gray-800 ${nameSize}`}>{sampleData.name}</div>
                <div className={`text-gray-600 ${previewSize}`}>{sampleData.title}</div>
                <div className={`text-gray-500 ${previewSize}`}>{sampleData.email} | {sampleData.phone}</div>
              </div>
              <div className="space-y-3">
                <div className={`text-gray-700 font-semibold uppercase tracking-wide ${headerSize}`}>PROFESSIONAL SUMMARY</div>
                <div className={`text-gray-600 ${previewSize} leading-relaxed`}>
                  Accomplished software engineer with 5+ years of experience leading cross-functional teams and delivering scalable solutions.
                </div>
              </div>
              <div className="space-y-3">
                <div className={`text-gray-700 font-semibold uppercase tracking-wide ${headerSize}`}>EXPERIENCE</div>
                <div className="space-y-2">
                  {sampleData.experience.map((exp, i) => (
                    <div key={i} className="space-y-1">
                      <div className="flex justify-between">
                        <div className={`font-medium text-gray-800 ${previewSize}`}>{exp.role}</div>
                        <div className={`text-gray-500 ${previewSize}`}>{exp.duration}</div>
                      </div>
                      <div className={`text-gray-600 ${previewSize}`}>{exp.company}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      
      case 'creative':
        return (
          <div className={`bg-gradient-to-br from-purple-50 to-pink-50 p-6 h-full ${className}`}>
            <div className="space-y-4">
              <div className="flex items-start space-x-4">
                <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center">
                  <div className="w-8 h-8 bg-white rounded-full"></div>
                </div>
                <div className="space-y-1 flex-1">
                  <div className={`font-bold text-purple-700 ${nameSize}`}>{sampleData.name}</div>
                  <div className={`text-pink-600 font-medium ${previewSize}`}>{sampleData.title}</div>
                  <div className={`text-purple-500 ${previewSize}`}>{sampleData.email}</div>
                </div>
              </div>
              <div className="bg-white/50 rounded-lg p-4 space-y-2">
                <div className={`text-purple-600 font-semibold ${headerSize}`}>ABOUT</div>
                <div className={`text-gray-600 ${previewSize}`}>
                  Creative professional passionate about innovative design solutions and user experiences.
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-purple-100 rounded-lg p-3 space-y-2">
                  <div className={`text-purple-600 font-medium ${previewSize}`}>SKILLS</div>
                  <div className="space-y-1">
                    {sampleData.skills.slice(0, 3).map((skill, i) => (
                      <div key={i} className={`text-purple-500 ${previewSize}`}>{skill}</div>
                    ))}
                  </div>
                </div>
                <div className="bg-pink-100 rounded-lg p-3 space-y-2">
                  <div className={`text-pink-600 font-medium ${previewSize}`}>EDUCATION</div>
                  <div className={`text-pink-500 ${previewSize}`}>{sampleData.education.degree}</div>
                  <div className={`text-pink-400 ${previewSize}`}>{sampleData.education.school}</div>
                </div>
              </div>
            </div>
          </div>
        );
      
      case 'minimal':
        return (
          <div className={`bg-white p-6 border border-gray-200 h-full ${className}`}>
            <div className="space-y-4">
              <div className="space-y-2">
                <div className={`font-bold text-gray-900 ${nameSize}`}>{sampleData.name}</div>
                <div className={`text-gray-600 ${previewSize}`}>{sampleData.title}</div>
                <div className={`text-gray-500 ${previewSize}`}>{sampleData.email} • {sampleData.phone} • {sampleData.location}</div>
              </div>
              <hr className="border-gray-300" />
              <div className="space-y-3">
                <div className={`text-gray-900 font-medium ${headerSize}`}>Experience</div>
                <div className="space-y-2">
                  {sampleData.experience.map((exp, i) => (
                    <div key={i} className="space-y-1">
                      <div className="flex justify-between">
                        <div className={`font-medium text-gray-800 ${previewSize}`}>{exp.role}</div>
                        <div className={`text-gray-500 ${previewSize}`}>{exp.duration}</div>
                      </div>
                      <div className={`text-gray-600 ${previewSize}`}>{exp.company}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="space-y-3">
                <div className={`text-gray-900 font-medium ${headerSize}`}>Skills</div>
                <div className={`text-gray-600 ${previewSize}`}>
                  {sampleData.skills.join(" • ")}
                </div>
              </div>
            </div>
          </div>
        );
      
      case 'academic':
        return (
          <div className={`bg-white p-6 h-full ${className}`}>
            <div className="space-y-4">
              <div className="text-center border-b-2 border-indigo-300 pb-4">
                <div className={`font-bold text-indigo-800 ${nameSize}`}>{sampleData.name}</div>
                <div className={`text-gray-600 ${previewSize}`}>{sampleData.title}</div>
                <div className={`text-gray-500 ${previewSize}`}>{sampleData.email}</div>
              </div>
              <div className="space-y-3">
                <div className={`text-indigo-700 font-semibold border-b border-indigo-300 pb-1 ${headerSize}`}>EDUCATION</div>
                <div className="space-y-1">
                  <div className={`font-medium text-gray-800 ${previewSize}`}>{sampleData.education.degree}</div>
                  <div className={`text-gray-600 ${previewSize}`}>{sampleData.education.school}</div>
                  <div className={`text-gray-500 ${previewSize}`}>{sampleData.education.year}</div>
                </div>
              </div>
              <div className="space-y-3">
                <div className={`text-indigo-700 font-semibold border-b border-indigo-300 pb-1 ${headerSize}`}>RESEARCH EXPERIENCE</div>
                <div className="space-y-2">
                  {sampleData.experience.map((exp, i) => (
                    <div key={i} className="space-y-1">
                      <div className="flex justify-between">
                        <div className={`font-medium text-gray-800 ${previewSize}`}>{exp.role}</div>
                        <div className={`text-gray-500 ${previewSize}`}>{exp.duration}</div>
                      </div>
                      <div className={`text-gray-600 ${previewSize}`}>{exp.company}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="space-y-3">
                <div className={`text-indigo-700 font-semibold border-b border-indigo-300 pb-1 ${headerSize}`}>PUBLICATIONS</div>
                <div className={`text-gray-600 ${previewSize}`}>
                  "Advanced Machine Learning Techniques" - Journal of AI Research (2023)
                </div>
              </div>
            </div>
          </div>
        );
      
      case 'technical':
        return (
          <div className={`bg-white p-6 border-2 border-emerald-300 rounded-lg h-full ${className}`}>
            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <div className={`font-bold text-emerald-700 ${nameSize}`}>{sampleData.name}</div>
                  <div className={`text-gray-600 ${previewSize}`}>{sampleData.title}</div>
                  <div className={`text-emerald-600 ${previewSize}`}>{sampleData.email}</div>
                </div>
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                  <div className="w-6 h-6 bg-emerald-500 rounded"></div>
                </div>
              </div>
              <div className="bg-emerald-50 border-l-4 border-emerald-400 p-4 space-y-2">
                <div className={`text-emerald-600 font-semibold ${headerSize}`}>TECHNICAL SUMMARY</div>
                <div className={`text-emerald-700 ${previewSize}`}>
                  Full-stack engineer specializing in cloud architecture and scalable systems.
                </div>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div className={`text-emerald-600 font-semibold ${headerSize}`}>EXPERIENCE</div>
                  <div className="space-y-2">
                    {sampleData.experience.map((exp, i) => (
                      <div key={i} className="space-y-1">
                        <div className="flex justify-between">
                          <div className={`font-medium text-gray-800 ${previewSize}`}>{exp.role}</div>
                          <div className={`text-gray-500 ${previewSize}`}>{exp.duration}</div>
                        </div>
                        <div className={`text-gray-600 ${previewSize}`}>{exp.company}</div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="space-y-3">
                  <div className={`text-emerald-600 font-semibold ${headerSize}`}>TECH STACK</div>
                  <div className="space-y-1">
                    {sampleData.skills.map((skill, i) => (
                      <div key={i} className={`text-gray-600 ${previewSize}`}>• {skill}</div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      
      default:
        return (
          <div className={`bg-gray-100 p-6 h-full ${className}`}>
            <div className="space-y-4">
              <div className={`font-medium text-gray-700 ${nameSize}`}>{sampleData.name}</div>
              <div className="space-y-2">
                <div className={`text-gray-600 ${previewSize}`}>{sampleData.title}</div>
                <div className={`text-gray-500 ${previewSize}`}>{sampleData.email}</div>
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
