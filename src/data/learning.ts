export const STAGES = [
  { number: "01", title: "Stage 1", focus: "Calibration first", hardware: "Usually standard or lightly modified hardware", description: "Changes the engine computer's calibration to suit a supported vehicle and specified fuel. On suitable engines this can alter torque delivery, throttle response and power. It does not add new mechanical parts.", check: "Vehicle health, ECU support and the required fuel grade." },
  { number: "02", title: "Stage 2", focus: "Hardware + calibration", hardware: "Specified supporting upgrades", description: "Matches calibration to a defined hardware combination, which may include cooling, intake or compliant exhaust upgrades. The parts required depend on the engine and calibration. Removing a catalyst or particulate filter is not a universal Stage 2 requirement.", check: "The exact parts list, emissions compliance and transmission capacity." },
  { number: "03", title: "Stage 3 / custom", focus: "Build-specific calibration", hardware: "Major turbocharger, fuelling or other upgrades", description: "An individually assessed setup for a substantially modified vehicle. Engine, fuelling, cooling and drivetrain capability must work together. It is not simply a stronger file for an otherwise standard car.", check: "Full build details, hardware limits and appropriate validation." },
];

export const GLOSSARY = [
  ["ECU", "Engine control unit: the computer that manages engine operation, including fuelling and other supported control settings."],
  ["TCU / DSG", "The transmission control unit manages an automatic or dual-clutch gearbox. DSG is a name used for certain dual-clutch transmissions. A TCU tune changes gearbox behaviour, not engine power directly."],
  ["Calibration vs programming", "Calibration is the set of control settings. Programming is transferring, updating or restoring software in a control unit. Reading or writing an ECU alone does not mean its calibration has changed."],
  ["Power vs torque", "Torque is the engine's turning force. Power describes how quickly work is done. Both depend on engine speed; neither number alone describes the whole driving experience."],
  ["Supporting hardware", "Physical parts needed for a particular setup, such as an intercooler, turbocharger or fuel-system upgrade. More parts do not automatically mean a better or safer tune."],
  ["Fuel grade", "A calibration may require a specific fuel. Higher octane is not a universal power upgrade by itself; use the grade agreed for your exact calibration."],
];

export const FEATURE_EXPLANATIONS: Record<string, string> = {
  "Launch control": "A supported control strategy for a standing start. Engine and transmission settings work together to manage the launch. Repeated hard launches create heat and increase drivetrain wear; this is not a guarantee of faster or safer starts.",
  "Flat-foot shifting": "On supported manual setups, a control strategy manages engine output while shifting with the accelerator held down. It does not remove the need for correct clutch use or protect against every missed shift.",
  "Start-stop adjustments": "Changes to the automatic engine stop-start behaviour on supported vehicles. Suitability depends on the vehicle and applicable requirements; no fuel-saving or battery-life improvement is assumed.",
  "Pops & bangs": "A separately selected overrun sound request on suitable petrol engines. Sound depends on hardware and calibration. Additional exhaust heat and noise can stress catalysts, filters and turbochargers; lawful use and suitability are checked first.",
  "Burbles": "A separate overrun crackle or burble calibration request. It is not automatically bundled with pops & bangs. The requested character, vehicle hardware, noise and emissions requirements are assessed before acceptance.",
  "Rev limiter options": "A rev limiter restricts engine speed. Any supported adjustment is assessed against engine and drivetrain limits; removing protection is not a performance upgrade by itself.",
  "Economy / drivability calibration": "Settings aimed at usable response and efficient operation rather than a peak-power target. Actual fuel consumption depends on condition, load, route and driving style; savings are not guaranteed.",
  "Towing-focused calibration": "Calibration reviewed for how torque is delivered under load on a supported vehicle. It does not increase the vehicle's legal towing rating or replace cooling, transmission and maintenance requirements.",
};