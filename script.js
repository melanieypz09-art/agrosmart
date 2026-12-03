
/* =========================================
   AGROSMART - SISTEMA PRINCIPAL
   ========================================= */


/* =========================================
   1. CONEXIÓN CON SUPABASE
   ========================================= */

const SUPABASE_URL = "https://amjxpechazwytfrlwnuq.supabase.co";

const SUPABASE_KEY = "sb_publishable_tJvp4RzatpwYRmXvj1gflQ_XJajBUxG";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

let invernaderoActualId = null;

console.log("AgroSmart: conexión con Supabase iniciada");


/* =========================================
   2. ELEMENTOS DEL SISTEMA DE RIEGO
   ========================================= */

const botonRiego = document.getElementById("boton-riego");
const estadoRiego = document.getElementById("estado-riego");
const estadoSistemaRiego = document.getElementById("estado-riego-sistema");

let riegoActivo = false;

if (botonRiego) {

    botonRiego.addEventListener("click", function () {

        riegoActivo = !riegoActivo;

        if (riegoActivo) {

            if (estadoRiego) {
                estadoRiego.textContent = "Activo";
            }

            botonRiego.textContent = "Detener riego";

            if (estadoSistemaRiego) {
                estadoSistemaRiego.textContent = "● Activo";
                estadoSistemaRiego.className = "conectado";
            }

        } else {

            if (estadoRiego) {
                estadoRiego.textContent = "Apagado";
            }

            botonRiego.textContent = "Activar riego";

            if (estadoSistemaRiego) {
                estadoSistemaRiego.textContent = "● Apagado";
                estadoSistemaRiego.className = "apagado";
            }

        }

    });

}


/* =========================================
   3. VALORES INICIALES DE LOS SENSORES
   ========================================= */

// Valores de demostración.
// Todavía no representan lecturas reales del ESP32.

let temperatura = 25;
let humedadAmbiental = 68;
let humedadSuelo = 54;
let nivelAgua = 82;


/* =========================================
   4. HISTORIAL DE HUMEDAD DEL SUELO
   ========================================= */

const historialSuelo = [];

function registrarHistorial(valor) {

    const hora = new Date().toLocaleTimeString(
        "es-EC",
        {
            hour: "2-digit",
            minute: "2-digit"
        }
    );

    historialSuelo.push({
        hora: hora,
        humedad: Math.round(valor)
    });

    // Conservar las últimas 10 lecturas.

    if (historialSuelo.length > 10) {
        historialSuelo.shift();
    }

    dibujarGrafica();
    actualizarResumenHistorial();

}


/* =========================================
   5. RESUMEN DEL HISTORIAL
   ========================================= */

function actualizarResumenHistorial() {

    if (historialSuelo.length === 0) return;

    const valores = historialSuelo.map(
        dato => dato.humedad
    );

    const actual = valores[valores.length - 1];
    const maxima = Math.max(...valores);
    const minima = Math.min(...valores);

    const elementoActual = document.getElementById("humedad-actual");
    const elementoMaximo = document.getElementById("humedad-maxima");
    const elementoMinimo = document.getElementById("humedad-minima");

    if (elementoActual) {
        elementoActual.textContent = actual + " %";
    }

    if (elementoMaximo) {
        elementoMaximo.textContent = maxima + " %";
    }

    if (elementoMinimo) {
        elementoMinimo.textContent = minima + " %";
    }

}


/* =========================================
   6. GRÁFICA DEL HISTORIAL
   ========================================= */

