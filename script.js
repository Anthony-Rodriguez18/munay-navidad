// ============================================
// CONFIGURACION
// ============================================

// null = fecha real del dispositivo.
// "2026-12-15" = fecha simulada para pruebas.

const FECHA_SIMULADA = null;

const ANIO = 2026;
const NOMBRE = "Munay";

const CLAVE_STORAGE = FECHA_SIMULADA
    ? "adviento-ariana-pruebas"
    : "adviento-ariana-2026";

const $ = id => document.getElementById(id);


// ============================================
// CONTENIDO DE LAS 24 SORPRESAS
// ============================================

// Modifica esta seccion cada dia.
// Ejemplo de imagenUrl: "imagenes/dia-01.jpg"

// Las sorpresas se cargan desde sorpresas.js


// ============================================
// DISTRIBUCION BENTO: 8 COLUMNAS X 4 FILAS
// ============================================

// dia, columna, fila, ancho, alto, color, cinta

const distribucion = [
    [7, 1, 1, 1, 1, "azul", false],
    [19, 2, 1, 1, 1, "verde", false],
    [4, 3, 1, 1, 1, "crema", false],
    [18, 4, 1, 1, 2, "rojo", true],
    [1, 5, 1, 1, 1, "dorado", false],
    [13, 6, 1, 2, 1, "rosado", false],
    [9, 8, 1, 1, 1, "verde", false],
    [15, 1, 2, 1, 1, "rojo", true],
    [3, 2, 2, 1, 1, "crema", false],
    [22, 3, 2, 1, 1, "azul", false],
    [6, 5, 2, 2, 1, "morado", false],
    [11, 7, 2, 1, 1, "verde", false],
    [8, 8, 2, 1, 1, "rojo", false],
    [2, 1, 3, 2, 1, "azul", true],
    [16, 3, 3, 1, 1, "verde", false],
    [10, 4, 3, 1, 1, "dorado", false],
    [24, 5, 3, 2, 2, "rojo", true],
    [12, 7, 3, 1, 1, "dorado", false],
    [5, 8, 3, 1, 1, "azul", false],
    [21, 1, 4, 1, 1, "dorado", true],
    [14, 2, 4, 1, 1, "crema", false],
    [17, 3, 4, 1, 1, "azul", false],
    [23, 4, 4, 1, 1, "rojo", false],
    [20, 7, 4, 2, 1, "morado", false]
];


// ============================================
// FECHA Y DESBLOQUEO
// ============================================

function fechaActual() {
    if (FECHA_SIMULADA) {
        const [a, m, d] = FECHA_SIMULADA.split("-").map(Number);
        return new Date(a, m - 1, d);
    }

    return new Date();
}

function diaDisponible() {
    const fecha = fechaActual();

    if (fecha < new Date(ANIO, 11, 1)) {
        return 0;
    }

    if (fecha >= new Date(ANIO, 11, 24)) {
        return 24;
    }

    return fecha.getDate();
}

function actualizarFecha() {
    $("fecha-actual").textContent =
        new Intl.DateTimeFormat("es-PE", {
            weekday: "long",
            day: "numeric",
            month: "long"
        }).format(fechaActual()).toUpperCase();
}


// ============================================
// ALMACENAMIENTO LOCAL
// ============================================

function cargarProgreso() {
    try {
        const datos = JSON.parse(
            localStorage.getItem(CLAVE_STORAGE) || "[]"
        );

        return new Set(
            Array.isArray(datos)
                ? datos.filter(d => Number.isInteger(d) && d >= 1 && d <= 24)
                : []
        );
    } catch {
        return new Set();
    }
}

const abiertas = cargarProgreso();

function guardarProgreso() {
    try {
        localStorage.setItem(
            CLAVE_STORAGE,
            JSON.stringify([...abiertas])
        );
    } catch (error) {
        console.warn("No se pudo guardar el progreso", error);
    }
}

function actualizarContador() {
    const cantidad = [...abiertas]
        .filter(d => d <= diaDisponible()).length;

    $("cantidad-abiertas").textContent = cantidad;

    $("barra-progreso").style.width =
        `${cantidad / 24 * 100}%`;

    document.querySelector(".progreso")
        .setAttribute("aria-valuenow", cantidad);
}


// ============================================
// CONSTRUCCION DE PUERTAS
// ============================================

