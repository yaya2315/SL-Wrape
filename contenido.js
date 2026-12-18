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

  // La carta: es el mismo texto que dice la nota de voz, palabra por palabra.
  carta: [
    "Feliz Navidad, mi querida botellita de ketchup.",
    "Ya son {dias} días desde el día 20 de julio de 2023, y me sigue pasando hasta el día de hoy lo mismo: te veo y se me olvida todo lo demás.",
    "Gracias por cada recreo, por cada cumple, por las papas que muchas veces me robas y por los enojos que se te quitan con una hamburguesa. Gracias por aguantarme, por cuidarme y por dejarme cuidarte.",
    "Hace poco te prometí algo con un anillo, y aquí te lo vuelvo a decir hasta el día de hoy: lo voy a cumplir.",
    "Te quiero muchísimo, mi squishi.",
    "Te amo.",
  ],

  // Nuestra canción (se reproduce con Spotify dentro de la página)
  cancion: {
    titulo: "I Wanna Be Yours",
    artista: "Arctic Monkeys",
    spotify: "spotify:track:5XeFesFbtLpXzIVDNQP22n",
    nota: "la que siempre nos marcó",
  },

  // Razones por las que te amo. Se abren como papelitos doblados.
  razones: [
    "Por el brillo de tus ojitos cuando nos miramos.",
    "Por demostrar lo capaz que eres.",
    "Por los grandes sueños que tienes.",
    "Por lo fuerte que aprendiste a ser.",
    "Por siempre estar cuando te necesito.",
    "Por cada TE AMO.",
    "Por cada caricia.",
    "Por demostrarme lo que era verdaderamente amar.",
    "Por cada momento inolvidable.",
    "Por cada regalito.",
    "Por cada cartita.",
    "Por cada cosa que has hecho pensando en mí.",
  ],
  // La más importante: va aparte, en un papelito sellado.
  razonEspecial: "Porque me has enseñado a saber y aprender mucho más allá de lo que de verdad quería, junto a ti.",

  // Nota de voz: tú leyendo la carta. Mientras suena, cada palabra se pinta de rojo.
  notaDeVoz: "assets/audio/nota-de-voz.m4a",
  // Segundo en que empieza y termina cada palabra (título "Para Sofía Liliana" + carta).
  // Si cambias el texto o el audio, hay que volver a sacar estos tiempos.
  cartaTiempos: [[2.0,2.74],[2.74,3.26],[3.26,3.88],[4.34,5.02],[5.02,5.42],[5.56,5.72],[5.72,6.16],[6.16,6.76],[6.76,6.94],[6.94,7.22],[8.16,8.36],[8.36,8.6],[8.6,10.38],[10.38,10.88],[10.88,11.3],[11.3,11.62],[11.62,11.94],[11.94,13.44],[13.44,13.7],[13.7,14.1],[14.1,14.26],[14.26,15.2],[16.04,16.72],[16.72,16.86],[16.86,17.18],[17.18,17.76],[17.76,18.02],[18.02,18.16],[18.16,18.34],[18.34,18.52],[18.52,18.66],[18.66,18.78],[18.78,19.14],[19.58,20.2],[20.2,20.58],[20.58,20.96],[20.96,21.08],[21.08,21.22],[21.22,21.56],[21.56,21.92],[21.92,22.14],[22.14,22.48],[24.16,24.76],[24.76,25.36],[25.36,25.66],[25.66,26.28],[27.16,27.24],[27.24,27.52],[27.52,28.28],[28.5,28.6],[28.6,28.76],[28.76,29.18],[29.18,29.42],[29.42,30.24],[30.24,30.64],[30.64,30.86],[30.86,31.32],[31.6,32.14],[32.14,32.32],[32.32,32.54],[32.54,32.98],[32.98,33.18],[33.18,33.32],[33.32,33.48],[33.48,33.94],[33.94,34.12],[34.12,34.32],[34.32,34.92],[35.76,36.22],[36.22,36.5],[36.5,37.16],[37.6,37.96],[37.96,38.5],[38.5,38.86],[38.86,39.08],[39.08,39.62],[39.62,40.2],[41.06,41.66],[41.66,42.1],[42.1,42.6],[42.6,43.12],[43.12,43.5],[43.76,44.42],[44.42,44.62],[44.62,44.9],[45.84,46.04],[46.04,46.24],[46.24,46.4],[46.4,46.54],[46.54,46.84],[46.84,46.94],[46.94,47.26],[47.26,47.56],[47.56,47.74],[47.74,47.9],[47.9,48.04],[48.04,48.22],[48.66,49.26],[49.26,49.48],[49.48,49.54],[49.54,50.06],[50.06,51.04],[51.04,51.32],[51.32,51.96],[52.62,53.18],[53.18,53.84],[54.34,54.74],[54.74,54.98]],

  // Stickers de personajes (PNG con fondo transparente), por ejemplo "assets/stickers/snoopy.png"
  stickers: {
    snoopy: null,  // portada
    kitty: null,   // días juntos
    melody: null,  // cifras
    snoopy2: null, // carta
  },
};
