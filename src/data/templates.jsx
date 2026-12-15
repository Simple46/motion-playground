import SaasTemplate from "../templates/SaasTemplate";
import PortfolioTemplate from "../templates/PortfolioTemplate";
import EventTemplate from "../templates/EventTemplate";
import LinkBioTemplate from "../templates/LinkBioTemplate";
import WaitlistTemplate from "../templates/WaitlistTemplate";
import CourseTemplate from "../templates/CourseTemplate";

import saasSource from "../templates/SaasTemplate.jsx?raw";
import portfolioSource from "../templates/PortfolioTemplate.jsx?raw";
import eventSource from "../templates/EventTemplate.jsx?raw";
import linkBioSource from "../templates/LinkBioTemplate.jsx?raw";
import waitlistSource from "../templates/WaitlistTemplate.jsx?raw";
import courseSource from "../templates/CourseTemplate.jsx?raw";

export const templates = [
  {
    id: "linkbase",
    name: "Linkbase",
    type: "Link in bio",
    blurb:
      "A creator page with glowing link cards and a menu that blooms from one button.",
    tags: ["Profile", "Links", "Menu", "Featured"],
    uses: ["Reveal", "SpotlightCard", "MorphMenu", "TextScramble"],
    file: "templates/LinkBioTemplate.jsx",
    source: linkBioSource,
    Component: LinkBioTemplate,
  },
  {
    id: "liftoff",
    name: "Liftoff",
    type: "Launch / waitlist",
    blurb:
      "A live countdown, a waitlist that celebrates with confetti, and rolling counters.",
    tags: ["Countdown", "Waitlist", "Stats", "Features"],
    uses: [
      "Button",
      "Reveal",
      "Counter",
      "RollingNumber",
      "SpotlightCard",
      "TextScramble",
      "CheckLoader",
      "Confetti",
    ],
    file: "templates/WaitlistTemplate.jsx",
    source: waitlistSource,
    Component: WaitlistTemplate,
  },
  {
    id: "skillforge",
    name: "Skillforge",
    type: "Course page",
    blurb:
      "A course landing page with a rolling price, a roadmap stepper and an accordion syllabus.",
    tags: ["Pricing", "Roadmap", "Curriculum", "FAQ"],
    uses: ["Button", "Reveal", "Counter", "RollingNumber", "Accordion", "Stepper"],
    file: "templates/CourseTemplate.jsx",
    source: courseSource,
    Component: CourseTemplate,
  },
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