function dibujarGrafica() {

    const canvas = document.getElementById("grafica-suelo");

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    const ancho = canvas.width;
    const alto = canvas.height;

    const margenIzquierdo = 55;
    const margenDerecho = 20;
    const margenSuperior = 25;
    const margenInferior = 40;

    const anchoGrafica = ancho - margenIzquierdo - margenDerecho;
    const altoGrafica = alto - margenSuperior - margenInferior;

    ctx.clearRect(0, 0, ancho, alto);

    // Líneas de referencia.

    ctx.strokeStyle = "#35483c";
    ctx.lineWidth = 1;
    ctx.fillStyle = "#aebeb3";
    ctx.font = "12px Arial";

    for (let i = 0; i <= 4; i++) {

        const valor = 100 - (i * 25);
        const y = margenSuperior + (altoGrafica / 4) * i;

        ctx.beginPath();
        ctx.moveTo(margenIzquierdo, y);
        ctx.lineTo(ancho - margenDerecho, y);
        ctx.stroke();

        ctx.fillText(valor + "%", 8, y + 4);

    }

    // Mensaje cuando no existen lecturas.

    if (historialSuelo.length === 0) {

        ctx.fillStyle = "#aebeb3";
        ctx.font = "15px Arial";

        ctx.fillText(
            "Esperando lecturas...",
            margenIzquierdo + 20,
            alto / 2
        );

        return;

    }

    // Ubicación de los puntos.

    const puntos = historialSuelo.map((dato, index) => {

        const x = historialSuelo.length === 1
            ? margenIzquierdo + anchoGrafica / 2
            : margenIzquierdo +
              (anchoGrafica / (historialSuelo.length - 1)) * index;

        const y = margenSuperior + altoGrafica -
                  (dato.humedad / 100) * altoGrafica;

        return {
            x: x,
            y: y,
            hora: dato.hora
        };

    });

    // Relleno de la gráfica.

    const degradado = ctx.createLinearGradient(
        0,
        margenSuperior,
        0,
        alto - margenInferior
    );

    degradado.addColorStop(0, "rgba(142, 230, 154, 0.25)");
    degradado.addColorStop(1, "rgba(142, 230, 154, 0.01)");

    ctx.beginPath();
    ctx.moveTo(puntos[0].x, alto - margenInferior);

    puntos.forEach(punto => {
        ctx.lineTo(punto.x, punto.y);
    });

    ctx.lineTo(
        puntos[puntos.length - 1].x,
        alto - margenInferior
    );

    ctx.closePath();
    ctx.fillStyle = degradado;
    ctx.fill();

    // Línea de humedad.

    ctx.beginPath();

    puntos.forEach((punto, index) => {

        if (index === 0) {

            ctx.moveTo(punto.x, punto.y);

        } else {

            const anterior = puntos[index - 1];
            const medioX = (anterior.x + punto.x) / 2;

            ctx.quadraticCurveTo(
                anterior.x,
                anterior.y,
                medioX,
                (anterior.y + punto.y) / 2
            );

        }

    });

    if (puntos.length > 1) {

        const ultimo = puntos[puntos.length - 1];
        ctx.lineTo(ultimo.x, ultimo.y);

    }

    ctx.strokeStyle = "#8ee69a";
    ctx.lineWidth = 3;
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    ctx.stroke();

    // Puntos dorados.

    puntos.forEach(punto => {

        ctx.beginPath();
        ctx.arc(punto.x, punto.y, 5, 0, Math.PI * 2);

        ctx.fillStyle = "#d4af37";
        ctx.fill();

        ctx.strokeStyle = "#101a17";
        ctx.lineWidth = 2;
        ctx.stroke();

    });

    // Horas de las lecturas.

    ctx.fillStyle = "#aebeb3";
    ctx.font = "11px Arial";
    ctx.textAlign = "center";

    puntos.forEach(punto => {
        ctx.fillText(punto.hora, punto.x, alto - 10);
    });

    ctx.textAlign = "start";

    // Contador.

    const contador = document.getElementById("cantidad-lecturas");

    if (contador) {
        contador.textContent =
            historialSuelo.length + " lecturas registradas";
    }

}


/* =========================================
   7. GUARDAR LECTURAS EN SUPABASE
   ========================================= */

