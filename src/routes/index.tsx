import { ClientOnly, createFileRoute } from "@tanstack/react-router";
import type { ReactElement } from "react";

import App from "../campusdesk/App";
import campusdeskCss from "../campusdesk/campusdesk.css?url";

export const Route = createFileRoute("/")({
  head: () => ({
    links: [{ rel: "stylesheet", href: campusdeskCss }],
    meta: [
      { title: "CampusDesk — Student Management" },
      {
        name: "description",
        content: "CampusDesk student and course management dashboard for college administrators.",
      },
    ],
  }),
  component: Index,
});

function Index(): ReactElement {
  return (
    <ClientOnly fallback={null}>
      <App />
    </ClientOnly>
  );
}
