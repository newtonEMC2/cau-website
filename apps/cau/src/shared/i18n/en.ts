import type { Dictionary } from "./ca";

export const en: Dictionary = {
  nav: {
    label: "Main",
    shortcuts: "Shortcuts",
    skip: "Skip to content",
    open: "Open the navigation menu",
    close: "Close",
    home: "Home",
    menu: "Menu",
    takeaway: "Takeaway",
    contact: "Contact",
    legalNotice: "Legal notice",
    privacy: "Privacy",
    language: "Language",
    call: "Call",
    directions: "Directions",
  },
  hours: {
    title: "Hours",
    regular: "Regular hours",
    open: "Open",
    closed: "Closed",
    until: "until {time}",
    opensToday: "opens at {time}",
    opensTomorrow: "opens tomorrow at {time}",
    opensOn: "opens {day} at {time}",
    today: "Today",
    todayClosed: "Closed today",
    range: "{first} to {last}",
    pair: "{first} and {last}",
    days: {
      monday: "Monday",
      tuesday: "Tuesday",
      wednesday: "Wednesday",
      thursday: "Thursday",
      friday: "Friday",
      saturday: "Saturday",
      sunday: "Sunday",
    },
    onDay: {
      monday: "on Monday",
      tuesday: "on Tuesday",
      wednesday: "on Wednesday",
      thursday: "on Thursday",
      friday: "on Friday",
      saturday: "on Saturday",
      sunday: "on Sunday",
    },
    shortDays: {
      monday: "Mon",
      tuesday: "Tue",
      wednesday: "Wed",
      thursday: "Thu",
      friday: "Fri",
      saturday: "Sat",
      sunday: "Sun",
    },
    holidays: {
      title: "Holiday hours",
      text: "Our hours change over Christmas. From 21 December to 10 January, go by these.",
      greeting: "Happy holidays!",
    },
  },
  home: {
    meta: {
      title: "Pizzeria El Cau · Sant Llorenç de Morunys",
      description:
        "Rustic pizzeria in Sant Llorenç de Morunys, in the Vall de Lord, Catalonia. Traditional pizzas made your way. See the menu, the hours and how to get here.",
    },
    hero: { kind: "Pizzeria in Sant Llorenç de Morunys", scroll: "Come in" },
    room: {
      title: "Come on in.",
      text: "We’re a rustic place in the Vall de Lord. People come here to enjoy pizza in the purest traditional style.",
    },
    builder: {
      title: "Make it your way",
      steps: [
        {
          count: "0",
          name: "The base",
          text: "Tomato, mozzarella and oregano. From here on, you’re in charge.",
        },
        { count: "1", name: "Artichoke", text: "One ingredient and it’s yours." },
        { count: "2", name: "Onion", text: "Two, so they keep each other company." },
        { count: "3", name: "Black olives", text: "Three. Looking good." },
        {
          count: "4",
          name: "Mushrooms",
          text: "And there it is: the 4 estacions. You pay by how many ingredients you add.",
        },
      ],
    },
    parade: {
      title: "Where to start",
      text: "Five of our own. All the others are on the menu.",
      pizzas: {
        cau: { name: "Cau", ingredients: "Tuna and onion" },
        morunys: { name: "Morunys", ingredients: "Onion, mushrooms and minced meat" },
        busa: { name: "Busa", ingredients: "Artichoke, parmesan and cured ham" },
        rustica: { name: "Rústica", ingredients: "Bacon, egg and sobrassada" },
        piteu: {
          name: "Piteu amb ou",
          ingredients: "Black bull sausage, mushrooms, minced meat and egg",
        },
      },
    },
    day: {
      title: "Up early, dinner late",
      morning: "Mornings",
      morningText: "Breakfast to start the day in the valley.",
      evening: "Evenings",
      eveningText: "Pizza, pasta and good company.",
    },
    menu: {
      title: "Open the menu",
      text: "Pizzas, pasta, salads and desserts, with prices and allergens. Always up to date, on your phone.",
      cta: "See the menu",
      scan: "Scan it with your phone",
    },
    takeaway: {
      title: "Takeaway",
      text: "Call, pick it up and eat it wherever you like: at home or in the middle of a meadow.",
      cta: "How to order",
    },
    visit: {
      title: "Here’s where we are",
      text: "On Carrer de Sant Nicolau, right by the old town.",
      reviews: "Read the reviews on Google",
    },
  },
  takeaway: {
    meta: {
      title: "Takeaway · Pizzeria El Cau · Sant Llorenç de Morunys",
      description:
        "Takeaway pizza in Sant Llorenç de Morunys. Choose from the menu, call +34 973 49 25 63 and pick it up at Carrer de Sant Nicolau, 22.",
    },
    title: "Takeaway",
    lead: "The same pizza, in a box. Orders are by phone.",
    steps: [
      { title: "Choose", text: "Take your time with the menu. Prices and allergens are there." },
      { title: "Call", text: "Tell us what you’d like and what time suits you." },
      { title: "Pick up", text: "We’ll be at the door, at Carrer de Sant Nicolau, 22." },
    ],
    when: "When to find us",
  },
  contact: {
    meta: {
      title: "Contact and hours · Pizzeria El Cau · Sant Llorenç de Morunys",
      description:
        "Hours, address and phone of Pizzeria El Cau: Carrer de Sant Nicolau, 22, Sant Llorenç de Morunys. Call +34 973 49 25 63.",
    },
    title: "Come by or call",
    address: "Address",
    phone: "Phone",
    phoneText: "To book, order or ask us anything.",
    instagram: "Instagram",
    instagramText: "This is where we post changes to our hours and holidays.",
    mapAlt: "Map of the centre of Sant Llorenç de Morunys with El Cau in the middle",
  },
  legal: {
    pending: "To be completed",
    owner: "Owner",
    taxId: "Tax number",
    address: "Address",
    phone: "Phone",
    email: "Email",
    notice: {
      meta: {
        title: "Legal notice · Pizzeria El Cau",
        description: "Who is behind this website.",
      },
      title: "Legal notice",
      sections: [
        {
          title: "Using this website",
          text: "This website is about Pizzeria El Cau: what it serves, where it is and when it opens. It’s free to use and needs no account.",
        },
        {
          title: "Prices and menu",
          text: "The digital menu is the reference for dishes, prices and allergens. If you have an allergy or intolerance, tell us before you order.",
        },
        {
          title: "Links",
          text: "Some links lead to other companies’ services, such as Google Maps or Instagram, which have their own terms.",
        },
        {
          title: "Map",
          text: "The map is based on data from OpenStreetMap and its contributors, under the ODbL licence.",
        },
      ],
    },
    privacy: {
      meta: {
        title: "Privacy · Pizzeria El Cau",
        description: "What this website collects and why.",
      },
      title: "Privacy",
      sections: [
        {
          title: "What we collect",
          text: "This website has no forms or accounts, uses no cookies and doesn’t track what you do. The server may log technical data, such as the IP address, to keep the service secure.",
        },
        {
          title: "If you call us",
          text: "We use your name and phone number only for your booking or order.",
        },
        {
          title: "Other services",
          text: "If you open the digital menu, Google Maps or Instagram, you move to another website with its own privacy policy.",
        },
        {
          title: "Your rights",
          text: "You can ask to see, correct or delete your data. If you think we haven’t handled it properly, you can complain to the Spanish Data Protection Agency (AEPD).",
        },
      ],
    },
  },
  notFound: {
    title: "Nobody home",
    text: "This page doesn’t exist. The oven is behind the other door.",
  },
};
