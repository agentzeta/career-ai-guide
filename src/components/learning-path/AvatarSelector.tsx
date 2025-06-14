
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
    <div>
      <h3 className="text-lg font-semibold mb-4">Choose Your Preferred Avatar</h3>
      <div className="flex gap-4 flex-wrap">
        {avatars.map((avatar) => (
          <button
            key={avatar.name}
            className={`flex flex-col items-center p-3 border rounded-lg transition-all focus:outline-none ${
              selected === avatar.name
                ? "border-openai-green bg-openai-green/10"
                : "border-white/10 hover:bg-white/5"
            }`}
            type="button"
            onClick={() => onSelect(avatar.name)}
          >
            <img
              src={avatar.image}
              alt={avatar.name}
              className="w-14 h-14 rounded-full mb-2 object-cover"
              style={{ background: "#eee" }}
            />
            <span className="font-medium">{avatar.name}</span>
          </button>
        ))}
      </div>
      <div className="text-xs text-muted-foreground mt-3">
        Avatar powered by <a href="https://anam.ai/" target="_blank" rel="noopener noreferrer" className="underline">anam.ai</a>
      </div>
    </div>
  );
}