async function guardarLecturas() {

    if (!invernaderoActualId) {
        console.warn("No hay un invernadero seleccionado.");
        return;
    }

    const { error } = await supabaseClient
        .from("lecturas_sensores")
        .insert({

            invernadero_id: invernaderoActualId,
            temperatura: Number(temperatura.toFixed(2)),
            humedad_ambiental: Number(humedadAmbiental.toFixed(2)),
            humedad_suelo: Number(humedadSuelo.toFixed(2)),
            nivel_agua: Number(nivelAgua.toFixed(2))

        });

    if (error) {

        console.error(
            "Error al guardar las lecturas:",
            error.message
        );

        return;

    }

    console.log("Lecturas guardadas correctamente.");

}


/* =========================================
   8. ACTUALIZACIÓN DE LOS SENSORES
   ========================================= */

function actualizarSensores() {

    const elementos = [
        "valor-temperatura",
        "valor-ambiental",
        "valor-suelo",
        "valor-agua",
        "barra-temperatura",
        "barra-ambiental",
        "barra-suelo",
        "barra-agua"
    ];

    if (elementos.some(id => !document.getElementById(id))) {
        console.warn("Faltan elementos del monitoreo en el HTML.");
        return;
    }

    // Actualizar valores.

    document.getElementById("valor-temperatura").textContent =
        temperatura.toFixed(1) + " °C";

    document.getElementById("valor-ambiental").textContent =
        Math.round(humedadAmbiental) + " %";

    document.getElementById("valor-suelo").textContent =
        Math.round(humedadSuelo) + " %";

    document.getElementById("valor-agua").textContent =
        Math.round(nivelAgua) + " %";

    // Actualizar barras.

    document.getElementById("barra-temperatura").style.width =
        (temperatura / 40 * 100) + "%";

    document.getElementById("barra-ambiental").style.width =
        humedadAmbiental + "%";

    document.getElementById("barra-suelo").style.width =
        humedadSuelo + "%";

    document.getElementById("barra-agua").style.width =
        nivelAgua + "%";

    // Actualizar otras secciones.

    actualizarAlertas(
        temperatura,
        humedadAmbiental,
        humedadSuelo,
        nivelAgua
    );

    actualizarRecomendaciones(humedadSuelo, nivelAgua);

    actualizarResumenInicio();

}


/* =========================================
   9. RECOMENDACIONES INTELIGENTES
   ========================================= */

function actualizarRecomendaciones(humedadSuelo, nivelAgua) {

    const titulo = document.getElementById("titulo-recomendacion");
    const texto = document.getElementById("texto-recomendacion");

    if (!titulo || !texto) return;

    if (nivelAgua < 20) {

        titulo.textContent = "Depósito de agua bajo";

        texto.textContent =
            "El nivel de agua es bajo. Se recomienda revisar el depósito para mantener disponible el suministro de riego.";

    } else if (humedadSuelo < 35) {

        titulo.textContent = "El suelo necesita humedad";

        texto.textContent =
            "La humedad del suelo está por debajo del nivel recomendado. Se recomienda revisar las condiciones del cultivo y considerar activar el riego.";

    } else if (humedadSuelo > 80) {

        titulo.textContent = "Humedad elevada";

        texto.textContent =
            "El suelo presenta demasiada humedad. Se recomienda pausar el riego y continuar monitoreando los valores.";

    } else {

        titulo.textContent = "Tus cultivos están en observación";

        texto.textContent =
            "La humedad del suelo se encuentra dentro del rango establecido. Continúa monitoreando las condiciones para mantener un buen cuidado de las plantas.";

    }

}


/* =========================================
   10. RESUMEN DEL INICIO
   ========================================= */

