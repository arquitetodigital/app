// RETO DE ADVIENTO 2026 (ciclo B). Texto bíblico: Félix Torres Amat (domínio público), ortografia atualizada.
// Evangelhos: es.wikisource "La Sagrada Biblia (XIII)" (1836). Salmos: archive.org Torres Amat 1823, conferidos com a edição de 1883.
// Leituras: calendário litúrgico de 2026 (conferido no USCCB; 12/12 segue o calendário da Espanha). Salmos na numeração da Vulgata (Leccionario espanhol).
window.RETO = { nombre: "Reto de Adviento", inicio: "2026-11-30", fin: "2026-12-24", total: 25 };
window.DIAS = [
  {
    iso: "2026-11-30", dia: 1, fecha: "Lunes 30 de noviembre", tiempo: "San Andrés, apóstol · Adviento", img: "img/08.jpg",
    salmo: { ref: "Salmo 18, 5", texto: "Su sonido se ha propagado por toda la tierra, y hasta el cabo del mundo se han oído sus palabras.",
      explica: "La Palabra de Dios no se queda encerrada: llega a todos los rincones. Hoy llega también al tuyo, en estos dos minutos." },
    evangelio: { ref: "Mateo 4, 18-22", texto: "Seguidme a mí, y yo haré que vengáis a ser pescadores de hombres. Al instante los dos, dejadas las redes, le siguieron.",
      significa: "Andrés y su hermano Pedro estaban trabajando, como cualquier día. Jesús pasa, los llama por su nombre y ellos lo dejan todo. El Adviento empieza igual: Dios entra en un día normal.",
      hoy: "No hace falta esperar a tener tiempo o estar preparado. Jesús te llama hoy, en medio de tus redes: el trabajo, la casa, las prisas. Empezar el reto ya es decirle que sí." },
    oracion: "Señor, como Andrés, quiero seguirte. Te doy estos 25 días de Adviento: prepara mi corazón para la Navidad. Amén.",
    proposito: "Elige la hora fija de tus 2 minutos con Dios durante el Adviento y pon una alarma."
  },
  {
    iso: "2026-12-01", dia: 2, fecha: "Martes 1 de diciembre", tiempo: "I semana de Adviento", img: "img/03.jpg",
    salmo: { ref: "Salmo 71, 7", texto: "Florecerá en sus días la justicia, y la abundancia de paz, hasta que deje de existir la luna.",
      explica: "El salmo anuncia a un Rey que trae justicia y paz sin fin. En Adviento esperamos a ese Rey: Jesús." },
    evangelio: { ref: "Lucas 10, 21-24", texto: "Yo te alabo, Padre mío, Señor del cielo y de la tierra, porque has encubierto estas cosas grandes a los sabios y prudentes del siglo, y descubiértolas a los humildes y pequeñuelos.",
      significa: "Jesús se llena de alegría porque Dios no se revela a los que lo saben todo, sino a los sencillos. Para entender a Dios no hace falta ser experto.",
      hoy: "Si alguna vez pensaste que la Biblia no es para ti porque no la entiendes, este Evangelio es para ti. Dios se deja encontrar por los pequeños." },
    oracion: "Padre, dame un corazón sencillo para entender tu Palabra. Que este Adviento no me sobre nada ni me falte fe. Amén.",
    proposito: "Hoy di gracias a Dios por tres cosas pequeñas de tu día."
  },
  {
    iso: "2026-12-02", dia: 3, fecha: "Miércoles 2 de diciembre", tiempo: "I semana de Adviento", img: "img/02.jpg",
    salmo: { ref: "Salmo 22, 6", texto: "A fin de que yo more en la casa del Señor por largo tiempo.",
      explica: "Es el final del salmo del Buen Pastor. Después de los valles oscuros, el destino es una casa: estar con Dios para siempre." },
    evangelio: { ref: "Mateo 15, 29-37", texto: "Me causan compasión estos pueblos, porque tres días hace ya que perseveran en mi compañía, y no tienen que comer.",
      significa: "La gente lleva tres días con Jesús. Él no se fija solo en su alma: le preocupa que tengan hambre. Con siete panes y unos peces da de comer a todos, y sobra.",
      hoy: "Lo poco que tienes en manos de Dios se multiplica: tu tiempo, tus fuerzas, tu paciencia. Y a Jesús le importa también lo que te preocupa de verdad, aunque sea muy concreto." },
    oracion: "Jesús, te entrego lo poco que tengo hoy. Multiplícalo y dame lo que necesito. Amén.",
    proposito: "Comparte hoy algo tuyo: comida, tiempo o una llamada a quien lo necesite."
  },
  {
    iso: "2026-12-03", dia: 4, fecha: "Jueves 3 de diciembre", tiempo: "San Francisco Javier · Adviento", img: "img/07.jpg",
    salmo: { ref: "Salmo 117, 26", texto: "Bendito sea el que viene en el Nombre del Señor.",
      explica: "Son las palabras que se cantan en cada Misa antes de la consagración. Hoy las decimos esperando a Jesús que viene en Navidad." },
    evangelio: { ref: "Mateo 7, 21. 24-27", texto: "Cualquiera que escucha estas instrucciones, y las practica, será semejante a un hombre cuerdo que fundó su casa sobre piedra.",
      significa: "Dos casas parecen iguales hasta que llega la tormenta. La diferencia está en los cimientos: escuchar a Jesús y vivir lo que dice.",
      hoy: "Las tormentas llegan a todas las casas: enfermedad, problemas, disgustos. Estos 2 minutos diarios son ladrillos de un cimiento firme." },
    oracion: "Señor, que mi vida esté construida sobre Ti. Cuando venga la tormenta, que no me derrumbe. Amén.",
    proposito: "Elige una frase del Evangelio de esta semana y repítela cuando te agobies."
  },
  {
    iso: "2026-12-04", dia: 5, fecha: "Viernes 4 de diciembre", tiempo: "I semana de Adviento", img: "img/06.jpg",
    salmo: { ref: "Salmo 26, 1", texto: "El Señor es mi luz y mi salvación: ¿a quién he de temer yo?",
      explica: "Un salmo para los días de miedo. Si Dios es tu luz, la oscuridad no tiene la última palabra." },
    evangelio: { ref: "Mateo 9, 27-31", texto: "¿Creéis que yo puedo hacer eso que me pedís? Dícenle: Sí, Señor. Entonces les tocó los ojos, diciendo: Según vuestra fe así os sea hecho.",
      significa: "Dos ciegos siguen a Jesús gritando. Él no los cura enseguida: primero les pregunta si creen. La fe abre la puerta al milagro.",
      hoy: "Jesús te hace la misma pregunta: ¿crees que puedo ayudarte con eso que te preocupa? Respóndele hoy, con sinceridad: «Sí, Señor»." },
    oracion: "Señor, creo, pero aumenta mi fe. Abre mis ojos para verte en este Adviento. Amén.",
    proposito: "Pídele hoy a Dios, con nombre y apellido, eso que más te preocupa."
  },
  {
    iso: "2026-12-05", dia: 6, fecha: "Sábado 5 de diciembre", tiempo: "I semana de Adviento", img: "img/09.jpg",
    salmo: { ref: "Salmo 146, 3", texto: "Él es quien sana a los de corazón contrito, y venda sus heridas.",
      explica: "Dios no solo cuenta las estrellas: también cura los corazones rotos. Las dos cosas le importan." },
    evangelio: { ref: "Mateo 9, 35 – 10, 8", texto: "Dad graciosamente lo que graciosamente habéis recibido.",
      significa: "Jesús ve a la gente cansada, como ovejas sin pastor, y envía a sus discípulos a curar y ayudar. Lo que ellos recibieron gratis, deben darlo gratis.",
      hoy: "Todo lo que tienes de bueno lo has recibido. Este Adviento puedes devolverlo: una visita, una ayuda, un perdón." },
    oracion: "Señor, gracias por todo lo que me has dado sin merecerlo. Hazme generoso con los demás. Amén.",
    proposito: "Haz hoy un favor a alguien sin que te lo pida y sin esperar nada."
  },
  {
    iso: "2026-12-06", dia: 7, fecha: "Domingo 6 de diciembre", tiempo: "II Domingo de Adviento", img: "img/01.jpg",
    salmo: { ref: "Salmo 84, 8", texto: "Muéstranos, Señor, tu misericordia, y danos tu salud.",
      explica: "Es la petición de todo el Adviento: que Dios se deje ver y nos salve. «Salud» aquí significa salvación." },
    evangelio: { ref: "Marcos 1, 1-8", texto: "Esta es la voz del que clama en el desierto: Preparad el camino del Señor, hacedle rectas las sendas.",
      significa: "Juan el Bautista prepara la llegada de Jesús. Su mensaje es sencillo: hay que preparar el camino, quitar lo que estorba.",
      hoy: "¿Qué estorba en tu camino hacia Dios? Quizás prisas, un rencor, el móvil a todas horas. Esta semana es para despejar el camino." },
    oracion: "Señor, ayúdame a quitar de mi vida lo que me aleja de Ti. Quiero recibirte con el corazón limpio. Amén.",
    proposito: "Ve a Misa hoy y piensa en una sola cosa concreta que quieras cambiar antes de Navidad."
  },
  {
    iso: "2026-12-07", dia: 8, fecha: "Lunes 7 de diciembre", tiempo: "San Ambrosio · II semana de Adviento", img: "img/05.jpg",
    salmo: { ref: "Salmo 84, 11", texto: "Encontráronse juntas la misericordia y la verdad; diéronse un ósculo la justicia y la paz.",
      explica: "Una imagen preciosa: virtudes que parecían separadas se abrazan. Cuando Dios llega, lo que estaba roto se reconcilia." },
    evangelio: { ref: "Lucas 5, 17-26", texto: "Levántate, yo te lo mando, carga con tu camilla, y vete a tu casa.",
      significa: "Unos amigos bajan a un paralítico por el techo para llevarlo hasta Jesús. Jesús ve su fe, le perdona los pecados y lo cura.",
      hoy: "Hay personas que solas no pueden llegar a Dios. Tú puedes ser el amigo que las lleva: con tu oración y con tu ejemplo." },
    oracion: "Señor, te presento a quien más lo necesita hoy. Levántalo como al paralítico. Amén.",
    proposito: "Reza hoy por una persona concreta que esté lejos de Dios o enferma."
  },
  {
    iso: "2026-12-08", dia: 9, fecha: "Martes 8 de diciembre", tiempo: "La Inmaculada Concepción · Solemnidad", img: "img/04.jpg",
    salmo: { ref: "Salmo 97, 1", texto: "Cantad al Señor un cántico nuevo; porque ha hecho maravillas.",
      explica: "Hoy cantamos la maravilla que Dios hizo en María: la preparó, limpia de todo pecado, para ser la Madre de Jesús." },
    evangelio: { ref: "Lucas 1, 26-38", texto: "He aquí la esclava del Señor, hágase en mí según tu palabra.",
      significa: "El ángel anuncia a María que será la Madre del Salvador. Ella no lo entiende todo, pero dice que sí. Con su sí empieza la Navidad.",
      hoy: "María es el mejor modelo de Adviento: escuchar, confiar y decir que sí. ¿A qué te está pidiendo Dios que digas que sí?" },
    oracion: "Virgen Inmaculada, Madre de Dios, enséñame a decir «hágase» como tú. Prepara mi corazón para tu Hijo. Amén.",
    proposito: "Reza hoy un Avemaría despacio, pensando en cada palabra."
  }
];

