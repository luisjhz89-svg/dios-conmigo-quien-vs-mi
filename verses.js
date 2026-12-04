// Versículos bíblicos por emoción.
// Textos en español, redacción tradicional (Reina-Valera 1960).
// No inventar versículos: solo los que aparecen aquí, con su cita exacta.
// Para ampliar la base, añadir entradas nuevas con texto y cita reales.

const VERSES = {
  tristeza: {
    label: "Tristeza",
    keywords: ["triste", "tristeza", "llorar", "lloro", "dolor", "perdida", "perdí", "duelo", "deprimido", "deprimida", "desanimado", "desanimada", "vacío", "vacía", "solo duele", "no puedo más"],
    verses: [
      { text: "Cercano está Jehová a los quebrantados de corazón; y salva a los contritos de espíritu.", ref: "Salmos 34:18" },
      { text: "Él sana a los quebrantados de corazón, y venda sus heridas.", ref: "Salmos 147:3" },
      { text: "Bendito sea el Dios y Padre de nuestro Señor Jesucristo, Padre de misericordias y Dios de toda consolación.", ref: "2 Corintios 1:3" }
    ]
  },
  ansiedad: {
    label: "Ansiedad",
    keywords: ["ansiedad", "ansioso", "ansiosa", "preocupado", "preocupada", "preocupación", "nervioso", "nerviosa", "estrés", "estresado", "estresada", "no duermo", "insomnio", "angustia", "angustiado", "angustiada"],
    verses: [
      { text: "Por nada estéis afanosos, sino sean conocidas vuestras peticiones delante de Dios en toda oración y ruego, con acción de gracias. Y la paz de Dios, que sobrepasa todo entendimiento, guardará vuestros corazones y vuestros pensamientos en Cristo Jesús.", ref: "Filipenses 4:6-7" },
      { text: "Echando toda vuestra ansiedad sobre él, porque él tiene cuidado de vosotros.", ref: "1 Pedro 5:7" },
      { text: "Así que, no os afanéis por el día de mañana, porque el día de mañana traerá su afán. Basta a cada día su propio mal.", ref: "Mateo 6:34" }
    ]
  },
  miedo: {
    label: "Miedo",
    keywords: ["miedo", "temor", "asustado", "asustada", "pánico", "temo", "inseguro", "insegura", "peligro", "amenaza"],
    verses: [
      { text: "No temas, porque yo estoy contigo; no desmayes, porque yo soy tu Dios que te esfuerzo; siempre te ayudaré, siempre te sustentaré con la diestra de mi justicia.", ref: "Isaías 41:10" },
      { text: "Aunque ande en valle de sombra de muerte, no temeré mal alguno, porque tú estarás conmigo; tu vara y tu cayado me infundirán aliento.", ref: "Salmos 23:4" },
      { text: "Porque no nos ha dado Dios espíritu de cobardía, sino de poder, de amor y de dominio propio.", ref: "2 Timoteo 1:7" }
    ]
  },
  enojo: {
    label: "Enojo",
    keywords: ["enojo", "enojado", "enojada", "ira", "furia", "rabia", "molesto", "molesta", "frustrado", "frustrada", "injusto", "injusta", "odio"],
    verses: [
      { text: "La blanda respuesta quita la ira; mas la palabra áspera hace subir el furor.", ref: "Proverbios 15:1" },
      { text: "Airaos, pero no pequéis; no se ponga el sol sobre vuestro enojo.", ref: "Efesios 4:26" },
      { text: "Por esto, mis amados hermanos, todo hombre sea pronto para oír, tardo para hablar, tardo para airarse.", ref: "Santiago 1:19" }
    ]
  },
  gratitud: {
    label: "Gratitud",
    keywords: ["gracias", "agradecido", "agradecida", "bendecido", "bendecida", "alegre", "feliz", "contento", "contenta", "gratitud", "bendición"],
    verses: [
      { text: "Entrad por sus puertas con acción de gracias, por sus atrios con alabanza; alabadle, bendecid su nombre.", ref: "Salmos 100:4" },
      { text: "Dad gracias en todo, porque esta es la voluntad de Dios para con vosotros en Cristo Jesús.", ref: "1 Tesalonicenses 5:18" },
      { text: "Bendice, alma mía, a Jehová, y no olvides ninguno de sus beneficios.", ref: "Salmos 103:2" }
    ]
  },
  soledad: {
    label: "Soledad",
    keywords: ["solo", "sola", "soledad", "abandonado", "abandonada", "nadie me", "me siento solo", "me siento sola", "aislado", "aislada", "olvidado", "olvidada"],
    verses: [
      { text: "Esforzaos y cobrad ánimo; no temáis, ni tengáis miedo de ellos, porque Jehová tu Dios es el que va contigo; no te dejará, ni te desamparará.", ref: "Deuteronomio 31:6" },
      { text: "Aunque mi padre y mi madre me dejaran, con todo, Jehová me recogerá.", ref: "Salmos 27:10" },
      { text: "No te desampararé, ni te dejaré.", ref: "Hebreos 13:5" }
    ]
  },
  esperanza: {
    label: "Esperanza",
    keywords: ["esperanza", "espero", "confío", "confianza", "futuro", "nuevo comienzo", "volver a empezar", "fe", "ánimo", "ilusión", "sueño"],
    verses: [
      { text: "Porque yo sé los pensamientos que tengo acerca de vosotros, dice Jehová, pensamientos de paz, y no de mal, para daros el fin que esperáis.", ref: "Jeremías 29:11" },
      { text: "Y el Dios de esperanza os llene de todo gozo y paz en el creer, para que abundéis en esperanza por el poder del Espíritu Santo.", ref: "Romanos 15:13" },
      { text: "¿Por qué te abates, oh alma mía, y por qué te turbas dentro de mí? Espera en Dios; porque aún he de alabarle, salvación mía y Dios mío.", ref: "Salmos 42:11" }
    ]
  }
};

// Detecta la emoción por palabras clave en el texto del usuario.
// Si no hay coincidencia, devuelve null y la app pide elegir una emoción.
function detectEmotion(text) {
  const t = " " + (text || "").toLowerCase() + " ";
  let best = null, bestScore = 0;
  for (const [key, data] of Object.entries(VERSES)) {
    let score = 0;
    for (const kw of data.keywords) {
      if (t.includes(kw)) score++;
    }
    if (score > bestScore) { bestScore = score; best = key; }
  }
  return best;
}
