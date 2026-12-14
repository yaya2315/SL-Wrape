// ============================================================
//  CONTENIDO DEL REGALO — edita aquí los textos, fotos y fechas
// ============================================================
window.CONTENIDO = {
  ella: "Sofía Liliana",
  ellaCorto: "Sofía",
  yo: "Leonardo",
  yoCorto: "Leo",

  // Día en que se hicieron novios (hora de Centroamérica, UTC-6)
  inicio: "2023-07-20T00:00:00-06:00",

  // Cuándo se puede abrir: 24 de diciembre de 2026 a las 0:00 (UTC-6)
  apertura: "2026-12-24T00:00:00-06:00",

  portada: "assets/fotos/portada.jpg",

  // Números divertidos (cámbialos por los que quieras)
  cifras: [
    { numero: 3759, texto: "besos", nota: "(aprox., y me quedo corto)" },
    { numero: 1253, texto: "papas fritas que me robaste", nota: "mínimo una por día" },
    { numero: 96, texto: "hamburguesas compartidas", nota: "y contando" },
  ],

  apodos: [
    "mi botellita de ketchup",
    "mi cosita linda",
    "mi squishi",
    "mi melocotón",
    "mi enojona",
    "pelona",
    "jamonosa",
  ],

  // Los 5 momentos, en orden
  momentos: [
    {
      foto: "assets/fotos/primera.jpg",
      titulo: "Nuestra primera foto",
      fecha: "antes de ser novios",
      texto: "Todavía no éramos novios… pero ya estábamos juntitos.",
      color: "#e6c9c5",
    },
    {
      foto: "assets/fotos/colegio.jpg",
      titulo: "Los dos de azul",
      fecha: "en el cole",
      texto: "Uno de mis recuerdos más lindos del colegio: tú y yo, como siempre.",
      color: "#d4bd9c",
    },
    {
      foto: "assets/fotos/dieciseis.jpg",
      titulo: "Tus 16",
      fecha: "15 de noviembre de 2024",
      texto: "Tu cumple, tu koala gigante y yo dormido en tu hombro.",
      color: "#cfcfb8",
    },
    {
      foto: "assets/fotos/sombrero.jpg",
      titulo: "El día del sombrero",
      fecha: "un día muy lindo",
      texto: "El Sombrero Seleccionador lo tuvo clarísimo: tu casa es conmigo.",
      color: "#d3b6bb",
    },
    {
      foto: "assets/fotos/anillo.jpg",
      titulo: "Tu anillo de promesa",
      fecha: "15 de noviembre de 2025",
      texto: "Comida mexicana, tus 17 y una promesa que pienso cumplir.",
      color: "#e2cbb8",
    },
  ],

  // Videos (van después de los momentos, intercalados con el álbum)
  videos: [
    {
      video: "assets/videos/anillo.mp4",
      poster: "assets/videos/anillo.jpg",
      titulo: "El día de tu anillo",
      fecha: "15 · nov · 2025",
      texto: "y tú presumiéndolo toda contenta",
    },
    {
      video: "assets/videos/cole.mp4",
      poster: "assets/videos/cole.jpg",
      titulo: "Un día cualquiera en el cole",
      fecha: "29 · ago · 2025",
      texto: "hasta los días normales son bonitos contigo",
    },
    {
      video: "assets/videos/excursion.mp4",
      poster: "assets/videos/excursion.jpg",
      titulo: "La excursión",
      fecha: "31 · jul · 2026",
      texto: "tu risa es mi sonido favorito",
    },
  ],

  // Páginas del álbum (4 fotos cada una). "pos" mueve el encuadre de la foto.
  album: [
    {
      titulo: "más de nosotros",
      fotos: [
        { foto: "assets/fotos/arbol.jpg", pie: "feb 2024", pos: "70% 40%" },
        { foto: "assets/fotos/beso-cole.jpg", pie: "mar 2024", pos: "50% 60%" },
        { foto: "assets/fotos/paz.jpg", pie: "ene 2025", pos: "60% 50%" },
        { foto: "assets/fotos/caritas.jpg", pie: "ene 2025", pos: "50% 75%" },
      ],
    },
    {
      titulo: "y más…",
      fotos: [
        { foto: "assets/fotos/corazon.jpg", pie: "jul 2025", pos: "50% 50%" },
        { foto: "assets/fotos/sombrero2.jpg", pie: "con el sombrero", pos: "50% 40%" },
        { foto: "assets/fotos/filtro.jpg", pie: "ene 2025", pos: "50% 75%" },
        { foto: "assets/fotos/feria.jpg", pie: "ago 2026", pos: "50% 45%" },
      ],
    },
  ],

  // La carta. {dias} se cambia solo por los días que llevan juntos.
  carta: [
    "Feliz Navidad, mi botellita de ketchup.",
    "Ya son {dias} días desde aquel 20 de julio de 2023, y me sigue pasando lo mismo: te veo y se me olvida todo lo demás.",
    "Gracias por cada recreo, por cada cumple, por las papas que me robas y por los enojos que se te quitan con una hamburguesa. Gracias por aguantarme, por cuidarme y por dejarme cuidarte.",
    "Hace poco te prometí algo con un anillo, y aquí te lo vuelvo a decir: lo voy a cumplir.",
    "Te quiero muchísimo, mi squishi.",
  ],

  // Nuestra canción (se reproduce con Spotify dentro de la página)
  cancion: {
    titulo: "I Wanna Be Yours",
    artista: "Arctic Monkeys",
    spotify: "spotify:track:5XeFesFbtLpXzIVDNQP22n",
    nota: "la que siempre nos marcó",
  },

  // Razones por las que te amo. Se abren como papelitos doblados.
  // OJO: estas tres son de ejemplo, cámbialas por las tuyas.
  razones: [
    "Por cómo te ríes, aunque te dé pena.",
    "Porque me robas las papas y yo te dejo.",
    "Porque hasta enojada eres lo más lindo que tengo.",
  ],

  // Nota de voz (ya mezclada con un piano suave de fondo)
  notaDeVoz: "assets/audio/nota-de-voz.m4a",
  notaDeVozFoto: "assets/fotos/anillo.jpg",

  // Stickers de personajes (PNG con fondo transparente), por ejemplo "assets/stickers/snoopy.png"
  stickers: {
    snoopy: null,  // portada
    kitty: null,   // días juntos
    melody: null,  // cifras
    snoopy2: null, // carta
  },
};
