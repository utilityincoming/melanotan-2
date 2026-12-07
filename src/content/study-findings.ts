import { claims, type ClaimId } from "./claim-registry";

export const uvStudy = claims.uvLimit.text;
export const erectionFinding = claims.erections.text;
export const sideEffectRows = [
  ["Darkening of existing naevi (moles)", "darkening"],
  ["New or changing naevi", "newMoles"],
  ["Nausea", "nausea"],
  ["Decreased appetite", "appetite"],
  ["Stretching and yawning", "yawning"],
  ["Erections", "erections"],
  ["Drowsiness and fatigue", "fatigue"],
] as const satisfies ReadonlyArray<readonly [string, ClaimId]>;

export const protocolEvidence = {
  pilot: claims.pilotDesign.text,
  comparison: claims.mt1Trial.text,
  limit: claims.scheduleLimit.text,
};
