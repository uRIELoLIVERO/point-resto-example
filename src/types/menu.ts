// ─── Product Interface ────────────────────────────────────────────────────────

export interface Producto {
  id: string;
  nombre: string;
  descripcion: string;
  precio: number;
  imagenUrl: string;
  disponible: boolean;
  esVegetariano: boolean;
  esSinTacc: boolean;
  /** Highlight as chef's recommendation */
  esDestacado?: boolean;
  /** Mark as promotional offer */
  esPromo?: boolean;
  /** Original price before discount (required when esPromo = true) */
  precioAnterior?: number;
  /** Human-readable promo label: "20% OFF", "Combo del día", etc. */
  etiquetaPromo?: string;
  /** Spice level 0–3 */
  picante?: 0 | 1 | 2 | 3;
}

// ─── Category Interface ───────────────────────────────────────────────────────

export interface Categoria {
  id: string;
  nombre: string;
  descripcion: string;
  /** Emoji displayed in the category nav pill */
  emoji: string;
  productos: Producto[];
}

// ─── Nosotros Block ───────────────────────────────────────────────────────────

export interface NosotrosBloque {
  id: string;
  titulo: string;
  texto: string;
  imagenUrl: string;
  imagenAlt: string;
  /** When true, image is on the right and text on the left */
  invertir?: boolean;
}

// ─── Full Menu Interface ──────────────────────────────────────────────────────

export interface Menu {
  restaurante: {
    nombre: string;
    tagline: string;
    /** Short marketing slogan for Hero section */
    eslogan: string;
    telefono: string;
    whatsapp: string;
    instagram: string;
    direccion: string;
    coordenadas: { lat: number; lng: number };
    horario: string;
    heroImageUrl: string;
  };
  nosotros: NosotrosBloque[];
  categorias: Categoria[];
}

// ─── Badge helpers ────────────────────────────────────────────────────────────

export type BadgeVariant =
  | "vegetariano"
  | "sinTacc"
  | "destacado"
  | "sinStock"
  | "promo";

// ─── Nav link type ────────────────────────────────────────────────────────────

export interface NavLink {
  label: string;
  href: string;
  sectionId: string;
}
