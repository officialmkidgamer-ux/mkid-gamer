export enum WeaponCategory {
  AR = "Assault Rifle",
  SMG = "SMG",
  SNIPER = "Sniper",
  LMG = "LMG",
  SHOTGUN = "Shotgun",
  MARKSMAN = "Marksman"
}

export interface WeaponStats {
  damage: number;
  fireRate: number;
  accuracy: number;
  mobility: number;
  range: number;
  control: number;
}

export interface Weapon {
  id: string;
  name: string;
  category: WeaponCategory;
  description: string;
  baseStats: WeaponStats;
  image: string; // URL/SVG prefix or category color
}

export type AttachmentSlot =
  | "Muzzle"
  | "Barrel"
  | "Stock"
  | "Laser"
  | "Underbarrel"
  | "Ammunition"
  | "RearGrip"
  | "Perk";

export interface StatModifier {
  damage?: number;
  fireRate?: number;
  accuracy?: number;
  mobility?: number;
  range?: number;
  control?: number;
}

export interface Attachment {
  id: string;
  slot: AttachmentSlot;
  name: string;
  description: string;
  positives: string[];
  negatives: string[];
  statsMultiplier: StatModifier; // absolute additions/subtractions to baseStats
}

export interface CODMMap {
  id: string;
  name: string;
  description: string;
  modes: string[];
  difficulty: "Easy" | "Medium" | "Hard";
  lanes: string[];
  keyLocations: { name: string; type: string; desc: string }[];
  tactics: string[];
}

export interface Perk {
  id: string;
  name: string;
  color: "Red" | "Green" | "Blue";
  description: string;
  icon: string;
}

export interface OperatorSkill {
  id: string;
  name: string;
  description: string;
  duration: string;
  cooldown: string;
}

export interface Scorestreak {
  id: string;
  name: string;
  pointsRequired: number;
  description: string;
}

export interface PlayerCustomLoadout {
  weaponId: string;
  attachments: Partial<Record<AttachmentSlot, string>>;
  redPerkId?: string;
  greenPerkId?: string;
  bluePerkId?: string;
  operatorSkillId?: string;
  scorestreaks: string[]; // up to 3 streak IDs
}
