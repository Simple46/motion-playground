import button from "../components/kit/Button.jsx?raw";
import reveal from "../components/kit/Reveal.jsx?raw";
import accordion from "../components/kit/Accordion.jsx?raw";
import tabs from "../components/kit/Tabs.jsx?raw";
import counter from "../components/kit/Counter.jsx?raw";
import hook from "../hooks/useMotionTheme.js?raw";

export const sources = {
  Button: { path: "components/kit/Button.jsx", code: button },
  Reveal: { path: "components/kit/Reveal.jsx", code: reveal },
  Accordion: { path: "components/kit/Accordion.jsx", code: accordion },
  Tabs: { path: "components/kit/Tabs.jsx", code: tabs },
  Counter: { path: "components/kit/Counter.jsx", code: counter },
  useMotionTheme: { path: "hooks/useMotionTheme.js", code: hook },
};
