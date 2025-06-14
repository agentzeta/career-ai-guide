
import React from "react";

const avatars = [
  { name: "Aria", image: "https://cdn.anam.ai/avatar-aria.png" },
  { name: "Charlie", image: "https://cdn.anam.ai/avatar-charlie.png" },
  { name: "Sarah", image: "https://cdn.anam.ai/avatar-sarah.png" },
  { name: "Roger", image: "https://cdn.anam.ai/avatar-roger.png" },
  { name: "Laura", image: "https://cdn.anam.ai/avatar-laura.png" },
];

interface AvatarSelectorProps {
  selected: string;
  onSelect: (avatarName: string) => void;
}

export default function AvatarSelector({ selected, onSelect }: AvatarSelectorProps) {
  return (
    <div className="text-center">
      <h3 className="text-lg font-medium text-gray-900 mb-6">Choose Your AI Learning Guide</h3>
      <div className="flex justify-center gap-4 flex-wrap">
        {avatars.map((avatar) => (
          <button
            key={avatar.name}
            className={`flex flex-col items-center p-4 border-2 rounded-xl transition-all focus:outline-none ${
              selected === avatar.name
                ? "border-black bg-gray-50"
                : "border-gray-200 hover:border-gray-300"
            }`}
            type="button"
            onClick={() => onSelect(avatar.name)}
          >
            <img
              src={avatar.image}
              alt={avatar.name}
              className="w-16 h-16 rounded-full mb-3 object-cover"
              style={{ background: "#eee" }}
            />
            <span className="font-medium text-gray-900">{avatar.name}</span>
          </button>
        ))}
      </div>
      <div className="text-xs text-gray-500 mt-4 font-light">
        Powered by <a href="https://anam.ai/" target="_blank" rel="noopener noreferrer" className="underline">anam.ai</a>
      </div>
    </div>
  );
}