function crearHoja(clase, cinta) {
    const hoja = document.createElement("span");

    hoja.className = `hoja ${clase}`;

    hoja.innerHTML = '<span class="manija"></span>';

    if (cinta) {
        hoja.innerHTML += `
            <span class="cinta-v"></span>
            <span class="cinta-h"></span>
            <span class="lazo"></span>
        `;
    }

    return hoja;
}

function crearCalendario() {

    $("calendario").replaceChildren();

    for (const config of distribucion) {

        const [dia, columna, fila, ancho, alto, color, cinta] = config;

        const puerta = document.createElement("button");

        puerta.type = "button";
        puerta.className = `puerta color-${color}`;
        puerta.dataset.dia = dia;

        puerta.style.gridColumn = `${columna} / span ${ancho}`;
        puerta.style.gridRow = `${fila} / span ${alto}`;

        puerta.style.setProperty("--ancho", ancho);
        puerta.style.setProperty("--alto", alto);
        puerta.style.setProperty("--rotacion", `${Math.random() * 12 - 6}deg`);

        if (dia === 24) {
            puerta.classList.add("especial");
        }

        const sorpresa = diasAdviento.find(d => d.dia === dia);

        const interior = document.createElement("span");

        interior.className = "interior";

        interior.innerHTML = `
            <span>${sorpresa.tipo === "regalo" ? "🎁" : "♡"}</span>
            <small>Día ${dia}</small>
        `;

        puerta.appendChild(interior);

        if (ancho === 2) {
            puerta.appendChild(crearHoja("hoja-izquierda", cinta));
            puerta.appendChild(crearHoja("hoja-derecha", false));
        } else {
            puerta.appendChild(crearHoja("hoja-unica", cinta));
        }

        const numero = document.createElement("span");
        numero.className = "numero";
        numero.textContent = dia;

        const estado = document.createElement("span");
        estado.className = "estado";

        puerta.append(numero, estado);

        // Domingos especiales de Adviento.

        if ([6, 13, 20].includes(dia)) {

            puerta.classList.add("domingo-adviento");

            const vela = document.createElement("span");

            vela.className = "vela-adviento";
            vela.textContent = "🕯️";
            vela.setAttribute("aria-hidden", "true");

            const etiqueta = document.createElement("span");

            etiqueta.className = "etiqueta-adviento";

            const domingos = {
                6: "II ADVIENTO",
                13: "III ADVIENTO",
                20: "IV ADVIENTO"
            };

            etiqueta.textContent = domingos[dia];

            puerta.append(vela, etiqueta);
        }

        // Aniversario de Munay y Nini.

        if (dia === 23) {

            puerta.classList.add("aniversario");

            const corazon = document.createElement("span");

            corazon.className = "corazon-aniversario";
            corazon.textContent = "♡";
            corazon.setAttribute("aria-hidden", "true");

            puerta.appendChild(corazon);
        }



        puerta.addEventListener("click", () => abrirPuerta(dia, puerta));

        $("calendario").appendChild(puerta);
    }

    actualizarEstados();
}

function actualizarEstados() {
    const limite = diaDisponible();

    document.querySelectorAll(".puerta").forEach(puerta => {

        const dia = Number(puerta.dataset.dia);
        const estado = puerta.querySelector(".estado");

        puerta.classList.remove("descubierta", "bloqueada", "disponible");

        if (dia > limite) {
            puerta.classList.add("bloqueada");
            estado.textContent = "✧";
            puerta.setAttribute("aria-label", `Día ${dia}, aún bloqueado`);

        } else if (abiertas.has(dia)) {
            puerta.classList.add("descubierta");
            estado.textContent = "✓";
            puerta.setAttribute("aria-label", `Día ${dia}, volver a ver sorpresa`);

        } else {
            puerta.classList.add("disponible");
            estado.textContent = "✦";
            puerta.setAttribute("aria-label", `Abrir día ${dia}`);
        }
    });

    actualizarContador();
}


// ============================================
// APERTURA DE PUERTAS
// ============================================

let aperturaEnCurso = false;


// ============================================
// MENSAJES PARA MI MUNAY CURIOSA
// ============================================

