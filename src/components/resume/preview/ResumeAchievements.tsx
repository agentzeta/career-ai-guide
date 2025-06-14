
import React from 'react';

interface ResumeAchievementsProps {
  achievements: string[];
}

const ResumeAchievements: React.FC<ResumeAchievementsProps> = ({ achievements }) => {
  if (achievements.length === 0) return null;

  return (
    <section>
      <h2 className="text-xl font-medium text-gray-900 mb-4 border-b border-gray-200 pb-2">
        Achievements
      </h2>
      <ul className="space-y-2">
        {achievements.map((achievement, index) => (
          <li key={index} className="text-gray-700 text-sm flex items-start">
            <span className="text-blue-600 mr-2">•</span>
            {achievement}
          </li>
        ))}
      </ul>
    </section>
  );
};

export default ResumeAchievements;
