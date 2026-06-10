import { useState } from "react";
import { Trophy, Star, Shield, HelpCircle, ArrowRight, TrendingUp, Lightbulb, PlayCircle } from "lucide-react";

interface RankTier {
  name: string;
  minPoints: number;
  maxPoints: number;
  tips: string[];
  winBonus: number;
}

const RANK_TIERS: RankTier[] = [
  { name: "Rookie (I - V)", minPoints: 1, maxPoints: 1000, winBonus: 80, tips: ["Always finish daily ranked match missions to get extra safety shields.", "Try standard Team Deathmatch to practice baseline weapon control.", "Activate custom auto-fired features to build crosshair confidence."] },
  { name: "Veteran (I - V)", minPoints: 1001, maxPoints: 2000, winBonus: 70, tips: ["Start learning standard lanes by looking at mini-maps.", "Equip a solid assault rifle like the Kilo 141 to win mid-range fights.", "Avoid chasing enemies into tight buildings without secondary stun grenades."] },
  { name: "Elite (I - V)", minPoints: 2001, maxPoints: 3500, winBonus: 65, tips: ["Familiarize yourself with Hardpoint rotations. Rotations occur every 60 seconds.", "Start sliding rather than just walking to avoid enemy snipers.", "Run Flak Jacket red perk to counter random thermite spam."] },
  { name: "Pro (I - V)", minPoints: 3501, maxPoints: 4500, winBonus: 55, tips: ["Slide-canceling around corners cuts down reaction times.", "Play with friends or activate team mic audio to manage lanes.", "Configure custom Gunsmith weapon layouts explicitly tailored to range or speed (S-Tier guns)."] },
  { name: "Master (I - V)", minPoints: 4501, maxPoints: 6000, winBonus: 50, tips: ["Begin memorizing map chokepoints and standard pre-aim spots.", "Play Search & Destroy; it awards higher XP points but demands strategic patience.", "Always equip the Trophy System to protect Hardpoint zones from air streaks."] },
  { name: "Grandmaster (I - V)", minPoints: 6001, maxPoints: 8000, winBonus: 40, tips: ["Competitive players wallbang wood and thin metals here constantly. Use FMJ rounds.", "Prioritize playing with a standard team to guarantee spawn anchors.", "Dead Silence blue perk is mandatory inside S&D mode to prevent auditory callouts."] },
  { name: "Legendary Tier", minPoints: 8001, maxPoints: 15000, winBonus: 35, tips: ["Focus heavily on positioning and headglitches.", "Master weapon recoil patterns to maintain high accuracy at infinite range.", "Adjust sensitivity curves to track fast slip-strafing opponents."] }
];