const mensajesBloqueados = [
    "Princesa, ten paciencia. 🥺❤️",
    "Amorrr, aún no es {dia}. 😭🎄",
    "Poco a poco, con un chocolatito. 🍫💕",
    "¡Munay curiosa! Esa todavía no toca. 👀🤭",
    "Mi niña, una sorpresita a la vez. 🥺🎁",
    "¡Ajá! Te encontré haciendo trampa. 🧐😂",
    "No vale adelantarse, señorita. 🤨💕",
    "Paciencia, mi vida, todo a su tiempo. 🫶🏻✨",
    "Amorcito, todavía está en el horno la sorpresa. 🍪👩🏻‍🍳",
    "Un besito mientras esperas. 😘💋",
    "¡Ni con esa carita bonita puedes abrirla! 🥺😂",
    "¿Y si mejor me das un abracito? 🫂❤️",
    "Tranquila, mi niña, diciembre recién comienza. 🎄💕",
    "Esa sorpresita todavía está durmiendo. 😴🎁",
    "Los regalitos no se abren antes de tiempo, mi amor. 🎁🙈",
    "Ya sé que eres curiosita, pero toca esperar. 👀💗",
    "Hoy no, mi reina hermosa. 👑❤️",
    "Mientras esperas, recuerda que te amo. 🫶🏻💘",
    "¿Otra vez intentando abrirla? JAJAJA. 😂🙈",
    "Un chocolatito para controlar esas ansias. 🍫🤭",
    "A mimir, que todavía no toca. 😴💕",
    "Señorita Munay, deje de hacer trampita. 🧐💗",
    "¿Un besito a cambio de esperar? 😘❤️",
    "Mi bebé curiosita haciendo de las suyas. 👀🐣",
    "Te amoooo, pero esa puertita no se abre todavía. 😭❤️",
    "Nop, nop, nop. Paciencia, mi princesa. 🙈👑",
    "¡Alto ahí, ladrona de regalitos! 🚨🎁😂",
    "Un abracito, dos besitos y mucha paciencia. 🫂💋",
    "La curiosidad de mi niña no tiene límites. 😂💕",
    "Mua, mua, mua. Vuelve otro día. 😘💋❤️"
];

let ultimoMensaje = -1;

function obtenerMensajeBloqueado(dia) {

    // Mensajes que cambian segun la puerta seleccionada.

    const mensajesDinamicos = [

        `Princesa, todavía falta para el ${dia}. 🥺❤️`,

        `Mi amorrr, aún no es ${dia} de diciembre. 😭🎄`,

        `¡Ajá! Intentando abrir el ${dia}. 🧐😂`,

        `Mi niña, vuelve el ${dia} y tendrás tu sorpresita. 🎁💕`,

        `El ${dia} llegará prontito, mi princesa. 👑🫶🏻`,

        `Un chocolatito mientras esperamos al ${dia}. 🍫🤭`,

        `Munay curiosita, el ${dia} todavía no llega. 👀💗`,

        `Muchos besitos hasta que llegue el ${dia}. 😘💋`,

        `Señorita, su regalito es para el ${dia}. 🤨🎁`,

        `Paciencia, mi bebé, el ${dia} está cada vez más cerca. 🐣❤️`

    ];

    // Unir los mensajes generales y dinamicos.

    const todosLosMensajes = [

        ...mensajesBloqueados.map(
            mensaje => mensaje.replaceAll("{dia}", dia)
        ),

        ...mensajesDinamicos

    ];

    // Seleccionar un mensaje aleatorio sin repetir
    // inmediatamente el mensaje anterior.

    let indice;

    do {

        indice = Math.floor(
            Math.random() * todosLosMensajes.length
        );

    } while (indice === ultimoMensaje);

    ultimoMensaje = indice;

    return todosLosMensajes[indice];
}


function abrirPuerta(dia, puerta) {

    // Los días futuros permanecen bloqueados.
    if (dia > diaDisponible()) {

        puerta.classList.remove("shake");
        void puerta.offsetWidth;
        puerta.classList.add("shake");

        mostrarToast(obtenerMensajeBloqueado(dia));

        return;
    }

    if (aperturaEnCurso) return;

    // Los recuerdos ya descubiertos abren directamente el modal.
    if (abiertas.has(dia)) {
        mostrarModal(dia);
        return;
    }

    aperturaEnCurso = true;

    // Animación únicamente durante la primera apertura.
    puerta.classList.add("abierta");

    const rect = puerta.getBoundingClientRect();

    lanzarConfeti(
        rect.left + rect.width / 2,
        rect.top + rect.height / 2,
        dia === 24 ? 120 : 55
    );

    const reducido = matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    setTimeout(() => {

        abiertas.add(dia);
        guardarProgreso();

        puerta.classList.remove("abierta");

        actualizarEstados();

        aperturaEnCurso = false;

        mostrarModal(dia);

    }, reducido ? 0 : 1050);
}


