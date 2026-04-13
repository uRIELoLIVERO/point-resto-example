import type { Menu } from "@/types/menu";

// ─── Menu Data ────────────────────────────────────────────────────────────────
// Replace imagenUrl values with real optimized images (1:1 ratio, min 600px).
// Unsplash URLs used as placeholders — swap before production.

export const menu: Menu = {
  restaurante: {
    nombre: "POINT",
    tagline: "Cocina de autor · Ambiente único",
    eslogan: "Cada plato,\nuna emoción.",
    telefono: "+54 2657 204235",
    whatsapp: "542657204235",
    instagram: "point.restaurant",
    direccion: "Av. Colón 1234, Córdoba, Argentina",
    coordenadas: { lat: -31.4201, lng: -64.1888 },
    horario: "Mar–Dom 12:00–16:00 / 20:00–00:00",
    heroImageUrl: "../../public/images/hero.jpg",
  },

  // ─── Nosotros s
  nosotros: [
    {
      id: "historia",
      titulo: "Nació de una obsesión",
      texto:
        "POINT empezó en 2019 como un pequeño pop-up de verano. Lo que comenzó como una excusa para cocinar entre amigos se convirtió en un espacio donde el ingrediente local y la técnica de autor se encuentran cada noche. Hoy somos el resultado de mucho fracaso, algo de suerte y muchas horas frente al fuego.",
      imagenUrl: "../../public/images/historia.jpg",
      imagenAlt: "Cocina de POINT con el chef trabajando",
      invertir: false,
    },
    {
      id: "filosofia",
      titulo: "Producto, técnica y honestidad",
      texto:
        "Trabajamos con productores de la región que comparten nuestra filosofía: sin intermediarios, sin mentiras en el plato. La carta cambia con la estación y lo que el mercado ofrece. Si algo no está en su mejor momento, no entra a la cocina. Así de simple.",
      imagenUrl: "../../public/images/filosofia.jpg",
      imagenAlt: "Ingredientes frescos y de temporada sobre mesada de madera",
      invertir: true,
    },
    {
      id: "ambiente",
      titulo: "El lugar importa",
      texto:
        "Diseñamos cada detalle del espacio para que se sienta como una extensión de la cocina: materiales crudos, luz cálida y una sonoridad que no compite con la conversación. Queremos que llegues como cliente y te vayas como alguien que estuvo en casa.",
      imagenUrl: "../../public/images/ambiente.jpg",
      imagenAlt: "Salón de POINT con iluminación cálida y mesas de madera",
      invertir: false,
    },
  ],

  // ─── Categorías ────────────────────────────────────────────────────────────
  categorias: [
    {
      id: "entradas",
      nombre: "Entradas",
      descripcion: "Para comenzar la experiencia",
      emoji: "🌿",
      productos: [
        {
          id: "e-01",
          nombre: "Bruschetta de tomate confitado",
          descripcion:
            "Pan de masa madre tostado, tomate cherry confitado, albahaca fresca, aceite de oliva virgen y flor de sal.",
          precio: 2800,
          imagenUrl: "../../public/images/bruschetta-tomate.jpg",
          disponible: true,
          esVegetariano: true,
          esSinTacc: false,
          esDestacado: true,
          esPromo: true,
          precioAnterior: 3500,
          etiquetaPromo: "20% OFF",
        },
        {
          id: "e-02",
          nombre: "Tabla de fiambres artesanales",
          descripcion:
            "Selección de embutidos locales, queso curado, dulce de membrillo y tostadas crocantes.",
          precio: 5200,
          imagenUrl: "../../public/images/tabla-fiambres.jpg",
          disponible: true,
          esVegetariano: false,
          esSinTacc: true,
        },
        {
          id: "e-03",
          nombre: "Hummus de remolacha",
          descripcion:
            "Hummus casero de remolacha asada con crudités de temporada y crocantes de garbanzo.",
          precio: 3100,
          imagenUrl: "../../public/images/hummus-remolacha.jpg",
          disponible: true,
          esVegetariano: true,
          esSinTacc: true,
        },
        {
          id: "e-04",
          nombre: "Tartar de atún",
          descripcion:
            "Atún fresco marinado con sésamo, jengibre y palta, servido con crackers de arroz.",
          precio: 5800,
          imagenUrl: "../../public/images/tartar-atun.jpg",
          disponible: false,
          esVegetariano: false,
          esSinTacc: true,
        },
      ],
    },

    {
      id: "pastas",
      nombre: "Pastas",
      descripcion: "Elaboradas a diario con sémola italiana",
      emoji: "🍝",
      productos: [
        {
          id: "p-01",
          nombre: "Tagliatelle al ragú de cordero",
          descripcion:
            "Tagliatelle frescos, ragú de cordero patagónico, reducción de vino tinto y parmesano reggiano.",
          precio: 6400,
          imagenUrl: "../../public/images/tagliatelle-ragu.jpg",
          disponible: true,
          esVegetariano: false,
          esSinTacc: false,
          esDestacado: true,
          esPromo: true,
          precioAnterior: 7800,
          etiquetaPromo: "Precio especial",
        },
        {
          id: "p-02",
          nombre: "Ñoquis de papa trufados",
          descripcion:
            "Ñoquis artesanales de papa, manteca de trufa negra, hongos salteados y ciboulette.",
          precio: 5900,
          imagenUrl: "../../public/images/noquis-papa.jpg",
          disponible: true,
          esVegetariano: true,
          esSinTacc: false,
        },
        {
          id: "p-03",
          nombre: "Ravioles de ricotta y espinaca",
          descripcion:
            "Ravioles rellenos de ricotta fresca y espinaca salteada, salsa pomodoro o manteca y salvia.",
          precio: 5500,
          imagenUrl: "../../public/images/ravioles-ricotta.jpg",
          disponible: true,
          esVegetariano: true,
          esSinTacc: false,
        },
        {
          id: "p-04",
          nombre: "Linguine alle vongole",
          descripcion:
            "Linguine con almejas de la Patagonia, aceite de oliva, ajo, vino blanco y perejil fresco.",
          precio: 7200,
          imagenUrl: "../../public/images/linguine-vongole.jpg",
          disponible: false,
          esVegetariano: false,
          esSinTacc: false,
        },
      ],
    },

    {
      id: "minutas",
      nombre: "Minutas",
      descripcion: "Platos principales de autor",
      emoji: "🥩",
      productos: [
        {
          id: "m-01",
          nombre: "Entraña a la parrilla",
          descripcion:
            "Entraña de novillo con chimichurri verde, papas rústicas al romero y ensalada del mercado.",
          precio: 8900,
          imagenUrl: "../../public/images/entrana-parrilla.jpg",
          disponible: true,
          esVegetariano: false,
          esSinTacc: true,
          esDestacado: true,
        },
        {
          id: "m-02",
          nombre: "Salmón a la plancha",
          descripcion:
            "Salmón del Atlántico con costra de hierbas, puré de coliflor, alcaparras y manteca de limón.",
          precio: 9200,
          imagenUrl: "../../public/images/salmon-plancha.jpg",
          disponible: true,
          esVegetariano: false,
          esSinTacc: true,
        },
        {
          id: "m-03",
          nombre: "Bowl vegano del chef",
          descripcion:
            "Quinoa, legumbres del día, verduras asadas, salsa tahini y semillas tostadas. 100% vegano.",
          precio: 5800,
          imagenUrl: "../../public/images/bowl-vegano.jpg",
          disponible: true,
          esVegetariano: true,
          esSinTacc: true,
          esPromo: true,
          precioAnterior: 7200,
          etiquetaPromo: "Combo del día",
        },
        {
          id: "m-04",
          nombre: "Pollo a la mostaza antigua",
          descripcion:
            "Suprema de pollo rellena de queso brie, salsa de mostaza en grano con crema y papas noisette.",
          precio: 7400,
          imagenUrl: "../../public/images/pollo-mostaza.jpg",
          disponible: true,
          esVegetariano: false,
          esSinTacc: false,
        },
      ],
    },

    {
      id: "postres",
      nombre: "Postres",
      descripcion: "El final perfecto",
      emoji: "🍮",
      productos: [
        {
          id: "po-01",
          nombre: "Crème brûlée de vainilla",
          descripcion:
            "Crema catalana clásica con vaina de vainilla de Madagascar y caramelo crocante a la llama.",
          precio: 3200,
          imagenUrl: "../../public/images/creme-brulee.jpg",
          disponible: true,
          esVegetariano: true,
          esSinTacc: true,
          esDestacado: true,
        },
        {
          id: "po-02",
          nombre: "Tiramisú de autor",
          descripcion:
            "Versión de temporada con café de especialidad de Córdoba, mascarpone artesanal y cacao peruano.",
          precio: 3600,
          imagenUrl: "../../public/images/tiramisu.jpg",
          disponible: true,
          esVegetariano: true,
          esSinTacc: false,
          esPromo: true,
          precioAnterior: 4500,
          etiquetaPromo: "2x1 los jueves",
        },
        {
          id: "po-03",
          nombre: "Coulant de chocolate negro",
          descripcion:
            "Bizcocho de chocolate 70% con corazón fundido, helado de vainilla y coulis de frambuesa.",
          precio: 4100,
          imagenUrl: "../../public/images/coulant-chocolate.jpg",
          disponible: true,
          esVegetariano: true,
          esSinTacc: false,
        },
      ],
    },

    {
      id: "bebidas",
      nombre: "Bebidas",
      descripcion: "Cócteles, vinos y sin alcohol",
      emoji: "🍷",
      productos: [
        {
          id: "b-01",
          nombre: "Malbec Reserva",
          descripcion:
            "Copa de Malbec Reserva de Luján de Cuyo. Notas a frutos rojos, violetas y especias dulces.",
          precio: 3800,
          imagenUrl: "../../public/images/malbec-reserva.jpg",
          disponible: true,
          esVegetariano: true,
          esSinTacc: true,
        },
        {
          id: "b-02",
          nombre: "Aperol Spritz POINT",
          descripcion:
            "Versión propia con Aperol, prosecco extra dry, rodaja de naranja y un toque de albahaca.",
          precio: 4500,
          imagenUrl: "../../public/images/aperol-spritz.jpg",
          disponible: true,
          esVegetariano: true,
          esSinTacc: true,
          esDestacado: true,
        },
        {
          id: "b-03",
          nombre: "Agua de pepino y menta",
          descripcion:
            "Agua infusionada con pepino fresco, menta y jugo de lima. Refrescante y sin azúcar añadida.",
          precio: 1800,
          imagenUrl: "../../public/images/agua-pepino-menta.jpg",
          disponible: true,
          esVegetariano: true,
          esSinTacc: true,
        },
        {
          id: "b-04",
          nombre: "Café de especialidad",
          descripcion:
            "Single origin de la región NOA, preparado en V60 o espresso. Granos tostados semanalmente.",
          precio: 2200,
          imagenUrl: "../../public/images/cafe-especialidad.jpg",
          disponible: true,
          esVegetariano: true,
          esSinTacc: true,
        },
      ],
    },
  ],
};

// ─── Helpers ──────────────────────────────────────────────────────────────────

/** Returns all products from all categories flattened */
export const getAllProducts = () =>
  menu.categorias.flatMap((cat) =>
    cat.productos.map((p) => ({
      ...p,
      categoriaId: cat.id,
      categoriaNombre: cat.nombre,
    })),
  );

/** Returns only promotional products */
export const getPromos = () =>
  getAllProducts().filter((p) => p.esPromo && p.disponible);

/** Returns a single category by id */
export const getCategoriaById = (id: string) =>
  menu.categorias.find((c) => c.id === id);

/** Format price in ARS */
export const formatPrecio = (precio: number): string =>
  new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(precio);

/** Calculate discount percentage */
export const calcDescuento = (
  precioActual: number,
  precioAnterior: number,
): number =>
  Math.round(((precioAnterior - precioActual) / precioAnterior) * 100);

/** Build WhatsApp URL with an optional pre-filled message */
export const buildWhatsAppUrl = (numero: string, mensaje?: string): string => {
  const base = `https://wa.me/${numero}`;
  if (!mensaje) return base;
  return `${base}?text=${encodeURIComponent(mensaje)}`;
};
