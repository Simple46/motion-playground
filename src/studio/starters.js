import { defaultBusiness, defaultLook, makeSection, STUDIO_VERSION } from "./model";

function build({ business = {}, look = {}, sections }) {
  const ids = [];
  const list = sections.map(([type, overrides]) => {
    const section = makeSection(type, ids, overrides);
    ids.push(section.id);
    return section;
  });

  return {
    version: STUDIO_VERSION,
    business: { ...defaultBusiness(), ...business },
    look: { ...defaultLook(), ...look },
    sections: list,
  };
}

const whatsapp = (label, message) => ({
  label,
  link: { type: "whatsapp", value: "", message },
});
const toSection = (label, value) => ({
  label,
  link: { type: "section", value, message: "" },
});

export const STARTERS = [
  {
    id: "food",
    name: "Food and catering",
    text: "A menu, party packs and a WhatsApp order button.",
    create: () =>
      build({
        business: {
          name: "Your Kitchen Name",
          tagline: "Fresh home-style meals, delivered on time",
        },
        look: { palette: "warm" },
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
              secondary: toSection("See our menu", "services"),
            },
          ],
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
          ["contact", {}],
        ],
      }),
  },
  {
    id: "beauty",
    name: "Beauty and salon",
    text: "Services, a gallery and easy booking by WhatsApp.",
    create: () =>
      build({
        business: { name: "Your Salon Name", tagline: "Hair, makeup and nails" },
        look: { palette: "rose", font: "playfair" },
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
              secondary: toSection("See our services", "services"),
            },
          ],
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
          ["gallery", { title: "Our work" }],
          ["testimonials", {}],
          ["contact", {}],
        ],
      }),
  },
  {
    id: "shop",
    name: "Shop and fashion",
    text: "Show what you sell and take orders by WhatsApp.",
    create: () =>
      build({
        business: { name: "Your Shop Name", tagline: "Quality fashion at fair prices" },
        look: { palette: "ocean" },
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
              secondary: toSection("Browse", "services"),
            },
          ],
          [
            "services",
            {
              title: "What we sell",
              items: [
                { title: "Ready-to-wear", text: "New arrivals every week.", price: "" },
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
          ["gallery", { title: "New arrivals" }],
          ["testimonials", {}],
          ["contact", {}],
        ],
      }),
  },
  {
    id: "blank",
    name: "Start from scratch",
    text: "Just a headline and a contact section. Build the rest yourself.",
    create: () =>
      build({
        sections: [
          ["hero", {}],
          ["contact", {}],
        ],
      }),
  },
];
