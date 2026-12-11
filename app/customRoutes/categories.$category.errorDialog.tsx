import {
  getErrorDialog,
  resetErrorDialog,
} from "../server/errorDialog.server.js";
import { redirect, useSubmit } from "react-router";
import { ErrorDialog } from "../components/ErrorDialog/index.js";
import { Route } from "./+types/categories.$category.errorDialog.js";

export const loader = () => {
  const errorDialog = getErrorDialog();

  return { errorDialog };
};

export const action = () => {
  resetErrorDialog();
  throw redirect("..");
};

export const ErrorBoundary = ({ error }: { error: Error }) => {
  console.error(error);
  return (
    <>
      <h2>Error!</h2>
      <p>{error?.message}</p>
    </>
  );
};

export default function RenderComponent({
  loaderData: { errorDialog },
}: Route.ComponentProps) {
  const submit = useSubmit();
  const onClose = () => {
    submit(null, {
      method: "post",
    });
  };
  return <ErrorDialog {...errorDialog} onClose={onClose} />;
}
