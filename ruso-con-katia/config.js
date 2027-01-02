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
    "00-1": "AVj9sQDvahs", "00-2": "7q3sJbnAKIM", "00-3": "jVo6UhO4-CQ", "01-1": "cJfUKjm3HlE", "01-2": "driIv5ySdWQ", "02-1": "1e_pKEG1pEQ",
    "02-2": "I5A-xmDjKMo", "03-1": "NQLyMN1Zx1k", "03-2": "L3IWhLbvH1A", "04-1": "Oj1J25H4FI4", "04-2": "sigUrwF86xk", "05-1": "j_4kclOiBYE",
    "05-2": "8lEx8lQBxl8", "06-1": "JeNFGAiviDI", "06-2": "84HI6qUiIQQ", "07-1": "MUMOaWuHfT0", "07-2": "C4s1U6eEdS0", "07-3": "EGIIjn7tWjY",
    "08-1": "dZrSC-cpMPw", "08-2": "zSPFTrC9p6k", "08-3": "m01Pk8FywC0", "09-1": "1ADqgXLw24w", "09-2": "BAG4tb0KyhE", "09-3": "VZDm5y61qnI",
    "10-1": "2vXswnDaXnY", "10-2": "Bo-Wh7OvsUU", "10-3": "L1pAS1ET7tc", "11-1": "CJa9UV_50E0", "11-2": "HaSWFE0fOwY", "11-3": "gEjUALIQDWs",
    "12-1": "HpjNb8YCYXM", "12-2": "4qJgomms3Hw", "12-3": "tFE_8JSBOU8", "13-1": "r1Q-0FYsXs8", "13-2": "5FLl3fP6ICQ", "13-3": "liGDC33_iAw",
    "14-1": "wjqmRFrK938", "14-2": "5yVpDpr4poA", "14-3": "6pz_elfNhTM", "15-1": "-bt7ZRJdTWs", "15-2": "HbohA5uZyvI", "15-3": "r3EdeXAdsGI",
    "16-1": "5JiBWM6hu1Y", "16-2": "6cqehvpTtFo", "16-3": "ndcFN-PRVFY", "17-1": "jzgsE-sffVg", "17-2": "vnTAK6AQ8SM", "17-3": "twcE3sqDA78",
    "18-1": "1_ZELYjD3Do", "18-2": "mHh79PfSsmU", "18-3": "VCaHngl-B-c", "18-4": "HBM7Nnc8iJE"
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
    "05-1": "2026-12-18T10:00:00-05:00",
    "05-2": "2026-12-19T10:00:00-05:00",
    "06-1": "2026-12-20T10:00:00-05:00",
    "06-2": "2026-12-21T10:00:00-05:00",
    "07-1": "2026-12-22T10:00:00-05:00",
    "07-2": "2026-12-23T10:00:00-05:00",
    "07-3": "2026-12-24T10:00:00-05:00",
    "08-1": "2026-12-25T10:00:00-05:00",
    "08-2": "2026-12-26T10:00:00-05:00",
    "08-3": "2026-12-27T10:00:00-05:00",
    "09-1": "2026-12-28T10:00:00-05:00",
    "09-2": "2026-12-29T10:00:00-05:00",
    "09-3": "2026-12-30T10:00:00-05:00",
    "10-1": "2026-12-31T10:00:00-05:00",
    "10-2": "2027-01-01T10:00:00-05:00",
    "10-3": "2027-01-02T10:00:00-05:00",
    "11-1": "2027-01-03T10:00:00-05:00",
    "11-2": "2027-01-04T10:00:00-05:00",
    "11-3": "2027-01-05T10:00:00-05:00",
    "12-1": "2027-01-06T10:00:00-05:00",
    "12-2": "2027-01-07T10:00:00-05:00",
    "12-3": "2027-01-08T10:00:00-05:00",
    "13-1": "2027-01-09T10:00:00-05:00",
    "13-2": "2027-01-10T10:00:00-05:00",
    "13-3": "2027-01-11T10:00:00-05:00",
    "14-1": "2027-01-12T10:00:00-05:00",
    "14-2": "2027-01-13T10:00:00-05:00",
    "14-3": "2027-01-14T10:00:00-05:00",
    "15-1": "2027-01-15T10:00:00-05:00",
    "15-2": "2027-01-16T10:00:00-05:00",
    "15-3": "2027-01-17T10:00:00-05:00",
    "16-1": "2027-01-18T10:00:00-05:00",
    "16-2": "2027-01-19T10:00:00-05:00",
    "16-3": "2027-01-20T10:00:00-05:00",
    "17-1": "2027-01-21T10:00:00-05:00",
    "17-2": "2027-01-22T10:00:00-05:00",
    "17-3": "2027-01-23T10:00:00-05:00",
    "18-1": "2027-01-24T10:00:00-05:00",
    "18-2": "2027-01-25T10:00:00-05:00",
    "18-3": "2027-01-26T10:00:00-05:00",
    "18-4": "2027-01-27T10:00:00-05:00"
  },

  // Google AdSense: cuando te aprueben, pega aquí tu ID (ca-pub-XXXXXXXXXXXXXXXX)
  // y el ID de un bloque de anuncios. Mientras esté vacío, no se muestra ningún anuncio.
  adsenseClient: "ca-pub-4446230064582956",
  adsenseSlot: "",

  // Donaciones (Ko-fi, Patreon, Yape/Plin, etc.). Vacío = no se muestra el botón.
  donateUrl: "https://ko-fi.com/rusoconkatia",
  donateLabel: "☕ Invítame un café",

  // Membresía en Ko-fi (botón «Hazte miembro»). Vacío = no se muestra.
  // Guardado mientras todo es gratis. Para volver a mostrarlo: "https://ko-fi.com/rusoconkatia/tiers"
  memberUrl: "",
  memberLabel: "⭐ Hazte miembro",

  // Sección «Vocabulario y Podcast»: por ahora todo es gratis. Pega el ID de YouTube en "yt"
  // y la hora de estreno en "desde": hasta esa hora, o si "yt" está vacío, dice «Próximamente».
  // Para volver a los niveles de pago: extrasRelease en false, memberUrl y tiersGuardados -> tiers.
  extrasRelease: true,
  extrasTitle: "Vocabulario y Podcast",
  extrasIntro: "Dos series nuevas para reforzar cada lección, gratis. Vocabulario: miras la imagen, escuchas la palabra en ruso y la repites. Podcast: Katia y Marco conversan, y tú respondes con ellos.",
  wantAll: "¿Quieres ver la serie completa? Apóyanos en Ko-fi",
  tiers: [],
  tiersGuardados: [{"name": "Друг · Amigo", "price": "$1", "per": "al mes", "desc": "Elige UNA serie: Vocabulario o Podcast"}, {"name": "Ученик · Alumno", "price": "$2", "per": "al mes", "desc": "Las DOS series + acceso anticipado a las lecciones nuevas"}, {"name": "Мастер · Maestro", "price": "$5", "per": "al mes", "desc": "Todo lo anterior + audios MP3 y tarjetas Anki de cada lección + pide tus temas"}],
  extras: [
    {"id": "voc-00", "series": "Vocabulario", "title": "El alfabeto ruso", "free": true, "yt": ""},
    {"id": "voc-01", "series": "Vocabulario", "title": "Lección 1 · ¿Quién es? ¿Qué es? — Кто это? Что это?", "free": true, "yt": ""},
    {"id": "voc-02", "series": "Vocabulario", "title": "Lección 2 · ¿Cómo te llamas? — Как тебя зовут?", "free": true, "yt": ""},
    {"id": "voc-03", "series": "Vocabulario", "title": "Lección 3 · ¿Cómo estás? — Как дела?", "free": true, "yt": ""},
    {"id": "voc-04", "series": "Vocabulario", "title": "Lección 4 · El plural: Это дом. Это дома́.", "free": true, "yt": ""},
    {"id": "voc-05", "series": "Vocabulario", "title": "Lección 5 · ¿De quién es? — Чей это? Мой, моя́, моё", "free": true, "yt": ""},
    {"id": "voc-06", "series": "Vocabulario", "title": "Lección 6 · Tengo… — У меня́ есть…", "free": true, "yt": ""},
    {"id": "voc-07", "series": "Vocabulario", "title": "Lección 7 · ¿Cómo hablas? — Я хорошо́ говорю́ по-ру́сски", "free": true, "yt": ""},
    {"id": "voc-08", "series": "Vocabulario", "title": "Lección 8 · Э́тот, э́та, э́то, э́ти · Los colores — цвета́", "free": true, "yt": ""},
    {"id": "voc-09", "series": "Vocabulario", "title": "Lección 9 · Ver, querer, vivir, estudiar: ви́деть, хоте́ть, жить, учи́ться", "free": true, "yt": ""},
    {"id": "voc-10", "series": "Vocabulario", "title": "Lección 10 · ¿Cuándo? — Зимо́й, ле́том… · Los meses", "free": true, "yt": ""},
    {"id": "voc-11", "series": "Vocabulario", "title": "Lección 11 · В како́м го́роде? — Я живу́ в большо́м го́роде", "free": true, "yt": ""},
    {"id": "voc-12", "series": "Vocabulario", "title": "Lección 12 · О ком? О чём? — Я ду́маю о но́вом дру́ге", "free": true, "yt": ""},
    {"id": "voc-13", "series": "Vocabulario", "title": "Lección 13 · Куда́? — Я иду́ на рабо́ту · идти́ y ходи́ть", "free": true, "yt": ""},
    {"id": "voc-14", "series": "Vocabulario", "title": "Lección 14 · Я е́ду на метро́ · е́хать y е́здить · Transporte", "free": true, "yt": ""},
    {"id": "voc-15", "series": "Vocabulario", "title": "Lección 15 · Я лечу́ на самолёте · лете́ть y лета́ть", "free": true, "yt": ""},
    {"id": "voc-16", "series": "Vocabulario", "title": "Lección 16 · El genitivo: У меня́ нет биле́та", "free": true, "yt": ""},
    {"id": "voc-17", "series": "Vocabulario", "title": "Lección 17 · Два до́ма, три кни́ги · Números con sustantivos", "free": true, "yt": ""},
    {"id": "voc-18", "series": "Vocabulario", "title": "Lección 18 · Свой — mi propio · Он берёт свой чемода́н", "free": true, "yt": ""},
    {"id": "pod-00", "series": "Podcast", "title": "El alfabeto ruso", "free": true, "yt": "QXmqZgyz6qI", "desde": "2027-01-02T20:00:00-05:00"},
    {"id": "pod-01", "series": "Podcast", "title": "Lección 1 · ¿Quién es? ¿Qué es? — Кто это? Что это?", "free": true, "yt": "b2bBmrlxPPw", "desde": "2027-01-04T20:00:00-05:00"},
    {"id": "pod-02", "series": "Podcast", "title": "Lección 2 · ¿Cómo te llamas? — Как тебя зовут?", "free": true, "yt": "ibpkntY0E9o", "desde": "2027-01-06T20:00:00-05:00"},
    {"id": "pod-03", "series": "Podcast", "title": "Lección 3 · ¿Cómo estás? — Как дела?", "free": true, "yt": "gSUVc7wpqoI", "desde": "2027-01-08T20:00:00-05:00"},
    {"id": "pod-04", "series": "Podcast", "title": "Lección 4 · El plural: Это дом. Это дома́.", "free": true, "yt": ""},
    {"id": "pod-05", "series": "Podcast", "title": "Lección 5 · ¿De quién es? — Чей это? Мой, моя́, моё", "free": true, "yt": ""},
    {"id": "pod-06", "series": "Podcast", "title": "Lección 6 · Tengo… — У меня́ есть…", "free": true, "yt": ""},
    {"id": "pod-07", "series": "Podcast", "title": "Lección 7 · ¿Cómo hablas? — Я хорошо́ говорю́ по-ру́сски", "free": true, "yt": ""},
    {"id": "pod-08", "series": "Podcast", "title": "Lección 8 · Э́тот, э́та, э́то, э́ти · Los colores — цвета́", "free": true, "yt": ""},
    {"id": "pod-09", "series": "Podcast", "title": "Lección 9 · Ver, querer, vivir, estudiar: ви́деть, хоте́ть, жить, учи́ться", "free": true, "yt": ""},
    {"id": "pod-10", "series": "Podcast", "title": "Lección 10 · ¿Cuándo? — Зимо́й, ле́том… · Los meses", "free": true, "yt": ""},
    {"id": "pod-11", "series": "Podcast", "title": "Lección 11 · В како́м го́роде? — Я живу́ в большо́м го́роде", "free": true, "yt": ""},
    {"id": "pod-12", "series": "Podcast", "title": "Lección 12 · О ком? О чём? — Я ду́маю о но́вом дру́ге", "free": true, "yt": ""},
    {"id": "pod-13", "series": "Podcast", "title": "Lección 13 · Куда́? — Я иду́ на рабо́ту · идти́ y ходи́ть", "free": true, "yt": ""},
    {"id": "pod-14", "series": "Podcast", "title": "Lección 14 · Я е́ду на метро́ · е́хать y е́здить · Transporte", "free": true, "yt": ""},
    {"id": "pod-15", "series": "Podcast", "title": "Lección 15 · Я лечу́ на самолёте · лете́ть y лета́ть", "free": true, "yt": ""},
    {"id": "pod-16", "series": "Podcast", "title": "Lección 16 · El genitivo: У меня́ нет биле́та", "free": true, "yt": ""},
    {"id": "pod-17", "series": "Podcast", "title": "Lección 17 · Два до́ма, три кни́ги · Números con sustantivos", "free": true, "yt": ""},
    {"id": "pod-18", "series": "Podcast", "title": "Lección 18 · Свой — mi propio · Он берёт свой чемода́н", "free": true, "yt": ""}
  ],

  // Video de presentación (portada de la página de inicio)
  presentacion: {yt: "epywK1pGRkQ", img: "presentacion.jpg", dur: "1:23"},
  // Listas del canal que se muestran en «Practica un poco cada día»
  listas: [
    {t: "Palabras del día", d: "Shorts con una palabra o frase para usar hoy.", url: "https://www.youtube.com/playlist?list=PLD0xIugeXSJw", i: "💬"},
    {t: "Diálogos de la vida real", d: "Conversaciones cortas para escuchar y repetir.", url: "https://www.youtube.com/playlist?list=PLaRryAmnzbxk", i: "🗣️"},
    {t: "Práctica en pizarra", d: "Pronunciación y gramática, paso a paso.", url: "https://www.youtube.com/playlist?list=PLDIjMUOKO7R4", i: "✏️"}
  ],

  contactEmail: ""
};