// Áudios guiados: número do dia -> arquivo e duração. O botão "Escuchar" só aparece nos dias listados aqui.
window.AUDIOS = {
  1: { src: "audio/dia01.mp3", min: 4 },
  2: { src: "audio/dia02.mp3", min: 4 },
  3: { src: "audio/dia03.mp3", min: 4 },
  4: { src: "audio/dia04.mp3", min: 4 },
  5: { src: "audio/dia05.mp3", min: 4 },
};

// "¿Qué te pasa hoy?" · amostra de 6 dos 150 Salmos
window.EMOCIONES = [
  { id: "ansiedad", label: "Ansiedad", icon: "🌊", ref: "Salmo 22", img: "img/02.jpg",
    texto: "El Señor me pastorea, nada me faltará.",
    explica: "Escrito por alguien que conocía el peligro. No dice que no haya valles oscuros. Dice que no los atraviesa solo.",
    oracion: "Señor, Tú eres mi pastor. Hoy te entrego lo que me agobia. Camina conmigo. Amén." },
  { id: "miedo", label: "Miedo", icon: "🕯️", ref: "Salmo 26", img: "img/06.jpg",
    texto: "El Señor es mi luz y mi salvación: ¿a quién he de temer yo?",
    explica: "El miedo es real, pero no tiene la última palabra. Este salmo es para repetirlo cuando el corazón se acelera.",
    oracion: "Señor, Tú eres mi luz. Cuando tengo miedo, recuérdame que estás aquí. Amén." },
  { id: "dormir", label: "No puedo dormir", icon: "🌙", ref: "Salmo 4", img: "img/08.jpg",
    texto: "Mas yo, Dios mío, dormiré en paz, y descansaré en tus promesas.",
    explica: "Una oración antigua para la noche. Antes de dormir, deja en manos de Dios lo que no puedes resolver hoy.",
    oracion: "Señor, te dejo mis preocupaciones de hoy. Cuida de mí y de los míos esta noche. Amén." },
  { id: "hijos", label: "Por mis hijos", icon: "👨‍👩‍👧", ref: "Salmo 126", img: "img/03.jpg",
    texto: "Si el Señor no es el que edifica la casa, en vano se fatigan los que la fabrican.",
    explica: "Haces todo lo posible por tus hijos. Este salmo te recuerda que no estás solo: Dios también los cuida.",
    oracion: "Señor, te confío a mis hijos. Guárdalos donde yo no llego. Amén." },
  { id: "duelo", label: "He perdido a alguien", icon: "🤍", ref: "Salmo 33", img: "img/09.jpg",
    texto: "El Señor está al lado de los que tienen el corazón atribulado.",
    explica: "En el duelo no hacen falta palabras bonitas. Este versículo es suficiente: Dios está a tu lado, ahora.",
    oracion: "Señor, acoge a quien he perdido y consuela mi corazón atribulado. Amén." },
  { id: "culpa", label: "Culpa", icon: "🙏", ref: "Salmo 50", img: "img/06.jpg",
    texto: "Crea en mí, oh Dios, un corazón puro, y renueva en mis entrañas el espíritu de rectitud.",
    explica: "El salmo del perdón. Escrito después de un gran error. Dios no se cansa de empezar de nuevo contigo.",
    oracion: "Señor, perdóname. Dame un corazón nuevo y la valentía de volver a confesarme. Amén." }
];
