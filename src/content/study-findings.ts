import { claims, type ClaimId } from "./claim-registry";

export const uvStudy = claims.uvLimit.text;
export const erectionFinding = claims.erections.text;
export const sideEffectRows = [
  ["Darkening of existing naevi (moles)", "darkening"],
  ["New or changing naevi", "newMoles"],
  ["Brown patches in the mouth", "oralPigment"],
  ["Nausea", "nausea"],
  ["Decreased appetite", "appetite"],
  ["Stretching and yawning", "yawning"],
  ["Erections", "erections"],
  ["Drowsiness and fatigue", "fatigue"],
] as const satisfies ReadonlyArray<readonly [string, ClaimId]>;

/** Single-patient reports. Shown apart from the trial findings because none can establish frequency or cause. */
export const seriousEventRows = [
  ["Muscle breakdown (rhabdomyolysis)", "rhabdomyolysis"],
  ["Kidney damage from lost blood supply", "renalInfarction"],
  ["Prolonged erection needing surgery", "priapism"],
  ["Melanoma of the skin", "melanomaSkin"],
  ["Another melanoma after an earlier one", "melanomaSecond"],
  ["Five melanomas in situ", "melanomaInSitu"],
  ["Melanoma in the mouth", "melanomaMouth"],
] as const satisfies ReadonlyArray<readonly [string, ClaimId]>;

export const protocolEvidence = {
  pilot: claims.pilotDesign.text,
  comparison: claims.mt1Trial.text,
  limit: claims.scheduleLimit.text,
};
