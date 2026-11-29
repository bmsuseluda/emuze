import { redirect, useSubmit } from "react-router";
import { ReleaseNotesDialog } from "../components/ReleaseNotesDialog/index.js";
import { loadChangelog } from "../server/changelog.server.js";
import { readGeneral, writeGeneral } from "../server/settings.server.js";
import { Route } from "./+types/categories.$category.releaseNotes.js";

export const loader = () => {
  const general = readGeneral();
  const showReleaseNotesOnStart = general?.showReleaseNotesOnStart;
  if (
    typeof showReleaseNotesOnStart === "undefined" ||
    showReleaseNotesOnStart
  ) {
    writeGeneral({ ...general, showReleaseNotesOnStart: false });
  }
  const releaseNotesMarkdown = loadChangelog();

  return { releaseNotesMarkdown };
};

export const action = () => {
  throw redirect("..");
};

export default function RenderComponent({
  loaderData: { releaseNotesMarkdown },
}: Route.ComponentProps) {
  const submit = useSubmit();
  const onClose = () => {
    submit(null, {
      method: "post",
    });
  };

  return (
    <ReleaseNotesDialog
      releaseNotesMarkdown={releaseNotesMarkdown}
      onClose={onClose}
    />
  );
}
