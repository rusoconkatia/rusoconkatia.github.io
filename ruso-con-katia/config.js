// ============================================================
//  CONFIGURACIÓN DE «RUSO CON KATIA» — edita solo este archivo
// ============================================================
window.SITE_CONFIG = {
  // Publicación progresiva: la 1.ª clase se abre en startDate y cada clase siguiente
  // daysPerClass días después (día 1 lección, día 2 vocabulario, día 3 repaso).
  // Para ver todo sin bloqueo: añade ?preview=1 a la dirección.
  startDate: "2026-12-04",
  daysPerClass: 3,

  // Enlace de tu canal de YouTube (para el botón «Suscríbete»)
  youtubeChannel: "https://www.youtube.com/@RusoconKatia",

  // ID de cada video de YouTube (lo que va después de "watch?v=").
  // Ejemplo: "00-1": "AVj9sQDvahs". Si está vacío, la página muestra «Próximamente».
  videos: {
    "00-1": "", "00-2": "7q3sJbnAKIM", "00-3": "jVo6UhO4-CQ",
    "01-1": "cJfUKjm3HlE", "01-2": "driIv5ySdWQ", "02-1": "1e_pKEG1pEQ", "02-2": "I5A-xmDjKMo", "03-1": "NQLyMN1Zx1k", "03-2": "L3IWhLbvH1A",
    "04-1": "Oj1J25H4FI4", "04-2": "sigUrwF86xk", "05-1": "j_4kclOiBYE", "05-2": "8lEx8lQBxl8", "06-1": "JeNFGAiviDI", "06-2": "84HI6qUiIQQ",
    "07-1": "MUMOaWuHfT0", "07-2": "C4s1U6eEdS0", "07-3": "EGIIjn7tWjY", "08-1": "dZrSC-cpMPw", "08-2": "zSPFTrC9p6k", "08-3": "m01Pk8FywC0",
    "09-1": "1ADqgXLw24w", "09-2": "BAG4tb0KyhE", "09-3": "VZDm5y61qnI", "10-1": "2vXswnDaXnY", "10-2": "", "10-3": "",
    "11-1": "CJa9UV_50E0", "11-2": "HaSWFE0fOwY", "11-3": "gEjUALIQDWs", "12-1": "", "12-2": "", "12-3": "",
    "13-1": "", "13-2": "", "13-3": "", "14-1": "", "14-2": "", "14-3": "",
    "15-1": "", "15-2": "", "15-3": "", "16-1": "", "16-2": "", "16-3": "",
    "17-1": "", "17-2": "", "17-3": "", "18-1": "", "18-2": "", "18-3": "", "18-4": ""
  },

  // Fecha y hora (Lima) en que cada video se publica en YouTube. La página abre cada
  // video a esa misma hora. Ejemplo: "01-2": ""
  publish: {
    "00-1": "2026-12-17T18:00:00-05:00",
    "00-2": "2026-12-14T10:15:00-05:00",
    "00-3": "2026-12-14T10:30:00-05:00",
    "01-1": "2026-12-14T18:00:00-05:00",
    "01-2": "2026-12-14T18:15:00-05:00",
    "02-1": "2026-12-15T10:00:00-05:00",
    "02-2": "2026-12-15T10:15:00-05:00",
    "03-1": "2026-12-15T18:00:00-05:00",
    "03-2": "2026-12-15T18:15:00-05:00",
    "04-1": "2026-12-16T10:00:00-05:00",
    "04-2": "2026-12-16T10:15:00-05:00",
    "05-1": "2026-12-19T10:00:00-05:00",
    "05-2": "2026-12-19T10:15:00-05:00",
    "06-1": "2026-12-22T10:00:00-05:00",
    "06-2": "2026-12-22T10:15:00-05:00",
    "07-1": "2026-12-25T10:00:00-05:00",
    "07-2": "2026-12-25T10:15:00-05:00",
    "07-3": "2026-12-25T10:30:00-05:00",
    "08-1": "2026-12-28T10:00:00-05:00",
    "08-2": "2026-12-28T10:15:00-05:00",
    "08-3": "2026-12-28T10:30:00-05:00",
    "09-1": "2026-12-31T10:00:00-05:00",
    "09-2": "2026-12-31T10:15:00-05:00",
    "09-3": "2026-12-31T10:30:00-05:00",
    "10-1": "2027-01-03T10:00:00-05:00",
    "11-1": "2027-01-06T10:00:00-05:00",
    "11-2": "2027-01-06T10:15:00-05:00",
    "11-3": "2027-01-06T10:30:00-05:00"
  },

  // Google AdSense: cuando te aprueben, pega aquí tu ID (ca-pub-XXXXXXXXXXXXXXXX)
  // y el ID de un bloque de anuncios. Mientras esté vacío, no se muestra ningún anuncio.
  adsenseClient: "ca-pub-4446230064582956",
  adsenseSlot: "",

  // Donaciones (Ko-fi, Patreon, Yape/Plin, etc.). Vacío = no se muestra el botón.
  donateUrl: "https://ko-fi.com/rusoconkatia",
  donateLabel: "☕ Invítame un café",

  // Membresía en Ko-fi (botón «Hazte miembro»). Vacío = no se muestra.
  memberUrl: "https://ko-fi.com/rusoconkatia/tiers",
  memberLabel: "⭐ Hazte miembro",

  // Sección «Vocabulario y Podcast»: 5 episodios gratis por serie (pega el ID de YouTube en "yt"),
  // el resto aparece con candado y lleva a Ko-fi.
  // Cuando AdSense apruebe el sitio: pon true para abrir TODOS los episodios en la web
  // (necesitan su ID de YouTube en "yt"; súbelos a YouTube como OCULTOS).
  extrasRelease: false,
  extrasTitle: "Vocabulario y Podcast",
  extrasIntro: "Dos series para reforzar cada lección: Vocabulario (palabras con pronunciación) y Podcast (diálogos para entrenar el oído). 5 episodios de cada serie son gratis; la serie completa está en Ko-fi para miembros.",
  wantAll: "¿Quieres ver la serie completa? Apóyanos en Ko-fi",
  tiers: [{"name": "Друг · Amigo", "price": "$1", "per": "al mes", "desc": "Elige UNA serie: Vocabulario o Podcast"}, {"name": "Ученик · Alumno", "price": "$2", "per": "al mes", "desc": "Las DOS series + acceso anticipado a las lecciones nuevas"}, {"name": "Мастер · Maestro", "price": "$5", "per": "al mes", "desc": "Todo lo anterior + audios MP3 y tarjetas Anki de cada lección + pide tus temas"}],
  extras: [
    {"id": "voc-00", "series": "Vocabulario", "title": "El alfabeto ruso", "free": true, "yt": ""},
    {"id": "voc-01", "series": "Vocabulario", "title": "Lección 1 · ¿Quién es? ¿Qué es? — Кто это? Что это?", "free": false, "yt": ""},
    {"id": "voc-02", "series": "Vocabulario", "title": "Lección 2 · ¿Cómo te llamas? — Как тебя зовут?", "free": false, "yt": ""},
    {"id": "voc-03", "series": "Vocabulario", "title": "Lección 3 · ¿Cómo estás? — Как дела?", "free": false, "yt": ""},
    {"id": "voc-04", "series": "Vocabulario", "title": "Lección 4 · El plural: Это дом. Это дома́.", "free": false, "yt": ""},
    {"id": "voc-05", "series": "Vocabulario", "title": "Lección 5 · ¿De quién es? — Чей это? Мой, моя́, моё", "free": true, "yt": ""},
    {"id": "voc-06", "series": "Vocabulario", "title": "Lección 6 · Tengo… — У меня́ есть…", "free": false, "yt": ""},
    {"id": "voc-07", "series": "Vocabulario", "title": "Lección 7 · ¿Cómo hablas? — Я хорошо́ говорю́ по-ру́сски", "free": false, "yt": ""},
    {"id": "voc-08", "series": "Vocabulario", "title": "Lección 8 · Э́тот, э́та, э́то, э́ти · Los colores — цвета́", "free": true, "yt": ""},
    {"id": "voc-09", "series": "Vocabulario", "title": "Lección 9 · Ver, querer, vivir, estudiar: ви́деть, хоте́ть, жить, учи́ться", "free": false, "yt": ""},
    {"id": "voc-10", "series": "Vocabulario", "title": "Lección 10 · ¿Cuándo? — Зимо́й, ле́том… · Los meses", "free": true, "yt": ""},
    {"id": "voc-11", "series": "Vocabulario", "title": "Lección 11 · В како́м го́роде? — Я живу́ в большо́м го́роде", "free": false, "yt": ""},
    {"id": "voc-12", "series": "Vocabulario", "title": "Lección 12 · О ком? О чём? — Я ду́маю о но́вом дру́ге", "free": false, "yt": ""},
    {"id": "voc-13", "series": "Vocabulario", "title": "Lección 13 · Куда́? — Я иду́ на рабо́ту · идти́ y ходи́ть", "free": false, "yt": ""},
    {"id": "voc-14", "series": "Vocabulario", "title": "Lección 14 · Я е́ду на метро́ · е́хать y е́здить · Transporte", "free": true, "yt": ""},
    {"id": "voc-15", "series": "Vocabulario", "title": "Lección 15 · Я лечу́ на самолёте · лете́ть y лета́ть", "free": false, "yt": ""},
    {"id": "voc-16", "series": "Vocabulario", "title": "Lección 16 · El genitivo: У меня́ нет биле́та", "free": false, "yt": ""},
    {"id": "voc-17", "series": "Vocabulario", "title": "Lección 17 · Два до́ма, три кни́ги · Números con sustantivos", "free": false, "yt": ""},
    {"id": "voc-18", "series": "Vocabulario", "title": "Lección 18 · Свой — mi propio · Он берёт свой чемода́н", "free": false, "yt": ""},
    {"id": "pod-00", "series": "Podcast", "title": "El alfabeto ruso", "free": true, "yt": ""},
    {"id": "pod-01", "series": "Podcast", "title": "Lección 1 · ¿Quién es? ¿Qué es? — Кто это? Что это?", "free": false, "yt": ""},
    {"id": "pod-02", "series": "Podcast", "title": "Lección 2 · ¿Cómo te llamas? — Как тебя зовут?", "free": true, "yt": ""},
    {"id": "pod-03", "series": "Podcast", "title": "Lección 3 · ¿Cómo estás? — Как дела?", "free": true, "yt": ""},
    {"id": "pod-04", "series": "Podcast", "title": "Lección 4 · El plural: Это дом. Это дома́.", "free": false, "yt": ""},
    {"id": "pod-05", "series": "Podcast", "title": "Lección 5 · ¿De quién es? — Чей это? Мой, моя́, моё", "free": false, "yt": ""},
    {"id": "pod-06", "series": "Podcast", "title": "Lección 6 · Tengo… — У меня́ есть…", "free": false, "yt": ""},
    {"id": "pod-07", "series": "Podcast", "title": "Lección 7 · ¿Cómo hablas? — Я хорошо́ говорю́ по-ру́сски", "free": false, "yt": ""},
    {"id": "pod-08", "series": "Podcast", "title": "Lección 8 · Э́тот, э́та, э́то, э́ти · Los colores — цвета́", "free": false, "yt": ""},
    {"id": "pod-09", "series": "Podcast", "title": "Lección 9 · Ver, querer, vivir, estudiar: ви́деть, хоте́ть, жить, учи́ться", "free": true, "yt": ""},
    {"id": "pod-10", "series": "Podcast", "title": "Lección 10 · ¿Cuándo? — Зимо́й, ле́том… · Los meses", "free": false, "yt": ""},
    {"id": "pod-11", "series": "Podcast", "title": "Lección 11 · В како́м го́роде? — Я живу́ в большо́м го́роде", "free": false, "yt": ""},
    {"id": "pod-12", "series": "Podcast", "title": "Lección 12 · О ком? О чём? — Я ду́маю о но́вом дру́ге", "free": false, "yt": ""},
    {"id": "pod-13", "series": "Podcast", "title": "Lección 13 · Куда́? — Я иду́ на рабо́ту · идти́ y ходи́ть", "free": false, "yt": ""},
    {"id": "pod-14", "series": "Podcast", "title": "Lección 14 · Я е́ду на метро́ · е́хать y е́здить · Transporte", "free": false, "yt": ""},
    {"id": "pod-15", "series": "Podcast", "title": "Lección 15 · Я лечу́ на самолёте · лете́ть y лета́ть", "free": false, "yt": ""},
    {"id": "pod-16", "series": "Podcast", "title": "Lección 16 · El genitivo: У меня́ нет биле́та", "free": false, "yt": ""},
    {"id": "pod-17", "series": "Podcast", "title": "Lección 17 · Два до́ма, три кни́ги · Números con sustantivos", "free": false, "yt": ""},
    {"id": "pod-18", "series": "Podcast", "title": "Lección 18 · Свой — mi propio · Он берёт свой чемода́н", "free": true, "yt": ""}
  ],

  contactEmail: ""
};
