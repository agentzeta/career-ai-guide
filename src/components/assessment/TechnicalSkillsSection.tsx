
import React, { useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Github, Code, FileText, Video, Trophy } from "lucide-react";

interface TechnicalSkillsSectionProps {
  data: {
    leetcodeScore: string;
    githubProfile: string;
    mediumProfile: string;
    substackProfile: string;
    youtubeChannel: string;
    kaggleChallenges: string[];
    otherChallenges: string;
  };
  onChange: (data: any) => void;
}

export default function TechnicalSkillsSection({ data, onChange }: TechnicalSkillsSectionProps) {
  const [newChallenge, setNewChallenge] = useState("");

  const handleAddChallenge = () => {
    if (newChallenge.trim()) {
      const updatedChallenges = [...data.kaggleChallenges, newChallenge.trim()];
      onChange({
        ...data,
        kaggleChallenges: updatedChallenges
      });
      setNewChallenge("");
    }
  };

  const handleRemoveChallenge = (index: number) => {
    const updatedChallenges = data.kaggleChallenges.filter((_, i) => i !== index);
    onChange({
      ...data,
      kaggleChallenges: updatedChallenges
    });
  };

  return (
    <Card className="p-6 bg-gradient-to-br from-green-50 to-teal-50 border-green-200">
      <div className="space-y-6">
        <div className="flex items-center mb-4">
          <Code className="w-6 h-6 text-green-600 mr-3" />
          <h3 className="text-xl font-semibold text-green-900">Technical Profiles & Achievements</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <Label className="flex items-center text-sm font-medium text-green-800 mb-2">
                <Code className="w-4 h-4 mr-2" />
                LeetCode Score/Rating
              </Label>
              <Input
                placeholder="e.g., 1850 or Contest Rating"
                value={data.leetcodeScore}
                onChange={(e) => onChange({ ...data, leetcodeScore: e.target.value })}
                className="border-green-300 focus:border-green-500"
              />
            </div>

            <div>
              <Label className="flex items-center text-sm font-medium text-green-800 mb-2">
                <Github className="w-4 h-4 mr-2" />
                GitHub Profile URL
              </Label>
              <Input
                placeholder="https://github.com/yourusername"
                value={data.githubProfile}
                onChange={(e) => onChange({ ...data, githubProfile: e.target.value })}
                className="border-green-300 focus:border-green-500"
              />
            </div>

            <div>
              <Label className="flex items-center text-sm font-medium text-green-800 mb-2">
                <Video className="w-4 h-4 mr-2" />
                YouTube Channel (Public Speaking)
              </Label>
              <Input
                placeholder="https://youtube.com/@yourchannel"
                value={data.youtubeChannel}
                onChange={(e) => onChange({ ...data, youtubeChannel: e.target.value })}
                className="border-green-300 focus:border-green-500"
              />
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <Label className="flex items-center text-sm font-medium text-green-800 mb-2">
                <FileText className="w-4 h-4 mr-2" />
                Medium Profile
              </Label>
              <Input
                placeholder="https://medium.com/@yourusername"
                value={data.mediumProfile}
                onChange={(e) => onChange({ ...data, mediumProfile: e.target.value })}
                className="border-green-300 focus:border-green-500"
              />
            </div>

            <div>
              <Label className="flex items-center text-sm font-medium text-green-800 mb-2">
                <FileText className="w-4 h-4 mr-2" />
                Substack/Newsletter
              </Label>
              <Input
                placeholder="https://yourname.substack.com"
                value={data.substackProfile}
                onChange={(e) => onChange({ ...data, substackProfile: e.target.value })}
                className="border-green-300 focus:border-green-500"
              />
            </div>

            <div>
              <Label className="flex items-center text-sm font-medium text-green-800 mb-2">
                <Trophy className="w-4 h-4 mr-2" />
                Other Challenges/Competitions
              </Label>
              <Input
                placeholder="e.g., HackerRank, CodeChef, TopCoder ratings"
                value={data.otherChallenges}
                onChange={(e) => onChange({ ...data, otherChallenges: e.target.value })}
                className="border-green-300 focus:border-green-500"
              />
            </div>
          </div>
        </div>

        <div>
          <Label className="flex items-center text-sm font-medium text-green-800 mb-3">
            <Trophy className="w-4 h-4 mr-2" />
            Kaggle & Data Science Challenges
          </Label>
          <div className="flex gap-2 mb-3">
            <Input
              placeholder="Add Kaggle competition or achievement"
              value={newChallenge}
              onChange={(e) => setNewChallenge(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleAddChallenge()}
              className="flex-1 border-green-300 focus:border-green-500"
            />
            <Button
              onClick={handleAddChallenge}
              disabled={!newChallenge.trim()}
              className="bg-green-600 hover:bg-green-700"
            >
              Add
            </Button>
          </div>
          <div className="flex flex-wrap gap-2">
            {data.kaggleChallenges.map((challenge, index) => (
              <Badge
                key={index}
                variant="secondary"
                className="bg-green-100 text-green-800 cursor-pointer hover:bg-green-200"
                onClick={() => handleRemoveChallenge(index)}
              >
                {challenge} ×
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
}