// ============================================
// MENSAJES EMERGENTES
// ============================================

let temporizadorToast;

function mostrarToast(mensaje) {

    clearTimeout(temporizadorToast);

    $("toast").textContent = mensaje;
    $("toast").classList.add("visible");

    temporizadorToast = setTimeout(() => {
        $("toast").classList.remove("visible");
    }, 4000);
}


// ============================================
// MODAL
// ============================================

let solicitudImagen = 0;


// ============================================
// ENLACES PERSONALIZADOS DE LAS SORPRESAS
// ============================================

function mostrarEnlaces(enlaces = []) {

    const contenedor = $("modal-enlaces");

    contenedor.replaceChildren();

    const iconos = {
        spotify: "🎧",
        youtube: "▶️",
        instagram: "📸",
        tiktok: "🎵",
        musica: "🎶",
        carta: "💌",
        foto: "🖼️",
        mapa: "📍",
        regalo: "🎁",
        otro: "🔗"
    };

    for (const enlace of enlaces) {

        if (!enlace.url) continue;

        let direccion;

        try {
            direccion = new URL(enlace.url);
        } catch {
            continue;
        }

        // Permitir solamente enlaces web.

        if (!["http:", "https:"].includes(direccion.protocol)) {
            continue;
        }

        const boton = document.createElement("a");

        const tipo = Object.hasOwn(iconos, enlace.tipo)
            ? enlace.tipo
            : "otro";

        boton.className = `enlace-sorpresa enlace-${tipo}`;

        boton.href = direccion.href;

        // Abrir en otra pestana.

        boton.target = "_blank";
        boton.rel = "noopener noreferrer";

        const icono = document.createElement("span");

        icono.className = "enlace-icono";
        icono.textContent = iconos[tipo];

        const texto = document.createElement("span");

        texto.textContent = enlace.texto || "Ver sorpresa";

        const flecha = document.createElement("span");

        flecha.className = "enlace-flecha";
        flecha.textContent = "↗";

        boton.append(icono, texto, flecha);

        contenedor.appendChild(boton);
    }

    contenedor.hidden = contenedor.children.length === 0;
}


function mostrarModal(dia) {

    const sorpresa = diasAdviento.find(d => d.dia === dia);

    if (!sorpresa || dia > diaDisponible()) return;

    $("modal-fecha").textContent = sorpresa.fechaTexto + " de 2026";
    $("modal-titulo").textContent = sorpresa.titulo;
    $("modal-mensaje").textContent = sorpresa.mensaje;

    $("modal-tipo").textContent = sorpresa.tipo === "regalo"
        ? "🎁 Un regalo para ti"
        : "♡ Un momento juntos";

    $("placeholder-icono").textContent =
        sorpresa.tipo === "regalo" ? "🎁" : "💌";

    $("modal-pista").hidden = !sorpresa.pista;
    $("pista-texto").textContent = sorpresa.pista;

    mostrarEnlaces(sorpresa.enlaces || []);

    const imagen = $("modal-imagen");
    const solicitud = ++solicitudImagen;

    imagen.hidden = true;
    imagen.removeAttribute("src");
    $("placeholder").hidden = false;

    if (sorpresa.imagenUrl) {

        const carga = new Image();

        carga.onload = () => {
            if (solicitud !== solicitudImagen) return;

            imagen.src = carga.src;
            imagen.alt = sorpresa.titulo;
            imagen.hidden = false;

            $("placeholder").hidden = true;
        };

        carga.src = sorpresa.imagenUrl;
    }

    if (!$("modal").open) {
        $("modal").showModal();
    }

    document.body.style.overflow = "hidden";
}

function cerrarModal() {
    $("modal").close();
}

$("cerrar-modal").addEventListener("click", cerrarModal);

$("guardar-modal").addEventListener("click", () => {

    cerrarModal();

    mostrarToast("Un recuerdito más juntos, mi Munay. 🥺💌❤️");
});

$("modal").addEventListener("close", () => {
    document.body.style.overflow = "";

    document.querySelectorAll(".puerta.abierta")
        .forEach(puerta => {
            puerta.classList.remove("abierta");
        });
});

$("modal").addEventListener("click", evento => {

    if (evento.target !== $("modal")) return;

    const r = $("modal").getBoundingClientRect();

    if (
        evento.clientX < r.left ||
        evento.clientX > r.right ||
        evento.clientY < r.top ||
        evento.clientY > r.bottom
    ) {
        cerrarModal();
    }
});


