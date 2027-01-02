// Episodios de «Marco en Moscú», en orden. Lo usan la página de la serie y la de inicio.
// yt: ID del video. desde: hora de estreno (antes de esa hora no se muestra ni el título). img: portada propia;
// vacía = la miniatura que tenga el video en YouTube. pagina: carpeta de práctica.
window.EPISODIOS=[
 {n:1,ru:"Привет, Москва!",es:"¡Hola, Moscú!",img:"img/ep01.jpg",aprendes:"Tus primeras 9 letras rusas y 10 palabras que ya puedes leer.",yt:"uDXF8M3T85g",pagina:"ep01/"},
 {n:2,ru:"Это Арбат!",es:"¡Esto es el Arbat!",img:"img/ep02.jpg",aprendes:"10 letras nuevas y cómo decir «¡No me digas!» y «¡Mucho gusto!».",yt:"aLXpybn65VI",pagina:"ep02/"},
 {n:3,ru:"Борщ и чай",es:"Borsch y té",img:"img/ep03.jpg",aprendes:"Las últimas letras del alfabeto y la palabra mágica para pedir en un café: «Можно…?».",yt:"pMt985uZJWE",desde:"2026-12-29T18:00:00-05:00",pagina:"ep03/"},
 {n:4,ru:"Кто это?",es:"¿Quién es?",img:"img/ep04.jpg",aprendes:"Tus primeras preguntas en ruso: «¿qué es esto?» y «¿quién es?». Y a no confundir mesa con silla.",yt:"hFixEJ41xIE",desde:"2026-12-30T18:00:00-05:00",pagina:"ep04/"},
 {n:5,ru:"Где ключ?",es:"¿Dónde está la llave?",img:"",aprendes:"Preguntar dónde está algo, «él, ella» para las cosas y los números del 0 al 10.",yt:"ceeO9R3NLts",desde:"2026-12-31T18:00:00-05:00",pagina:"ep05/"},
 {n:6,ru:"Как тебя зовут?",es:"¿Cómo te llamas?",img:"",aprendes:"Presentarte, preguntar el nombre y saber cuándo hablar de «tú» o de «usted».",yt:"l_rUX9wB_H0",desde:"2027-01-01T18:00:00-05:00",pagina:"ep06/"},
 {n:7,ru:"Что ты делаешь?",es:"¿Qué haces?",img:"",aprendes:"Tus primeros verbos: leer, trabajar, entender y saber.",yt:"rPZvm1dJxIo",desde:"2027-01-02T18:00:00-05:00",pagina:"ep07/"}
];
window.epListo=e=>/[?&]preview=1/.test(location.search)||!e.desde||Date.now()>=Date.parse(e.desde);
window.portada=(e,base)=>e.img?(base||"")+e.img:"https://i.ytimg.com/vi/"+e.yt+"/hqdefault.jpg";
