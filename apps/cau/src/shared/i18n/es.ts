import type { Dictionary } from "./ca";

export const es: Dictionary = {
  nav: {
    label: "Principal",
    shortcuts: "Accesos directos",
    skip: "Ir al contenido",
    open: "Abrir el menú de navegación",
    close: "Cerrar",
    home: "Inicio",
    menu: "Carta",
    takeaway: "Para llevar",
    contact: "Contacto",
    legalNotice: "Aviso legal",
    privacy: "Privacidad",
    language: "Idioma",
    call: "Llamar",
    directions: "Cómo llegar",
  },
  hours: {
    title: "Horario",
    regular: "Horario habitual",
    open: "Abierto",
    closed: "Cerrado",
    until: "hasta las {time}",
    opensToday: "abrimos a las {time}",
    opensTomorrow: "abrimos mañana a las {time}",
    opensOn: "abrimos {day} a las {time}",
    today: "Hoy",
    todayClosed: "Hoy, cerrado",
    range: "{first} a {last}",
    pair: "{first} y {last}",
    days: {
      monday: "lunes",
      tuesday: "martes",
      wednesday: "miércoles",
      thursday: "jueves",
      friday: "viernes",
      saturday: "sábado",
      sunday: "domingo",
    },
    onDay: {
      monday: "el lunes",
      tuesday: "el martes",
      wednesday: "el miércoles",
      thursday: "el jueves",
      friday: "el viernes",
      saturday: "el sábado",
      sunday: "el domingo",
    },
    shortDays: {
      monday: "lun",
      tuesday: "mar",
      wednesday: "mié",
      thursday: "jue",
      friday: "vie",
      saturday: "sáb",
      sunday: "dom",
    },
    holidays: {
      title: "Horario de fiestas",
      text: "Por Navidad y Reyes cambiamos el horario. Del 21 de diciembre al 10 de enero, manda este.",
      greeting: "¡Felices fiestas!",
    },
  },
  home: {
    meta: {
      title: "Pizzeria El Cau · Sant Llorenç de Morunys",
      description:
        "Pizzería rústica en Sant Llorenç de Morunys, en la Vall de Lord. Pizzas al más puro estilo tradicional, hechas a tu gusto. Mira la carta, el horario y cómo llegar.",
    },
    hero: { kind: "Pizzería en Sant Llorenç de Morunys", scroll: "Pasa" },
    room: {
      title: "Pasa, pasa.",
      text: "Somos un local rústico en la Vall de Lord. Aquí se viene a disfrutar de pizzas al más puro estilo tradicional.",
    },
    builder: {
      title: "Hazla a tu gusto",
      steps: [
        {
          count: "0",
          name: "La base",
          text: "Tomate, mozzarella y orégano. A partir de aquí, mandas tú.",
        },
        { count: "1", name: "Alcachofa", text: "Un ingrediente y ya es tuya." },
        { count: "2", name: "Cebolla", text: "Dos, para que se hagan compañía." },
        { count: "3", name: "Aceitunas negras", text: "Tres. Qué buena pinta." },
        {
          count: "4",
          name: "Setas",
          text: "Y ya la tienes: la 4 estacions. Pagas según cuántos ingredientes pongas.",
        },
      ],
    },
    parade: {
      title: "Por dónde empezar",
      text: "Cinco de la casa. Todas las demás están en la carta.",
      pizzas: {
        cau: { name: "Cau", ingredients: "Atún y cebolla" },
        morunys: { name: "Morunys", ingredients: "Cebolla, setas y carne picada" },
        busa: { name: "Busa", ingredients: "Alcachofa, parmesano y jamón" },
        rustica: { name: "Rústica", ingredients: "Bacon, huevo y sobrasada" },
        piteu: {
          name: "Piteu amb ou",
          ingredients: "Bull negro, setas, carne picada y huevo",
        },
      },
    },
    day: {
      title: "Abrimos pronto, cenamos tarde",
      morning: "Mañanas",
      morningText: "Desayunos para empezar el día en el valle.",
      evening: "Noches",
      eveningText: "Pizza, pasta y buena compañía.",
    },
    menu: {
      title: "Abre la carta",
      text: "Pizzas, pasta, ensaladas y postres, con precios y alérgenos. Siempre al día y en tu móvil.",
      cta: "Ver la carta",
      scan: "Escanéalo con el móvil",
    },
    takeaway: {
      title: "Para llevar",
      text: "Llama, pasa a buscarla y cómetela donde quieras: en casa o en medio de un prado.",
      cta: "Cómo pedir",
    },
    visit: {
      title: "Nos encontrarás aquí",
      text: "En el carrer de Sant Nicolau, junto al casco antiguo.",
      reviews: "Lee las reseñas en Google",
    },
  },
  takeaway: {
    meta: {
      title: "Para llevar · Pizzeria El Cau · Sant Llorenç de Morunys",
      description:
        "Pizzas para llevar en Sant Llorenç de Morunys. Elige en la carta, llama al 973 49 25 63 y pasa a buscarla en el carrer de Sant Nicolau, 22.",
    },
    title: "Para llevar",
    lead: "La misma pizza, dentro de una caja. Se pide por teléfono.",
    steps: [
      { title: "Elige", text: "Mira la carta con calma. Están los precios y los alérgenos." },
      { title: "Llama", text: "Dinos qué quieres y a qué hora te va bien pasar." },
      { title: "Recoge", text: "Te esperamos en la puerta, en el carrer de Sant Nicolau, 22." },
    ],
    when: "Cuándo encontrarnos",
  },
  contact: {
    meta: {
      title: "Contacto y horario · Pizzeria El Cau · Sant Llorenç de Morunys",
      description:
        "Horario, dirección y teléfono de la Pizzeria El Cau: carrer de Sant Nicolau, 22, Sant Llorenç de Morunys. Llama al 973 49 25 63.",
    },
    title: "Ven o llama",
    address: "Dirección",
    phone: "Teléfono",
    phoneText: "Para reservar, pedir o preguntar lo que haga falta.",
    instagram: "Instagram",
    instagramText: "Los cambios de horario y las vacaciones los colgamos aquí.",
    mapAlt: "Mapa del centro de Sant Llorenç de Morunys con El Cau en medio",
  },
  legal: {
    pending: "Pendiente de completar",
    owner: "Titular",
    taxId: "NIF",
    address: "Dirección",
    phone: "Teléfono",
    email: "Correo electrónico",
    notice: {
      meta: {
        title: "Aviso legal · Pizzeria El Cau",
        description: "Quién está detrás de esta web.",
      },
      title: "Aviso legal",
      sections: [
        {
          title: "Uso de la web",
          text: "Esta web informa sobre la Pizzeria El Cau: qué sirve, dónde está y cuándo abre. Consultarla es gratis y no hace falta registrarse.",
        },
        {
          title: "Precios y carta",
          text: "La carta digital es la referencia para platos, precios y alérgenos. Si tienes una alergia o intolerancia, avísanos antes de pedir.",
        },
        {
          title: "Enlaces",
          text: "Algunos enlaces llevan a servicios de otras empresas, como Google Maps o Instagram, que tienen sus propias condiciones.",
        },
        {
          title: "Mapa",
          text: "El mapa se basa en datos de OpenStreetMap y sus colaboradores, con licencia ODbL.",
        },
      ],
    },
    privacy: {
      meta: {
        title: "Privacidad · Pizzeria El Cau",
        description: "Qué datos recoge esta web y por qué.",
      },
      title: "Privacidad",
      sections: [
        {
          title: "Qué recogemos",
          text: "Esta web no tiene formularios ni cuentas, no usa cookies y no mide lo que haces. El servidor puede registrar datos técnicos, como la dirección IP, para mantener el servicio seguro.",
        },
        {
          title: "Si nos llamas",
          text: "Usamos tu nombre y teléfono solo para la reserva o el pedido.",
        },
        {
          title: "Otros servicios",
          text: "Si abres la carta digital, Google Maps o Instagram, pasas a otro sitio web con su propia política de privacidad.",
        },
        {
          title: "Tus derechos",
          text: "Puedes pedir acceder a tus datos, corregirlos o borrarlos. Si crees que no los hemos tratado bien, puedes reclamar ante la Agencia Española de Protección de Datos.",
        },
      ],
    },
  },
  notFound: {
    title: "Aquí no hay nadie",
    text: "Esta página no existe. Pero el horno está en la otra puerta.",
  },
};
