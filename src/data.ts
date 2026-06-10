import { Weapon, WeaponCategory, Attachment, AttachmentSlot, CODMMap, Perk, OperatorSkill, Scorestreak } from "./types";

export const WEAPONS: Weapon[] = [
  {
    id: "m13",
    name: "M13",
    category: WeaponCategory.AR,
    description: "Highly accurate assault rifle with an exceptionally high rate of fire and low horizontal recoil. Excel in mid-range combat.",
    baseStats: {
      damage: 24,
      fireRate: 88,
      accuracy: 56,
      mobility: 72,
      range: 52,
      control: 43
    },
    image: "AR"
  },
  {
    id: "kilo141",
    name: "Kilo 141",
    category: WeaponCategory.AR,
    description: "Fully automatic assault rifle with solid damage, reliable recoil control, and fantastic long-range integrity.",
    baseStats: {
      damage: 29,
      fireRate: 68,
      accuracy: 57,
      mobility: 69,
      range: 58,
      control: 54
    },
    image: "AR"
  },
  {
    id: "dlq33",
    name: "DL Q33",
    category: WeaponCategory.SNIPER,
    description: "Standard-issue bolt-action sniper rifle. Highly lethal chest-up, offering the most consistent one-shot potential in the game.",
    baseStats: {
      damage: 90,
      fireRate: 28,
      accuracy: 59,
      mobility: 32,
      range: 99,
      control: 32
    },
    image: "SNIPER"
  },
  {
    id: "cbr4",
    name: "CBR4",
    category: WeaponCategory.SMG,
    description: "Bullpup submachine gun utilizing high-velocity ammunition. Offers highly controllable vertical recoil and deep capacity.",
    baseStats: {
      damage: 24,
      fireRate: 80,
      accuracy: 43,
      mobility: 84,
      range: 47,
      control: 42
    },
    image: "SMG"
  },
  {
    id: "fennec",
    name: "Fennec",
    category: WeaponCategory.SMG,
    description: "Aggressive ultra-high fire-rate SMG. Shreds enemies in close quarters but is balanced by sharp vertical recoil and quick empty mags.",
    baseStats: {
      damage: 23,
      fireRate: 111,
      accuracy: 31,
      mobility: 104,
      range: 40,
      control: 24
    },
    image: "SMG"
  },
  {
    id: "holger26",
    name: "Holger 26",
    category: WeaponCategory.LMG,
    description: "Lightweight modular machine gun. Can be customized into standard AR style or full LMG style. Extremely versatile.",
    baseStats: {
      damage: 31,
      fireRate: 71,
      accuracy: 53,
      mobility: 59,
      range: 60,
      control: 59
    },
    image: "LMG"
  },
  {
    id: "qq9",
    name: "QQ9",
    category: WeaponCategory.SMG,
    description: "Classic fast ADS close-quarters SMG. Relies on agility, powerful hipfire, and heavy shredding within 10 meters.",
    baseStats: {
      damage: 25,
      fireRate: 83,
      accuracy: 40,
      mobility: 91,
      range: 44,
      control: 38
    },
    image: "SMG"
  },
  {
    id: "sks",
    name: "SKS",
    category: WeaponCategory.MARKSMAN,
    description: "Semi-automatic marksman rifle. Rewards high accuracy with reliable 2-shot kills, or a single tapping headshot.",
    baseStats: {
      damage: 60,
      fireRate: 43,
      accuracy: 82,
      mobility: 48,
      range: 78,
      control: 57
    },
    image: "MARKSMAN"
  }
];

