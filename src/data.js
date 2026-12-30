/* =============================================================
   data.js — ÚNICO archivo que tocas cada mes.
   -------------------------------------------------------------
   Para añadir un mes nuevo: copia un objeto del array "months",
   sube el "number" (1, 2, 3...), escribe la carta y añade las fotos
   dentro de "photos". No hace falta tocar index.html, styles.css
   ni app.js: la cabecera, la home, la ficha y el índice se
   reconstruyen solos.

   CANDADO MANUAL: pon  locked: true  en un mes para mantenerlo
   cerrado con "?" hasta que lo escribas. Quita la línea cuando
   esté listo: se abrirá solo si ya llegó su fecha.

   TOKENS disponibles dentro de "letter" y de las leyendas:
     {n}      → número de mes        (ej.: 3)
     {fecha}  → fecha del capítulo   (ej.: 14 de mayo de 2026)
     {meses}  → meses juntos a hoy   (ej.: 5)
   ============================================================= */

const SCRAPBOOK = {
  meta: {
    title: 'Our Turntable',
    subtitle: 'Mes a mes lo vamos armando',
    lede:
      'Mes a mes lo vamos armando: cada capítulo es un disco, y cada disco lleva una canción que nos marcó.',

    // ↓↓↓  CAMBIA ESTA FECHA (AAAA-MM-DD). El contador y los candados se recalculan solos ↓↓↓
    startDate: '2026-08-30',

    // Si quieres una fecha exacta para un capítulo, déjala escrita: date: '2026-04-14'.
    // Si la borras, se calcula sola: startDate + (number - 1) meses.
    dateLocale: 'es-ES',
  },

  // Pestaña especial (#para-ti): el ramo de lirios y orquídeas.
  // Fuera de la colección de discos; el botón principal del inicio lleva aquí.
  gift: {
    cta: 'Hay algo para ti',
    kicker: 'No necesariamente tienen que ser físicas',
    title: 'Para tí',
    message: `Cada cosa que haces me hace amarte más, cada cosa que haces me hace sentir más afortunado, 
    cada cosa que haces me hace sentir más orgulloso que nunca y cada cosa que haces me hace sentir más enamorado que nunca.
    Muchas felicidades, mi amor.`,
    signature: '',
  },

  months: [
    {
      number: 1,
      title: 'Un mes que no parecía el primero',
      place: '30 de septiembre',
      theme: 'sting',
      song: {
        title: 'Still Loving You',
        artist: 'Scorpions',
        album: 'Love at First Sting',
        year: 1984,
        cover: 'assets/covers/love-at-first-sting.jpg',
        src: 'audio/still-loving-you.mp3',
      },
      letter: `La situación con esta canción me ha parecido muy particular. Still Loving You suele usarse para describir el capítulo final, cuando la historia de un amor se rompe y alguien ruega por volver al inicio. Pero para nosotros fue todo lo contrario: es nuestra canción de apertura.

Si esta canción habla de cruzar paredes y de luchar hasta el final por conservar un amor, usarla como nuestro "kickstarter" significa que no estamos esperando a que las cosas se rompan para valorarnos. Decidimos empezar nuestra historia directamente en el nivel más alto de intensidad, sabiendo que si un día llegan las tormentas, la respuesta ya está escrita en nuestra canción desde el día uno: siempre volveremos a apostar por nosotros.

Tiene algo de nostálgica: me recuerda a cuando estaba nervioso al invitarte a salir y me emocionaba cada vez que contestabas. Me recuerda al chai que probé en el Josefina aquel día. A los primeros raites que me dabas a la escuela en fines de semana. Al aroma de tu carro. Al aroma de tu depa la primera vez que fui. A nuestro primer beso.

Digo que este primer mes no se siente como el primero porque la química y la confianza que hemos construido nos han permitido ir más allá y cruzar las barreras del tiempo. Siento que llevo conociéndote toda una vida. Agradezco al cielo y a Dios porque estás en mi vida: te has convertido en una parte tan importante de mi rutina y de mí. Entre lágrimas mientras escribo esto, no me queda más que decirte gracias — por seguirme el juego, por escucharme, por reírte conmigo, por enseñarme lo que es el arte a través de ti y por ser lo mejor que me ha pasado.

Esta canción refleja lo que somos y lo que estamos por ser: una pareja que transforma la melancolía en energía pura y que entra a esta historia con el compromiso total de luchar por lo nuestro.`,
      photos: [
        {
          src: 'assets/photos/mes-01/foto-01.jpg',
          alt: 'Foto del mes 1.',
          caption: 'El pingüino tonto del Miniso',
        },
        {
          src: 'assets/photos/mes-01/foto-02.jpg',
          alt: 'Foto del mes 1.',
          caption: 'Date en el SnackTime',
        },
        {
          src: 'assets/photos/mes-01/foto-03.jpg',
          alt: 'Foto del mes 1.',
          caption: 'Tu cumpleaños',
        },
        {
          src: 'assets/photos/mes-01/foto-04.jpg',
          alt: 'Foto del mes 1.',
          caption: 'Siempre será divertido hacerte flores',
        },
        {
          src: 'assets/photos/mes-01/foto-05.jpg',
          alt: 'Foto del mes 1.',
          caption: 'Siempre tendrás un fan que te tome fotos',
        },
        {
          src: 'assets/photos/mes-01/foto-06.jpg',
          alt: 'Foto del mes 1.',
          caption: 'Gracias por robarte mi cel, así sales más en mi galería',
        },
      ],
    },

    {
      number: 2,
      locked: false,
      title: 'bocanada de aire',
      place: '30 de octubre de 2026',
      theme: 'bocanada',
      song: {
        title: 'Bocanada',
        artist: 'Gustavo Cerati',
        album: 'Bocanada',
        year: 1999,
        cover: 'assets/covers/bocanada.jpg',
        src: 'audio/bocanada.mp3',
      },
      letter: `Curiosamente, esto lo escribo mientras sigo dando bocanadas de aire (gracias, bronquitis). La verdad, llevo todo este tiempo intentando aprenderme la letra y sigo sin poder. Sin embargo, sí me ha dado tiempo de analizarla y ver lo bonito que tiene, que es lo mismo que he sentido este mes.

Primero, se habla de que el humo es algo que ocupa el espacio cuando las palabras ya no hacen falta. En estos dos meses, algo de lo más bonito no ha sido solo todo lo que nos hemos dicho, sino lo cómodo y mágico que se siente quedarnos en silencio, mirándonos y entendiendo lo que sentimos sin necesidad de decirlo.

De igual forma, vayamos con la propia definición de la palabra: una bocanada de aire es un respiro profundo que se disfruta despacio. Lo que me han enseñado estos dos meses es también a ver las oportunidades que nos da la vida para detener el tiempo y poder "respirar" nuestra historia paso a paso, incluso repasando nuestros errores y fallas, pero sobre todo disfrutando del aroma de todo lo que estamos construyendo.

Aunque la haya utilizado como coartada para copiarte las notas en Instagram, genuinamente se ha convertido en una de mis canciones favoritas. Esto gracias al ambiente que crea, donde el tiempo parece detenerse suavemente, y justo eso es lo que siento a tu lado. Estos 60 días nos han permitido crear nuestro propio clima, un lugar donde el mundo exterior deja de importar y solo estamos nosotros dos, y estoy infinitamente agradecido por ello.

No me habré aprendido la letra, pero lo que sí me aprendí de memoria desde el día uno es la forma en la que me miras, cómo me haces reír y lo bien que se siente estar a tu lado. A lo mejor nunca me voy a terminar de aprender la canción, o quién sabe, pero gracias a ti he aprendido cosas mucho más importantes: a disfrutar del silencio contigo, a tomarme la vida con más calma y a valorar cada instante a tu lado.

No necesitamos hacer ruido ni correr para destacar: nos basta con coincidir, respirar el mismo aire y saber que estar a tu lado es la mejor bocanada de aire que podré tomar en toda mi vida.

Te amo.

PD. goated mes respect respect`,
      photos: [
        {
          src: 'assets/photos/mes-02/foto-01.jpg',
          alt: 'Foto del mes 2.',
          caption: 'why is bro happy abt',
        },
        {
          src: 'assets/photos/mes-02/foto-02.jpg',
          alt: 'Foto del mes 2.',
          caption: 'siempre me encantará lo bien que te ves presentando',
        },
        {
          src: 'assets/photos/mes-02/foto-03.jpg',
          alt: 'Foto del mes 2.',
          caption: 'me searching music while dressed as marceline',
        },
        {
          src: 'assets/photos/mes-02/foto-04.jpeg',
          alt: 'Foto del mes 2.',
          caption: 'cara de arcilla aka la mejor pelicula del año',
        },
        {
          src: 'assets/photos/mes-02/foto-05.jpg',
          alt: 'Foto del mes 2.',
          caption: 'thrifting y asi',
        },
        {
          src: 'assets/photos/mes-02/foto-06.jpg',
          alt: 'Foto del mes 2.',
          caption: 'el soto japones',
        },
      ],
    },

    {
      number: 3,
      locked: false,
      title: 'claro...',
      place: '30 de noviembre de 2026',
      theme: 'smiths',
      song: {
        title: 'There Is a Light That Never Goes Out',
        artist: 'The Smiths',
        album: 'The Queen Is Dead',
        year: 1986,
        cover: 'assets/covers/the-queen-is-dead.jpg',
        src: 'audio/there-is-a-light.mp3',
      },
      // Al tocar "Leer más" la pestaña cambia a la canción de ella.
      // Edita artist con su nombre cuando quieras firmarla.
      reveal: {
        cta: 'Leer más',
        title: 'claro como tus ojos',
        theme: 'azul',
        song: {
          title: 'Azul Claro',
          artist: 'No Podemos Hacer Nathan',
          album: 'Vibrart 2027',
          year: 2027,
          cover: 'assets/covers/azul-claro.jpg',
          src: 'audio/azul-claro.mp3',
        },
        letter: `Obviamente iba a escoger esta canción para este mes, por si creías lo contrario. Definitivamente, mi noviembre a tu lado ha sido como esta canción. Pero, ¿por qué?

Dicen que hacer música es una de las formas más puras de valentía, porque significa agarrar algo que nadie más puede ver —desde un pensamiento, nuestros miedos, lo que no nos deja dormir, hasta lo más bonito—, agarrar todo eso y darle forma para que el mundo entero lo escuche. Y eso fue lo que hiciste, y más.

Estar contigo en el carro escuchando los primeros ensayos, viendo cómo te ayudaba y te echaba porras para que te saliera todo bien, acompañar a toda la banda antes de ir a ensayar, escucharte desde el búnker y, sobre todo, ver el resultado final son momentos que guardaré por siempre en mi corazón. Cada vez que escucho la canción —y créeme, lo he hecho muchas veces mientras desarrollo esta pestaña— no solo oigo las guitarras, ni el bassline, ni el coro: te veo a ti en tu estado más puro. Estar viéndote mientras juntos hacíamos lo que nos apasiona a cada quien por nuestro lado, juntos, es el mejor sentimiento que cualquier ser humano puede vivir.

Lo repito y siempre lo seguiré haciendo: eres la persona más creativa que conozco, porque tienes un superpoder que pocos poseen —tomas la vulnerabilidad y la conviertes en arte. Tuviste el valor de poner tu corazón en una melodía y convertir un momento de duda en una explosión de energía que hace vibrar a cualquiera que la escuche, y tus fans en Vibrart no me dejarán mentir.

Así viví este mes a tu lado: con la fascinación de que una canción con tanta energía y potencia tenga un nombre tan tranquilo como Azul Claro. Pero cuando te veo, me doy cuenta de que eres exactamente ese contraste. Tienes la fuerza suficiente como para adueñarte de los escenarios con cada cuerda que tocas, pero al mismo tiempo basta con mirar lo claros que son tus ojos para encontrar paz, luz y respuestas a cualquier duda que se me haga presente.

Honestamente, me duele en el alma todas las dificultades que estás enfrentando. Dormir con el enemigo es un sentimiento que definitivamente no es un juego, y es un ruido que juega con tu mente muy a menudo. Sin embargo, quiero que tomes en cuenta algo tan claro como lo es el color de tus ojos: pase lo que pase, me suceda lo que me suceda, yo estaré aquí para ti, siempre. Cuando tus días se pongan grises y oscuros, intentaré —aunque sea con un encendedor y una vela— iluminarlos para ti. Sería lo justo: si ya eres un rayito de sol para mi vida, yo también lo seré para ti. Lo que tengo contigo es lo más emocionante del mundo.

Ver cómo creas, cómo sientes, cómo sigues adelante y transformas todo lo que tocas en algo extraordinario me inspira todos los días. Todo lo que haces me impulsa a ser mejor, a no rendirme como tú y a ver la vida con la misma valentía. Gracias de verdad por compartir tu talento, tu mente tan brillante e inteligente y tu hermoso corazón conmigo. Si tu canción pide tener valor para confesar el amor, aquí está mi propuesta: en buenas, en malas y en medio de cualquier huracán y tormenta, siempre voy a elegirte a ti.

Te amo.`,
      },
      letter: `Esta canción, desde la letra hasta el instrumental, transmite nostalgia. Para mí, este mes en específico se ha sentido más largo que los demás, y lleno de sentimientos, fuertes y emocionantes a la vez. Parte de lo que transmite la canción es eso, y mucho más.

Tú me transmites todo lo que engloba la canción, desde el dinamismo hasta el ritmo.`,
      photos: [
        {
          src: 'assets/photos/mes-03/foto-01.jpg',
          alt: 'Foto del mes 3.',
          caption: 'Gracias por estar conmigo en la cabina',
        },
        {
          src: 'assets/photos/mes-03/foto-02.jpg',
          alt: 'Foto del mes 3.',
          caption: 'Genuinamente de mis fotos tuyas favoritas',
        },
        {
          src: 'assets/photos/mes-03/foto-03.jpg',
          alt: 'Foto del mes 3.',
          caption: 'baby coca',
        },
        {
          src: 'assets/photos/mes-03/foto-04.jpg',
          alt: 'Foto del mes 3.',
          caption: 'husbands arguing que el niño se sacó 70 en mate',
        },
        {
          src: 'assets/photos/mes-03/foto-05.jpg',
          alt: 'Foto del mes 3.',
          caption: 'kbap q rico',
        },
        {
          src: 'assets/photos/mes-03/foto-06.jpg',
          alt: 'Foto del mes 3.',
          caption: 'not knowing que el pinche boba iba a estar bien empalagoso',
        },
      ],
    },

    {
      number: 4,
      locked: false,
      title: 'Its the thirst, thirstiest time',
      place: '30 de diciembre de 2026',
      theme: 'sprite',
      song: {
        title: 'Sprite Cranberry',
        artist: 'DRAM',
        album: 'The Thirstiest Time',
        year: 2018,
        cover: 'assets/covers/sprite-cranberry.png',
        src: 'audio/sprite-cranberry.mp3',
      },
      letter: `Dicen que diciembre es "the thirstiest time of the year", y este año sí que lo fue. En medio de las vacaciones y la distancia, las ganas de verte se sintieron el doble. Pero qué increíble cómo, aun estando lejos, este mes terminamos estando más cerca que nunca.

La verdad, por más tonta que esté la canción, es la nostalgia que me transmite lo que la hace especial, ya que para mí estas fechas son especiales y les tengo mucho cariño. Me da mucho gusto poder haber pasado esta Navidad a tu lado; ya te he dicho que es mi época favorita del año y hasta con el countdown que te hacía diariamente bastó para transmitírtelo.

En esta ocasión acomodaremos los regalos de Navidad y del mes en uno solo, que a su vez será dividido en dos partes. La primera consiste en esta carta, que lowkey es corta, ya que la mayoría de las palabras te las dije anoche en llamada jaja lol. Sin embargo, no está de más agradecerte todo lo que has hecho por mí durante este mes; a pesar de la distancia, te sentí cerca y dentro de mi corazón siempre.

Gracias por este año, por convertirte en mi presente y por estar conmigo todos los días.
Gracias por el año que viene también, que juntos lo viviremos al máximo.
Gracias por los años que vienen y por convertirte en mi futuro.

Espero que disfrutes esta primera parte; la que viene es the most hyped up shit christmas cranberry sprite ever. Te amo, mi cielooo.`,
      // Este mes lleva un solo video en loop en vez de la grilla de fotos.
      video: {
        src: 'assets/mes-04-video.mp4',
        alt: 'Video del mes 4.',
        caption: 'the thirstiest time of the year',
      },
      photos: [],
    },

    {
      number: 5,
      locked: true,
      title: 'El mes en que empezó a ser costumbre',
      place: 'Casa',
      letter: `Ya no contamos las cosas buenas porque han dejado de ser excepciones: el domingo sin celular, los desayunos largos, la serie compartida.

Llevamos {meses} meses y este es el primero en el que no eché de menos nada de cómo era antes. No es que haya pasado algo grande: es que se ha ido aclimatando todo.`,
      photos: [
        {
          src: 'assets/photos/photo-06.svg',
          alt: 'Marcador de la primera foto del mes 5, pendiente de sustituir por vuestra imagen.',
          caption: 'El domingo sin celular',
        },
        {
          src: 'assets/photos/photo-01.svg',
          alt: 'Marcador de la segunda foto del mes 5, pendiente de sustituir por vuestra imagen.',
          caption: 'Desayuno largo',
        },
        {
          src: 'assets/photos/photo-04.svg',
          alt: 'Marcador de la tercera foto del mes 5, pendiente de sustituir por vuestra imagen.',
          caption: 'La serie compartida',
        },
        {
          src: 'assets/photos/photo-02.svg',
          alt: 'Marcador de la cuarta foto del mes 5, pendiente de sustituir por vuestra imagen.',
          caption: 'Sin ninguna intención de salir',
        },
        {
          src: 'assets/photos/photo-07.svg',
          alt: 'Marcador de la quinta foto del mes 5, pendiente de sustituir por vuestra imagen.',
          caption: 'Foto 5',
        },
        {
          src: 'assets/photos/photo-08.svg',
          alt: 'Marcador de la sexta foto del mes 5, pendiente de sustituir por vuestra imagen.',
          caption: 'Foto 6',
        },
      ],
    },

    {
      number: 6,
      locked: true,
      title: 'Medio año',
      place: 'El sitio de siempre',
      letter: `Seis meses. Es la primera vez que el número me para en seco al leerlo, porque hasta ahora me parecía una cifra de calendario y hoy ya es una distancia real.

He puesto la fecha a propósito: {fecha}. Quiero que dentro de un año aparezca aquí esta misma frase y me recuerde que este fue el mes en el que entendimos que esto ya no es una etapa.`,
      photos: [
        {
          src: 'assets/photos/photo-07.svg',
          alt: 'Marcador de la primera foto del mes 6, pendiente de sustituir por vuestra imagen.',
          caption: 'La mesa de la esquina',
        },
        {
          src: 'assets/photos/photo-03.svg',
          alt: 'Marcador de la segunda foto del mes 6, pendiente de sustituir por vuestra imagen.',
          caption: 'La tarta que sobró',
        },
        {
          src: 'assets/photos/photo-05.svg',
          alt: 'Marcador de la tercera foto del mes 6, pendiente de sustituir por vuestra imagen.',
          caption: 'Medio año, por fin',
        },
        {
          src: 'assets/photos/photo-01.svg',
          alt: 'Marcador de la cuarta foto del mes 6, pendiente de sustituir por vuestra imagen.',
          caption: 'Foto 4',
        },
        {
          src: 'assets/photos/photo-04.svg',
          alt: 'Marcador de la quinta foto del mes 6, pendiente de sustituir por vuestra imagen.',
          caption: 'Foto 5',
        },
        {
          src: 'assets/photos/photo-06.svg',
          alt: 'Marcador de la sexta foto del mes 6, pendiente de sustituir por vuestra imagen.',
          caption: 'Foto 6',
        },
      ],
    },

    {
      number: 7,
      locked: true,
      title: 'El mes que viene',
      place: 'Por decidir',
      letter: `Este capítulo todavía no está escrito. Se abrirá solo el {fecha}, y para entonces lo voy a escribir de verdad y no deprisa.`,
      photos: [
        {
          src: 'assets/photos/photo-08.svg',
          alt: 'Marcador de la primera foto del mes 7, pendiente de sustituir por vuestra imagen.',
          caption: 'Foto pendiente',
        },
        {
          src: 'assets/photos/photo-01.svg',
          alt: 'Marcador de la segunda foto del mes 7, pendiente de sustituir por vuestra imagen.',
          caption: 'Foto 2',
        },
        {
          src: 'assets/photos/photo-02.svg',
          alt: 'Marcador de la tercera foto del mes 7, pendiente de sustituir por vuestra imagen.',
          caption: 'Foto 3',
        },
        {
          src: 'assets/photos/photo-03.svg',
          alt: 'Marcador de la cuarta foto del mes 7, pendiente de sustituir por vuestra imagen.',
          caption: 'Foto 4',
        },
        {
          src: 'assets/photos/photo-04.svg',
          alt: 'Marcador de la quinta foto del mes 7, pendiente de sustituir por vuestra imagen.',
          caption: 'Foto 5',
        },
        {
          src: 'assets/photos/photo-05.svg',
          alt: 'Marcador de la sexta foto del mes 7, pendiente de sustituir por vuestra imagen.',
          caption: 'Foto 6',
        },
      ],
    },

    {
      number: 8,
      locked: true,
      title: 'Un mes sin fotos, a propósito',
      place: 'Por decidir',
      letter: `Este capítulo no tiene galería todavía. Cuando lo escribas, añade las fotos en el array "photos" y aparecerán solas.`,
      photos: [
        {
          src: 'assets/photos/photo-01.svg',
          alt: 'Marcador de la primera foto del mes 8, pendiente de sustituir por vuestra imagen.',
          caption: 'Foto 1',
        },
        {
          src: 'assets/photos/photo-02.svg',
          alt: 'Marcador de la segunda foto del mes 8, pendiente de sustituir por vuestra imagen.',
          caption: 'Foto 2',
        },
        {
          src: 'assets/photos/photo-03.svg',
          alt: 'Marcador de la tercera foto del mes 8, pendiente de sustituir por vuestra imagen.',
          caption: 'Foto 3',
        },
        {
          src: 'assets/photos/photo-04.svg',
          alt: 'Marcador de la cuarta foto del mes 8, pendiente de sustituir por vuestra imagen.',
          caption: 'Foto 4',
        },
        {
          src: 'assets/photos/photo-05.svg',
          alt: 'Marcador de la quinta foto del mes 8, pendiente de sustituir por vuestra imagen.',
          caption: 'Foto 5',
        },
        {
          src: 'assets/photos/photo-06.svg',
          alt: 'Marcador de la sexta foto del mes 8, pendiente de sustituir por vuestra imagen.',
          caption: 'Foto 6',
        },
      ],
    },

    {
      number: 9,
      locked: true,
      title: 'Capítulo por escribir',
      place: 'Por decidir',
      letter: `Este capítulo todavía no está escrito.`,
      photos: [
        {
          src: 'assets/photos/photo-07.svg',
          alt: 'Marcador de la primera foto del mes 9, pendiente de sustituir por vuestra imagen.',
          caption: 'Foto 1',
        },
        {
          src: 'assets/photos/photo-08.svg',
          alt: 'Marcador de la segunda foto del mes 9, pendiente de sustituir por vuestra imagen.',
          caption: 'Foto 2',
        },
        {
          src: 'assets/photos/photo-01.svg',
          alt: 'Marcador de la tercera foto del mes 9, pendiente de sustituir por vuestra imagen.',
          caption: 'Foto 3',
        },
        {
          src: 'assets/photos/photo-02.svg',
          alt: 'Marcador de la cuarta foto del mes 9, pendiente de sustituir por vuestra imagen.',
          caption: 'Foto 4',
        },
        {
          src: 'assets/photos/photo-03.svg',
          alt: 'Marcador de la quinta foto del mes 9, pendiente de sustituir por vuestra imagen.',
          caption: 'Foto 5',
        },
        {
          src: 'assets/photos/photo-04.svg',
          alt: 'Marcador de la sexta foto del mes 9, pendiente de sustituir por vuestra imagen.',
          caption: 'Foto 6',
        },
      ],
    },

    {
      number: 10,
      locked: true,
      title: 'Capítulo por escribir',
      place: 'Por decidir',
      letter: `Este capítulo todavía no está escrito.`,
      photos: [
        {
          src: 'assets/photos/photo-05.svg',
          alt: 'Marcador de la primera foto del mes 10, pendiente de sustituir por vuestra imagen.',
          caption: 'Foto 1',
        },
        {
          src: 'assets/photos/photo-06.svg',
          alt: 'Marcador de la segunda foto del mes 10, pendiente de sustituir por vuestra imagen.',
          caption: 'Foto 2',
        },
        {
          src: 'assets/photos/photo-07.svg',
          alt: 'Marcador de la tercera foto del mes 10, pendiente de sustituir por vuestra imagen.',
          caption: 'Foto 3',
        },
        {
          src: 'assets/photos/photo-08.svg',
          alt: 'Marcador de la cuarta foto del mes 10, pendiente de sustituir por vuestra imagen.',
          caption: 'Foto 4',
        },
        {
          src: 'assets/photos/photo-01.svg',
          alt: 'Marcador de la quinta foto del mes 10, pendiente de sustituir por vuestra imagen.',
          caption: 'Foto 5',
        },
        {
          src: 'assets/photos/photo-02.svg',
          alt: 'Marcador de la sexta foto del mes 10, pendiente de sustituir por vuestra imagen.',
          caption: 'Foto 6',
        },
      ],
    },

    {
      number: 11,
      locked: true,
      title: 'Capítulo por escribir',
      place: 'Por decidir',
      letter: `Este capítulo todavía no está escrito.`,
      photos: [
        {
          src: 'assets/photos/photo-03.svg',
          alt: 'Marcador de la primera foto del mes 11, pendiente de sustituir por vuestra imagen.',
          caption: 'Foto 1',
        },
        {
          src: 'assets/photos/photo-04.svg',
          alt: 'Marcador de la segunda foto del mes 11, pendiente de sustituir por vuestra imagen.',
          caption: 'Foto 2',
        },
        {
          src: 'assets/photos/photo-05.svg',
          alt: 'Marcador de la tercera foto del mes 11, pendiente de sustituir por vuestra imagen.',
          caption: 'Foto 3',
        },
        {
          src: 'assets/photos/photo-06.svg',
          alt: 'Marcador de la cuarta foto del mes 11, pendiente de sustituir por vuestra imagen.',
          caption: 'Foto 4',
        },
        {
          src: 'assets/photos/photo-07.svg',
          alt: 'Marcador de la quinta foto del mes 11, pendiente de sustituir por vuestra imagen.',
          caption: 'Foto 5',
        },
        {
          src: 'assets/photos/photo-08.svg',
          alt: 'Marcador de la sexta foto del mes 11, pendiente de sustituir por vuestra imagen.',
          caption: 'Foto 6',
        },
      ],
    },

    {
      number: 12,
      locked: true,
      title: 'Capítulo por escribir',
      place: 'Por decidir',
      letter: `Este capítulo todavía no está escrito.`,
      photos: [
        {
          src: 'assets/photos/photo-08.svg',
          alt: 'Marcador de la primera foto del mes 12, pendiente de sustituir por vuestra imagen.',
          caption: 'Foto 1',
        },
        {
          src: 'assets/photos/photo-07.svg',
          alt: 'Marcador de la segunda foto del mes 12, pendiente de sustituir por vuestra imagen.',
          caption: 'Foto 2',
        },
        {
          src: 'assets/photos/photo-06.svg',
          alt: 'Marcador de la tercera foto del mes 12, pendiente de sustituir por vuestra imagen.',
          caption: 'Foto 3',
        },
        {
          src: 'assets/photos/photo-05.svg',
          alt: 'Marcador de la cuarta foto del mes 12, pendiente de sustituir por vuestra imagen.',
          caption: 'Foto 4',
        },
        {
          src: 'assets/photos/photo-04.svg',
          alt: 'Marcador de la quinta foto del mes 12, pendiente de sustituir por vuestra imagen.',
          caption: 'Foto 5',
        },
        {
          src: 'assets/photos/photo-03.svg',
          alt: 'Marcador de la sexta foto del mes 12, pendiente de sustituir por vuestra imagen.',
          caption: 'Foto 6',
        },
      ],
    },
  ],
};

export default SCRAPBOOK;
