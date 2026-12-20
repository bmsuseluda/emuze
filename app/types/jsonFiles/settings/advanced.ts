import { ApplicationId } from "../../../server/applicationsDB.server/applicationId.js";
import { SystemId } from "../../../server/categoriesDB.server/systemId.js";

export const systemSettingsOrder = [
  "emulator",
  "resolution",
  "shader",
  "rewind",
  "screenLayout",
  "perspectiveCorrection",
  "widescreen",
  "60fps",
  "ntscTimings",
] as const;

export type SystemSettingsId = (typeof systemSettingsOrder)[number];

export type AdvancedSettings = Partial<Record<SystemSettingsId, string>>;

export type Advanced = Partial<
  Record<SystemId | `${SystemId}/${ApplicationId}`, AdvancedSettings>
>;