export const ATTACHMENTS: Record<AttachmentSlot, Attachment[]> = {
  Muzzle: [
    {
      id: "mono_supp",
      slot: "Muzzle",
      name: "Monolithic Suppressor",
      description: "Stealth firing and increases maximum damage range.",
      positives: ["Silenced", "+10% Damage Range"],
      negatives: ["-5% ADS Bullet Spread", "-8% ADS Time"],
      statsMultiplier: { range: 10, mobility: -6, accuracy: -4 }
    },
    {
      id: "owc_supp",
      slot: "Muzzle",
      name: "OWC Light Suppressor",
      description: "Low-profile lightweight silencer.",
      positives: ["Silenced"],
      negatives: ["-5% Damage Range"],
      statsMultiplier: { range: -5, mobility: 2 }
    },
    {
      id: "rtc_compensator",
      slot: "Muzzle",
      name: "RTC Light Compensator",
      description: "Substantially stabilizes weapon kickback.",
      positives: ["+11% Vertical Recoil Control", "+6% Horizontal Recoil Control"],
      negatives: ["-5% ADS Time", "-4% ADS Bullet Spread"],
      statsMultiplier: { control: 12, accuracy: -4, mobility: -4 }
    }
  ],
  Barrel: [
    {
      id: "owc_marksman",
      slot: "Barrel",
      name: "OWC Marksman",
      description: "Long heavy-barrel optimizing accuracy and deep range combat.",
      positives: ["+20% Damage Range", "+10% Recoil Control", "+5% ADS Bullet Spread"],
      negatives: ["-14% ADS Speed", "-4% Movement Speed"],
      statsMultiplier: { range: 18, control: 10, accuracy: 5, mobility: -12 }
    },
    {
      id: "mip_light",
      slot: "Barrel",
      name: "MIP Light (Short)",
      description: "Compacted short barrel designed for extreme high-speed room-clearing.",
      positives: ["+8% ADS Speed", "+3% Movement Speed"],
      negatives: ["-8% Damage Range", "-5% Recoil Control"],
      statsMultiplier: { mobility: 10, range: -8, control: -5 }
    },
    {
      id: "rtc_recon",
      slot: "Barrel",
      name: "RTC Recon",
      description: "Moderate upgrade in range without heavy weight penalties.",
      positives: ["+10% Damage Range"],
      negatives: ["-4% ADS Speed"],
      statsMultiplier: { range: 10, mobility: -3 }
    }
  ],
  Stock: [
    {
      id: "no_stock",
      slot: "Stock",
      name: "No Stock",
      description: "Removed rear padding for maximum light-weight sprinting speed.",
      positives: ["+15% ADS Speed", "+4% Movement Speed"],
      negatives: ["-10% Recoil Control", "-8% ADS Bullet Spread"],
      statsMultiplier: { mobility: 18, control: -10, accuracy: -8 }
    },
    {
      id: "ykm_combat",
      slot: "Stock",
      name: "YKM Combat Stock",
      description: "Tactical sleek stock designed for quick target acquisition.",
      positives: ["+10% ADS Speed"],
      negatives: ["-6% Recoil Control"],
      statsMultiplier: { mobility: 10, control: -6 }
    },
    {
      id: "rtc_steady",
      slot: "Stock",
      name: "RTC Steady Stock",
      description: "Weighted stable stock to keep sights locked under heavy pressure.",
      positives: ["+8% ADS Bullet Spread", "+15% Flinch Stability", "+5% Recoil Control"],
      negatives: ["-6% ADS Speed", "-2% Movement Speed"],
      statsMultiplier: { accuracy: 8, control: 6, mobility: -8 }
    }
  ],
  Laser: [
    {
      id: "owc_tactical",
      slot: "Laser",
      name: "OWC Laser - Tactical",
      description: "Visible tactical green laser designed for ADS accuracy.",
      positives: ["+8% ADS Speed", "+9% ADS Bullet Spread"],
      negatives: ["Laser visible when ADS"],
      statsMultiplier: { mobility: 8, accuracy: 8 }
    },
    {
      id: "rtc_1mw",
      slot: "Laser",
      name: "RTC Laser 1mW",
      description: "Discreet laser tightening bullet spray from the hip.",
      positives: ["+15% Hipfire Bullet Accuracy"],
      negatives: ["No ADS benefits"],
      statsMultiplier: { accuracy: 6 }
    },
    {
      id: "mip_5mw",
      slot: "Laser",
      name: "MIP Laser 5mW",
      description: "Aggressive visible red laser maximizing hip fire sprint out speed.",
      positives: ["+18% Hipfire Accuracy", "+15% Sprint-to-Fire Speed"],
      negatives: ["Laser visible constantly"],
      statsMultiplier: { accuracy: 8, mobility: 5 }
    }
  ],
  Underbarrel: [
    {
      id: "strike_foregrip",
      slot: "Underbarrel",
      name: "Strike Foregrip",
      description: "Adds vertical stability with minimum drag.",
      positives: ["+6% Vertical Control", "+4% ADS Bullet Spread"],
      negatives: ["-2% Movement Speed"],
      statsMultiplier: { control: 6, accuracy: 4, mobility: -2 }
    },
    {
      id: "ranger_foregrip",
      slot: "Underbarrel",
      name: "Ranger Foregrip",
      description: "Thick hand-grip granting maximum rifle control.",
      positives: ["+12% Recoil Control", "+8% ADS Bullet Spread"],
      negatives: ["-10% ADS Speed", "-4% Movement Speed"],
      statsMultiplier: { control: 12, accuracy: 8, mobility: -10 }
    },
    {
      id: "merc_foregrip",
      slot: "Underbarrel",
      name: "Merc Foregrip",
      description: "Dual-purpose grip for vertical kick and solid hip stability.",
      positives: ["+10% Hipfire Accuracy", "+8% Vertical Recoil Control"],
      negatives: ["-6% ADS Speed"],
      statsMultiplier: { accuracy: 4, control: 8, mobility: -6 }
    }
  ],
  Ammunition: [
    {
      id: "ext_mag_a",
      slot: "Ammunition",
      name: "Large Extended Mag A",
      description: "Significantly broadens magazine payload.",
      positives: ["+15 Magazine Capacity"],
      negatives: ["-4% ADS Speed", "-2% Reload Speed"],
      statsMultiplier: { mobility: -5 }
    },
    {
      id: "fast_reload",
      slot: "Ammunition",
      name: "Fast Reload",
      description: "Custom lightweight loader accelerating mag replacement speed.",
      positives: ["+25% Reload Speed"],
      negatives: ["Lower extra capacity"],
      statsMultiplier: { mobility: 4 }
    },
    {
      id: "disable_ammo",
      slot: "Ammunition",
      name: "FMJ Round Mod",
      description: "Full Metal Jacket ammo, enhancing wall penetration capabilities.",
      positives: ["+Deep Bullet Wall Penetration"],
      negatives: ["No general recoil or cap bonuses"],
      statsMultiplier: { damage: 2 } // bullet wall penetration is dynamic but we add mock damage points
    }
  ],
  RearGrip: [
    {
      id: "gran_grip",
      slot: "RearGrip",
      name: "Granulated Grip Tape",
      description: "Friction tape improving aiming accuracy.",
      positives: ["+11% ADS Bullet Spread"],
      negatives: ["-4% Movement Aiming Speed"],
      statsMultiplier: { accuracy: 10, mobility: -3 }
    },
    {
      id: "stippled_grip",
      slot: "RearGrip",
      name: "Stippled Grip Tape",
      description: "Aggressive texturing for high-speed transition fire.",
      positives: ["+5% ADS Speed", "+10% Sprint-to-Fire Speed"],
      negatives: ["-6% ADS Bullet Spread"],
      statsMultiplier: { mobility: 7, accuracy: -6 }
    },
    {
      id: "rubber_grip",
      slot: "RearGrip",
      name: "Rubberized Grip Tape",
      description: "Elastic tape absorbing vertical gun action.",
      positives: ["+12% Vertical Recoil Control"],
      negatives: ["-5% ADS Bullet Spread"],
      statsMultiplier: { control: 10, accuracy: -5 }
    }
  ],
  Perk: [
    {
      id: "perk_fmj",
      slot: "Perk",
      name: "FMJ (Perk)",
      description: "Wall penetration increases.",
      positives: ["Bullet penetration"],
      negatives: ["Consumes an attachment slot"],
      statsMultiplier: { damage: 1 }
    },
    {
      id: "perk_sleight",
      slot: "Perk",
      name: "Sleight of Hand",
      description: "Accelerate weapon reload.",
      positives: ["+15% Reload Speed"],
      negatives: ["Consumes an attachment slot"],
      statsMultiplier: { mobility: 3 }
    },
    {
      id: "perk_toughness",
      slot: "Perk",
      name: "Toughness Duty",
      description: "Reduce target flinch during combat.",
      positives: ["-25% Hit Flinch"],
      negatives: ["Consumes an attachment slot"],
      statsMultiplier: { accuracy: 4 }
    }
  ]
};