function actualizarResumenInicio() {

    const temperaturaInicio = document.getElementById("resumen-temperatura");
    const ambientalInicio = document.getElementById("resumen-ambiental");
    const sueloInicio = document.getElementById("resumen-suelo");
    const aguaInicio = document.getElementById("resumen-agua");

    if (temperaturaInicio) {
        temperaturaInicio.textContent = temperatura.toFixed(1) + " °C";
    }

    if (ambientalInicio) {
        ambientalInicio.textContent = Math.round(humedadAmbiental) + " %";
    }

    if (sueloInicio) {
        sueloInicio.textContent = Math.round(humedadSuelo) + " %";
    }

    if (aguaInicio) {
        aguaInicio.textContent = Math.round(nivelAgua) + " %";
    }

    const estadoInicio = document.getElementById("estado-general-inicio");

    if (!estadoInicio) return;

    const hayAlertas =
        temperatura < 18 || temperatura > 30 ||
        humedadAmbiental < 35 || humedadAmbiental > 85 ||
        humedadSuelo < 35 || humedadSuelo > 80 ||
        nivelAgua < 20;

    if (hayAlertas) {

        estadoInicio.textContent = "● Revisión recomendada";
        estadoInicio.className = "estado-general con-alerta";

    } else {

        estadoInicio.textContent = "● Todo en orden";
        estadoInicio.className = "estado-general normal";

    }

}


/* =========================================
   11. SISTEMA DE ALERTAS
   ========================================= */

function actualizarAlertas(
    temperatura,
    humedadAmbiental,
    humedadSuelo,
    nivelAgua
) {

    let avisos = [];

    function cambiarEstado(
        idEstado,
        idMensaje,
        esAlerta,
        estadoNormal,
        estadoAlerta,
        mensajeNormal,
        mensajeAlerta
    ) {

        const etiqueta = document.getElementById(idEstado);
        const mensaje = document.getElementById(idMensaje);

        const idMonitor = idEstado.replace(
            "estado-",
            "monitor-estado-"
        );

        const etiquetaMonitor = document.getElementById(idMonitor);

        if (esAlerta) {

            if (etiqueta) {
                etiqueta.textContent = estadoAlerta;
                etiqueta.className = "estado-alerta";
            }

            if (mensaje) {
                mensaje.textContent = mensajeAlerta;
            }

            if (etiquetaMonitor) {
                etiquetaMonitor.textContent = estadoAlerta;
                etiquetaMonitor.className = "estado-alerta";
            }

        } else {

            if (etiqueta) {
                etiqueta.textContent = estadoNormal;
                etiqueta.className = "estado-ok";
            }

            if (mensaje) {
                mensaje.textContent = mensajeNormal;
            }

            if (etiquetaMonitor) {
                etiquetaMonitor.textContent = estadoNormal;
                etiquetaMonitor.className = "estado-ok";
            }

        }

    }

    // TEMPERATURA.

    const alertaTemperatura =
        temperatura < 18 || temperatura > 30;

    cambiarEstado(
        "estado-temperatura",
        "mensaje-temperatura",
        alertaTemperatura,
        "Normal",
        "Revisar",
        "Temperatura dentro del rango de referencia.",
        "La temperatura está fuera del rango de referencia."
    );

    if (alertaTemperatura) {
        avisos.push("Revisar la temperatura del invernadero");
    }

    // HUMEDAD AMBIENTAL.

    const alertaAmbiental =
        humedadAmbiental < 35 || humedadAmbiental > 85;

    cambiarEstado(
        "estado-ambiental",
        "mensaje-ambiental",
        alertaAmbiental,
        "Normal",
        "Revisar",
        "Humedad ambiental dentro del rango de referencia.",
        "La humedad ambiental está fuera del rango de referencia."
    );

    if (alertaAmbiental) {
        avisos.push("Revisar la humedad ambiental");
    }

    // HUMEDAD DEL SUELO.

    const alertaSuelo =
        humedadSuelo < 35 || humedadSuelo > 80;

    cambiarEstado(
        "estado-suelo",
        "mensaje-suelo",
        alertaSuelo,
        "Normal",
        "Revisar",
        "Humedad del suelo dentro del rango de referencia.",
        humedadSuelo < 35
            ? "La humedad del suelo es baja. Revisar si necesita riego."
            : "La humedad del suelo es elevada. Revisar las condiciones del cultivo."
    );

    if (humedadSuelo < 35) {
        avisos.push("El suelo necesita revisión de humedad");
    }

    if (humedadSuelo > 80) {
        avisos.push("Revisar la humedad elevada del suelo");
    }

    // NIVEL DE AGUA.

    const alertaAgua = nivelAgua < 20;

    cambiarEstado(
        "estado-agua",
        "mensaje-agua",
        alertaAgua,
        "Disponible",
        "Nivel bajo",
        "La reserva de agua se encuentra disponible.",
        "La reserva de agua está baja. Revisar el tanque."
    );

    if (alertaAgua) {
        avisos.push("La reserva de agua está baja");
    }

    // RESUMEN GENERAL.

    const resumen = document.getElementById("alerta-resumen");
    const icono = document.getElementById("alerta-icono");
    const titulo = document.getElementById("alerta-titulo");
    const mensaje = document.getElementById("alerta-mensaje");
    const nivel = document.getElementById("alerta-nivel");

    if (!resumen || !icono || !titulo || !mensaje || !nivel) return;

    if (avisos.length > 0) {

        resumen.className = "alerta-resumen alerta-advertencia";

        icono.textContent = "⚠️";
        titulo.textContent = "Revisión recomendada";
        mensaje.textContent = avisos.join(". ") + ".";
        nivel.textContent = "Atención";

    } else {

        resumen.className = "alerta-resumen alerta-normal";

        icono.textContent = "✓";
        titulo.textContent = "Todo en orden";

        mensaje.textContent =
            "Las mediciones están dentro de los rangos de demostración.";

        nivel.textContent = "Normal";

    }

}


