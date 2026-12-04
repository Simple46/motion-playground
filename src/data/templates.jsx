import SaasTemplate from "../templates/SaasTemplate";
import PortfolioTemplate from "../templates/PortfolioTemplate";
import EventTemplate from "../templates/EventTemplate";

import saasSource from "../templates/SaasTemplate.jsx?raw";
import portfolioSource from "../templates/PortfolioTemplate.jsx?raw";
import eventSource from "../templates/EventTemplate.jsx?raw";

export const templates = [
  {
    id: "saas",
    name: "Launchpad",
    type: "SaaS landing page",
    blurb: "Hero, live stats, feature cards, FAQ and a strong call to action.",
    tags: ["Hero", "Stats", "Features", "FAQ"],
    uses: ["Button", "Reveal", "Counter", "Accordion"],
    file: "templates/SaasTemplate.jsx",
    source: saasSource,
    Component: SaasTemplate,
  },
  {
    id: "portfolio",
    name: "Folio",
    type: "Portfolio",
    blurb: "A bold, editorial portfolio with hoverable project rows.",
    tags: ["Hero", "Projects", "Skills", "Contact"],
    uses: ["Button", "Reveal"],
    file: "templates/PortfolioTemplate.jsx",
    source: portfolioSource,
    Component: PortfolioTemplate,
  },
  {
    id: "event",
    name: "Pulse Fest",
    type: "Event page",
    blurb: "Lineup, tabbed schedule and ticket tiers for a festival or conference.",
    tags: ["Hero", "Lineup", "Schedule", "Tickets"],
    uses: ["Button", "Reveal", "Tabs"],
    file: "templates/EventTemplate.jsx",
    source: eventSource,
    Component: EventTemplate,
  },
];
