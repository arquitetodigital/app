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
  },
  {
    iso: "2026-12-09", dia: 10, fecha: "Miércoles 9 de diciembre", tiempo: "II semana de Adviento", img: "img/02.jpg",
    salmo: { ref: "Salmo 102, 3", texto: "Él es quien perdona todas tus maldades, quien sana todas tus dolencias.",
      explica: "Dios no lleva la cuenta de tus fallos para echártelos en cara: los perdona y los cura. Así es su corazón." },
    evangelio: { ref: "Mateo 11, 28-30", texto: "Venid a mí todos los que andáis agobiados con trabajos y cargas, que yo os aliviaré.",
      significa: "Jesús habla a gente cansada: de trabajar, de cumplir, de cargar con todo. No les promete una vida sin peso, sino llevarlo con Él. Un yugo se lleva entre dos.",
      hoy: "Si hoy estás agotado, esta invitación es para ti. No tienes que poder con todo solo. Lleva a Jesús lo que te pesa y deja que Él cargue contigo." },
    oracion: "Jesús, vengo a ti cansado. Te entrego lo que hoy me pesa. Dame tu descanso y enséñame a ser manso y humilde como tú. Amén.",
    proposito: "Elige una carga concreta de hoy y dísela a Jesús por su nombre."
  },
  {
    iso: "2026-12-10", dia: 11, fecha: "Jueves 10 de diciembre", tiempo: "II semana de Adviento", img: "img/09.jpg",
    salmo: { ref: "Salmo 144, 9", texto: "Para con todos es benéfico el Señor, y sus misericordias se extienden sobre todas sus obras.",
      explica: "La bondad de Dios no es para unos pocos elegidos. Llega a todos. También a ti, hoy." },
    evangelio: { ref: "Mateo 11, 11-15", texto: "No ha salido a luz entre los hijos de mujeres alguno mayor que Juan Bautista.",
      significa: "Jesús elogia a Juan Bautista: nadie ha sido más grande. Pero dice algo sorprendente: el más pequeño en el reino de Dios es todavía más grande. Lo que nos hace grandes es estar cerca de Jesús.",
      hoy: "No necesitas ser un santo famoso ni hacer cosas extraordinarias. Lo que te da valor es ser hijo de Dios. Y eso ya lo eres." },
    oracion: "Señor, abre mis oídos para escucharte. Que en este Adviento no busque ser grande, sino estar cerca de ti. Amén.",
    proposito: "Hoy haz algo pequeño por alguien sin que se entere."
  },
  {
    iso: "2026-12-11", dia: 12, fecha: "Viernes 11 de diciembre", tiempo: "II semana de Adviento", img: "img/03.jpg",
    salmo: { ref: "Salmo 1, 3", texto: "Él será como el árbol plantado junto a las corrientes de las aguas, el cual dará su fruto en el debido tiempo.",
      explica: "Quien vive cerca de Dios es como un árbol junto al río: no se seca cuando llega el calor. Da fruto a su tiempo." },
    evangelio: { ref: "Mateo 11, 16-19", texto: "Os hemos entonado cantares alegres, y no habéis bailado; cantares lúgubres, y no habéis llorado.",
      significa: "A Juan lo criticaban por austero; a Jesús, por comer con todos. Cuando no queremos escuchar a Dios, siempre encontramos una excusa.",
      hoy: "Piensa en tus excusas para no rezar: no tengo tiempo, no lo entiendo, mañana. Hoy no busques la excusa: quédate estos minutos con Él." },
    oracion: "Señor, quita de mi corazón las excusas. Quiero escucharte hoy, no mañana. Planta mi vida junto a ti. Amén.",
    proposito: "Identifica tu excusa más frecuente para no rezar y respóndele con 2 minutos hoy."
  },
  {
    iso: "2026-12-12", dia: 13, fecha: "Sábado 12 de diciembre", tiempo: "II semana de Adviento", img: "img/07.jpg",
    salmo: { ref: "Salmo 79, 4", texto: "Oh Dios, conviértenos a ti, y muéstranos favorable tu semblante; y seremos salvos.",
      explica: "Una oración corta para repetir todo el día: Señor, vuélvenos hacia ti, mírame con cariño, y estaré a salvo." },
    evangelio: { ref: "Mateo 17, 10-13", texto: "Elías ya vino, y no le conocieron.",
      significa: "Esperaban a Elías y no lo reconocieron cuando llegó en Juan Bautista. A veces Dios ya está delante de nosotros y no lo vemos, porque lo esperábamos de otra manera.",
      hoy: "Dios no siempre llega como imaginas. Puede venir en una persona, en una conversación, en un problema. Este Adviento, abre bien los ojos." },
    oracion: "Señor, que no pase de largo cuando vengas a mi vida. Dame ojos para reconocerte en lo de cada día. Amén.",
    proposito: "Esta noche, repasa tu día y busca un momento en que Dios estuvo presente."
  },
  {
    iso: "2026-12-13", dia: 14, fecha: "Domingo 13 de diciembre", tiempo: "III Domingo de Adviento · Gaudete", img: "img/05.jpg",
    salmo: { ref: "Lucas 1, 46-47 · Magníficat", texto: "Mi alma glorifica al Señor; y mi espíritu está transportado de gozo en el Dios salvador mío.",
      explica: "Hoy es el domingo de la alegría, Gaudete. En lugar de Salmo, la Iglesia reza el canto de María: la alegría de saber que Dios está cerca." },
    evangelio: { ref: "Juan 1, 6-8. 19-28", texto: "Yo soy la voz del que clama en el desierto: Enderezad el camino del Señor.",
      significa: "Le preguntan a Juan quién es, y responde diciendo quién no es. No se pone en el centro: es solo la voz que señala a Jesús. Por eso es tan libre y tan alegre.",
      hoy: "La alegría del Adviento no depende de que todo salga bien. Nace de saber que Jesús ya está en medio de nosotros. Hoy, sé tú también una voz que lo señala." },
    oracion: "Señor, mi alma te glorifica. Dame la alegría de Juan: no ponerme en el centro, sino señalarte a ti. Amén.",
    proposito: "Comparte hoy con alguien algo que te dé alegría de tu fe."
  },
  {
    iso: "2026-12-14", dia: 15, fecha: "Lunes 14 de diciembre", tiempo: "San Juan de la Cruz · III semana de Adviento", img: "img/08.jpg",
    salmo: { ref: "Salmo 24, 4", texto: "Muéstrame, oh Señor, tus caminos, y enséñame tus senderos.",
      explica: "Es la oración de quien no sabe por dónde ir. No pide un mapa completo: pide que Dios le enseñe el siguiente paso." },
    evangelio: { ref: "Mateo 21, 23-27", texto: "¿Con qué autoridad haces estas cosas? ¿Y quién te ha dado tal potestad?",
      significa: "Los jefes no buscan la verdad: calculan qué respuesta les conviene. Por eso no reciben respuesta. Con Dios no sirve el cálculo; sirve la sinceridad.",
      hoy: "Hoy es san Juan de la Cruz, el gran místico español. Él enseñaba que a Dios se llega con un corazón sencillo y sincero. Háblale a Dios sin cálculos, tal como estás." },
    oracion: "Señor, muéstrame tus caminos. Quítame el miedo a lo que piensen los demás y dame un corazón sincero contigo. Amén.",
    proposito: "Hoy sé totalmente sincero en una conversación en la que sueles callar."
  },
  {
    iso: "2026-12-15", dia: 16, fecha: "Martes 15 de diciembre", tiempo: "III semana de Adviento", img: "img/06.jpg",
    salmo: { ref: "Salmo 33, 9", texto: "Gustad y ved cuán suave es el Señor: bienaventurado el hombre que en él confía.",
      explica: "La fe no es solo saber cosas de Dios: es probarlo. Como un buen plato, hay que gustarlo para saber cómo es." },
    evangelio: { ref: "Mateo 21, 28-32", texto: "Respondió: No quiero. Pero después, arrepentido, fue.",
      significa: "Un hijo dice no, pero va. El otro dice sí, pero no va. A Dios no le importan tanto las palabras bonitas como los pasos que damos. Y siempre se puede rectificar.",
      hoy: "Quizá alguna vez le dijiste que no a Dios. No pasa nada: el primer hijo también lo hizo. Lo que cuenta es lo que haces hoy. Siempre estás a tiempo de ir." },
    oracion: "Padre, a veces te digo que sí y no cumplo, y otras te digo que no. Hoy quiero ir a tu viña. Ayúdame a pasar de las palabras a los hechos. Amén.",
    proposito: "Cumple hoy algo que prometiste y llevas tiempo dejando."
  },
  {
    iso: "2026-12-16", dia: 17, fecha: "Miércoles 16 de diciembre", tiempo: "III semana de Adviento", img: "img/02.jpg",
    salmo: { ref: "Salmo 84, 13", texto: "Por lo que derramará el Señor su benignidad, y nuestra tierra producirá su fruto.",
      explica: "Cuando Dios derrama su bondad, la tierra seca vuelve a dar fruto. También tu vida." },
    evangelio: { ref: "Lucas 7, 19-23", texto: "Id y contad a Juan las cosas que habéis oído y visto.",
      significa: "Hasta Juan Bautista, en la cárcel, tuvo dudas. Jesús no le riñe: le manda mirar lo que está pasando. Las dudas se responden mirando lo que Dios hace.",
      hoy: "Si tienes dudas, no estás solo: también Juan las tuvo. Haz memoria de lo que Dios ya ha hecho en tu vida. Ahí está tu respuesta." },
    oracion: "Jesús, a veces dudo. Como a Juan, muéstrame tus obras. Que recuerde todo lo que ya has hecho por mí. Amén.",
    proposito: "Escribe tres cosas buenas que Dios ha hecho en tu vida este año."
  },
  {
    iso: "2026-12-17", dia: 18, fecha: "Jueves 17 de diciembre", tiempo: "Ferias mayores de Adviento", img: "img/03.jpg",
    salmo: { ref: "Salmo 71, 12", texto: "Porque librará del poderoso al pobre, y al desvalido que no tenía quien le valiese.",
      explica: "Hoy empiezan los últimos días antes de Navidad. El Salmo anuncia a un Rey que defiende al que no tiene a nadie." },
    evangelio: { ref: "Mateo 1, 1-17", texto: "Jacob engendró a José, el esposo de María, de la cual nació Jesús, por sobrenombre Cristo.",
      significa: "Una lista de nombres que parece aburrida esconde una noticia preciosa: Jesús tiene una familia de verdad, con santos y con pecadores. Dios entró en una historia real, no en una perfecta.",
      hoy: "Tu familia tampoco es perfecta. Y aun así, Dios quiere nacer ahí. No esperes a que todo esté en orden para invitarle a tu casa esta Navidad." },
    oracion: "Señor, te entrego mi familia, con lo bueno y con lo que duele. Nace también en nuestra historia. Amén.",
    proposito: "Reza hoy por cada persona de tu familia, nombre por nombre."
  },
  {
    iso: "2026-12-18", dia: 19, fecha: "Viernes 18 de diciembre", tiempo: "Ferias mayores de Adviento", img: "img/05.jpg",
    salmo: { ref: "Salmo 71, 17", texto: "Y serán benditos en él todos los pueblos de la tierra: todas las naciones le glorificarán.",
      explica: "El Niño que esperamos no viene para unos pocos: en Él toda la tierra recibe la bendición de Dios." },
    evangelio: { ref: "Mateo 1, 18-24", texto: "José, hijo de David, no tengas recelo en recibir a María tu esposa en tu casa.",
      significa: "José está desconcertado y no entiende nada. No grita ni se venga: busca la salida más delicada. Y cuando Dios le habla, se fía y actúa. José no dice ni una palabra en el Evangelio: lo dice todo con sus hechos.",
      hoy: "Quizá estás viviendo algo que no entiendes. Haz como José: no actúes con rabia, reza, y da el paso que Dios te pida, aunque no lo entiendas todo." },
    oracion: "San José, enséñame a fiarme de Dios cuando no entiendo. Jesús, Dios con nosotros, quédate conmigo. Amén.",
    proposito: "Ante algo que no entiendes hoy, responde con calma y deja pasar un día antes de decidir."
  },
  {
    iso: "2026-12-19", dia: 20, fecha: "Sábado 19 de diciembre", tiempo: "Ferias mayores de Adviento", img: "img/09.jpg",
    salmo: { ref: "Salmo 70, 5", texto: "Pues tú eres, Señor, la expectación mía; tú, oh Señor, mi esperanza desde mi juventud.",
      explica: "Es la oración de quien ha esperado mucho tiempo y sigue confiando. Dios ha sido su esperanza desde siempre." },
    evangelio: { ref: "Lucas 1, 5-25", texto: "No temas, Zacarías, pues tu oración ha sido bien despachada.",
      significa: "Zacarías e Isabel llevaban años pidiendo un hijo. Ya habían perdido la esperanza. Y justo entonces Dios responde. Los tiempos de Dios no son los nuestros, pero Dios no olvida ninguna oración.",
      hoy: "Esa oración que llevas años repitiendo no está olvidada. Dios la ha escuchado. Sigue pidiendo, aunque estés cansado de esperar." },
    oracion: "Señor, tú eres mi esperanza. No dejo de pedirte lo que llevo tanto tiempo en el corazón. Dame paciencia y fe en tus tiempos. Amén.",
    proposito: "Vuelve a pedirle hoy a Dios aquello que habías dejado de pedir."
  },
  {
    iso: "2026-12-20", dia: 21, fecha: "Domingo 20 de diciembre", tiempo: "IV Domingo de Adviento", img: "img/04.jpg",
    salmo: { ref: "Salmo 88, 2", texto: "Cantando me estaré eternamente las misericordias del Señor. A hijos y nietos haré notoria por mi boca tu fidelidad.",
      explica: "Dios cumple lo que promete. Por eso el salmista canta su fidelidad y quiere contarla a sus hijos y nietos." },
    evangelio: { ref: "Lucas 1, 26-38", texto: "Porque para Dios nada es imposible.",
      significa: "El ángel le da a María una razón para confiar: mira a Isabel, la que no podía tener hijos. Para Dios nada es imposible. María no lo entiende todo, pero se fía.",
      hoy: "Quedan cuatro días para Navidad. Piensa en eso que te parece imposible: una reconciliación, una curación, un cambio. Pónselo a Dios delante. Para Él nada es imposible." },
    oracion: "María, enséñame a decir sí como tú. Señor, para ti nada es imposible: te entrego lo que yo ya no sé resolver. Amén.",
    proposito: "Reza hoy un Avemaría despacio, pensando en cada palabra."
  },
  {
    iso: "2026-12-21", dia: 22, fecha: "Lunes 21 de diciembre", tiempo: "Ferias mayores de Adviento", img: "img/05.jpg",
    salmo: { ref: "Salmo 32, 20", texto: "Así nuestra alma espera con paciencia al Señor; porque él es nuestro amparo y protector.",
      explica: "Esperar con paciencia no es quedarse quieto: es confiar en que Dios es nuestro refugio mientras llega lo que esperamos." },
    evangelio: { ref: "Lucas 1, 39-45", texto: "Bienaventurada tú que has creído.",
      significa: "María acaba de recibir la noticia más grande de la historia, y lo primero que hace es ir a ayudar a su prima. Lleva a Jesús dentro, y donde llega, hay alegría.",
      hoy: "Cuando llevas a Dios dentro, se nota. Esta Navidad, visita o llama a alguien que esté solo. Llévale la alegría que tú has recibido." },
    oracion: "María, llévame contigo a servir a los demás. Que donde yo vaya también se note que Jesús está cerca. Amén.",
    proposito: "Llama o visita hoy a alguien que esté solo estos días."
  },
  {
    iso: "2026-12-22", dia: 23, fecha: "Martes 22 de diciembre", tiempo: "Ferias mayores de Adviento", img: "img/04.jpg",
    salmo: { ref: "1 Samuel 2, 1 · Cántico de Ana", texto: "Saltó de gozo en el Señor mi corazón, y mi Dios me ha ensalzado.",
      explica: "Ana, que había pedido un hijo con lágrimas, canta de alegría cuando Dios la escucha. Su canto prepara el de María." },
    evangelio: { ref: "Lucas 1, 46-56", texto: "Porque ha hecho en mí cosas grandes aquel que es todopoderoso, cuyo nombre es santo.",
      significa: "Es el Magníficat, el canto de María. No habla de sí misma: habla de lo que Dios ha hecho. Y Dios siempre se pone del lado de los pequeños y de los que tienen hambre.",
      hoy: "Haz hoy tu propio Magníficat: mira atrás y da gracias por las cosas grandes que Dios ha hecho en tu vida, aunque parezcan pequeñas." },
    oracion: "Mi alma glorifica al Señor. Gracias, Dios mío, por todo lo que has hecho en mí. Que mi vida también cante tu misericordia. Amén.",
    proposito: "Antes de dormir, di tres cosas por las que das gracias este año."
  },
  {
    iso: "2026-12-23", dia: 24, fecha: "Miércoles 23 de diciembre", tiempo: "Ferias mayores de Adviento", img: "img/03.jpg",
    salmo: { ref: "Salmo 24, 10", texto: "Todos los caminos del Señor son misericordia y verdad para los que buscan su santa alianza y sus mandamientos.",
      explica: "Aunque a veces no entendemos por dónde nos lleva Dios, todos sus caminos están hechos de misericordia." },
    evangelio: { ref: "Lucas 1, 57-66", texto: "Juan es su nombre.",
      significa: "Juan significa «Dios es misericordioso». Zacarías, que había dudado, ahora obedece y su lengua se suelta para bendecir. Cuando dejamos a Dios hacer las cosas a su manera, recuperamos la voz.",
      hoy: "Mañana es Nochebuena. Quizá hay algo en lo que te has resistido a Dios. Hoy es buen día para decirle: hágase a tu manera, no a la mía." },
    oracion: "Señor, todos tus caminos son misericordia. Suelta mi lengua para bendecirte y mi corazón para obedecerte. Amén.",
    proposito: "Prepara hoy un rincón de tu casa para el Belén o la oración de mañana."
  },
  {
    iso: "2026-12-24", dia: 25, fecha: "Jueves 24 de diciembre", tiempo: "Nochebuena", img: "img/01.jpg",
    salmo: { ref: "Salmo 88, 27", texto: "Él me invocará, diciéndome: Tú eres mi padre, mi Dios, y el autor de mi salud.",
      explica: "Esta noche Dios se hace niño para que nosotros podamos llamarle Padre." },
    evangelio: { ref: "Lucas 1, 67-79", texto: "Ese sol naciente ha venido a visitarnos de lo alto del cielo, para alumbrar a los que yacen en las tinieblas.",
      significa: "Zacarías, que estuvo nueve meses mudo, canta ahora la promesa cumplida: llega el sol que viene de lo alto. Esta noche nace Jesús, la luz que entra en nuestras oscuridades.",
      hoy: "Has llegado al último día del Reto. Esta noche, en medio de la cena y el ruido, busca un momento para mirar el Belén y decirle a Jesús: bienvenido a mi vida." },
    oracion: "Jesús, sol que nace de lo alto, entra esta noche en mi casa y en mi corazón. Gracias por estos 25 días contigo. ¡Feliz Navidad! Amén.",
    proposito: "Esta noche, antes de cenar, reza en familia una oración corta delante del Belén."
  }
];

// Áudios guiados: número do dia -> arquivo e duração. O botão "Escuchar" só aparece nos dias listados aqui.
window.AUDIOS = {
  1: { src: "audio/dia01.mp3", min: 4 },
  2: { src: "audio/dia02.mp3", min: 4 },
  3: { src: "audio/dia03.mp3", min: 4 },
  4: { src: "audio/dia04.mp3", min: 4 },
  5: { src: "audio/dia05.mp3", min: 4 },
  6: { src: "audio/dia06.mp3", min: 5 },
  7: { src: "audio/dia07.mp3", min: 4 },
  8: { src: "audio/dia08.mp3", min: 4 },
  9: { src: "audio/dia09.mp3", min: 5 },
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
