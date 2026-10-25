import type { ServiceId } from "@/config/pricing";
import type { Compatibility } from "./services";

export type VehicleCategory = "Performance car" | "Ute / 4WD" | "Diesel car" | "Commercial / truck";

export interface StageEstimate {
  powerKw: number;
  torqueNm: number;
  basis: "engine" | "wheel";
  status: "estimate" | "measured";
  hardware: string;
  fuel: string;
  source: string;
}

export interface Vehicle {
  id: string;
  category: VehicleCategory;
  make: string;
  model: string;
  generation: string;
  years: string;
  engine: string;
  engineCode: string;
  capacity: string;
  fuel: "Petrol" | "Diesel";
  induction: "Turbo" | "Twin-turbo" | "Supercharged" | "NA";
  factoryKw: number | null;
  factoryNm: number | null;
  factoryBasis: string;
  transmission: string;
  ecu?: string;
  method?: string;
  compatibility: Compatibility;
  services: ServiceId[];
  stages: Partial<Record<"stage1" | "stage2" | "stage3", StageEstimate>>;
  lastVerified: string | null;
  notes: string;
}

const PENDING = "Compatibility not yet verified against JTunes' AutoTuner/ZenTune access. Manual assessment required.";

/**
 * Initial seed. Factory figures are manufacturer-published AU-market claims (engine output)
 * and must be confirmed by the owner. No tuned estimates are included until a verified
 * source for the exact application exists.
 */
export const VEHICLES: Vehicle[] = [
  { id: "vw-golf-r-mk8", category: "Performance car", make: "Volkswagen", model: "Golf R", generation: "Mk8", years: "2022–", engine: "2.0 TSI", engineCode: "EA888 evo4", capacity: "1984 cc", fuel: "Petrol", induction: "Turbo", factoryKw: 235, factoryNm: 400, factoryBasis: "Engine, manufacturer claim", transmission: "7-speed DSG", compatibility: "manual", services: ["stage1", "stage2", "tcu", "ecuTcu", "sound", "feature"], stages: {}, lastVerified: null, notes: PENDING },
  { id: "audi-rs6-c8", category: "Performance car", make: "Audi", model: "RS6 Avant", generation: "C8", years: "2020–", engine: "4.0 TFSI V8", engineCode: "EA825", capacity: "3996 cc", fuel: "Petrol", induction: "Twin-turbo", factoryKw: 441, factoryNm: 800, factoryBasis: "Engine, manufacturer claim", transmission: "8-speed ZF auto", compatibility: "manual", services: ["stage1", "stage2", "tcu", "ecuTcu", "sound", "feature"], stages: {}, lastVerified: null, notes: PENDING },
  { id: "bmw-m340i-g20", category: "Performance car", make: "BMW", model: "M340i", generation: "G20", years: "2019–", engine: "3.0 inline-six", engineCode: "B58", capacity: "2998 cc", fuel: "Petrol", induction: "Turbo", factoryKw: 285, factoryNm: 500, factoryBasis: "Engine, manufacturer claim", transmission: "8-speed ZF auto", compatibility: "manual", services: ["stage1", "stage2", "tcu", "ecuTcu", "sound", "feature"], stages: {}, lastVerified: null, notes: PENDING },
  { id: "hyundai-i30n", category: "Performance car", make: "Hyundai", model: "i30 N", generation: "PDe", years: "2018–", engine: "2.0 T-GDi", engineCode: "G4KH", capacity: "1998 cc", fuel: "Petrol", induction: "Turbo", factoryKw: 206, factoryNm: 392, factoryBasis: "Engine, manufacturer claim (2021+)", transmission: "6MT / 8-speed DCT", compatibility: "manual", services: ["stage1", "stage2", "tcu", "sound", "feature"], stages: {}, lastVerified: null, notes: PENDING },
  { id: "subaru-wrx-vb", category: "Performance car", make: "Subaru", model: "WRX", generation: "VB", years: "2022–", engine: "2.4 boxer", engineCode: "FA24", capacity: "2387 cc", fuel: "Petrol", induction: "Turbo", factoryKw: 202, factoryNm: 350, factoryBasis: "Engine, manufacturer claim", transmission: "6MT / CVT", compatibility: "manual", services: ["stage1", "stage2"], stages: {}, lastVerified: null, notes: PENDING },
  { id: "toyota-hilux-1gd", category: "Ute / 4WD", make: "Toyota", model: "HiLux", generation: "AN120/130", years: "2015–", engine: "2.8 turbo-diesel", engineCode: "1GD-FTV", capacity: "2755 cc", fuel: "Diesel", induction: "Turbo", factoryKw: 150, factoryNm: 500, factoryBasis: "Engine, manufacturer claim (2020+ auto)", transmission: "6-speed auto", compatibility: "manual", services: ["stage1", "economy", "tcu"], stages: {}, lastVerified: null, notes: PENDING },
  { id: "ford-ranger-biturbo", category: "Ute / 4WD", make: "Ford", model: "Ranger", generation: "PX3 / Next-Gen", years: "2018–", engine: "2.0 bi-turbo diesel", engineCode: "Panther", capacity: "1996 cc", fuel: "Diesel", induction: "Twin-turbo", factoryKw: 154, factoryNm: 500, factoryBasis: "Engine, manufacturer claim", transmission: "10-speed auto", compatibility: "manual", services: ["stage1", "economy", "tcu"], stages: {}, lastVerified: null, notes: PENDING },
  { id: "isuzu-dmax-4jj3", category: "Ute / 4WD", make: "Isuzu", model: "D-Max", generation: "RG", years: "2020–", engine: "3.0 turbo-diesel", engineCode: "4JJ3-TCX", capacity: "2999 cc", fuel: "Diesel", induction: "Turbo", factoryKw: 140, factoryNm: 450, factoryBasis: "Engine, manufacturer claim", transmission: "6-speed auto", compatibility: "manual", services: ["stage1", "economy"], stages: {}, lastVerified: null, notes: PENDING },
];

export const kwToPs = (kw: number) => Math.round(kw * 1.35962);
export const kwToHp = (kw: number) => Math.round(kw * 1.34102);