// ============================================
// ESTRELLAS Y NIEVE
// ============================================

function crearEstrellas() {

    for (let i = 0; i < 85; i++) {

        const estrella = document.createElement("span");

        estrella.className = "estrella";

        const tamano = Math.random() * 2 + .8;

        estrella.style.width = `${tamano}px`;
        estrella.style.height = `${tamano}px`;
        estrella.style.left = `${Math.random() * 100}%`;
        estrella.style.top = `${Math.random() * 100}%`;

        estrella.style.setProperty("--duracion", `${3 + Math.random() * 5}s`);
        estrella.style.setProperty("--retraso", `${-Math.random() * 8}s`);

        $("estrellas").appendChild(estrella);
    }
}

function crearNieve() {

    const cantidad = innerWidth < 650 ? 30 : 55;

    for (let i = 0; i < cantidad; i++) {

        const copo = document.createElement("span");

        copo.className = "copo";

        copo.textContent = Math.random() > .8 ? "❄" : "•";

        copo.style.left = `${Math.random() * 100}%`;
        copo.style.fontSize = `${Math.random() * 8 + 3}px`;

        copo.style.setProperty("--duracion", `${10 + Math.random() * 15}s`);
        copo.style.setProperty("--retraso", `${-Math.random() * 25}s`);
        copo.style.setProperty("--deriva", `${Math.random() * 80 - 40}px`);

        $("nieve").appendChild(copo);
    }
}


// ============================================
// GUIRNALDA SVG
// ============================================

function crearLuces() {

    const SVG = "http://www.w3.org/2000/svg";

    const cable = $("cable");
    const longitud = cable.getTotalLength();

    const colores = [
        "#ff5a5f",
        "#ffd166",
        "#5ee6a0",
        "#6fb8ff",
        "#ff8fd0"
    ];

    for (let i = 0; i < 44; i++) {

        const punto = cable.getPointAtLength(
            longitud * (i + .5) / 44
        );

        const color = colores[i % colores.length];

        const grupo = document.createElementNS(SVG, "g");

        grupo.setAttribute(
            "transform",
            `translate(${punto.x},${punto.y})`
        );

        grupo.innerHTML = `
            <rect x="-4" y="0" width="8" height="8"
                  rx="2" fill="#395247"/>

            <g class="bombilla"
               style="--retraso:${-Math.random() * 4}s">

                <circle cx="0" cy="15" r="16"
                        fill="${color}" opacity=".15"/>

                <ellipse cx="0" cy="15" rx="5" ry="9"
                         fill="${color}"
                         style="filter:drop-shadow(0 0 5px ${color})"/>

                <ellipse cx="-1.5" cy="12" rx="1.2" ry="3"
                         fill="white" opacity=".55"/>

            </g>
        `;

        $("bombillas").appendChild(grupo);
    }
}


// ============================================
// CONFETI
// ============================================

function lanzarConfeti(x, y, cantidad) {

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const colores = [
        "#f0d59c", "#ffd166", "#ff8fd0",
        "#f4f1ea", "#78c6a0", "#b8323f"
    ];

    for (let i = 0; i < cantidad; i++) {

        const particula = document.createElement("span");

        particula.className = Math.random() > .6
            ? "particula destello"
            : "particula";

        const angulo = Math.random() * Math.PI * 2;
        const distancia = 40 + Math.random() * 170;

        const dx = Math.cos(angulo) * distancia;
        const dy = Math.sin(angulo) * distancia;

        particula.style.left = `${x}px`;
        particula.style.top = `${y}px`;

        particula.style.setProperty("--x", `${dx}px`);
        particula.style.setProperty("--y", `${dy - 60}px`);
        particula.style.setProperty("--xf", `${dx * 1.5}px`);
        particula.style.setProperty("--yf", `${dy + 160}px`);

        particula.style.setProperty(
            "--color",
            colores[Math.floor(Math.random() * colores.length)]
        );

        $("confeti").appendChild(particula);

        particula.addEventListener(
            "animationend",
            () => particula.remove(),
            { once: true }
        );

        setTimeout(() => particula.remove(), 1800);
    }
}


// ============================================
// INICIALIZACION
// ============================================

function refrescar() {
    actualizarFecha();
    actualizarEstados();
}

crearEstrellas();
crearNieve();
crearLuces();
crearCalendario();
actualizarFecha();

setInterval(refrescar, 30000);

document.addEventListener("visibilitychange", () => {
    if (!document.hidden) refrescar();
});