/* =========================================
   12. MENÚ LATERAL DINÁMICO
   ========================================= */

const enlacesMenu = document.querySelectorAll(
    'nav a[href^="#"]'
);

const seccionesMenu = Array.from(enlacesMenu)
    .map(enlace => {
        return document.querySelector(
            enlace.getAttribute("href")
        );
    })
    .filter(seccion => seccion !== null);

function actualizarMenuActivo() {

    if (seccionesMenu.length === 0) return;

    let seccionActual = seccionesMenu[0];

    seccionesMenu.forEach(seccion => {

        if (seccion.getBoundingClientRect().top <= 160) {
            seccionActual = seccion;
        }

    });

    enlacesMenu.forEach(enlace => {

        enlace.classList.toggle(
            "activo",
            enlace.getAttribute("href") === "#" + seccionActual.id
        );

    });

}

window.addEventListener("scroll", actualizarMenuActivo);


/* =========================================
   13. ELEMENTOS DE AUTENTICACIÓN
   ========================================= */

const pantallaLogin = document.getElementById("formulario-login");
const pantallaRegistro = document.getElementById("formulario-registro");

const botonMostrarRegistro = document.getElementById("mostrar-registro");
const botonMostrarLogin = document.getElementById("mostrar-login");

const formularioLogin = document.getElementById("login-form");
const formularioRegistro = document.getElementById("registro-form");

const botonCerrarSesion = document.getElementById("boton-cerrar-sesion");


/* =========================================
   14. CAMBIAR ENTRE LOGIN Y REGISTRO
   ========================================= */

if (botonMostrarRegistro && botonMostrarLogin) {

    botonMostrarRegistro.addEventListener("click", function () {

        pantallaLogin.hidden = true;
        pantallaRegistro.hidden = false;

    });

    botonMostrarLogin.addEventListener("click", function () {

        pantallaRegistro.hidden = true;
        pantallaLogin.hidden = false;

    });

}


/* =========================================
   15. MOSTRAR Y OCULTAR CONTRASEÑAS
   ========================================= */

