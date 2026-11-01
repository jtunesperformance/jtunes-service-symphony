import type { ServiceItem } from "./services";

/** Screenshot options without approved retail prices require an individual quote. */
export const SERVICE_EXPANSIONS: Record<string, ServiceItem[]> = {
  ecu: [
    { name: "MAFless calibration", compatibility: "manual", description: "A specialist calibration using an alternative airflow/load strategy rather than the mass-airflow sensor on supported applications. Not a universal upgrade or a repair for a faulty sensor.", prerequisites: "Suitable ECU strategy, hardware details and validation of fuelling and load calculation." },
  ],
  tcu: [
    { name: "Stage 1 TCU / DSG tune", compatibility: "conditional", description: "Vehicle-specific shift scheduling and torque-management changes to complement the engine. Changes to clutch pressure or shift speed depend on the transmission.", prerequisites: "Healthy transmission, correct servicing and supported TCU." },
    { name: "Stage 2 TCU / DSG tune", compatibility: "manual", description: "A more application-specific transmission calibration for higher-output combinations. Stage names are supplier-defined, not an industry standard.", prerequisites: "Engine torque, transmission limits and any supporting hardware reviewed together." },
    { name: "TCU launch control & limiter options", compatibility: "manual", description: "Launch behaviour and supported transmission limiters assessed against drivetrain capability. Repeated launches increase heat and wear; engine protections are not simply removed." },
    { name: "Original TCU software restoration", compatibility: "conditional", description: "Restore suitable original transmission software where a compatible file or backup is available. Restoration does not guarantee that earlier tuning becomes undetectable." },
  ],
  sound: [
    { name: "Custom pops & bangs", compatibility: "manual", description: "Individually assessed overrun sound behaviour for suitable petrol engines. Additional exhaust heat can damage catalysts, filters and turbochargers; aggressive requests may be declined.", legal: "Noise and emissions requirements still apply. Not a guaranteed road-legal option." },
    { name: "Soft limiter adjustment", compatibility: "manual", description: "Review of supported stationary or operating rev-limit behaviour within the engine and transmission's safe range. Protective limits are retained where required." },
    { name: "Hard-cut / popcorn limiter", compatibility: "manual", description: "A diesel limiter sound request requiring specialist assessment. Abrupt limiting can increase driveline stress and noise; it is not a power upgrade.", legal: "Subject to noise, emissions and mechanical suitability checks." },
  ],
  programming: [
    { name: "Bench ECU programming", compatibility: "manual", description: "Access to a supported control unit through its external connector, normally after removal from the vehicle. Bench access usually avoids opening the ECU but requirements vary.", prerequisites: "Exact ECU identification and confirmation of the supported programming method." },
    { name: "Boot-mode ECU programming", compatibility: "manual", description: "Direct low-level access for supported units, which can require opening the ECU. Used when the approved procedure calls for it; resealing and handling risks are reviewed first." },
    { name: "Unbrick / ECU recovery", priceId: "recovery", compatibility: "manual", description: "Assess and, where possible, restore communication or software after an interrupted or failed programming operation. Hardware damage and unrecoverable units may need replacement." },
    { name: "ECU unlock / boot-glitch assessment", compatibility: "manual", description: "Check whether an authorised, tool-supported ECU unlock is available before calibration. Some units require removal or an external specialist service; availability is never assumed.", prerequisites: "Proof of authority, ECU hardware/software identification and agreed access procedure." },
    { name: "Immobiliser / IMMO specialist work", priceId: "recovery", compatibility: "manual", description: "Authorised replacement-module, synchronisation and immobiliser-related fault assessment. An IMMO-off request is reviewed individually, not sold as a routine security removal.", prerequisites: "Proof of ownership and authority. No unauthorised anti-theft bypass work." },
  ],
  diagnostics: [
    { name: "DTC review / DTC mask assessment", compatibility: "manual", description: "Investigate diagnostic trouble codes and their causes before any software changes. Masking a code hides reporting rather than repairing the fault; emissions or safety monitoring is not suppressed to conceal a defect." },
    { name: "Limp-mode fault assessment", priceId: "diagnostics", compatibility: "manual", description: "Investigate why the vehicle has entered reduced-power protection. The priority is resolving the cause, not removing safeguards while a mechanical or emissions fault remains." },
  ],
  diesel: [
    { name: "Diesel Stage 2 & Stage 3 requests", compatibility: "manual", description: "Higher-stage diesel calibration matched to turbocharger, fuelling, cooling and transmission capacity. Hardware requirements and safe operating limits are assessed before quoting." },
    { name: "Swirl flap assessment", compatibility: "manual", description: "Review of intake swirl-flap faults and any proposed hardware or calibration changes. These flaps influence combustion and emissions; removal is not assumed to be suitable or lawful." },
  ],
};

export const EMISSIONS_ITEMS: ServiceItem[] = [
  { name: "DPF solution / assessment", compatibility: "manual", description: "Diesel particulate filters capture exhaust soot. Review fault history, regeneration concerns and repair options; a DPF delete disables emissions control." },
  { name: "EGR solution / assessment", compatibility: "manual", description: "Exhaust-gas recirculation reduces nitrogen-oxide emissions. Investigate valve, cooler and related faults rather than assuming deletion is the answer." },
  { name: "AdBlue / SCR solution / assessment", compatibility: "manual", description: "Selective catalytic reduction uses AdBlue to reduce nitrogen oxides. Review dosing, sensor and system faults; switching the system off is emissions defeat." },
  { name: "GPF / OPF delete request assessment", compatibility: "manual", description: "Petrol particulate filters reduce exhaust particle emissions. Any removal request requires a legal-use assessment and is not offered for road vehicles." },
  { name: "DECAT / catalyst request assessment", compatibility: "manual", description: "Catalytic converters reduce harmful exhaust emissions. Catalyst removal is not a routine road-car tuning requirement, including for Stage 2." },
  { name: "SAP / secondary air pump assessment", compatibility: "manual", description: "Secondary-air injection supports emissions control, particularly during cold starts on equipped petrol engines. Faults and proposed changes require application-specific assessment." },
];

export const BUNDLE_ITEMS: ServiceItem[] = [
  { name: "Petrol Stage 1 / Stage 2 bundle requests", compatibility: "manual", description: "The supplied menu combines an ECU stage with DECAT and pops & bangs, sometimes with stop-start changes. Each component is assessed separately; emissions-defeat combinations are not offered for road vehicles." },
  { name: "Diesel Stage 1 bundle requests", compatibility: "manual", description: "The supplied menu combines Stage 1 with DPF/EGR changes, sometimes with AdBlue and stop-start changes. These are specialist requests, not automatically available road-car packages." },
];

export const SERVICE_SOURCES = [
  { label: "NSW EPA — vehicle emissions", url: "https://www.epa.nsw.gov.au/Your-environment/Air/reducing-motor-vehicle-emissions" },
  { label: "NSW — Clean Air Regulation", url: "https://legislation.nsw.gov.au/view/html/inforce/current/sl-2022-0811" },
  { label: "AutoTuner — bench access", url: "https://www.autotuner.com/pages/flash-method/bench-patch" },
  { label: "AutoTuner — boot access", url: "https://www.autotuner.com/pages/flash-method/boot" },
  { label: "APR — application-specific DSG tuning", url: "https://www.goapr.com/products/software/tcu_upgrade/parts/TCU-DQ381-MQB" },
  { label: "Haltech — launch control", url: "https://www.haltech.com/news-events/how-launch-control-works/" },
];