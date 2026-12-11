import { SettingsLink as SettingsLinkComponent } from "../../components/SettingsLink/index.js";
import { openSettingsId, useOpenSettings } from "./useOpenSettings.js";

interface Props {
  isInFocus: boolean;
}

export const SettingsLink = ({ isInFocus }: Props) => {
  useOpenSettings(isInFocus);

  return <SettingsLinkComponent id={openSettingsId} />;
};
