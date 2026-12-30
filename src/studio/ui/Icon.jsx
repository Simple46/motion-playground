import { createElement } from "react";
import { iconNodes } from "../icons";

// Draws the same icon the exported website uses
export default function Icon({ name, size = 20, className = "" }) {
  const nodes = iconNodes(name);
  if (!nodes) return null;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {nodes.map(([tagName, a], i) => createElement(tagName, { ...a, key: i }))}
    </svg>
  );
}
