import { useState } from "react";
import { Perk, OperatorSkill, Scorestreak } from "../types";
import { PERKS, OPERATOR_SKILLS, SCORESTREAKS } from "../data";
import { Shield, Zap, VolumeX, Eye, Bomb, Bookmark, RefreshCw, Trophy, Activity, Flame } from "lucide-react";

interface LoadoutBuilderProps {
  onLoadoutChange?: (loadout: {
    redPerk?: Perk;
    greenPerk?: Perk;
    bluePerk?: Perk;
    operatorSkill?: OperatorSkill;
    scorestreaks: Scorestreak[];
  }) => void;
}

export default function LoadoutBuilder({ onLoadoutChange }: LoadoutBuilderProps) {
  const [redPerk, setRedPerk] = useState<Perk>(PERKS.find((p) => p.color === "Red") || PERKS[0]);
  const [greenPerk, setGreenPerk] = useState<Perk>(PERKS.find((p) => p.color === "Green") || PERKS[4]);
  const [bluePerk, setBluePerk] = useState<Perk>(PERKS.find((p) => p.color === "Blue") || PERKS[8]);
  const [selectedOpSkill, setSelectedOpSkill] = useState<OperatorSkill>(OPERATOR_SKILLS[0]);
  const [selectedStreaks, setSelectedStreaks] = useState<Scorestreak[]>([
    SCORESTREAKS[0], // UAV
    SCORESTREAKS[1], // Shock RC
    SCORESTREAKS[2], // Predator Missile
  ]);

  // Handle scorestreak selections (max 3)
  const toggleStreak = (streak: Scorestreak) => {
    if (selectedStreaks.some((s) => s.id === streak.id)) {
      // Remove it
      setSelectedStreaks(selectedStreaks.filter((s) => s.id !== streak.id));
    } else {
      if (selectedStreaks.length >= 3) {
        // Replace oldest or reject
        return;
      }
      setSelectedStreaks([...selectedStreaks, streak]);
    }
  };

  // Calculate dynamic metrics for stats visualizer
  const calculateStealth = () => {
    let score = 30;
    if (greenPerk.id === "ghost") score += 30;
    if (bluePerk.id === "dead_silence") score += 40;
    return Math.min(score, 100);
  };

  const calculateSpeed = () => {
    let score = 30;
    if (redPerk.id === "lightweight") score += 30;
    if (greenPerk.id === "amplifier") score += 30;
    if (selectedOpSkill.id === "purifier") score += 10;
    return Math.min(score, 100);
  };

  const calculateDefense = () => {
    let score = 30;
    if (redPerk.id === "flak_jacket") score += 35;
    if (greenPerk.id === "toughness") score += 20;
    if (selectedOpSkill.id === "kinetic_armor") score += 15;
    return Math.min(score, 100);
  };

  // Icon switcher helper
  const getPerkIcon = (perkId: string) => {
    switch (perkId) {
      case "lightweight": return <Zap className="w-5 h-5 text-red-500" />;
      case "flak_jacket": return <Shield className="w-5 h-5 text-red-500" />;
      case "dead_silence": return <VolumeX className="w-5 h-5 text-blue-500" />;
      case "ghost": return <Eye className="w-5 h-5 text-green-500" />;
      default: return <Activity className="w-5 h-5" />;
    }
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
      {/* Visual Equipped Loadout Deck */}
      <div className="xl:col-span-4 space-y-6">
        <div className="bg-[#12161a] border border-gray-800 rounded-xl p-5 shadow-xl space-y-5">
          <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-widest font-mono border-b border-gray-800/60 pb-3 flex items-center justify-between">
            <span>Equipped Class Deck</span>
            <Bookmark className="w-4 h-4 text-yellow-500" />
          </h3>

          {/* Perks Row */}
          <div className="space-y-3">
            <h4 className="text-[10px] uppercase font-mono tracking-wider text-gray-500">Competitive Perks</h4>
            <div className="grid grid-cols-3 gap-2">
              <div className="bg-[#161b21] border border-red-500/10 p-3 rounded-lg text-center">
                <span className="text-[9px] font-mono text-red-400 block mb-1">RED PERK</span>
                <span className="font-bold text-xs text-white block truncate">{redPerk.name}</span>
              </div>
              <div className="bg-[#161b21] border border-green-500/10 p-3 rounded-lg text-center">
                <span className="text-[9px] font-mono text-green-400 block mb-1">GREEN PERK</span>
                <span className="font-bold text-xs text-white block truncate">{greenPerk.name}</span>
              </div>
              <div className="bg-[#161b21] border border-blue-500/10 p-3 rounded-lg text-center">
                <span className="text-[9px] font-mono text-blue-400 block mb-1">BLUE PERK</span>
                <span className="font-bold text-xs text-white block truncate">{bluePerk.name}</span>
              </div>
            </div>
          </div>

          {/* Operator Skill card */}
          <div className="bg-[#161b21] border border-gray-800 p-3 rounded-lg flex items-center justify-between">
            <div>
              <span className="text-[9px] font-mono text-yellow-500 uppercase block">Operator Weapon</span>
              <h4 className="font-bold text-sm text-white mt-0.5">{selectedOpSkill.name}</h4>
            </div>
            <Flame className="w-6 h-6 text-yellow-500/80" />
          </div>

          {/* Active Scorestreaks */}
          <div className="space-y-3">
            <h4 className="text-[10px] uppercase font-mono tracking-wider text-gray-500">Armed Scorestreaks (Max 3)</h4>
            <div className="space-y-2">
              {selectedStreaks.map((streak) => (
                <div
                  key={streak.id}
                  className="bg-[#1c2229] border border-yellow-500/10 p-2.5 rounded-lg flex justify-between items-center text-xs"
                >
                  <span className="font-semibold text-gray-200">{streak.name}</span>
                  <span className="font-mono text-[10px] text-yellow-500 bg-yellow-500/10 px-2 py-0.5 rounded border border-yellow-500/25">
                    {streak.pointsRequired} PTS
                  </span>
                </div>
              ))}
              {selectedStreaks.length === 0 && (
                <div className="text-center p-3 text-xs text-gray-600 italic border border-dashed border-gray-800 rounded">
                  No scorestreaks equipped
                </div>
              )}
            </div>
          </div>

          {/* Tactical Role Radar Scores */}
          <div className="pt-4 border-t border-gray-800/60 space-y-2.5">
            <h4 className="text-[10px] uppercase font-mono tracking-wider text-gray-500">Combat Deck Ratings</h4>
            <div className="space-y-2 text-xs">
              <div>
                <div className="flex justify-between text-[11px] mb-1">
                  <span className="text-gray-400">Tactical Stealth</span>
                  <span className="font-mono text-yellow-500 font-bold">{calculateStealth()}%</span>
                </div>
                <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-blue-500 rounded-full transition-all duration-300"
                    style={{ width: `${calculateStealth()}%` }}
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-[11px] mb-1">
                  <span className="text-gray-400">Assault Speed</span>
                  <span className="font-mono text-yellow-500 font-bold">{calculateSpeed()}%</span>
                </div>
                <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-red-500 rounded-full transition-all duration-300"
                    style={{ width: `${calculateSpeed()}%` }}
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-[11px] mb-1">
                  <span className="text-gray-400">Fortification Defence</span>
                  <span className="font-mono text-yellow-500 font-bold">{calculateDefense()}%</span>
                </div>
                <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-green-500 rounded-full transition-all duration-300"
                    style={{ width: `${calculateDefense()}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Selector Panels Grid */}
      <div className="xl:col-span-8 space-y-6">
        {/* Perk Selection Drawer */}
        <div className="bg-[#12161a] border border-gray-800 rounded-xl p-5 shadow-md">
          <h3 className="text-sm font-semibold text-white tracking-tight flex items-center gap-2 mb-4">
            <Trophy className="w-4 h-4 text-yellow-500" />
            Strategic Passive Perks
          </h3>

          <div className="space-y-4">
            {/* Red Perks */}
            <div>
              <span className="text-[10px] font-mono text-red-500 tracking-wider uppercase block mb-2">Red Category (Speed & Heal)</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {PERKS.filter((p) => p.color === "Red").map((perk) => (
                  <button
                    key={perk.id}
                    onClick={() => setRedPerk(perk)}
                    className={`p-3 rounded-lg border text-left transition-all relative ${
                      redPerk.id === perk.id
                        ? "bg-red-500/10 border-red-500/40 text-white shadow-sm"
                        : "bg-[#161b21] hover:bg-[#1b2129] border-gray-800 text-gray-400"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {getPerkIcon(perk.id)}
                      <span className="font-extrabold text-xs text-white">{perk.name}</span>
                    </div>
                    <p className="text-[10px] text-gray-400 mt-1">{perk.description}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Green Perks */}
            <div>
              <span className="text-[10px] font-mono text-green-500 tracking-wider uppercase block mb-2">Green Category (Combat Utility)</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {PERKS.filter((p) => p.color === "Green").map((perk) => (
                  <button
                    key={perk.id}
                    onClick={() => setGreenPerk(perk)}
                    className={`p-3 rounded-lg border text-left transition-all relative ${
                      greenPerk.id === perk.id
                        ? "bg-green-500/10 border-green-500/40 text-white shadow-sm"
                        : "bg-[#161b21] hover:bg-[#1b2129] border-gray-800 text-gray-400"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {getPerkIcon(perk.id)}
                      <span className="font-extrabold text-xs text-white">{perk.name}</span>
                    </div>
                    <p className="text-[10px] text-gray-400 mt-1">{perk.description}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Blue Perks */}
            <div>
              <span className="text-[10px] font-mono text-blue-500 tracking-wider uppercase block mb-2">Blue Category (Tactical Intel)</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {PERKS.filter((p) => p.color === "Blue").map((perk) => (
                  <button
                    key={perk.id}
                    onClick={() => setBluePerk(perk)}
                    className={`p-3 rounded-lg border text-left transition-all relative ${
                      bluePerk.id === perk.id
                        ? "bg-blue-500/10 border-blue-500/40 text-white shadow-sm"
                        : "bg-[#161b21] hover:bg-[#1b2129] border-gray-800 text-gray-400"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {getPerkIcon(perk.id)}
                      <span className="font-extrabold text-xs text-white">{perk.name}</span>
                    </div>
                    <p className="text-[10px] text-gray-400 mt-1">{perk.description}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Operator Skill Selector */}
        <div className="bg-[#12161a] border border-gray-800 rounded-xl p-5 shadow-md">
          <h3 className="text-sm font-semibold text-white tracking-tight flex items-center gap-2 mb-3">
            <Flame className="w-4 h-4 text-yellow-500" />
            Operator Skills Configuration
          </h3>
          <p className="text-xs text-gray-400 mb-4">
            Select one special combat utility slot. Charges continuously throughout any ranked engagement.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {OPERATOR_SKILLS.map((skill) => (
              <button
                key={skill.id}
                onClick={() => setSelectedOpSkill(skill)}
                className={`p-3.5 rounded-lg border text-left flex flex-col justify-between h-32 transition-all ${
                  selectedOpSkill.id === skill.id
                    ? "bg-yellow-500/10 border-yellow-500/40 text-white shadow"
                    : "bg-[#161b21] hover:bg-[#1b2129] border-gray-800 text-gray-400"
                }`}
              >
                <div>
                  <h4 className="font-extrabold text-sm text-white">{skill.name}</h4>
                  <p className="text-[10px] text-gray-400 mt-1 line-clamp-2 leading-relaxed">{skill.description}</p>
                </div>
                <div className="flex justify-between items-center text-[9px] font-mono text-gray-500 pt-2 border-t border-gray-800/60 w-full">
                  <span>DUR: {skill.duration}</span>
                  <span>CD: {skill.cooldown}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Scorestreaks Catalog selection */}
        <div className="bg-[#12161a] border border-gray-800 rounded-xl p-5 shadow-sm">
          <h3 className="text-sm font-semibold text-white tracking-tight flex items-center gap-2 mb-2">
            <Bomb className="w-4 h-4 text-yellow-500" />
            Streaks & Ordinance Selection
          </h3>
          <p className="text-xs text-gray-400 mb-4">
            Acquire points sequentially in one life. Select exactly <strong className="text-yellow-500">three</strong> streaks.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {SCORESTREAKS.map((streak) => {
              const isSelected = selectedStreaks.some((s) => s.id === streak.id);
              return (
                <button
                  key={streak.id}
                  onClick={() => toggleStreak(streak)}
                  className={`p-4 rounded-lg border text-left flex flex-col justify-between h-36 transition-all ${
                    isSelected
                      ? "bg-yellow-500/15 border-yellow-500/40 text-white"
                      : "bg-[#161b21] hover:bg-[#1b2129] border-gray-800 text-gray-400"
                  }`}
                >
                  <div>
                    <div className="flex justify-between items-start">
                      <h4 className="font-extrabold text-xs text-white">{streak.name}</h4>
                      <span className="text-[8px] font-mono bg-[#1f262e] border border-gray-800 px-1.5 py-0.5 rounded text-yellow-500">
                        {streak.pointsRequired} PTS
                      </span>
                    </div>
                    <p className="text-[10px] text-gray-400 mt-2 line-clamp-3 leading-relaxed">{streak.description}</p>
                  </div>
                  <div className="w-full text-right pt-2">
                    <span className={`text-[9px] font-mono px-2 py-0.5 rounded uppercase font-bold border ${
                      isSelected
                        ? "border-yellow-500/30 text-yellow-500 bg-yellow-500/10"
                        : "border-transparent text-gray-600"
                    }`}>
                      {isSelected ? "ARMED" : "EQUIP"}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
