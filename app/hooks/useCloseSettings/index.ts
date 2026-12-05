import { useCallback, useMemo } from "react";
import { FocusElement } from "../../types/focusElement.js";
import { useFocus } from "../useFocus/index.js";
import { useLocation, useNavigate } from "react-router";

export const useCloseSettings = (focusElement: FocusElement) => {
  const { isInFocus, switchFocus, switchFocusBackMultiple } =
    useFocus<FocusElement>(focusElement);

  const navigate = useNavigate();
  const { pathname } = useLocation();
  const closable = useMemo(() => !pathname.startsWith("/settings"), [pathname]);

  const handleClose = useCallback(() => {
    if (closable) {
      if (isInFocus) {
        switchFocusBackMultiple("settingsMain", "settingsSidebar");
        navigate(pathname.split("/settings")[0]);
      }
    } else {
      switchFocus("closeDialog");
    }
  }, [
    pathname,
    navigate,
    switchFocusBackMultiple,
    closable,
    switchFocus,
    isInFocus,
  ]);

  return {
    handleClose,
  };
};
