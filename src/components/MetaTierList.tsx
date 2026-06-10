import { Weapon, WeaponCategory } from "../types";
import { WEAPONS } from "../data";
import { Shield, Target, Zap, ArrowRight, Star } from "lucide-react";

interface MetaTierListProps {
  onEquipWeapon: (weapon: Weapon) => void;
}

interface TierGroup {
  tier: "S" | "A" | "B";
  color: string;
  badgeBg: string;
  description: string;
  weaponIds: string[];
}

const TIER_GROUPS: TierGroup[] = [
  {
    tier: "S",
    color: "text-red-500 border-red-500/30",
    badgeBg: "bg-red-500/10 text-red-500 border-red-500/20",
    description: "Absolute Meta. Highly dominant stats, used widely in competitive tournaments and high Legendary ranked.",
    weaponIds: ["m13", "dlq33", "cbr4"]
  },
  {
    tier: "A",
    color: "text-amber-500 border-amber-500/30",
    badgeBg: "bg-amber-500/10 text-amber-500 border-amber-500/20",
    description: "Extremely viable. Solid alternatives that easily win match ups if played with correct attachment setups.",
    weaponIds: ["kilo141", "qq9", "sks"]
  },
  {
    tier: "B",
    color: "text-blue-500 border-blue-500/30",
    badgeBg: "bg-blue-500/10 text-blue-500 border-blue-500/20",
    description: "Niche viable. Strong in specific situations or certain maps, but outclassed by top tier weapons.",
    weaponIds: ["fennec", "holger26"]
  }
];

export default function MetaTierList({ onEquipWeapon }: MetaTierListProps) {
  return (
    <div className="space-y-6">
      {/* Header card */}
      <div className="bg-[#161b21] border border-gray-800/60 rounded-xl p-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-500/5 col-start-1 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-white flex items-center gap-2">
              <Star className="text-yellow-500 w-5 h-5 fill-yellow-500" />
              CODM Active Metagame Tier List
            </h2>
            <p className="text-sm text-gray-400 mt-1">
              Curated analytics based on championship rankings and standard Legendary lobby statistics.
            </p>
          </div>
          <div className="flex gap-2">
            <span className="text-xs bg-[#1f262d] text-gray-300 font-mono px-3 py-1.5 rounded border border-gray-700">
              Season 5 Meta
            </span>
          </div>
        </div>
      </div>

      {/* Tier groups */}
      <div className="space-y-6">
        {TIER_GROUPS.map((group) => {
          const weaponsInTier = WEAPONS.filter((w) => group.weaponIds.includes(w.id));

          return (
            <div
              key={group.tier}
              className="bg-[#12161a] border border-gray-800 rounded-xl overflow-hidden shadow-xl"
            >
              {/* Tier Indicator row */}
              <div className="bg-[#171c21] px-6 py-4 flex flex-col md:flex-row md:items-center justify-between border-b border-gray-800/80 gap-3">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-lg border flex items-center justify-center font-mono text-2xl font-black ${group.color} ${group.badgeBg}`}>
                    {group.tier}
                  </div>
                  <div>
                    <h3 className="font-semibold text-white tracking-tight">
                      {group.tier}-Tier Competitive
                    </h3>
                    <p className="text-xs text-brand text-gray-400 max-w-xl">
                      {group.description}
                    </p>
                  </div>
                </div>
              </div>

              {/* Weapons in this tier */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
                {weaponsInTier.map((weapon) => {
                  return (
                    <div
                      key={weapon.id}
                      className="bg-[#161b21] hover:bg-[#1b2129] transition-all border border-gray-800 rounded-lg p-4 flex flex-col justify-between group relative overflow-hidden"
                    >
                      <div>
                        {/* Title bar */}
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="text-[10px] font-mono tracking-widest text-yellow-500 bg-yellow-500/10 px-2 py-0.5 rounded border border-yellow-500/20 uppercase font-bold">
                              {weapon.category}
                            </span>
                            <h4 className="text-lg font-bold text-white mt-1.5 group-hover:text-yellow-500 transition-colors">
                              {weapon.name}
                            </h4>
                          </div>
                          <span className="text-xs text-gray-500 font-mono">
                            ID: {weapon.id.toUpperCase()}
                          </span>
                        </div>

                        <p className="text-xs text-gray-400 mt-2 line-clamp-2 leading-relaxed">
                          {weapon.description}
                        </p>

                        {/* Quick Stats visualizer */}
                        <div className="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-gray-800/60 text-center">
                          <div className="bg-[#1c232b] p-1.5 rounded">
                            <span className="text-[10px] uppercase font-bold text-gray-500 tracking-wider block">Dmg</span>
                            <span className="text-xs font-mono font-bold text-gray-200">{weapon.baseStats.damage}</span>
                          </div>
                          <div className="bg-[#1c232b] p-1.5 rounded">
                            <span className="text-[10px] uppercase font-bold text-gray-500 tracking-wider block">Mob</span>
                            <span className="text-xs font-mono font-bold text-gray-200">{weapon.baseStats.mobility}</span>
                          </div>
                          <div className="bg-[#1c232b] p-1.5 rounded">
                            <span className="text-[10px] uppercase font-bold text-gray-500 tracking-wider block">Rng</span>
                            <span className="text-xs font-mono font-bold text-gray-200">{weapon.baseStats.range}</span>
                          </div>
                        </div>
                      </div>

                      {/* Equip Button CTA */}
                      <button
                        onClick={() => onEquipWeapon(weapon)}
                        className="mt-4 w-full bg-[#1e252d] hover:bg-yellow-500 hover:text-black transition-all py-2 rounded font-semibold text-xs tracking-wider text-yellow-500 flex items-center justify-center gap-1.5 cursor-pointer border border-yellow-500/15 hover:border-transparent"
                      >
                        Load Into Gunsmith
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