export const MAPS: CODMMap[] = [
  {
    id: "crash",
    name: "Crash",
    description: "Classic multi-tiered map containing narrow alleys, ruined helicopter focal point, and high-rise sniper towers.",
    modes: ["Search & Destroy", "Hardpoint", "Domination", "Team Deathmatch"],
    difficulty: "Medium",
    lanes: ["A-Alley / Sniper Tower", "Middle Helicopter Crash", "B-Shack Lower Gate"],
    keyLocations: [
      { name: "3-Story Building", type: "Defending Point", desc: "Allows full visual command over the central helicopter crash zone." },
      { name: "Helicopter", type: "Active Hardpoint", desc: "Extreme action focus-point covered by high sniper views and Grenade angles." },
      { name: "S&D Bomb Site A", type: "Objective Point", desc: "Tucked inside sandbags behind the 3-Story backyard, highly defensive." }
    ],
    tactics: [
      "Secure the 3-Story skyscraper early to manage the map center.",
      "Beware of grenade rushes through the narrow electronic alley on spawn.",
      "Trophy system placement is vital at the Helicopter Hardpoint due to explosive spam."
    ]
  },
  {
    id: "firing_range",
    name: "Firing Range",
    description: "Military test court showcasing wood barricades, target practices, and direct long sightlanes.",
    modes: ["Hardpoint", "Search & Destroy", "Domination", "Team Deathmatch"],
    difficulty: "Hard",
    lanes: ["Sniper Trailer Lane", "Tin Warehouse Center", "Back target wooden lane"],
    keyLocations: [
      { name: "Wood Tower", type: "Sniper Nest", desc: "A high open platform overlooking spawn sites and central main track." },
      { name: "Trailer", type: "Chokepoint", desc: "Narrow trailer where defensive gunfights always occur during Hardpoint rotations." },
      { name: "Tin Warehouse", type: "Cover Point", desc: "Dense indoor storage protecting users from aerial Scorestreaks." }
    ],
    tactics: [
      "Wallbang the wood partitions with an FMJ perk weapon to compromise campers.",
      "Use smoke grenades to safely cross the sniper-heavy long trailer sightlines.",
      "Control the central wood building to isolate spawn swaps."
    ]
  },
  {
    id: "standoff",
    name: "Standoff",
    description: "Quaint border town with multiple operational streets, gas stations, and two-story bakery apartments.",
    modes: ["Search & Destroy", "Domination", "Hardpoint", "Team Deathmatch"],
    difficulty: "Medium",
    lanes: ["Back Tank Street", "Mid Courtyard", "Gas Station Lane"],
    keyLocations: [
      { name: "Grand Bakery 2nd Floor", type: "Sniper Room", desc: "Overlooks center tractor and bottom gas lane." },
      { name: "Main Tractor", type: "Central Cover", desc: "Focal area for Domination B-site and Hardpoint skirmishes." },
      { name: "Statue Courtyard", type: "Flanking route", desc: "Covered by stone pillars, providing silent route into enemy spawn." }
    ],
    tactics: [
      "Pre-fire the bakery windows with an AR or sniper off the start.",
      "Use trophy systems around the tractor as it's the premium target for thermites.",
      "Utilize the back tank alley for stealthy rotations during Search & Destroy."
    ]
  },
  {
    id: "summit",
    name: "Summit",
    description: "An isolated snowy mountain peak research center featuring high-risk bottomless cliffs and dense snowy runways.",
    modes: ["Search & Destroy", "Hardpoint", "Domination"],
    difficulty: "Hard",
    lanes: ["Cable Car Lane", "Main Research Lobby", "Snowy Underpass"],
    keyLocations: [
      { name: "Main Computer Room", type: "Center Arena", desc: "Multi-layered central workstation with multiple high-tension doorways." },
      { name: "Cable Car Platform", type: "Tactical Flank", desc: "High vulnerability route allowing silent sneaking underneath sniper sectors." },
      { name: "Snowy Balcony", type: "S&D Spot", desc: "Defends S&D site B, provides clear overlook of outer mountain borders." }
    ],
    tactics: [
      "Place trip mines on computer room window frames to catch speedy climbers.",
      "The snowy underpass is a perfect escape path if you are isolated inside the main console room.",
      "Utilize high mobility SMGs here to overwhelm players in the narrow high-angle staircases."
    ]
  },
  {
    id: "nuketown",
    name: "Nuketown Russia",
    description: "Cold-War winter themed nuclear suburbia. Extremely fast paced combat with two symmetric yellow and green trailer houses.",
    modes: ["Hardpoint", "Domination", "Team Deathmatch"],
    difficulty: "Easy",
    lanes: ["Yellow House Fence", "Central Train Yard", "Green House Garden"],
    keyLocations: [
      { name: "Symmetric Green Balcony", type: "Spawn Base Angle", desc: "Great visual cover for sniping rushers heading down central yard." },
      { name: "Central Cargo train cars", type: "Central cover", desc: "Provides heavy dynamic cover blocking lines of sight from window-to-window." },
      { name: "Yellow House garage", type: "Close-Quarters Choke", desc: "Highly chaotic room where tactical shields and close fire reign supreme." }
    ],
    tactics: [
      "Pre-throw thermites into the central train cars at match start to block early rushers.",
      "Run Cold-Blooded perk to remain safe from the Sentry Guns that dominate this map's sightlines.",
      "Spawn trap is very easy here; listen for spawn swap announcements carefully to avoid getting shot from your own backyard."
    ]
  }
];

