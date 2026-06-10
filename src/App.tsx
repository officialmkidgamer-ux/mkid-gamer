import { useState } from "react";
import { Weapon } from "./types";
import MetaTierList from "./components/MetaTierList";
import GunsmithBuilder from "./components/GunsmithBuilder";
import MapDirectory from "./components/MapDirectory";
import LoadoutBuilder from "./components/LoadoutBuilder";
import RankCalculator from "./components/RankCalculator";
import { Crosshair, Award, Map, ShieldAlert, Trophy, Layers, Disc3 } from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState<"gunsmith" | "meta" | "maps" | "loadout" | "promos">("gunsmith");
  
  // High fidelity synced state to transfer weapon from Tier List → Gunsmith Panel
  const [transferredWeapon, setTransferredWeapon] = useState<Weapon | undefined>(undefined);

  const handleEquipFromMeta = (weapon: Weapon) => {
    setTransferredWeapon(weapon);
    setActiveTab("gunsmith");
  };

  return (
    <div className="min-h-screen bg-[#0b0e11] text-gray-100 flex flex-col font-sans selection:bg-yellow-500 selection:text-black">
      {/* Visual Top Accent Border */}
      <div className="h-1.5 w-full bg-gradient-to-r from-yellow-500 via-orange-500 to-yellow-600 shadow-md" />

      {/* Primary Header Command Bar */}
      <header className="bg-[#12161a] border-b border-gray-800/80 sticky top-0 z-50 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4.5 flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* Logo Brand with animated crosshair emblem */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded bg-gradient-to-br from-yellow-500 to-orange-600 flex items-center justify-center border border-yellow-500/30 shadow relative group">
              <Crosshair className="w-5 h-5 text-black animate-pulse" />
              <div className="absolute inset-0 border border-white/10 rounded animate-ping pointer-events-none scale-75 opacity-15" />
            </div>
            <div>
              <h1 className="text-lg font-black tracking-wider text-white uppercase font-sans flex items-center gap-1.5">
                CODM Intel <span className="text-yellow-500 font-extrabold text-[11px] bg-yellow-500/10 px-1.5 py-0.5 rounded border border-yellow-500/20 tracking-normal font-mono uppercase">COMPANION</span>
              </h1>
              <p className="text-[10px] text-gray-500 uppercase tracking-widest font-mono font-bold mt-0.5">
                Tactical Gunsmith & Strategy Advisor
              </p>
            </div>
          </div>

          {/* Quick status details */}
          <div className="flex items-center gap-3 text-xs text-gray-400 font-mono">
            <div className="flex items-center gap-1.5 bg-[#171c21] border border-gray-800/80 px-3 py-1.5 rounded">
              <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full animate-pulse" />
              <span className="font-extrabold text-yellow-500 uppercase">META: ONLINE</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Container Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* Dynamic Navigation Tabs menu */}
        <div className="bg-[#12161a] border border-gray-800/60 p-2 rounded-xl shadow-lg flex flex-wrap gap-1 md:flex-nowrap">
          
          <button
            onClick={() => setActiveTab("gunsmith")}
            className={`flex-1 py-3 px-4 rounded-lg font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2.5 transition-all cursor-pointer ${
              activeTab === "gunsmith"
                ? "bg-gradient-to-r from-yellow-500 to-yellow-600 text-black shadow-md font-extrabold"
                : "bg-transparent text-gray-400 hover:text-white hover:bg-[#161b21]"
            }`}
          >
            <Crosshair className="w-4 h-4 shrink-0" />
            Gunsmith Bench
          </button>

          <button
            onClick={() => setActiveTab("meta")}
            className={`flex-1 py-3 px-4 rounded-lg font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2.5 transition-all cursor-pointer ${
              activeTab === "meta"
                ? "bg-gradient-to-r from-yellow-500 to-yellow-600 text-black shadow-md font-extrabold"
                : "bg-transparent text-gray-400 hover:text-white hover:bg-[#161b21]"
            }`}
          >
            <Award className="w-4 h-4 shrink-0" />
            Vanguard Meta
          </button>

          <button
            onClick={() => setActiveTab("maps")}
            className={`flex-1 py-3 px-4 rounded-lg font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2.5 transition-all cursor-pointer ${
              activeTab === "maps"
                ? "bg-gradient-to-r from-yellow-500 to-yellow-600 text-black shadow-md font-extrabold"
                : "bg-transparent text-gray-400 hover:text-white hover:bg-[#161b21]"
            }`}
          >
            <Map className="w-4 h-4 shrink-0" />
            Tactical Maps
          </button>

          <button
            onClick={() => setActiveTab("loadout")}
            className={`flex-1 py-3 px-4 rounded-lg font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2.5 transition-all cursor-pointer ${
              activeTab === "loadout"
                ? "bg-gradient-to-r from-yellow-500 to-yellow-600 text-black shadow-md font-extrabold"
                : "bg-transparent text-gray-400 hover:text-white hover:bg-[#161b21]"
            }`}
          >
            <Layers className="w-4 h-4 shrink-0" />
            Class Loadout
          </button>

          <button
            onClick={() => setActiveTab("promos")}
            className={`flex-1 py-3 px-4 rounded-lg font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2.5 transition-all cursor-pointer ${
              activeTab === "promos"
                ? "bg-gradient-to-r from-yellow-500 to-yellow-600 text-black shadow-md font-extrabold"
                : "bg-transparent text-gray-400 hover:text-white hover:bg-[#161b21]"
            }`}
          >
            <Trophy className="w-4 h-4 shrink-0" />
            Rank roadmap
          </button>
        </div>

        {/* Dynamic active screen viewport */}
        <div className="animate-fade-in duration-200">
          {activeTab === "gunsmith" && (
            <GunsmithBuilder equippedWeapon={transferredWeapon} />
          )}

          {activeTab === "meta" && (
            <MetaTierList onEquipWeapon={handleEquipFromMeta} />
          )}

          {activeTab === "maps" && (
            <MapDirectory />
          )}

          {activeTab === "loadout" && (
            <LoadoutBuilder />
          )}

          {activeTab === "promos" && (
            <RankCalculator />
          )}
        </div>
      </main>

      {/* Styled Footer block */}
      <footer className="bg-[#0e1115] border-t border-gray-800/80 py-8 mt-12 text-center text-xs text-gray-500 font-mono">
        <div className="max-w-7xl mx-auto px-4 space-y-2">
          <p>© 2026 CODM Intel Tactical Hub. Powered by Gemini-3.5-Flash.</p>
          <p className="text-[10px] text-gray-600 leading-tight">
            Designed for tournament research and weapon balance calculation. Not affiliated with Activision, Tencent, or Call of Duty Mobile.
          </p>
        </div>
      </footer>
    </div>
  );
}
