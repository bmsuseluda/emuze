import { ReactNode } from "react";
import { Dialog } from "../Dialog/index.js";
import { ListActionBarLayout } from "../layouts/ListActionBarLayout/index.js";
import { SidebarMainLayout } from "../layouts/SidebarMainLayout/index.js";
import { useDialogScrollable } from "../../hooks/useDialogScrollable/index.js";

interface Props {
  headline?: {
    title: string;
    icon?: ReactNode;
  };
  list: ReactNode;
  onClose: () => void;
}

export const ScrollableDialog = ({ headline, list, onClose }: Props) => {
  const { handleClose, listRef } = useDialogScrollable(onClose);

  return (
    <Dialog open={true} onClose={handleClose} variant="accent" size="dynamic">
      <SidebarMainLayout>
        <SidebarMainLayout.Main>
          <ListActionBarLayout headline={headline}>
            <ListActionBarLayout.ListActionBarContainer
              listRef={listRef}
              scrollSmooth
              list={list}
              dynamicHeight
            />
          </ListActionBarLayout>
        </SidebarMainLayout.Main>
      </SidebarMainLayout>
    </Dialog>
  );
};
