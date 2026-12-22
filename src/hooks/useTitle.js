import { useEffect } from "react";

const SITE = "Nate McIlvenny";

/** Sets the tab title for a page. */
export function useTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE}` : `Christian “Nate” McIlvenny`;
  }, [title]);
}
