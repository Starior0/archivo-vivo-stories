/**
 * HISTORIA VIVA — edita libremente este archivo.
 * Cada bloque se dibuja en orden en la página /historia-viva.
 * Tipos disponibles: "titulo", "texto", "cita", "imagen", "hito", "lugar".
 */
export type Bloque =
  | { tipo: "titulo"; texto: string }
  | { tipo: "texto"; texto: string }
  | { tipo: "cita"; texto: string; pagina: number }
  | { tipo: "imagen"; src: string; pie: string }
  | { tipo: "hito"; fecha: string; titulo: string; texto: string }
  | { tipo: "lugar"; nombre: string; texto: string; x: number; y: number }; // x,y en % sobre el mapa

export const historiaViva = {
  titulo: "Caracas lee el periódico",
  subtitulo: "Una propuesta para contar El Venezolano (escríbela a tu manera)",
  bloques: [
    { tipo: "texto", texto: "Imagina una mañana de 1845 en Caracas. El periódico pasa de mano en mano en las pulperías y se lee en voz alta para quienes no saben leer." },
    { tipo: "cita", texto: "Los pueblos piden garantías, y la prensa es el órgano natural de sus votos.", pagina: 1 },
    { tipo: "titulo", texto: "Línea de tiempo" },
    { tipo: "hito", fecha: "1840", titulo: "Nace El Venezolano", texto: "Antonio Leocadio Guzmán funda el periódico." },
    { tipo: "hito", fecha: "1845", titulo: "Esta edición", texto: "Debate público previo a las elecciones de 1846." },
    { tipo: "hito", fecha: "1846", titulo: "Elecciones y conflicto", texto: "La tensión política desemboca en levantamientos." },
    { tipo: "titulo", texto: "Lugares mencionados" },
    { tipo: "lugar", nombre: "Caracas", texto: "Donde se imprime el periódico.", x: 55, y: 30 },
    { tipo: "lugar", nombre: "La Guaira", texto: "Puerto citado en los avisos comerciales.", x: 57, y: 24 },
    { tipo: "lugar", nombre: "Puerto Cabello", texto: "Comercio marítimo.", x: 42, y: 26 },
    { tipo: "lugar", nombre: "Valencia", texto: "Vecinos que escriben al redactor.", x: 44, y: 33 },
  ] satisfies Bloque[] as Bloque[],
};
