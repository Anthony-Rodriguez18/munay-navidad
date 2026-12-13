// ============================================
// CALENDARIO DE ADVIENTO PARA MUNAY
// Editar las sorpresas en este archivo.
// tipo: regalo o actividad
// imagenUrl: ruta de una imagen o texto vacio
// ============================================

const diasAdviento = [
    // ========== DIA 01 ==========
    {
        "dia": 1,
        "fechaTexto": "1 de diciembre",
        "titulo": "El comienzo de algo dulce 🍫",
        "tipo": "regalo",
        "mensaje": "Holiii, mi amorrr. ❤️\n\nEste diciembre quería hacer algo diferente para ti. Por eso preparé este calendariito de Adviento, donde cada día tendrás una pequeña sorpresita.\n\nHoy empezamos con un chocolatito para endulzar tu día, aunque tú ya eres bastante dulce. 🍫🥺\n\nEspero poder sacarte una sonrisita cada día hasta Navidad. Te amoooo, mi Munay. ❤️",
        "imagenUrl": "https://fantasticsweet.cl/wp-content/uploads/2026/08/FSCH0134-sublime-clasico.png",
        "pista": "Hoy toca un chocolatito. Mañana será otra sorpresita. 🤭",
        "enlaces": []
    },

    // ========== DIA 02 ==========
    {
        "dia": 2,
        "fechaTexto": "2 de diciembre",
        "titulo": "Una tacita para mi princesa 🎀",
        "tipo": "regalo",
        "mensaje": "Buenos días, mi princesa hermosa. 🥺❤️\n\nHoy quería regalarte una tacita de Hello Kitty para que puedas tomar tus cafecitos, tecitos o chocolatitos.\n\nEspero que cada vez que la uses te acuerdes un poquito de mí.\n\nTe amoooo, mi niña hermosa. 🎀💕",
        "imagenUrl": "",
        "pista": "Tiene bigotitos, un lacito y mucho amor. 🤭",
        "enlaces": []
    },

    // ========== DIA 03 ==========
    {
        "dia": 3,
        "fechaTexto": "3 de diciembre",
        "titulo": "Una Navidad de cuento de hadas 🩰🎀",
        "tipo": "actividad",
        "mensaje": "Holiii, mi princesa hermosa. 🥺💗\n\nHoy toca una peliculita de Barbie, porque mi niña también merece vivir la magia de la Navidad como toda una princesa. 🩰✨\n\nPrepara tu tacita de Hello Kitty, un chocolatito y una mantita para disfrutar de Barbie en el Cascanueces. 🎀☕🍫\n\nTe amoooo, mi Munay hermosa. ❤️\n\nCon mucho amor, tu Nini. 💗",
        "imagenUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQxDo__dReIH-Bu2UTjgjolLzfioblEDOe_MVtfGzpGMlfEsj6K1C1W5Q&s=10",
        "pista": "Una princesa, un cascanueces y un poquito de magia navideña. 🩰🎄",
        "enlaces": [
            {
                "texto": "Ver nuestra peliculita de Barbie 🎀",
                "url": "https://youtu.be/QxDReWilD4U",
                "tipo": "youtube"
            }
        ]
    },

    // ========== DIA 04 ==========
    {
        "dia": 4,
        "fechaTexto": "4 de diciembre",
        "titulo": "Un antojito para mi princesa 🧋",
        "tipo": "regalo",
        "mensaje": "Holiii, mi amorrr. ❤️\n\nHoy te ganaste un cuponcito válido por un Bubble Tea del sabor que tú quieras. 🧋💕\n\nPorque me encanta consentirte y compartir tus antojitos contigo.\n\nTe amoooo, mi Munay hermosa. 🥺❤️",
        "imagenUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1H2P0I0I6kbqCqxtnAE1JpwhoDZIji6wtT9maU0q0EuvPQOvFgnHl-jyn&s=10",
        "pista": "Cupón válido por un Bubble Tea. Canjeable con tu Nini, sin fecha de vencimiento. 🤭💕",
        "enlaces": []
    },

    // ========== DIA 05 ==========
    {
        "dia": 5,
        "fechaTexto": "5 de diciembre",
        "titulo": "Boleros para mi Munay 🎶❤️",
        "tipo": "actividad",
        "mensaje": "Holiii, mi niña hermosa. 🥺❤️\n\nComo sé que te encantan los boleritos, quise prepararte una playlist especialmente para ti. 🎶\n\nEspero que disfrutes cada cancioncita y que cuando las escuches te acuerdes un poquito de tu Nini.\n\nAlgún día quiero bailar todos estos boleritos contigo, mi amorrr. 💃🏻❤️\n\nTe amoooo, mi Munay.",
        "imagenUrl": "https://i.pinimg.com/736x/f5/01/aa/f501aaa5d63b8a475905e4bf1077a0e4.jpg",
        "pista": "Unos boleritos para enamorarnos un poquito más. 🎶💕",
        "enlaces": [
            {
                "texto": "Boleritos para mi princesa 🎧❤️",
                "url": "https://open.spotify.com/playlist/2um4mkINg2UseLi480IIRk?si=03e6cb21d13141ab",
                "tipo": "spotify"
            }
        ]
    },

    // ========== DIA 06 ==========
    {
        "dia": 6,
        "fechaTexto": "6 de diciembre",
        "titulo": "Que nunca te falte música, mi amor 🎧💜",
        "tipo": "regalo",
        "mensaje": "Feliz segundo domingo de Adviento, mi amorrr. 🕯️💜\n\nHoy seguimos preparando nuestro corazón para recibir a Jesús y vivir nuestra primera Navidad juntos. Espero que Dios siga acompañándonos y bendiciendo nuestro amor. 🙏🏻❤️\n\nComo sé lo mucho que te gusta escuchar música, hoy quiero regalarte 6 meses de Spotify Premium para que disfrutes tus boleritos y todas tus canciones favoritas sin anuncios. 🎧🎶\n\nAhora podrás escuchar la playlist que te regalé ayer sin interrupciones. JAJAJA. 🤭\n\nTe amoooo, mi princesa hermosa.\n\nCon mucho amor, tu Nini. ❤️",
        "imagenUrl": "https://i.pinimg.com/736x/40/b0/13/40b0136bb7faa71920cf44cdcf7e693c.jpg",
        "pista": "6 meses llenos de musiquita para mi Munay. 🎁🎧",
        "enlaces": [
            {
                "texto": "Abrir Spotify 💚",
                "url": "https://open.spotify.com/",
                "tipo": "spotify"
            }
        ]
    },

    // ========== DIA 07 ==========
    {
        "dia": 7,
        "fechaTexto": "7 de diciembre",
        "titulo": "Porque la vida también es azul 💙",
        "tipo": "regalo",
        "mensaje": "Holiii, mi amorrr. 💙\n\nPorque la vida también es azul. JAJAJA. 🤭\n\nHoy toca un antojito para mi princesa hermosa: unos Cheetos azules.\n\nMe encanta consentirte con esas cositas que te gustan, mi niña hermosa.\n\nTe amoooo, mi Munay. 💙",
        "imagenUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCck5rsGxpfgY4OCZYC_UrIRjLjNmNv904Wt2ezO6ioIfkbSieph9dzLI&s=10",
        "pista": "Porque la vida también es azul. 💙",
        "enlaces": []
    },

    // ========== DIA 08 ==========
    {
        "dia": 8,
        "fechaTexto": "8 de diciembre",
        "titulo": "Un dulcecito para mi dulce amor 🍫",
        "tipo": "regalo",
        "mensaje": "Holiii, mi princesa hermosa. 🥺❤️\n\nHoy quería endulzarte un poquito el día con unos chocolatitos Ferrero. 🍫💕\n\nAunque ningún chocolatito podría ser tan dulce como mi Munay hermosa. JAJAJA. 🤭\n\nEspero que los disfrutes muchísimo, mi amorrr.\n\nTe amoooo. ❤️",
        "imagenUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS37IyFSMcnIFjJwGLHbiBog4-9lrQqcaaEZRxRqXwQ_EPZNsrNEw0BLn5t&s=10",
        "pista": "Unos chocolatitos para mi niña hermosa. 🍫",
        "enlaces": []
    },

    // ========== DIA 09 ==========
    {
        "dia": 9,
        "fechaTexto": "9 de diciembre",
        "titulo": "Una misión para mi Munay curiosita 🧩",
        "tipo": "actividad",
        "mensaje": "Holiii, mi amorrr. ❤️\n\nHoy tengo una pequeña misión para ti. He preparado un pupiletras navideño especialmente para mi princesa. 🎄💕\n\nTendrás que encontrar todas las palabritas escondidas.\n\nA ver qué tan curiosita es mi Munay. JAJAJA. 🤭\n\nEspero que te diviertas muchísimo resolviéndolo.\n\nTe amoooo, mi niña hermosa. ❤️",
        "imagenUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMgoeIEyrSCy73YkK31mPpBrfYmnQtke-Fjsu--rTOfXPAZkuf8Fpb_3Cl&s=10",
        "pista": "Una pequeña misión navideña preparada por tu Nini. 🧩",
        "enlaces": []
    },

    // ========== DIA 10 ==========
    {
        "dia": 10,
        "fechaTexto": "10 de diciembre",
        "titulo": "Un heladito para mi princesa 🍦",
        "tipo": "regalo",
        "mensaje": "Holiii, mi niña hermosa. 🥺❤️\n\nHoy te ganaste un cuponcito válido por un heladito del sabor que tú quieras. 🍦💕\n\nPorque siempre hay una buena excusa para compartir un antojito juntitos.\n\nEspero que disfrutemos de muchos heladitos más, mi amorrr.\n\nTe amoooo, mi Munay. ❤️",
        "imagenUrl": "https://media.falabella.com/tottusPE/43150882_1/w=1500,h=1500,fit=cover",
        "pista": "Cupón válido por un heladito. Canjeable con tu Nini, sin vencimiento. 🍦",
        "enlaces": []
    },

    // ========== DIA 11 ==========
    {
        "dia": 11,
        "fechaTexto": "11 de diciembre",
        "titulo": "Un crepecito para mi amorrr 🥞",
        "tipo": "regalo",
        "mensaje": "Holiii, mi princesa hermosa. ❤️\n\nHoy tenemos otro antojito para compartir juntitos. 🤭💕\n\nTe ganaste un cuponcito válido por un crepe del sabor que más te guste.\n\nMe encanta compartir estos pequeños momentos contigo, mi niña hermosa.\n\nTe amoooo muchísimo. 🥺❤️",
        "imagenUrl": "https://s3.amazonaws.com/cdn.freshdesk.com/data/helpdesk/attachments/production/2043134375398/original/gUqfUeDXEbyggoBznUu3TWsLrUm4CZiAPQ.png?1596636458",
        "pista": "Cupón válido por un crepe. Canjeable con tu Nini, sin vencimiento. 💕",
        "enlaces": []
    },

    // ========== DIA 12 ==========
    {
        "dia": 12,
        "fechaTexto": "12 de diciembre",
        "titulo": "Muchos Beijos para mi Munay 💋",
        "tipo": "regalo",
        "mensaje": "Holiii, mi amorrr. 🥺❤️\n\nHoy quiero regalarte muchos Beijos. Pero esta vez son gomitas. JAJAJA. 🤭💋\n\nAunque también tienes todos los besitos de tu Nini cuando quieras.\n\nEspero que disfrutes tus gomitas, mi princesa hermosa.\n\nTe amoooo y te mando muchísimos besitos. ❤️",
        "imagenUrl": "https://http2.mlstatic.com/D_NQ_NP_979666-MLA80858414935_112024-O.webp",
        "pista": "Unos besitos dulces y muchos besitos de tu Nini. 💋",
        "enlaces": []
    },

    // ========== DIA 13 ==========
    {
        "dia": 13,
        "fechaTexto": "13 de diciembre",
        "titulo": "Florecitas para mi alegría más bonita 🌷",
        "tipo": "regalo",
        "mensaje": "Feliz tercer domingo de Adviento, mi amorrr. 🕯️🩷\n\nHoy celebramos el domingo Gaudete, el domingo de la alegría, porque cada vez está más cerca el nacimiento de Jesús.\n\nQuise regalarte unas florecitas rosadas por este día tan especial y porque tú también eres una de las alegrías más bonitas que Dios ha puesto en mi vida. 🌷\n\nMe hace muy feliz saber que falta poquito para celebrar nuestros 11 meses y vivir nuestra primera Navidad juntos.\n\nEspero que sigamos preparando nuestro corazón para recibir a Jesús y que Él siempre acompañe nuestro amor.\n\nTe amoooo muchísimo, mi Munay hermosa. 🥺🩷\n\nCon mucho amor, tu Nini.",
        "imagenUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbXmzESLPNPxWH5mdEi7uCgJRCTT1tjdsJT1aQgWPMwoty60_OycvfRsSS&s=10",
        "pista": "Florecitas rosadas por el domingo de la alegría. 🌷🕯️",
        "enlaces": []
    },

    // ========== DIA 14 ==========
    {
        "dia": 14,
        "fechaTexto": "14 de diciembre",
        "titulo": "Una sorpresita para ti 🎁",
        "tipo": "regalo",
        "mensaje": "Estoy preparando algo bonito para ti, mi amor. 🥺❤️",
        "imagenUrl": "",
        "pista": "",
        "enlaces": []
    },

    // ========== DIA 15 ==========
    {
        "dia": 15,
        "fechaTexto": "15 de diciembre",
        "titulo": "Una sorpresita para ti 🎁",
        "tipo": "regalo",
        "mensaje": "Estoy preparando algo bonito para ti, mi amor. 🥺❤️",
        "imagenUrl": "",
        "pista": "",
        "enlaces": []
    },

    // ========== DIA 16 ==========
    {
        "dia": 16,
        "fechaTexto": "16 de diciembre",
        "titulo": "Una sorpresita para ti 🎁",
        "tipo": "regalo",
        "mensaje": "Estoy preparando algo bonito para ti, mi amor. 🥺❤️",
        "imagenUrl": "",
        "pista": "",
        "enlaces": []
    },

    // ========== DIA 17 ==========
    {
        "dia": 17,
        "fechaTexto": "17 de diciembre",
        "titulo": "Una sorpresita para ti 🎁",
        "tipo": "regalo",
        "mensaje": "Estoy preparando algo bonito para ti, mi amor. 🥺❤️",
        "imagenUrl": "",
        "pista": "",
        "enlaces": []
    },

    // ========== DIA 18 ==========
    {
        "dia": 18,
        "fechaTexto": "18 de diciembre",
        "titulo": "Una sorpresita para ti 🎁",
        "tipo": "regalo",
        "mensaje": "Estoy preparando algo bonito para ti, mi amor. 🥺❤️",
        "imagenUrl": "",
        "pista": "",
        "enlaces": []
    },

    // ========== DIA 19 ==========
    {
        "dia": 19,
        "fechaTexto": "19 de diciembre",
        "titulo": "Una sorpresita para ti 🎁",
        "tipo": "regalo",
        "mensaje": "Estoy preparando algo bonito para ti, mi amor. 🥺❤️",
        "imagenUrl": "",
        "pista": "",
        "enlaces": []
    },

    // ========== DIA 20 ==========
    {
        "dia": 20,
        "fechaTexto": "20 de diciembre",
        "titulo": "Una sorpresita para ti 🎁",
        "tipo": "regalo",
        "mensaje": "Estoy preparando algo bonito para ti, mi amor. 🥺❤️",
        "imagenUrl": "",
        "pista": "",
        "enlaces": []
    },

    // ========== DIA 21 ==========
    {
        "dia": 21,
        "fechaTexto": "21 de diciembre",
        "titulo": "Una sorpresita para ti 🎁",
        "tipo": "regalo",
        "mensaje": "Estoy preparando algo bonito para ti, mi amor. 🥺❤️",
        "imagenUrl": "",
        "pista": "",
        "enlaces": []
    },

    // ========== DIA 22 ==========
    {
        "dia": 22,
        "fechaTexto": "22 de diciembre",
        "titulo": "Una sorpresita para ti 🎁",
        "tipo": "regalo",
        "mensaje": "Estoy preparando algo bonito para ti, mi amor. 🥺❤️",
        "imagenUrl": "",
        "pista": "",
        "enlaces": []
    },

    // ========== DIA 23 ==========
    {
        "dia": 23,
        "fechaTexto": "23 de diciembre",
        "titulo": "Una sorpresita para ti 🎁",
        "tipo": "regalo",
        "mensaje": "Estoy preparando algo bonito para ti, mi amor. 🥺❤️",
        "imagenUrl": "",
        "pista": "",
        "enlaces": []
    },

    // ========== DIA 24 ==========
    {
        "dia": 24,
        "fechaTexto": "24 de diciembre",
        "titulo": "Nuestra Navidad juntos 🎄❤️",
        "tipo": "regalo",
        "mensaje": "Feliz Navidad, mi Munay hermosa. ❤️",
        "imagenUrl": "",
        "pista": "",
        "enlaces": []
    }
];
