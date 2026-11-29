import type { Documento } from "@/lib/archivo";

// DATOS DE EJEMPLO: textos ilustrativos, no transcripciones reales.
// Se reemplazan automáticamente al configurar el repositorio en src/config/archivo.ts.
export const sampleDocumento: Documento = {
  metadata: {
    titulo: "El Venezolano",
    fecha: "1845",
    lugar: "Caracas",
    fuente: "Red de Historia de Venezuela",
    fuenteUrl: "https://www.redhistoria.com",
    licencia: "CC0 1.0 (dominio público)",
    descripcion:
      "Periódico caraqueño fundado por Antonio Leocadio Guzmán en 1840, voz del naciente Partido Liberal. Edición de cuatro páginas.",
    cita: "El Venezolano (Caracas, 1845), 4 pp. Red de Historia de Venezuela. Imágenes bajo licencia CC0.",
    commonsPdf:
      "https://commons.wikimedia.org/wiki/File:Memorias_de_la_Sociedad_Cientica_%22Antonio_Alzate.%22_(IA_memoriasdelasoci8788soci).pdf",
  },
  paginas: [
    {
      numero: 1,
      imagen: null,
      ocr: "EL VENEZOLANO.\nCaracas, 1845.\nLa opinion pública se ha pronunciado ya con bastante claridad sobre las cuestiones\nque agitan la República. Los pueblos piden garantías, y la prensa\nes el órgano natural de sus votos.",
      revisado:
        "EL VENEZOLANO.\nCaracas, 1845.\nLa opinión pública se ha pronunciado ya con bastante claridad sobre las cuestiones\nque agitan la República. Los pueblos piden garantías, y la prensa\nes el órgano natural de sus votos.",
      revision: { revisor: "Equipo CoAfina (ejemplo)", fecha: "2026-11-29", notas: "Se restituyeron tildes perdidas por el OCR." },
    },
    {
      numero: 2,
      imagen: null,
      ocr: "AVISOS.\nSe vende una casa en la esquina de la Torre, con\nsolar y agua corriente. Darán razon en esta imprenta.\nComercio de Puerto Cabello y la Guaira.",
      revisado:
        "AVISOS.\nSe vende una casa en la esquina de La Torre, con\nsolar y agua corriente. Darán razón en esta imprenta.\nComercio de Puerto Cabello y La Guaira.",
      revision: { revisor: "Equipo CoAfina (ejemplo)", fecha: "2026-11-29", notas: "Nombres de lugares normalizados." },
    },
    {
      numero: 3,
      imagen: null,
      ocr: "CORRESPONDENCIA.\nSeñor Redactor: los vecinos de Valencia suplican\nla insercion de las siguientes líneas.",
      revisado: null,
      revision: null,
    },
    {
      numero: 4,
      imagen: null,
      ocr: "Imprenta de Valentin Espinal.\nCaracas.",
      revisado: null,
      revision: null,
    },
  ],
};