document.querySelectorAll(".boton-ver-password").forEach(function (boton) {

    boton.addEventListener("click", function () {

        const idCampo = boton.dataset.password;
        const campo = document.getElementById(idCampo);

        if (!campo) return;

        const mostrar = campo.type === "password";

        campo.type = mostrar ? "text" : "password";

        boton.setAttribute("aria-pressed", String(mostrar));

        boton.setAttribute(
            "aria-label",
            mostrar ? "Ocultar contraseña" : "Mostrar contraseña"
        );

    });

});


/* =========================================
   16. OBTENER O CREAR INVERNADERO
   ========================================= */

async function obtenerInvernaderoUsuario(usuarioId) {

    const { data: invernadero, error: errorBusqueda } =
        await supabaseClient
            .from("invernaderos")
            .select("id")
            .eq("usuario_id", usuarioId)
            .maybeSingle();

    if (errorBusqueda) {

        console.error(
            "Error al buscar el invernadero:",
            errorBusqueda.message
        );

        return null;

    }

    if (invernadero) {

        invernaderoActualId = invernadero.id;

        return invernaderoActualId;

    }

    const { data: nuevoInvernadero, error: errorCreacion } =
        await supabaseClient
            .from("invernaderos")
            .insert({
                usuario_id: usuarioId,
                nombre: "Mi invernadero"
            })
            .select("id")
            .single();

    if (errorCreacion) {

        console.error(
            "Error al crear el invernadero:",
            errorCreacion.message
        );

        return null;

    }

    invernaderoActualId = nuevoInvernadero.id;

    return invernaderoActualId;

}


/* =========================================
   17. ANIMACIÓN DEL LOGO AGROSMART
   ========================================= */

async function mostrarAnimacionAgroSmart() {

    const intro = document.getElementById("intro-agrosmart");
    const logo = document.getElementById("logo-agrosmart-svg");

    if (!intro || !logo) {

        document.body.classList.add("sesion-activa");

        return;

    }

    intro.classList.remove("oculto");

    logo.data = "agrosmart-logo-trazo-luminoso.svg?v=" + Date.now();

    await new Promise(resolve => setTimeout(resolve, 4000));

    intro.classList.add("oculto");

    document.body.classList.add("sesion-activa");

}


/* =========================================
   18. INICIAR SESIÓN
   ========================================= */

if (formularioLogin) {

    formularioLogin.addEventListener("submit", async function (evento) {

        evento.preventDefault();

        const campoCorreo = document.getElementById("login-correo");
        const campoPassword = document.getElementById("login-password");

        const correo = campoCorreo?.value.trim();
        const password = campoPassword?.value;

        const botonEnviar = formularioLogin.querySelector(
            'button[type="submit"]'
        );

        if (!correo || !password) {

            alert("Ingresa tu correo electrónico y contraseña.");

            return;

        }

        if (botonEnviar) {

            botonEnviar.disabled = true;
            botonEnviar.textContent = "Ingresando...";

        }

        try {

            const { data, error } = await supabaseClient.auth.signInWithPassword({

                email: correo,
                password: password

            });

            if (error) {

                const texto = error.message.toLowerCase();

                if (texto.includes("invalid login credentials")) {

                    alert("El correo electrónico o la contraseña son incorrectos.");

                } else if (texto.includes("email not confirmed")) {

                    alert("Debes confirmar tu correo electrónico antes de iniciar sesión. Revisa tu correo.");

                } else if (texto.includes("too many requests")) {

                    alert("Has realizado demasiados intentos. Espera un momento.");

                } else {

                    alert("No se pudo iniciar sesión: " + error.message);

                }

                return;

            }

            console.log("Inicio de sesión correcto.");

            await obtenerInvernaderoUsuario(data.user.id);

            await mostrarAnimacionAgroSmart();

        } catch (error) {

            console.error("Error al iniciar sesión:", error);

            alert(
                "Ocurrió un problema al iniciar sesión. Revisa tu conexión."
            );

        } finally {

            if (botonEnviar) {

                botonEnviar.disabled = false;
                botonEnviar.textContent = "Ingresar";

            }

        }

    });

}


