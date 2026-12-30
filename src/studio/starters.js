import {
  defaultBusiness,
  defaultLook,
  emptyButton,
  emptyImage,
  makeNavItem,
  makeSection,
  pageLink,
  STUDIO_VERSION,
} from "./model";

function build({ business = {}, look = {}, pages }) {
  const built = pages.map(({ id, title, description = "", sections }) => {
    const ids = [];
    const list = sections.map(([type, overrides]) => {
      const section = makeSection(type, ids, overrides);
      ids.push(section.id);
      return section;
    });
    return { id, title, description, sections: list };
  });

  return {
    version: STUDIO_VERSION,
    business: { ...defaultBusiness(), ...business },
    look: { ...defaultLook(), ...look },
    pages: built,
    nav: built.map((p) => makeNavItem(p.title, pageLink(p.id))),
  };
}

/* small helpers, so each starter reads like a plan */
const whatsapp = (label, message) => ({
  label,
  link: { type: "whatsapp", value: "", message, section: "" },
});
const toPage = (label, pageId) => ({ label, link: pageLink(pageId) });
const email = (label) => ({
  label,
  link: { type: "email", value: "", message: "", section: "" },
});
const website = (label) => ({
  label,
  link: { type: "url", value: "", message: "", section: "" },
});
const project = (title, text, tags) => ({
  title,
  text,
  tags,
  image: emptyImage(),
  button: emptyButton(),
});

