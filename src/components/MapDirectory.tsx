import { useState } from "react";
import { CODMMap } from "../types";
import { MAPS } from "../data";
import { Compass, ShieldAlert, Award, Grid, Star, MapPin, CheckCircle } from "lucide-react";

export default function MapDirectory() {
  const [selectedMapId, setSelectedMapId] = useState<string>(MAPS[0].id);
  const selectedMap = MAPS.find((m) => m.id === selectedMapId) || MAPS[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Sidebar - Map Selection Tab */}
      <div className="lg:col-span-4 space-y-3">
        <div className="bg-[#12161a] border border-gray-800 p-4 rounded-xl shadow-md">
          <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-widest font-mono flex items-center gap-2 mb-3">
            <Compass className="w-4 h-4 text-yellow-500" />
            Competitive Maps
          </h3>
          <div className="space-y-1.5">
            {MAPS.map((map) => {
              const isActive = map.id === selectedMapId;
              return (
                <button
                  key={map.id}
                  onClick={() => setSelectedMapId(map.id)}
                  className={`w-full text-left p-3.5 rounded-lg transition-all flex items-center justify-between border ${
                    isActive
                      ? "bg-yellow-500/10 border-yellow-500/30 text-yellow-500 shadow-md"
                      : "bg-[#161b21] hover:bg-[#1b2129] border-gray-800/80 text-gray-300"
                  }`}
                >
                  <div>
                    <h4 className="font-bold text-sm tracking-tight">{map.name}</h4>
                    <span className="text-[10px] uppercase font-mono text-gray-500 mt-1 block">
                      {map.difficulty} Combat
                    </span>
                  </div>
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${
                    map.difficulty === "Easy"
                      ? "border-green-500/25 text-green-400 bg-green-500/5"
                      : map.difficulty === "Medium"
                      ? "border-yellow-500/25 text-yellow-400 bg-yellow-500/5"
                      : "border-red-500/25 text-red-100 bg-red-500/10"
                  }`}>
                    {map.difficulty}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Map Factoid widget */}
        <div className="bg-[#12161a] border border-gray-800 p-4 rounded-xl">
          <div className="flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-yellow-500 shrink-0 mt-0.5" />
            <div>
              <h5 className="text-xs font-bold text-white uppercase tracking-wider font-mono">
                Map Objective Intel
              </h5>
              <p className="text-[11px] text-gray-400 mt-1 leading-relaxed">
                In CODM, spawns automatically flip once an entire team occupies the extreme opposite depth of a map. Keep track of teammate arrows to avoid getting backstabbed!
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Map Visualizer & Tactical analysis */}
      <div className="lg:col-span-8 space-y-6">
        <div className="bg-[#12161a] border border-gray-800 rounded-xl overflow-hidden shadow-2xl">
          {/* Header */}
          <div className="bg-[#171c21] p-6 border-b border-gray-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
                {selectedMap.name} Tactical Intel
              </h2>
              <p className="text-xs text-gray-400 mt-1">{selectedMap.description}</p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {selectedMap.modes.map((mode, idx) => (
                <span
                  key={idx}
                  className="bg-[#1e252d] border border-gray-800 text-gray-300 px-2 py-1 rounded text-[10px] font-mono"
                >
                  {mode}
                </span>
              ))}
            </div>
          </div>

          <div className="p-6 space-y-6">
            {/* Tactical Lanes and styled Map schematic block */}
            <div>
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-widest font-mono mb-3 flex items-center gap-2">
                <Grid className="w-4 h-4 text-yellow-500" />
                Combat Radar Lanes Layout
              </h3>
              
              {/* STYLED CUSTOM COMPASS/MAP GRAPHIC INSTEAD OF PLACEHOLDER */}
              <div className="bg-[#0b0e11] border border-yellow-500/10 rounded-lg p-5 aspect-[16/6] flex flex-col justify-between relative overflow-hidden">
                {/* Visual coordinate Grid lines overlay */}
                <div className="absolute inset-0 grid grid-cols-6 grid-rows-3 opacity-[0.03] pointer-events-none">
                  {Array.from({ length: 18 }).map((_, i) => (
                    <div key={i} className="border-r border-b border-white" />
                  ))}
                </div>

                <div className="flex justify-between items-center text-[10px] text-yellow-500/50 font-mono">
                  <span>SECTOR: 0A-GRID-{selectedMap.id.toUpperCase()}</span>
                  <span>ALTITUDE: 430M</span>
                </div>

                {/* Simulated Radar Lanes map layout visualization */}
                <div className="flex justify-around items-center gap-4 relative z-10 py-2">
                  {selectedMap.lanes.map((lane, idx) => (
                    <div
                      key={idx}
                      className="bg-[#141a20]/90 border border-gray-800/80 rounded-lg p-3.5 text-center flex-1 max-w-[200px] shadow-lg group hover:border-yellow-500/30 transition-all"
                    >
                      <span className="text-[10px] font-mono text-yellow-500 block">LANE 0{idx + 1}</span>
                      <h4 className="text-xs font-bold text-gray-200 mt-1 line-clamp-1">{lane}</h4>
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full mx-auto mt-2 animate-pulse" />
                    </div>
                  ))}
                </div>

                <div className="flex justify-between items-center text-[9px] text-gray-600 font-mono">
                  <span>RADAR LOCK: ACTIVE (100%)</span>
                  <span>TACTICAL SENSOR: FLIR</span>
                </div>
              </div>
            </div>

            {/* Strategic Locations */}
            <div>
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-widest font-mono mb-3 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-yellow-500" />
                Strategic Areas & Chokepoints
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {selectedMap.keyLocations.map((loc, idx) => (
                  <div
                    key={idx}
                    className="bg-[#161b21] border border-gray-800 rounded-lg p-4 space-y-2 hover:border-gray-700/80 transition-all"
                  >
                    <div className="flex items-center justify-between">
                      <span className="bg-yellow-500/10 text-yellow-500 px-2 py-0.5 rounded text-[9px] font-mono uppercase font-bold border border-yellow-500/20">
                        {loc.type}
                      </span>
                    </div>
                    <h4 className="font-bold text-sm text-white tracking-tight">{loc.name}</h4>
                    <p className="text-[11px] text-gray-400 leading-relaxed">{loc.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Professional esports tactics guidelines */}
            <div className="bg-[#151a1f] border border-gray-800/80 rounded-lg p-5">
              <h3 className="text-sm font-semibold text-white tracking-tight flex items-center gap-2 mb-3">
                <Award className="w-4 h-4 text-yellow-500" />
                Legendary League Tactics & Rotations
              </h3>
              <ul className="space-y-2 text-xs text-gray-300 leading-relaxed">
                {selectedMap.tactics.map((tactic, idx) => (
                  <li key={idx} className="flex gap-2 items-start">
                    <CheckCircle className="w-3.5 h-3.5 text-yellow-500 mt-0.5 shrink-0" />
                    <span>{tactic}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