export const PERKS: Perk[] = [
  // RED PERKS
  {
    id: "lightweight",
    name: "Lightweight",
    color: "Red",
    description: "Sprinting speed is increased by 10% and fall damage is greatly reduced.",
    icon: "Running"
  },
  {
    id: "flak_jacket",
    name: "Flak Jacket",
    color: "Red",
    description: "Reduce damage taken from explosions by 35%. Fire and poison damage reduced.",
    icon: "Shield"
  },
  {
    id: "fast_recover",
    name: "Fast Recover",
    color: "Red",
    description: "Health recovery rate is increased by 35%. Get back into action faster.",
    icon: "HeartPulse"
  },
  {
    id: "skulker",
    name: "Skulker",
    color: "Red",
    description: "Move 12% faster while walking and crouching. Solid for S&D silent strafing.",
    icon: "Compass"
  },

  // GREEN PERKS
  {
    id: "toughness",
    name: "Toughness",
    color: "Green",
    description: "Flinch when shot is reduced by 60%. Essential for winning precision head-to-head skirmishes.",
    icon: "Target"
  },
  {
    id: "ghost",
    name: "Ghost",
    color: "Green",
    description: "Enemy UAVs cannot reveal your location. Keeps you hidden from spy radars.",
    icon: "EyeOff"
  },
  {
    id: "cold_blooded",
    name: "Cold-Blooded",
    color: "Green",
    description: "Enemy AI-controlled scorestreaks (Sentry, Shock RC, Stealth Chopper) cannot target you.",
    icon: "Activity"
  },
  {
    id: "amplifier",
    name: "Gung-Ho",
    color: "Green",
    description: "Hipfire, reload, or throw grenades while sprinting without speed drop-offs.",
    icon: "Zap"
  },

  // BLUE PERKS
  {
    id: "dead_silence",
    name: "Dead Silence",
    color: "Blue",
    description: "Silent movement while walking, crouching, or sprinting. Mandatory in competitive S&D.",
    icon: "VolumeX"
  },
  {
    id: "hardline",
    name: "Hardline",
    color: "Blue",
    description: "Increase points earned by killing enemies by 25%. Accelerate Scorestreak delivery.",
    icon: "TrendingUp"
  },
  {
    id: "persistence",
    name: "Persistence",
    color: "Blue",
    description: "Scorestreaks don't reset upon dying, but points requirement is doubled.",
    icon: "Clock"
  },
  {
    id: "shrapnel",
    name: "Shrapnel",
    color: "Blue",
    description: "Spawn with an extra piece of lethal explosive gadget. Delay health regeneration of enemies hit.",
    icon: "Bomb"
  }
];