/* =========================================
   19. REGISTRAR NUEVA CUENTA
   ========================================= */

if (formularioRegistro) {

    formularioRegistro.addEventListener("submit", async function (evento) {

        evento.preventDefault();

        const nombre = document.getElementById("registro-nombre")?.value.trim();
        const correo = document.getElementById("registro-correo")?.value.trim();
        const password = document.getElementById("registro-password")?.value;
        const confirmar = document.getElementById("registro-confirmar")?.value;

        const botonEnviar = formularioRegistro.querySelector(
            'button[type="submit"]'
        );

        if (!nombre || !correo || !password || !confirmar) {

            alert("Completa todos los campos.");

            return;

        }

        if (password !== confirmar) {

            alert("Las contraseñas no coinciden.");

            return;

        }

        if (password.length < 6) {

            alert("La contraseña debe tener al menos 6 caracteres.");

            return;

        }

        if (botonEnviar) {

            botonEnviar.disabled = true;
            botonEnviar.textContent = "Creando cuenta...";

        }

        try {

            const { data, error } = await supabaseClient.auth.signUp({

                email: correo,
                password: password,

                options: {

                    emailRedirectTo:
                        "https://melanieypz09-art.github.io/agrosmart/",

                    data: {
                        nombre: nombre
                    }

                }

            });

            if (error) {

                alert("No se pudo crear la cuenta: " + error.message);

                return;

            }

            if (data.session) {

                await obtenerInvernaderoUsuario(data.user.id);

                alert("¡Tu cuenta AgroSmart fue creada correctamente!");

                await mostrarAnimacionAgroSmart();

            } else {

                alert(
                    "Tu registro fue realizado. Revisa tu correo electrónico para confirmar tu cuenta antes de iniciar sesión."
                );

                formularioRegistro.reset();

                pantallaRegistro.hidden = true;
                pantallaLogin.hidden = false;

            }

        } catch (error) {

            console.error("Error al registrar:", error);

            alert("Ocurrió un problema al crear la cuenta.");

        } finally {

            if (botonEnviar) {

                botonEnviar.disabled = false;
                botonEnviar.textContent = "Crear cuenta";

            }

        }

    });

}


/* =========================================
   20. COMPROBAR SESIÓN EXISTENTE
   ========================================= */

async function comprobarSesion() {

    try {

        const { data, error } = await supabaseClient.auth.getSession();

        if (error) {

            console.error(
                "Error al comprobar la sesión:",
                error.message
            );

            return;

        }

        if (data.session) {

            await obtenerInvernaderoUsuario(data.session.user.id);

            document.body.classList.add("sesion-activa");

        } else {

            document.body.classList.remove("sesion-activa");

            invernaderoActualId = null;

        }

    } catch (error) {

        console.error("No se pudo comprobar la sesión:", error);

    }

}

comprobarSesion();


/* =========================================
   21. DETECTAR CAMBIOS EN LA SESIÓN
   ========================================= */

supabaseClient.auth.onAuthStateChange(function (evento, session) {

    if (!session) {

        document.body.classList.remove("sesion-activa");

        invernaderoActualId = null;

    }

});


/* =========================================
   22. CERRAR SESIÓN
   ========================================= */

if (botonCerrarSesion) {

    botonCerrarSesion.addEventListener("click", async function () {

        const { error } = await supabaseClient.auth.signOut();

        if (error) {

            alert("No se pudo cerrar la sesión: " + error.message);

            console.error(error);

            return;

        }

        location.reload();

    });

}


/* =========================================
   23. INICIALIZAR EL DASHBOARD
   ========================================= */

// Mostrar los valores iniciales de demostración.

actualizarSensores();

// Dibujar la gráfica vacía.

dibujarGrafica();

// Actualizar el menú.

actualizarMenuActivo();

console.log("AgroSmart: sistema cargado correctamente.");