export default function RankCalculator() {
  const [currentPoints, setCurrentPoints] = useState<number>(4550); // Master I base
  const [targetLevel, setTargetLevel] = useState<string>("8001"); // Legendary base
  const [typicalWLR, setTypicalWLR] = useState<number>(55); // Win rate %

  const currentTier = RANK_TIERS.find(r => currentPoints >= r.minPoints && currentPoints <= r.maxPoints) || RANK_TIERS[4];
  const targetPointsValue = parseInt(targetLevel);
  const pointsNeeded = Math.max(0, targetPointsValue - currentPoints);

  // Compute estimated matches based on typical CODM point allocation
  // Wins grant positive points, losses take some points.
  // Average win points: around currentTier.winBonus
  // Average loss penalty: Grandmaster takes ~25, Master ~20, Elite ~10.
  const getSimulatedMatchStat = () => {
    if (pointsNeeded === 0) return { matches: 0, wins: 0, losses: 0 };

    const winPoints = currentTier.winBonus;
    const lossPen = currentPoints > 6000 ? 30 : currentPoints > 4500 ? 22 : 12;

    const decimalWLR = typicalWLR / 100;
    const averagePointsPerGame = (winPoints * decimalWLR) - (lossPen * (1 - decimalWLR));

    const finalAveragePoints = averagePointsPerGame <= 0 ? 5 : averagePointsPerGame; // fail-safe if rate is terrible
    const estimatedGames = Math.ceil(pointsNeeded / finalAveragePoints);
    const wins = Math.ceil(estimatedGames * decimalWLR);
    const losses = Math.max(0, estimatedGames - wins);

    return { matches: estimatedGames, wins, losses };
  };

  const simResult = getSimulatedMatchStat();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Parameters Panel */}
      <div className="lg:col-span-5 space-y-6">
        <div className="bg-[#12161a] border border-gray-800 rounded-xl p-5 shadow-xl space-y-4">
          <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-widest font-mono flex items-center gap-2 border-b border-gray-800 pb-3">
            <Trophy className="w-4 h-4 text-yellow-500" />
            Rank Progress Tracker
          </h3>

          {/* Current Rank Points Input */}
          <div className="space-y-2">
            <label className="text-xs text-gray-400 block font-semibold">Current Ranked Points (XP)</label>
            <div className="relative">
              <input
                type="number"
                min="1"
                max="20000"
                value={currentPoints}
                onChange={(e) => setCurrentPoints(Math.max(1, parseInt(e.target.value) || 0))}
                className="w-full bg-[#161b21] hover:bg-[#1b2129] border border-gray-800 rounded-lg p-3 text-sm text-white font-mono focus:border-yellow-500/50 outline-none transition-all pl-12"
              />
              <Shield className="absolute left-4 top-3.5 w-4.5 h-4.5 text-yellow-500" />
            </div>
            <p className="text-[10px] text-gray-500 leading-relaxed font-mono">
              Tier Level: <span className="text-yellow-500 font-bold">{currentTier.name}</span>
            </p>
          </div>

          {/* Target Tier Selection */}
          <div className="space-y-2">
            <label className="text-xs text-gray-400 block font-semibold">Goal Ranked Target</label>
            <select
              value={targetLevel}
              onChange={(e) => setTargetLevel(e.target.value)}
              className="w-full bg-[#161b21] hover:bg-[#1b2129] border border-gray-800 rounded-lg p-3 text-sm text-white focus:border-yellow-500/50 outline-none font-mono cursor-pointer transition-all"
            >
              <option value="3501">Pro I (3,501 pts)</option>
              <option value="4501">Master I (4,501 pts)</option>
              <option value="6001">Grandmaster I (6,001 pts)</option>
              <option value="8001">Legendary Tier (8,001 pts)</option>
              <option value="12000">Competitive Legend (12,000 pts)</option>
            </select>
          </div>

          {/* Typical WLR Percentage bar */}
          <div className="space-y-2 pt-2">
            <div className="flex justify-between items-center text-xs">
              <span className="text-gray-400 font-semibold">Estimated Win Rate</span>
              <span className="font-mono text-yellow-500 font-bold">{typicalWLR}%</span>
            </div>
            <input
              type="range"
              min="35"
              max="95"
              value={typicalWLR}
              onChange={(e) => setTypicalWLR(parseInt(e.target.value))}
              className="w-full accent-yellow-500 cursor-pointer"
            />
            <span className="text-[9px] text-gray-500 block leading-tight font-mono text-right">
              Typical player win rates sit between 48% and 60%
            </span>
          </div>
        </div>

        {/* Dynamic Rank Tier custom advice */}
        <div className="bg-[#12161a] border border-gray-800 rounded-xl p-5">
          <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-widest font-mono mb-3 flex items-center gap-2">
            <Lightbulb className="w-4 h-4 text-yellow-500" />
            Advice for {currentTier.name}
          </h4>
          <ul className="space-y-2 text-xs text-gray-300 leading-relaxed">
            {currentTier.tips.map((tip, idx) => (
              <li key={idx} className="flex gap-2 items-start">
                <span className="text-yellow-500 mt-0.5 font-bold font-mono">0{idx+1}.</span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Analysis Output Dashboard */}
      <div className="lg:col-span-7 space-y-6">
        <div className="bg-[#12161a] border border-gray-800 rounded-xl overflow-hidden shadow-2xl p-6 space-y-6">
          <div className="flex justify-between items-start border-b border-gray-800 pb-4">
            <div>
              <h2 className="text-xl font-bold text-white tracking-tight">Tactical Roadmap Analysis</h2>
              <p className="text-xs text-gray-400 mt-0.5">Estimated roadmap stats to reach your next tier milestone.</p>
            </div>
            <TrendingUp className="w-5 h-5 text-yellow-500 stroke-[2.5]" />
          </div>

          {/* Stats calculations column */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {pointsNeeded > 0 ? (
              <>
                <div className="bg-[#161b21] border border-gray-800 p-4 rounded-lg text-center space-y-1">
                  <span className="text-[10px] uppercase font-mono tracking-wider text-gray-500 block">XP points Needed</span>
                  <span className="text-2xl font-extrabold text-red-500 font-mono">
                    +{pointsNeeded.toLocaleString()}
                  </span>
                  <span className="text-[10px] text-gray-400 block font-mono">Rank Points</span>
                </div>

                <div className="bg-[#161b21] border border-gray-800 p-4 rounded-lg text-center space-y-1">
                  <span className="text-[10px] uppercase font-mono tracking-wider text-gray-500 block">Estimated Games</span>
                  <span className="text-2xl font-extrabold text-yellow-500 font-mono">
                    ~{simResult.matches}
                  </span>
                  <span className="text-[11px] text-gray-400 block font-mono">
                    {simResult.wins} Wins | {simResult.losses} Losses
                  </span>
                </div>
              </>
            ) : (
              <div className="col-span-2 bg-yellow-500/10 border border-yellow-500/30 text-yellow-500 rounded-lg p-5 text-center">
                <h4 className="font-bold text-sm">GOAL ACHIEVED!</h4>
                <p className="text-xs mt-1 text-gray-300 leading-relaxed">
                  You have already surpassed or matched your target ranked points value. Get ready for higher legendary lobbies!
                </p>
              </div>
            )}
          </div>

          {/* Recommended Mode checklist */}
          <div className="bg-[#1c2229] border border-yellow-500/10 rounded-lg p-5">
            <h4 className="font-bold text-white text-xs tracking-wider uppercase font-mono mb-2">
              Highly Recommended Ranked Mode
            </h4>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <span className="text-yellow-500 font-extrabold text-sm font-mono block">SEARCH & DESTROY (S&D)</span>
                <p className="text-[11px] text-gray-400 mt-1 leading-relaxed">
                  Search & Destroy awards significantly larger base ranked points per player match compared to general Team DeathMatch. Each round victory translates to solid bonus score allocations!
                </p>
              </div>
              <span className="bg-yellow-500/10 text-yellow-500 border border-yellow-500/20 px-3 py-1.5 rounded font-mono text-xs whitespace-nowrap">
                +80 pts / Win Average
              </span>
            </div>
          </div>

          {/* Quick Rank Tier definitions helper */}
          <div>
            <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-widest font-mono mb-2.5">
              XP Point Limits Reference
            </h4>
            <div className="space-y-1 text-xs">
              <div className="flex justify-between p-2 hover:bg-[#161b21]/40 rounded transition-colors">
                <span className="text-gray-400">Rookie to Veteran Threshold</span>
                <span className="font-mono text-gray-200">1,000 XP</span>
              </div>
              <div className="flex justify-between p-2 hover:bg-[#161b21]/40 rounded transition-colors">
                <span className="text-gray-400">Veteran to Elite Threshold</span>
                <span className="font-mono text-gray-200">2,000 XP</span>
              </div>
              <div className="flex justify-between p-2 hover:bg-[#161b21]/40 rounded transition-colors">
                <span className="text-gray-400">Elite to Pro Threshold</span>
                <span className="font-mono text-gray-200">3,500 XP</span>
              </div>
              <div className="flex justify-between p-2 hover:bg-[#161b21]/40 rounded transition-colors">
                <span className="text-gray-400">Pro to Master Threshold</span>
                <span className="font-mono text-gray-200">4,500 XP</span>
              </div>
              <div className="flex justify-between p-2 hover:bg-[#161b21]/40 rounded transition-colors">
                <span className="text-gray-400">Master to Grandmaster Threshold</span>
                <span className="font-mono text-gray-200">6,000 XP</span>
              </div>
              <div className="flex justify-between p-2 hover:bg-[#161b21]/40 rounded transition-colors font-bold text-yellow-500">
                <span>Grandmaster to Legendary Threshold</span>
                <span className="font-mono">8,001 XP</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
