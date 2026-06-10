import { useState, useEffect } from "react";
import { Weapon, WeaponCategory, Attachment, AttachmentSlot, StatModifier } from "../types";
import { WEAPONS, ATTACHMENTS } from "../data";
import { Sliders, CheckCircle, Brain, Info, Sword, Wind, Loader2, ShieldCheck, AlertCircle, PlusCircle, Trash2, ArrowRight } from "lucide-react";

interface GunsmithBuilderProps {
  equippedWeapon?: Weapon;
}

interface AIAnalysisResult {
  buildName: string;
  matchRating: number;
  tierRating: string;
  summary: string;
  pros: string[];
  cons: string[];
  alternativeAttachments: string[];
  recommendedPerks: string[];
  playstyleScore: {
    cqb: number;
    range: number;
    speed: number;
    stealth: number;
  };
}

export default function GunsmithBuilder({ equippedWeapon }: GunsmithBuilderProps) {
  // Weapon choice state
  const [selectedWeapon, setSelectedWeapon] = useState<Weapon>(equippedWeapon || WEAPONS[0]);

  // Sync if weapon was selected from Meta Tier List
  useEffect(() => {
    if (equippedWeapon) {
      setSelectedWeapon(equippedWeapon);
    }
  }, [equippedWeapon]);

  // Equipped Attachments state
  const [selectedAttachments, setSelectedAttachments] = useState<Partial<Record<AttachmentSlot, Attachment>>>({});

  // Active slot open for selection in bottom drawer
  const [activeSlot, setActiveSlot] = useState<AttachmentSlot | null>(null);

  // Playstyle input state
  const [playstyleInput, setPlaystyleInput] = useState<string>("Aggressive slide-strafing close-quarters combat");

  // AI evaluation states
  const [analysisResult, setAnalysisResult] = useState<AIAnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [errorText, setErrorText] = useState<string | null>(null);

  // Count equipped slots
  const equippedCount = Object.keys(selectedAttachments).length;

  // Clear all attachments
  const handleClearAll = () => {
    setSelectedAttachments({});
    setAnalysisResult(null);
    setErrorText(null);
  };

  // Select an attachment
  const handleSelectAttachment = (slot: AttachmentSlot, attachment: Attachment) => {
    if (selectedAttachments[slot]?.id === attachment.id) {
      // Toggle off
      const updated = { ...selectedAttachments };
      delete updated[slot];
      setSelectedAttachments(updated);
    } else {
      // Check maximum limit of 5 attachments in CODM
      if (equippedCount >= 5 && !selectedAttachments[slot]) {
        alert("CODM Gunsmith Rules: Standard loadouts allow a maximum of exactly 5 attachments total. Please remove another attachment first.");
        return;
      }
      setSelectedAttachments({
        ...selectedAttachments,
        [slot]: attachment
      });
    }
    setAnalysisResult(null); // Reset analysis on loadout adjustments to enforce fresh evaluation
  };

  // Remove single slot
  const handleRemoveSlot = (slot: AttachmentSlot) => {
    const updated = { ...selectedAttachments };
    delete updated[slot];
    setSelectedAttachments(updated);
    setAnalysisResult(null);
  };

  // Calculate dynamic stats
  const calculateModifiedStat = (statName: keyof Weapon["baseStats"]) => {
    let value = selectedWeapon.baseStats[statName];
    (Object.values(selectedAttachments) as (Attachment | undefined)[]).forEach((att) => {
      if (att && att.statsMultiplier) {
        const mod = att.statsMultiplier[statName] || 0;
        value += mod;
      }
    });
    // Bounded stats thresholds
    return Math.max(5, Math.min(130, value));
  };

  const getStatChangeText = (statName: keyof Weapon["baseStats"]) => {
    let change = 0;
    (Object.values(selectedAttachments) as (Attachment | undefined)[]).forEach((att) => {
      if (att && att.statsMultiplier) {
        change += att.statsMultiplier[statName] || 0;
      }
    });
    if (change === 0) return "";
    return change > 0 ? `+${change}` : `${change}`;
  };

  // Request server action for AI evaluate
  const handleAIAnalyze = async () => {
    setIsAnalyzing(true);
    setErrorText(null);

    // Parse simple layout of selection names
    const attachmentsSummary: Record<string, string> = {};
    (Object.entries(selectedAttachments) as [string, Attachment | undefined][]).forEach(([slot, att]) => {
      if (att) {
        attachmentsSummary[slot] = att.name;
      }
    });

    try {
      const response = await fetch("/api/gunsmith/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          weaponName: selectedWeapon.name,
          category: selectedWeapon.category,
          baseStats: selectedWeapon.baseStats,
          selectedAttachments: attachmentsSummary,
          playstyle: playstyleInput
        })
      });

      if (!response.ok) {
        throw new Error("Failed to communicate with CODM tactics analyzer.");
      }

      const data = await response.json();
      setAnalysisResult(data);
    } catch (err: any) {
      console.error(err);
      setErrorText("Our high-frequency tactical connection is busy. Please try generating again shortly.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const slotsList: AttachmentSlot[] = ["Muzzle", "Barrel", "Stock", "Laser", "Underbarrel", "Ammunition", "RearGrip", "Perk"];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* LEFT SECTION - Weapons List & Stats Visualizer */}
      <div className="lg:col-span-4 space-y-6">
        {/* Weapon selector widget */}
        <div className="bg-[#12161a] border border-gray-800 p-4 rounded-xl">
          <label className="text-xs text-gray-400 font-mono uppercase tracking-wider block mb-2">
            Base Primary Weapon
          </label>
          <select
            value={selectedWeapon.id}
            onChange={(e) => {
              const weapon = WEAPONS.find((w) => w.id === e.target.value);
              if (weapon) {
                setSelectedWeapon(weapon);
                handleClearAll();
              }
            }}
            className="w-full bg-[#161b21] hover:bg-[#1b2129] border border-gray-800 rounded-lg p-3 text-sm text-white font-semibold focus:border-yellow-500/50 outline-none transition-all cursor-pointer"
          >
            {WEAPONS.map((w) => (
              <option key={w.id} value={w.id}>
                {w.name} ({w.category})
              </option>
            ))}
          </select>
          <p className="text-[11px] text-gray-400 mt-2 italic leading-relaxed">
            {selectedWeapon.description}
          </p>
        </div>

        {/* Dynamic STATS PANEL with incremental green/red visual metrics */}
        <div className="bg-[#12161a] border border-gray-800 p-5 rounded-xl shadow-xl space-y-4">
          <div className="flex justify-between items-center border-b border-gray-800/60 pb-3">
            <h3 className="text-sm font-semibold text-white tracking-wider font-mono uppercase flex items-center gap-2">
              <Sliders className="w-4 h-4 text-yellow-500" />
              Dynamic Attributes
            </h3>
            <span className="text-[10px] font-mono bg-yellow-500/10 text-yellow-500 border border-yellow-500/20 px-2 py-0.5 rounded uppercase font-bold">
              Slots: {equippedCount} / 5
            </span>
          </div>

          <div className="space-y-3.5 text-xs">
            {/* DAMAGE */}
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-gray-400 font-medium">DAMAGE</span>
                <span className="font-mono text-gray-200">
                  {calculateModifiedStat("damage")}{" "}
                  <span className="text-green-400 font-bold ml-1">
                    {getStatChangeText("damage")}
                  </span>
                </span>
              </div>
              <div className="h-2 bg-[#1b2229] rounded-full overflow-hidden relative">
                <div
                  className="h-full bg-yellow-500 transition-all duration-300"
                  style={{ width: `${(calculateModifiedStat("damage") / 120) * 100}%` }}
                />
              </div>
            </div>

            {/* FIRE RATE */}
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-gray-400 font-medium">FIRE RATE</span>
                <span className="font-mono text-gray-200">
                  {calculateModifiedStat("fireRate")}{" "}
                  <span className="text-green-400 font-bold ml-1">
                    {getStatChangeText("fireRate")}
                  </span>
                </span>
              </div>
              <div className="h-2 bg-[#1b2229] rounded-full overflow-hidden relative">
                <div
                  className="h-full bg-yellow-500 transition-all duration-300"
                  style={{ width: `${(calculateModifiedStat("fireRate") / 120) * 100}%` }}
                />
              </div>
            </div>

            {/* ACCURACY */}
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-gray-400 font-medium">BARREL ACCURACY</span>
                <span className="font-mono text-gray-200">
                  {calculateModifiedStat("accuracy")}{" "}
                  <span className={`font-bold ml-1 ${getStatChangeText("accuracy").includes("-") ? "text-red-500" : "text-green-400"}`}>
                    {getStatChangeText("accuracy")}
                  </span>
                </span>
              </div>
              <div className="h-2 bg-[#1b2229] rounded-full overflow-hidden relative">
                <div
                  className="h-full bg-yellow-500 transition-all duration-300"
                  style={{ width: `${(calculateModifiedStat("accuracy") / 120) * 100}%` }}
                />
              </div>
            </div>

            {/* MOBILITY */}
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-gray-400 font-medium">MOBILITY & ADS</span>
                <span className="font-mono text-gray-200">
                  {calculateModifiedStat("mobility")}{" "}
                  <span className={`font-bold ml-1 ${getStatChangeText("mobility").includes("-") ? "text-red-500" : "text-green-400"}`}>
                    {getStatChangeText("mobility")}
                  </span>
                </span>
              </div>
              <div className="h-2 bg-[#1b2229] rounded-full overflow-hidden relative">
                <div
                  className="h-full bg-yellow-500 transition-all duration-300"
                  style={{ width: `${(calculateModifiedStat("mobility") / 120) * 100}%` }}
                />
              </div>
            </div>

            {/* RANGE */}
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-gray-400 font-medium font-mono">RANGE DEPT</span>
                <span className="font-mono text-gray-200">
                  {calculateModifiedStat("range")}{" "}
                  <span className={`font-bold ml-1 ${getStatChangeText("range").includes("-") ? "text-red-500" : "text-green-400"}`}>
                    {getStatChangeText("range")}
                  </span>
                </span>
              </div>
              <div className="h-2 bg-[#1b2229] rounded-full overflow-hidden relative">
                <div
                  className="h-full bg-yellow-500 transition-all duration-300"
                  style={{ width: `${(calculateModifiedStat("range") / 120) * 100}%` }}
                />
              </div>
            </div>

            {/* RECOIL CONTROL */}
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-gray-400 font-medium">CONTROL RECOIL</span>
                <span className="font-mono text-gray-200">
                  {calculateModifiedStat("control")}{" "}
                  <span className={`font-bold ml-1 ${getStatChangeText("control").includes("-") ? "text-red-500" : "text-green-400"}`}>
                    {getStatChangeText("control")}
                  </span>
                </span>
              </div>
              <div className="h-2 bg-[#1b2229] rounded-full overflow-hidden relative">
                <div
                  className="h-full bg-yellow-500 transition-all duration-300"
                  style={{ width: `${(calculateModifiedStat("control") / 120) * 100}%` }}
                />
              </div>
            </div>
          </div>

          {/* Quick Clear trigger */}
          {equippedCount > 0 && (
            <button
              onClick={handleClearAll}
              className="w-full mt-2 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all cursor-pointer border border-red-500/10"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Reset Gunsmith Loadout
            </button>
          )}
        </div>
      </div>

      {/* CENTRAL / RIGHT SECTION - Slot Builder and AI Advisor result */}
      <div className="lg:col-span-8 space-y-6">
        {/* Selected Weapon display & Attachments trigger grid */}
        <div className="bg-[#12161a] border border-gray-800 p-5 rounded-xl shadow-xl">
          <div className="mb-4">
            <span className="text-[10px] font-mono text-gray-500 block uppercase">Gunsmith Workbench</span>
            <h3 className="text-lg font-bold text-white tracking-tight flex items-center gap-2">
              Modular Attachments Panel
            </h3>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {slotsList.map((slot) => {
              const equipped = selectedAttachments[slot];
              return (
                <div
                  key={slot}
                  className={`border rounded-lg p-3 flex flex-col justify-between h-24 transition-all relative group ${
                    equipped
                      ? "bg-yellow-500/5 hover:bg-yellow-500/10 border-yellow-500/35"
                      : "bg-[#161b21] hover:bg-[#1b2129] border-gray-800"
                  }`}
                >
                  <div>
                    <span className="text-[9px] font-mono text-gray-500 uppercase block">{slot}</span>
                    <h4 className="font-bold text-xs text-white mt-1 leading-snug line-clamp-2">
                      {equipped ? equipped.name : "EMPTY / BASE"}
                    </h4>
                  </div>

                  <div className="flex justify-between items-center mt-2">
                    {equipped ? (
                      <button
                        onClick={() => handleRemoveSlot(slot)}
                        className="text-[10px] text-red-400 hover:text-red-300 font-bold uppercase transition-colors cursor-pointer"
                      >
                        Remove
                      </button>
                    ) : (
                      <button
                        onClick={() => setActiveSlot(slot)}
                        className="text-[10px] text-yellow-500 hover:text-yellow-400 font-bold uppercase flex items-center gap-0.5 cursor-pointer transition-colors"
                      >
                        <PlusCircle className="w-3 h-3" /> Select
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Attachment Selection Overlay (Dynamic drawers) */}
        {activeSlot && (
          <div className="bg-[#171c22] border border-yellow-500/20 p-5 rounded-xl animate-fade-in space-y-4">
            <div className="flex justify-between items-center border-b border-gray-800 pb-2">
              <div>
                <h4 className="font-bold text-sm text-white flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-yellow-500" />
                  Select {activeSlot} Attachment
                </h4>
                <p className="text-[10px] text-gray-400 mt-0.5">
                  Maximum of 5 slots. Selected: {equippedCount}
                </p>
              </div>
              <button
                onClick={() => setActiveSlot(null)}
                className="text-xs text-gray-400 hover:text-white uppercase font-mono font-bold cursor-pointer"
              >
                Close (Esc)
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-64 overflow-y-auto">
              {(ATTACHMENTS[activeSlot] || []).map((att) => {
                const isEquipped = selectedAttachments[activeSlot]?.id === att.id;
                return (
                  <button
                    key={att.id}
                    onClick={() => {
                      handleSelectAttachment(activeSlot, att);
                      setActiveSlot(null);
                    }}
                    className={`p-3 rounded-lg border text-left transition-all ${
                      isEquipped
                        ? "bg-yellow-500/15 border-yellow-500/40 text-white"
                        : "bg-[#1b2229] hover:bg-[#212a32] border-gray-800 text-gray-400"
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <h5 className="font-bold text-xs text-white">{att.name}</h5>
                      <span className="text-[9px] font-mono text-gray-500">{att.slot}</span>
                    </div>
                    <p className="text-[10px] text-gray-400 mt-1 line-clamp-2 leading-relaxed">{att.description}</p>

                    {/* Pro / Cons bullet list */}
                    <div className="grid grid-cols-2 gap-2 mt-2 pt-2 border-t border-gray-800/60 text-[9px] font-mono">
                      <div>
                        {att.positives.map((p, i) => (
                          <span key={i} className="text-green-400 block">+ {p}</span>
                        ))}
                      </div>
                      <div>
                        {att.negatives.map((n, i) => (
                          <span key={i} className="text-red-400 block">- {n}</span>
                        ))}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* AI TACTICAL ADVISOR SECTION - Dynamic full stack evaluate */}
        <div className="bg-[#12161a] border border-gray-800 rounded-xl p-6 shadow-2xl space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-800 pb-4">
            <div>
              <h3 className="font-bold text-white flex items-center gap-2">
                <Brain className="w-5 h-5 text-yellow-500" />
                Gemini AI Gunsmith Tactician
              </h3>
              <p className="text-xs text-gray-400 mt-0.5">
                Analyze attachments synergy, metagame position, and request e-sports optimization tactics.
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-xs text-gray-400 font-semibold block">Specify Your Intended Combat Role / Playstyle</label>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={playstyleInput}
                onChange={(e) => setPlaystyleInput(e.target.value)}
                placeholder="e.g. passive long-range sniper, close-quarters rush-and-run SMG..."
                className="flex-1 bg-[#161b21] border border-gray-800/80 rounded-lg p-3 text-xs text-white focus:border-yellow-500/50 outline-none transition-all placeholder:text-gray-600 font-sans"
              />
              <button
                onClick={handleAIAnalyze}
                disabled={isAnalyzing}
                className="bg-yellow-500 hover:bg-yellow-400 text-black font-extrabold text-xs px-5 py-3 rounded-lg flex items-center justify-center gap-1.5 transition-all whitespace-nowrap cursor-pointer disabled:bg-gray-800 disabled:text-gray-500 uppercase tracking-wider"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    DECRYPTING INTEL...
                  </>
                ) : (
                  <>
                    Analyze Loadout
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </div>

          {/* AI Output visual interface */}
          {isAnalyzing && (
            <div className="bg-[#151a1f] border border-yellow-500/10 rounded-lg p-8 text-center space-y-3 animate-pulse">
              <Loader2 className="w-8 h-8 text-yellow-500 animate-spin mx-auto" />
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-white tracking-wider font-mono uppercase">
                  CALIBRATING CROSSHAIR COEFFICIENTS...
                </h4>
                <p className="text-xs text-gray-500 font-mono">
                  Evaluating flinch decay ratios and recoil vectors with server-side Gemini.
                </p>
              </div>
            </div>
          )}

          {errorText && (
            <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-4 rounded-lg text-xs flex items-center gap-2 animate-fade-in">
              <AlertCircle className="w-4.5 h-4.5 shrink-0" />
              <span>{errorText}</span>
            </div>
          )}

          {analysisResult && !isAnalyzing && (
            <div className="bg-[#14191d] border border-gray-800/60 rounded-xl p-5 space-y-5 animate-fade-in">
              {/* Header metrics card */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-gray-800 pb-4 gap-4">
                <div>
                  <span className="text-[9px] font-mono text-yellow-500 uppercase tracking-widest block font-bold">
                    Tactical Variant Identified
                  </span>
                  <h4 className="text-lg font-bold text-white tracking-tight mt-0.5">
                    {analysisResult.buildName}
                  </h4>
                </div>

                <div className="flex gap-3">
                  <div className="bg-[#1a222a] border border-gray-800 px-3.5 py-2 rounded text-center">
                    <span className="text-[8px] font-mono text-gray-500 block uppercase font-bold">SYNERGY</span>
                    <span className="text-sm font-mono font-black text-green-400">
                      {analysisResult.matchRating}%
                    </span>
                  </div>
                  <div className="bg-[#1a222a] border border-gray-800 px-3.5 py-2 rounded text-center">
                    <span className="text-[8px] font-mono text-gray-500 block uppercase font-bold">TIER</span>
                    <span className="text-sm font-mono font-black text-yellow-500">
                      {analysisResult.tierRating}
                    </span>
                  </div>
                </div>
              </div>

              {/* Summary critique */}
              <p className="text-xs text-gray-300 leading-relaxed italic bg-[#1c222a] border border-gray-800/40 p-4.5 rounded-lg border-l-2 border-l-yellow-500">
                "{analysisResult.summary}"
              </p>

              {/* Dynamic playstyle suitability bars */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                <div className="bg-[#161c21] p-3 rounded-lg border border-gray-800/60">
                  <span className="text-[9px] font-mono text-gray-500 block font-bold">CLOSE QUARTERS</span>
                  <span className="text-lg font-mono font-extrabold text-white">
                    {analysisResult.playstyleScore.cqb}/10
                  </span>
                </div>
                <div className="bg-[#161c21] p-3 rounded-lg border border-gray-800/60">
                  <span className="text-[9px] font-mono text-gray-500 block font-bold">LONG RANGE</span>
                  <span className="text-lg font-mono font-extrabold text-white">
                    {analysisResult.playstyleScore.range}/10
                  </span>
                </div>
                <div className="bg-[#161c21] p-3 rounded-lg border border-gray-800/60">
                  <span className="text-[9px] font-mono text-gray-500 block font-bold">ADS & SPEED</span>
                  <span className="text-lg font-mono font-extrabold text-white">
                    {analysisResult.playstyleScore.speed}/10
                  </span>
                </div>
                <div className="bg-[#161c21] p-3 rounded-lg border border-gray-800/60">
                  <span className="text-[9px] font-mono text-gray-500 block font-bold">STEALTH RATING</span>
                  <span className="text-lg font-mono font-extrabold text-white">
                    {analysisResult.playstyleScore.stealth}/10
                  </span>
                </div>
              </div>

              {/* Pros & Cons detailed mechanical listing */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs pt-2">
                <div className="space-y-2">
                  <h5 className="font-bold text-white flex items-center gap-1.5 font-mono uppercase tracking-wider text-[10px] text-green-400">
                    <CheckCircle className="w-3.5 h-3.5" /> Core Synergy Advantages
                  </h5>
                  <div className="space-y-1 bg-green-500/5 p-3 rounded border border-green-500/10">
                    {analysisResult.pros.map((pro, idx) => (
                      <span key={idx} className="block text-gray-300 leading-relaxed">
                        • {pro}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <h5 className="font-bold text-white flex items-center gap-1.5 font-mono uppercase tracking-wider text-[10px] text-red-400">
                    <AlertCircle className="w-3.5 h-3.5" /> Operator Vulnerabilities
                  </h5>
                  <div className="space-y-1 bg-red-500/5 p-3 rounded border border-red-500/10">
                    {analysisResult.cons.map((con, idx) => (
                      <span key={idx} className="block text-gray-300 leading-relaxed">
                        • {con}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* E-sports Optimization suggestions */}
              <div className="pt-4 border-t border-gray-800 space-y-3.5">
                <h5 className="font-bold text-white text-[11px] font-mono uppercase tracking-wider">
                  Championship Tier Tuning Suggestions
                </h5>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="bg-[#171d24] border border-gray-800 p-3.5 rounded-lg space-y-1.5">
                    <span className="text-[10px] font-mono text-yellow-500 block font-bold uppercase">Alternative Optics / Bodys</span>
                    {analysisResult.alternativeAttachments.map((rec, i) => (
                      <div key={i} className="text-gray-300 leading-relaxed">• {rec}</div>
                    ))}
                  </div>

                  <div className="bg-[#171d24] border border-gray-800 p-3.5 rounded-lg space-y-1.5">
                    <span className="text-[10px] font-mono text-blue-400 block font-bold uppercase">Recommended Perk Deck</span>
                    <div className="flex flex-wrap gap-1.5 mt-1">
                      {analysisResult.recommendedPerks.map((per, i) => (
                        <span key={i} className="bg-[#1e252d] border border-gray-800 px-2 py-1 rounded text-[10px] font-mono text-gray-300">
                          {per}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
