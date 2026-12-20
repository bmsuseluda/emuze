import { MdErrorOutline } from "react-icons/md";
import { styled } from "../../../styled-system/jsx/factory.js";
import { ScrollableDialog } from "../ScrollableDialog/index.js";

const Stacktrace = styled("p", {
  base: {
    whiteSpace: "pre-wrap",
    fontSize: "small",
  },
});

interface Props {
  title?: string;
  stacktrace?: string;
  onClose: () => void;
}

export const ErrorDialog = ({
  title = "An unexpected error has occurred",
  stacktrace = "An unexpected error has occurred",
  onClose,
}: Props) => (
  <ScrollableDialog
    headline={{
      title,
      icon: <MdErrorOutline />,
    }}
    list={<Stacktrace>{stacktrace}</Stacktrace>}
    onClose={onClose}
  />
);
