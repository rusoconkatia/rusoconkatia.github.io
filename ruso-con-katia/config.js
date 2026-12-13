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
  // Ejemplo: "00-1": "". Si está vacío, la página muestra «Próximamente».
  videos: {
    "00-1": "", "00-2": "", "00-3": "",
    "01-1": "", "01-2": "", "02-1": "", "02-2": "", "03-1": "", "03-2": "L3IWhLbvH1A",
    "04-1": "Oj1J25H4FI4", "04-2": "sigUrwF86xk", "05-1": "", "05-2": "8lEx8lQBxl8", "06-1": "JeNFGAiviDI", "06-2": "84HI6qUiIQQ",
    "07-1": "", "07-2": "", "07-3": "", "08-1": "", "08-2": "", "08-3": "",
    "09-1": "", "09-2": "", "09-3": "", "10-1": "", "10-2": "", "10-3": "",
    "11-1": "", "11-2": "", "11-3": "", "12-1": "", "12-2": "", "12-3": "",
    "13-1": "", "13-2": "", "13-3": "", "14-1": "", "14-2": "", "14-3": "",
    "15-1": "", "15-2": "", "15-3": "", "16-1": "", "16-2": "", "16-3": "",
    "17-1": "", "17-2": "", "17-3": "", "18-1": "", "18-2": "", "18-3": "", "18-4": ""
  },

  // Fecha y hora (Lima) en que cada video se publica en YouTube. La página abre cada
  // video a esa misma hora. Ejemplo: "01-2": ""
  publish: {
    "03-2": "2027-12-31T10:15:00-05:00",
    "04-1": "2026-12-16T10:00:00-05:00",
    "04-2": "2026-12-16T10:15:00-05:00",
    "05-2": "2026-12-19T10:15:00-05:00",
    "06-1": "2026-12-22T10:00:00-05:00",
    "06-2": "2026-12-22T10:15:00-05:00"
  },

  // Google AdSense: cuando te aprueben, pega aquí tu ID (ca-pub-XXXXXXXXXXXXXXXX)
  // y el ID de un bloque de anuncios. Mientras esté vacío, no se muestra ningún anuncio.
  adsenseClient: "ca-pub-4446230064582956",
  adsenseSlot: "",

  // Donaciones (Ko-fi, Patreon, Yape/Plin, etc.). Vacío = no se muestra el botón.
  donateUrl: "https://ko-fi.com/rusoconkatia",
  donateLabel: "☕ Invítame un café",

  contactEmail: ""
};