export const OPERATOR_SKILLS: OperatorSkill[] = [
  { id: "purifier", name: "Purifier", description: "High-pressure flamethrower that incinerates all close-range targets with severe lingering burn damage.", duration: "30s", cooldown: "360s" },
  { id: "scythe", name: "Scythe", description: "Heavy hand-carried minigun that slowly speeds up fire rate to deploy an absolute wall of bullets.", duration: "25s", cooldown: "420s" },
  { id: "tempest", name: "Tempest", description: "Charging lightning sniper rifle. Electric bolt links together to stun and vaporize up to 9 nearby targets.", duration: "35s", cooldown: "400s" },
  { id: "kinetic_armor", name: "Kinetic Armor", description: "Reactive body armor that deflects all incoming standard kinetic bullet damage back away from head/vitals.", duration: "20s", cooldown: "450s" },
  { id: "k9_unit", name: "K9 Unit", description: "Call military police guard dogs that automatically track and seek down enemies with instant deadly bites.", duration: "40s", cooldown: "420s" }
];

export const SCORESTREAKS: Scorestreak[] = [
  { id: "uav", name: "UAV", pointsRequired: 400, description: "Unmanned Aerial Vehicle that reveals radar locations of standard opposing targets on your mini-map." },
  { id: "shock_rc", name: "Shock RC", pointsRequired: 450, description: "Remote control car that tracks down close-range campers and delivers high-voltage paralyzing stuns." },
  { id: "predator_missile", name: "Predator Missile", pointsRequired: 700, description: "Precision guided aerial missile launched to strike precise enemy clusters from high orbit." },
  { id: "sentry_gun", name: "Sentry Gun", pointsRequired: 800, description: "Automated high-caliber defensive turret that tracks down and shreds targets visible in its zone." },
  { id: "stealth_chopper", name: "Stealth Chopper", pointsRequired: 1000, description: "Assault helicopter that remains hidden from standard enemy radar while delivering heavy orbital fires." },
  { id: "vtol", name: "VTOL Gunship", pointsRequired: 1600, description: "Sentry gunship allowing you to directly command heavy explosive cluster bombs from high atmosphere." }
];
