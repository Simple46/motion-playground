import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { SITE_NAME, resolveMeta } from "../data/meta";

function setMeta(selector, content) {
  document.querySelector(selector)?.setAttribute("content", content);
}

// Updates the tab title and meta tags on every route change
export default function RouteMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    const { title, description } = resolveMeta(pathname);
    const full = pathname === "/" ? `${SITE_NAME} | ${title}` : `${title} | ${SITE_NAME}`;

    document.title = full;
    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', full);
    setMeta('meta[property="og:description"]', description);
  }, [pathname]);

  return null;
}