export const STARTERS = [
  {
    id: "portfolio",
    name: "Portfolio",
    category: "Creative",
    icon: "Palette",
    palette: "mono",
    text: "Home, Work, About and Contact for a freelancer, designer, developer or photographer.",
    pages: ["Home", "Work", "About", "Contact"],
    create: () =>
      build({
        business: {
          name: "Your Name",
          tagline: "Designer and developer",
          floatingWhatsapp: false,
          headerCta: false,
        },
        look: {
          palette: "mono",
          mode: "dark",
          modeToggle: true,
          font: "grotesk",
          spacing: "roomy",
          heroGlow: true,
        },
        pages: [
          {
            id: "home",
            title: "Home",
            description: "Portfolio of a designer and developer.",
            sections: [
              [
                "hero",
                {
                  eyebrow: "Available for new projects",
                  headline: "I design and build websites people enjoy using",
                  subheadline:
                    "Hello, I am Your Name. I help small businesses and startups turn ideas into fast, clear and beautiful websites.",
                  primary: toPage("See my work", "work"),
                  secondary: email("Say hello"),
                },
              ],
              [
                "numbers",
                {
                  items: [
                    { value: "5+", label: "Years of experience" },
                    { value: "40+", label: "Projects delivered" },
                    { value: "20+", label: "Happy clients" },
                  ],
                },
              ],
              [
                "features",
                {
                  title: "What I do",
                  items: [
                    {
                      icon: "Palette",
                      title: "Design",
                      text: "Clear layouts, thoughtful type and a look that fits your brand.",
                    },
                    {
                      icon: "Code",
                      title: "Development",
                      text: "Clean, fast websites that work on every phone.",
                    },
                    {
                      icon: "Zap",
                      title: "Performance",
                      text: "Pages that load quickly, even on slow connections.",
                    },
                  ],
                },
              ],
              [
                "projects",
                {
                  title: "Recent work",
                  items: [
                    project(
                      "Project one",
                      "A short note about the problem you solved and what you built.",
                      "Design, Development"
                    ),
                    project(
                      "Project two",
                      "A short note about the problem you solved and what you built.",
                      "Branding"
                    ),
                    project(
                      "Project three",
                      "A short note about the problem you solved and what you built.",
                      "Development"
                    ),
                  ],
                },
              ],
            ],
          },
          {
            id: "work",
            title: "Work",
            sections: [
              [
                "projects",
                {
                  title: "Selected work",
                  intro: "A few things I have built recently.",
                  items: [
                    project(
                      "Project one",
                      "What the client needed, what you made, and the result.",
                      "Design, Development"
                    ),
                    project(
                      "Project two",
                      "What the client needed, what you made, and the result.",
                      "Branding"
                    ),
                    project(
                      "Project three",
                      "What the client needed, what you made, and the result.",
                      "Development"
                    ),
                    project(
                      "Project four",
                      "What the client needed, what you made, and the result.",
                      "Design"
                    ),
                  ],
                },
              ],
            ],
          },
          {
            id: "about",
            title: "About",
            sections: [
              [
                "about",
                {
                  title: "About me",
                  text: "Tell people who you are, how you got started and what you care about.\n\nThen say what it is like to work with you: how you communicate, how you plan and how you deliver.",
                  points: [
                    "Clear communication",
                    "On-time delivery",
                    "Support after launch",
                  ],
                  button: toPage("Let's talk", "contact"),
                },
              ],
              [
                "faq",
                {
                  title: "How I work",
                  items: [
                    {
                      question: "How long does a project take?",
                      answer: "Most websites take two to four weeks, depending on size.",
                    },
                    {
                      question: "How much does it cost?",
                      answer:
                        "It depends on what you need. Send me a message for a fair quote.",
                    },
                    {
                      question: "Do you offer support after launch?",
                      answer:
                        "Yes. I help with updates and fixes after your site goes live.",
                    },
                  ],
                },
              ],
            ],
          },
          {
            id: "contact",
            title: "Contact",
            sections: [
              [
                "contact",
                {
                  title: "Let us work together",
                  text: "Tell me about your project. I usually reply within a day.",
                },
              ],
            ],
          },
        ],
      }),
  },

  {
    id: "barber",
    name: "Barbershop",
    category: "Business",
    icon: "Scissors",
    palette: "gold",
    text: "Prices, a gallery and booking by WhatsApp. Dark and sharp.",
    pages: ["Home", "Prices", "Gallery", "Contact"],
    create: () =>
      build({
        business: { name: "Your Barbershop", tagline: "Sharp cuts, clean fades" },
        look: {
          palette: "gold",
          mode: "dark",
          font: "dmsans",
          radius: "square",
          gradientButtons: true,
        },
        pages: [
          {
            id: "home",
            title: "Home",
            sections: [
              [
                "hero",
                {
                  eyebrow: "Walk-ins welcome",
                  headline: "Sharp cuts. Clean fades. Zero stress.",
                  subheadline:
                    "Book your seat in a minute, and we will have you looking your best before the weekend.",
                  primary: whatsapp(
                    "Book your seat",
                    "Hello, I would like to book a haircut."
                  ),
                  secondary: toPage("See prices", "prices"),
                },
              ],
              [
                "features",
                {
                  title: "Why people come back",
                  items: [
                    {
                      icon: "Scissors",
                      title: "Skilled barbers",
                      text: "Years of practice on every style, from low fades to classic cuts.",
                    },
                    {
                      icon: "ShieldCheck",
                      title: "Clean tools",
                      text: "Every tool is cleaned and sanitised between customers.",
                    },
                    {
                      icon: "Clock",
                      title: "On time",
                      text: "Book a time and we keep it. No long waiting.",
                    },
                  ],
                },
              ],
              ["testimonials", {}],
            ],
          },
          {
            id: "prices",
            title: "Prices",
            sections: [
              [
                "services",
                {
                  title: "Prices",
                  items: [
                    {
                      icon: "Scissors",
                      title: "Haircut",
                      text: "Any style, with a clean finish.",
                      price: "₦3,000",
                    },
                    {
                      icon: "Sparkles",
                      title: "Haircut and beard",
                      text: "Cut plus a shaped, tidy beard.",
                      price: "₦4,500",
                    },
                    {
                      icon: "Smile",
                      title: "Kids cut",
                      text: "Patient, friendly service for children.",
                      price: "₦2,000",
                    },
                  ],
                  button: whatsapp(
                    "Book on WhatsApp",
                    "Hello, I would like to book a haircut."
                  ),
                },
              ],
              [
                "faq",
                {
                  title: "Before you come",
                  items: [
                    {
                      question: "Do I need to book?",
                      answer: "Walk-ins are welcome, but booking guarantees your time.",
                    },
                    {
                      question: "How long does a cut take?",
                      answer: "About 30 to 45 minutes.",
                    },
                  ],
                },
              ],
            ],
          },
          {
            id: "gallery",
            title: "Gallery",
            sections: [["gallery", { title: "Our work" }]],
          },
          {
            id: "contact",
            title: "Contact",
            sections: [["contact", { text: "Find us, call us or message us to book." }]],
          },
        ],
      }),
  },

  {
    id: "food",
    name: "Food and catering",
    category: "Business",
    icon: "Utensils",
    palette: "warm",
    text: "A menu, party packs and a WhatsApp order button.",
    pages: ["Home", "Menu", "Contact"],
    create: () =>
      build({
        business: {
          name: "Your Kitchen Name",
          tagline: "Fresh home-style meals, delivered on time",
        },
        look: { palette: "warm", font: "outfit" },
        pages: [
          {
            id: "home",
            title: "Home",
            sections: [
              [
                "hero",
                {
                  eyebrow: "Now taking orders",
                  headline: "Delicious meals, made fresh every day",
                  subheadline:
                    "Party packs, office lunch and weekend orders. Tell us what you need and we will take care of the rest.",
                  primary: whatsapp(
                    "Order on WhatsApp",
                    "Hello, I would like to place an order."
                  ),
                  secondary: toPage("See our menu", "menu"),
                },
              ],
              [
                "features",
                {
                  title: "Why customers love us",
                  items: [
                    {
                      icon: "ChefHat",
                      title: "Cooked fresh",
                      text: "Every order is cooked the same day.",
                    },
                    {
                      icon: "Truck",
                      title: "Delivered hot",
                      text: "We deliver across the city, on time.",
                    },
                    {
                      icon: "ShieldCheck",
                      title: "Clean kitchen",
                      text: "Hygiene comes first, always.",
                    },
                  ],
                },
              ],
              [
                "testimonials",
                {
                  items: [
                    {
                      quote: "Our wedding guests are still talking about the food.",
                      name: "Add a customer name",
                      role: "Wedding client",
                    },
                    {
                      quote: "Always on time, and the portions are generous.",
                      name: "Add a customer name",
                      role: "Office manager",
                    },
                  ],
                },
              ],
            ],
          },
          {
            id: "menu",
            title: "Menu",
            description: "See our menu and prices.",
            sections: [
              [
                "services",
                {
                  title: "Our menu",
                  intro: "Everything is cooked fresh to order.",
                  items: [
                    {
                      icon: "Utensils",
                      title: "Jollof rice and chicken",
                      text: "A full plate with fried plantain.",
                      price: "₦3,500",
                    },
                    {
                      icon: "Cake",
                      title: "Party packs",
                      text: "Food for 20 to 200 guests, delivered hot.",
                      price: "From ₦25,000",
                    },
                    {
                      icon: "Briefcase",
                      title: "Office lunch",
                      text: "Weekly plans for teams, with simple invoicing.",
                      price: "Ask for a quote",
                    },
                  ],
                  button: whatsapp(
                    "Order on WhatsApp",
                    "Hello, I would like to place an order."
                  ),
                },
              ],
            ],
          },
          {
            id: "contact",
            title: "Contact",
            sections: [["contact", { title: "Order or ask a question" }]],
          },
        ],
      }),
  },

  {
    id: "beauty",
    name: "Beauty and salon",
    category: "Business",
    icon: "Sparkles",
    palette: "rose",
    text: "Services, a gallery and easy booking.",
    pages: ["Home", "Services", "Gallery", "Contact"],
    create: () =>
      build({
        business: { name: "Your Salon Name", tagline: "Hair, makeup and nails" },
        look: {
          palette: "rose",
          font: "playfair",
          radius: "round",
          gradientButtons: true,
        },
        pages: [
          {
            id: "home",
            title: "Home",
            sections: [
              [
                "hero",
                {
                  eyebrow: "Book in a minute",
                  headline: "Look and feel your best",
                  subheadline:
                    "Book your appointment on WhatsApp. We will confirm your time quickly.",
                  primary: whatsapp(
                    "Book an appointment",
                    "Hello, I would like to book an appointment."
                  ),
                  secondary: toPage("See our services", "services"),
                },
              ],
              [
                "features",
                {
                  title: "What makes us different",
                  items: [
                    {
                      icon: "Heart",
                      title: "Made for you",
                      text: "Every style is planned around you.",
                    },
                    {
                      icon: "ShieldCheck",
                      title: "Quality products",
                      text: "We only use products we trust.",
                    },
                    {
                      icon: "Clock",
                      title: "Respect for your time",
                      text: "Booked times start on time.",
                    },
                  ],
                },
              ],
              ["testimonials", {}],
            ],
          },
          {
            id: "services",
            title: "Services",
            sections: [
              [
                "services",
                {
                  title: "Our services",
                  items: [
                    {
                      icon: "Scissors",
                      title: "Braids and styling",
                      text: "Neat, long-lasting styles done with care.",
                      price: "From ₦8,000",
                    },
                    {
                      icon: "Brush",
                      title: "Makeup",
                      text: "Everyday glam, bridal and event makeup.",
                      price: "From ₦15,000",
                    },
                    {
                      icon: "Sparkles",
                      title: "Nails",
                      text: "Gel, acrylic and simple manicures.",
                      price: "From ₦5,000",
                    },
                  ],
                },
              ],
            ],
          },
          {
            id: "gallery",
            title: "Gallery",
            sections: [["gallery", { title: "Our work" }]],
          },
          { id: "contact", title: "Contact", sections: [["contact", {}]] },
        ],
      }),
  },

  {
    id: "shop",
    name: "Shop and fashion",
    category: "Business",
    icon: "ShoppingBag",
    palette: "ocean",
    text: "Show what you sell and take orders by WhatsApp.",
    pages: ["Home", "Shop", "Contact"],
    create: () =>
      build({
        business: { name: "Your Shop Name", tagline: "Quality fashion at fair prices" },
        look: { palette: "ocean", font: "inter" },
        pages: [
          {
            id: "home",
            title: "Home",
            sections: [
              [
                "hero",
                {
                  eyebrow: "New arrivals every week",
                  headline: "Clothes you will love to wear",
                  subheadline:
                    "Ready-to-wear and made-to-measure, with delivery to your door.",
                  primary: whatsapp(
                    "Shop on WhatsApp",
                    "Hello, I would like to see what you have in stock."
                  ),
                  secondary: toPage("Browse the shop", "shop"),
                },
              ],
              ["gallery", { title: "New arrivals" }],
              ["testimonials", {}],
            ],
          },
          {
            id: "shop",
            title: "Shop",
            sections: [
              [
                "services",
                {
                  title: "What we sell",
                  items: [
                    {
                      icon: "Shirt",
                      title: "Ready-to-wear",
                      text: "New arrivals every week.",
                      price: "",
                    },
                    {
                      icon: "Scissors",
                      title: "Custom tailoring",
                      text: "Made to your measurements in about a week.",
                      price: "",
                    },
                    {
                      icon: "Truck",
                      title: "Delivery",
                      text: "Fast delivery in the city and nationwide shipping.",
                      price: "",
                    },
                  ],
                },
              ],
            ],
          },
          { id: "contact", title: "Contact", sections: [["contact", {}]] },
        ],
      }),
  },

  {
    id: "school",
    name: "School",
    category: "Community",
    icon: "GraduationCap",
    palette: "ocean",
    text: "Admissions, about the school and a clear way to enquire.",
    pages: ["Home", "About", "Admissions", "Contact"],
    create: () =>
      build({
        business: { name: "Your School Name", tagline: "Where children love to learn" },
        look: { palette: "ocean", font: "poppins" },
        pages: [
          {
            id: "home",
            title: "Home",
            sections: [
              [
                "hero",
                {
                  eyebrow: "Admissions are open",
                  headline: "A place where children love to learn",
                  subheadline:
                    "A safe, caring school with excellent teachers, and a curriculum that prepares children for the future.",
                  primary: toPage("How to apply", "admissions"),
                  secondary: whatsapp(
                    "Ask a question",
                    "Hello, I would like to ask about admission."
                  ),
                },
              ],
              [
                "numbers",
                {
                  items: [
                    { value: "500+", label: "Students" },
                    { value: "40", label: "Teachers" },
                    { value: "15", label: "Years of excellence" },
                  ],
                },
              ],
              [
                "features",
                {
                  title: "Why parents choose us",
                  items: [
                    {
                      icon: "GraduationCap",
                      title: "Qualified teachers",
                      text: "Trained, caring teachers who know every child.",
                    },
                    {
                      icon: "BookOpen",
                      title: "Strong curriculum",
                      text: "A balanced programme for learning and growth.",
                    },
                    {
                      icon: "ShieldCheck",
                      title: "A safe campus",
                      text: "A secure, friendly place for your child.",
                    },
                  ],
                },
              ],
            ],
          },
          {
            id: "about",
            title: "About",
            sections: [
              [
                "about",
                {
                  title: "About our school",
                  text: "Tell parents about your school: when it started, what you believe, and what a day looks like.",
                  points: ["Small classes", "Caring staff", "Clean, safe campus"],
                },
              ],
              ["testimonials", { title: "What parents say" }],
            ],
          },
          {
            id: "admissions",
            title: "Admissions",
            sections: [
              [
                "faq",
                {
                  title: "Admission questions",
                  items: [
                    {
                      question: "How do I apply?",
                      answer:
                        "Send us a message on WhatsApp and we will guide you through the steps.",
                    },
                    {
                      question: "Which classes are open?",
                      answer: "List the classes that are open for admission here.",
                    },
                    {
                      question: "What are the fees?",
                      answer:
                        "Explain your fees, or invite parents to ask for the fee schedule.",
                    },
                  ],
                },
              ],
              [
                "contact",
                {
                  title: "Start your application",
                  text: "We will reply within one working day.",
                },
              ],
            ],
          },
          { id: "contact", title: "Contact", sections: [["contact", {}]] },
        ],
      }),
  },

  {
    id: "worship",
    name: "Mosque, church or community",
    category: "Community",
    icon: "Landmark",
    palette: "fresh",
    text: "Programmes, a welcome message and a place for donations.",
    pages: ["Home", "Programmes", "Contact"],
    create: () =>
      build({
        business: {
          name: "Your Community Name",
          tagline: "A welcoming community for everyone",
        },
        look: { palette: "fresh", font: "playfair", spacing: "roomy" },
        pages: [
          {
            id: "home",
            title: "Home",
            sections: [
              [
                "hero",
                {
                  eyebrow: "Everyone is welcome",
                  headline: "Welcome home",
                  subheadline:
                    "Join us for worship, learning and community. Come as you are.",
                  primary: toPage("Join us", "programmes"),
                  secondary: website("Give or donate"),
                },
              ],
              [
                "features",
                {
                  title: "Life in our community",
                  items: [
                    {
                      icon: "Heart",
                      title: "A warm welcome",
                      text: "You will always be greeted with kindness.",
                    },
                    {
                      icon: "Users",
                      title: "For all ages",
                      text: "Programmes for children, youth and adults.",
                    },
                    {
                      icon: "BookOpen",
                      title: "Learn and grow",
                      text: "Classes and talks for every stage of life.",
                    },
                  ],
                },
              ],
              [
                "about",
                {
                  title: "Who we are",
                  text: "Share a short story of your community: when it started, what you believe and how you serve people.",
                  points: ["Open to everyone", "Community support", "Regular programmes"],
                },
              ],
            ],
          },
          {
            id: "programmes",
            title: "Programmes",
            sections: [
              [
                "services",
                {
                  title: "Weekly programmes",
                  intro: "Add the real days and times for each programme.",
                  items: [
                    {
                      icon: "Calendar",
                      title: "Weekly gathering",
                      text: "Day and time of your main weekly gathering.",
                      price: "",
                    },
                    {
                      icon: "Baby",
                      title: "Children's class",
                      text: "Teaching and activities for children.",
                      price: "",
                    },
                    {
                      icon: "Users",
                      title: "Community support",
                      text: "How you help people in need.",
                      price: "",
                    },
                  ],
                },
              ],
            ],
          },
          {
            id: "contact",
            title: "Contact",
            sections: [
              [
                "contact",
                {
                  title: "Find us",
                  text: "Our doors are open. Visit us, or send a message.",
                },
              ],
            ],
          },
        ],
      }),
  },

  {
    id: "clinic",
    name: "Clinic",
    category: "Community",
    icon: "Stethoscope",
    palette: "ocean",
    text: "Services, opening hours and appointment booking.",
    pages: ["Home", "Services", "Contact"],
    create: () =>
      build({
        business: { name: "Your Clinic Name", tagline: "Caring for you and your family" },
        look: { palette: "ocean", font: "dmsans", radius: "round" },
        pages: [
          {
            id: "home",
            title: "Home",
            sections: [
              [
                "hero",
                {
                  eyebrow: "Appointments available this week",
                  headline: "Caring for you and your family",
                  subheadline:
                    "Friendly doctors, short waiting times and treatment you can trust, close to home.",
                  primary: whatsapp(
                    "Book an appointment",
                    "Hello, I would like to book an appointment."
                  ),
                  secondary: toPage("Our services", "services"),
                },
              ],
              [
                "features",
                {
                  title: "Why patients trust us",
                  items: [
                    {
                      icon: "Stethoscope",
                      title: "Experienced doctors",
                      text: "Qualified, caring professionals.",
                    },
                    {
                      icon: "Clock",
                      title: "Short waiting time",
                      text: "Book a time and be seen quickly.",
                    },
                    {
                      icon: "ShieldCheck",
                      title: "Private and safe",
                      text: "Your health information stays private.",
                    },
                  ],
                },
              ],
              [
                "faq",
                {
                  title: "Before your visit",
                  items: [
                    {
                      question: "Do I need an appointment?",
                      answer: "Appointments are best, but we also see walk-in patients.",
                    },
                    {
                      question: "What should I bring?",
                      answer:
                        "Bring any previous medical records and a means of identification.",
                    },
                  ],
                },
              ],
            ],
          },
          {
            id: "services",
            title: "Services",
            sections: [
              [
                "services",
                {
                  title: "Our services",
                  items: [
                    {
                      icon: "Stethoscope",
                      title: "General check-ups",
                      text: "Regular health checks for adults.",
                      price: "",
                    },
                    {
                      icon: "Baby",
                      title: "Child care",
                      text: "Care and vaccinations for children.",
                      price: "",
                    },
                    {
                      icon: "Heart",
                      title: "Family health",
                      text: "Support for the whole family.",
                      price: "",
                    },
                  ],
                },
              ],
            ],
          },
          {
            id: "contact",
            title: "Contact",
            sections: [
              [
                "contact",
                {
                  title: "Book or ask a question",
                  text: "Call us, or send a message and we will reply quickly.",
                },
              ],
            ],
          },
        ],
      }),
  },

  {
    id: "events",
    name: "Event planner",
    category: "Creative",
    icon: "Calendar",
    palette: "violet",
    text: "Packages, a gallery and a clear way to ask for a quote.",
    pages: ["Home", "Packages", "Gallery", "Contact"],
    create: () =>
      build({
        business: {
          name: "Your Events Company",
          tagline: "Weddings, parties and corporate events",
        },
        look: {
          palette: "violet",
          font: "playfair",
          radius: "round",
          gradientButtons: true,
        },
        pages: [
          {
            id: "home",
            title: "Home",
            sections: [
              [
                "hero",
                {
                  eyebrow: "Now booking",
                  headline: "Events people remember for years",
                  subheadline:
                    "From planning to decor to the final dance, we take care of every detail, so you can enjoy your day.",
                  primary: whatsapp(
                    "Plan my event",
                    "Hello, I would like to plan an event."
                  ),
                  secondary: toPage("See packages", "packages"),
                },
              ],
              [
                "features",
                {
                  title: "What we do",
                  items: [
                    {
                      icon: "Calendar",
                      title: "Planning",
                      text: "A clear plan and timeline, from first idea to the big day.",
                    },
                    {
                      icon: "Sparkles",
                      title: "Decor",
                      text: "Beautiful setups that match your style.",
                    },
                    {
                      icon: "Music",
                      title: "Entertainment",
                      text: "Music, hosts and activities your guests will love.",
                    },
                  ],
                },
              ],
              ["testimonials", {}],
            ],
          },
          {
            id: "packages",
            title: "Packages",
            sections: [
              [
                "pricing",
                {
                  title: "Event packages",
                  intro: "Every event is different. These are starting points.",
                  items: [
                    {
                      name: "Essential",
                      price: "From ₦150,000",
                      note: "",
                      features: "Planning advice\nDay-of coordination",
                      featured: false,
                      button: whatsapp(
                        "Ask about Essential",
                        "Hello, I would like to ask about the Essential package."
                      ),
                    },
                    {
                      name: "Signature",
                      price: "From ₦400,000",
                      note: "",
                      features: "Full planning\nDecor and setup\nDay-of team",
                      featured: true,
                      button: whatsapp(
                        "Ask about Signature",
                        "Hello, I would like to ask about the Signature package."
                      ),
                    },
                    {
                      name: "Luxury",
                      price: "On request",
                      note: "",
                      features: "Everything in Signature\nPremium decor\nEntertainment",
                      featured: false,
                      button: whatsapp(
                        "Ask for a quote",
                        "Hello, I would like a quote for a luxury event."
                      ),
                    },
                  ],
                },
              ],
              [
                "faq",
                {
                  title: "Questions",
                  items: [
                    {
                      question: "How far ahead should I book?",
                      answer: "As early as you can. Popular dates fill up months ahead.",
                    },
                    {
                      question: "Can you work with my budget?",
                      answer: "Yes. Tell us your budget and we will plan around it.",
                    },
                  ],
                },
              ],
            ],
          },
          {
            id: "gallery",
            title: "Gallery",
            sections: [["gallery", { title: "Past events" }]],
          },
          {
            id: "contact",
            title: "Contact",
            sections: [["contact", { title: "Tell us about your event" }]],
          },
        ],
      }),
  },

  {
    id: "blank",
    name: "Start from scratch",
    category: "",
    icon: "PenTool",
    palette: "fresh",
    text: "A home page and a contact page. Build the rest yourself.",
    pages: ["Home", "Contact"],
    create: () =>
      build({
        pages: [
          { id: "home", title: "Home", sections: [["hero", {}]] },
          { id: "contact", title: "Contact", sections: [["contact", {}]] },
        ],
      }),
  },
];
