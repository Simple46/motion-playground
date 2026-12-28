import {
  defaultBusiness,
  defaultLook,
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

const whatsapp = (label, message) => ({
  label,
  link: { type: "whatsapp", value: "", message, section: "" },
});
const toPage = (label, pageId) => ({ label, link: pageLink(pageId) });

export const STARTERS = [
  {
    id: "food",
    name: "Food and catering",
    text: "Home, Menu and Contact pages with a WhatsApp order button.",
    create: () =>
      build({
        business: {
          name: "Your Kitchen Name",
          tagline: "Fresh home-style meals, delivered on time",
        },
        look: { palette: "warm" },
        pages: [
          {
            id: "home",
            title: "Home",
            sections: [
              [
                "hero",
                {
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
                "about",
                {
                  title: "Cooked with care",
                  text: "We started in a small kitchen and grew because people kept coming back. Every order is cooked the same day, with fresh ingredients.",
                  points: [
                    "Fresh ingredients every morning",
                    "Delivery across the city",
                    "Clean kitchen, friendly service",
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
                      title: "Jollof rice and chicken",
                      text: "A full plate with fried plantain.",
                      price: "₦3,500",
                    },
                    {
                      title: "Party packs",
                      text: "Food for 20 to 200 guests, delivered hot.",
                      price: "From ₦25,000",
                    },
                    {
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
    text: "Home, Services, Gallery and Contact, with easy booking.",
    create: () =>
      build({
        business: { name: "Your Salon Name", tagline: "Hair, makeup and nails" },
        look: { palette: "rose", font: "playfair" },
        pages: [
          {
            id: "home",
            title: "Home",
            sections: [
              [
                "hero",
                {
                  headline: "Look and feel your best",
                  subheadline:
                    "Book your appointment in a minute. We will confirm your time on WhatsApp.",
                  primary: whatsapp(
                    "Book an appointment",
                    "Hello, I would like to book an appointment."
                  ),
                  secondary: toPage("See our services", "services"),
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
                      title: "Braids and styling",
                      text: "Neat, long-lasting styles done with care.",
                      price: "From ₦8,000",
                    },
                    {
                      title: "Makeup",
                      text: "Everyday glam, bridal and event makeup.",
                      price: "From ₦15,000",
                    },
                    {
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
    text: "Home, Shop and Contact, to show what you sell.",
    create: () =>
      build({
        business: { name: "Your Shop Name", tagline: "Quality fashion at fair prices" },
        look: { palette: "ocean" },
        pages: [
          {
            id: "home",
            title: "Home",
            sections: [
              [
                "hero",
                {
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
                      title: "Ready-to-wear",
                      text: "New arrivals every week.",
                      price: "",
                    },
                    {
                      title: "Custom tailoring",
                      text: "Made to your measurements in about a week.",
                      price: "",
                    },
                    {
                      title: "Delivery",
                      text: "Fast delivery within the city and nationwide shipping.",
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
    id: "blank",
    name: "Start from scratch",
    text: "A home page and a contact page. Build the rest yourself.",
    create: () =>
      build({
        pages: [
          { id: "home", title: "Home", sections: [["hero", {}]] },
          { id: "contact", title: "Contact", sections: [["contact", {}]] },
        ],
      }),
  },
];
