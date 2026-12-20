import { ComponentRef, useCallback, useRef } from "react";
import {
  useDirectionalInputDown,
  useDirectionalInputUp,
  useInputBack,
  useInputConfirmation,
  useInputSettings,
} from "../../hooks/useDirectionalInput/index.js";
import { useFocusOnMount } from "../../hooks/useFocusOnMount/index.js";
import { FocusElement } from "../../types/focusElement.js";
import { useFocus } from "../../hooks/useFocus/index.js";

export const useDialogScrollable = (onClose?: () => void) => {
  const listRef = useRef<ComponentRef<"div">>(null);

  const { switchFocusBack, isInFocus, enableFocus } =
    useFocus<FocusElement>("scrollableDialog");

  useFocusOnMount(isInFocus, enableFocus);

  const handleClose = useCallback(() => {
    if (isInFocus) {
      switchFocusBack();
      onClose?.();
    }
  }, [switchFocusBack, isInFocus, onClose]);

  const handleScrollDown = useCallback(() => {
    if (isInFocus && listRef?.current) {
      const scrollHeight = listRef.current.clientHeight;
      const scrollTop = listRef.current.scrollTop;
      listRef.current.scroll({
        behavior: "smooth",
        top: scrollTop + scrollHeight / 2,
      });
    }
  }, [isInFocus]);

  const handleScrollUp = useCallback(() => {
    if (isInFocus && listRef?.current) {
      const scrollHeight = listRef.current.clientHeight;
      const scrollTop = listRef.current.scrollTop;
      listRef.current.scroll({
        behavior: "smooth",
        top: scrollTop - scrollHeight / 2,
      });
    }
  }, [isInFocus]);

  useDirectionalInputUp(handleScrollUp);
  useDirectionalInputDown(handleScrollDown);
  useInputConfirmation(handleClose);
  useInputBack(handleClose);
  useInputSettings(handleClose);

  return {
    handleClose,
    listRef,
  };
};
