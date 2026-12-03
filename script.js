/* =====================================
   AGROSMART - DISEÑO TECNOLÓGICO OSCURO
===================================== */

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

html {
    scroll-behavior: smooth;
    scroll-padding-top: 30px;
}

body {
    font-family:Cambria, Cochin, Georgia, Times, 'Times New Roman', serif;
    background: #101a17;
    color: #e8f1eb;
    overflow-x: hidden;
}

/* =====================================
   ENCABEZADO Y MENÚ LATERAL
===================================== */

.encabezado {
    width: 245px;
    height: 100vh;
    box-sizing: border-box;
    overflow-y: auto;
    padding: 35px 22px;

    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    align-items: stretch;
    gap: 35px;

    background: #14221d;
    border-right: 1px solid #263b30;

    position: fixed;
    top: 0;
    left: 0;
    z-index: 100;
}

.logo {
    display: flex;
    align-items: center;
    gap: 12px;
}

.logo span {
    font-size: 32px;
}

.logo h1 {
    color: #8ee69a;
    font-size: 25px;
}

nav {
    display: flex;
    flex-direction: column;
    gap: 12px;
}

nav a {
    text-decoration: none;
    color: #a9bbb0;

    font-size: 14px;
    font-weight: bold;

    padding: 15px;
    border-radius: 10px;

    transition: 0.3s;
}

nav a:hover {
    background: #254332;
    color: #9af0a5;
}

/* =====================================
   CONTENIDO PRINCIPAL
===================================== */

main {
    margin-left: 245px;
    min-height: 100vh;
}

/* =====================================
   INICIO
===================================== */

.inicio {
    min-height: 500px;
    padding: 80px 8%;

    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 35px;

    background:
        radial-gradient(
            circle at 85% 40%,
            #244d36 0%,
            #182b22 35%,
            #101a17 75%
        );
}

.inicio-texto {
    max-width: 600px;
}

.pequeno {
    color: #8ee69a;
    font-size: 12px;
    font-weight: bold;
    letter-spacing: 2px;
    margin-bottom: 18px;
}

.inicio h2 {
    font-size: 54px;
    line-height: 1.15;
    margin-bottom: 22px;
}

.inicio h2 span {
    color: #8ee69a;
}

.descripcion {
    max-width: 500px;
    color: #b1c1b6;
    font-size: 16px;
    line-height: 1.8;
    margin-bottom: 30px;
}

.boton {
    display: inline-block;
    padding: 14px 26px;

    background: #69c77a;
    color: #102016;

    text-decoration: none;
    border-radius: 9px;

    font-weight: bold;
    transition: 0.3s;
}

.boton:hover {
    background: #91e99d;
    transform: translateY(-2px);
}

/* PLANTA DECORATIVA */


/* =====================================
   HOJA TECNOLÓGICA AGROSMART
===================================== */

.inicio-planta {
    width: 280px;
    height: 280px;
    flex-shrink: 0;

    border-radius: 50%;
    background: linear-gradient(145deg, #294f38, #183326);

    border: 1px solid #b89943;

    display: flex;
    justify-content: center;
    align-items: center;

    overflow: hidden;

    box-shadow: 0 0 50px rgba(105, 199, 122, 0.12);
}

.imagen-hoja {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: cover;
}

/* =====================================
   SECCIONES GENERALES
===================================== */

.seccion {
    padding: 75px 8%;
    background: #101a17;
}

.titulo {
    margin-bottom: 35px;
}

.titulo p {
    color: #82dc90;
    font-size: 12px;
    font-weight: bold;
    letter-spacing: 2px;
    margin-bottom: 10px;
}

.titulo h2 {
    color: #e8f1eb;
    font-size: 32px;
}

/* =====================================
   TARJETAS DE MONITOREO
===================================== */

.tarjetas-datos {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 18px;
}

.dato {
    min-width: 0;
    padding: 25px;

    background: #192923;
    border: 1px solid #2b4135;
    border-radius: 15px;

    box-shadow: 0 5px 20px rgba(0, 0, 0, 0.15);

    transition: 0.3s;
}

.dato:hover {
    transform: translateY(-5px);
    border-color: #68b879;
}

.dato-superior {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 25px;
}

.dato-icono {
    font-size: 29px;
}

.estado-ok,
.estado-alerta {
    padding: 6px 10px;
    border-radius: 20px;
    font-size: 11px;
}

.estado-ok {
    background: #214b31;
    color: #8ce99b;
}

.estado-alerta {
    background: #514323;
    color: #f3d47d;
}

.dato h3 {
    font-size: 14px;
    color: #b9c9bd;
    margin-bottom: 12px;
}

.dato strong {
    display: block;
    font-size: 30px;
    color: #8ee69a;
    margin-bottom: 8px;
}

.dato p {
    font-size: 12px;
    color: #82958a;
}

/* =====================================
   BARRAS DE PROGRESO
===================================== */

.barra-contenedor {
    display: block;
    width: 100%;
    height: 9px;

    margin-top: 20px;

    background: #293b31;
    border-radius: 20px;
    overflow: hidden;
}

.barra-progreso {
    display: block;
    width: 0%;
    height: 100%;

    background: linear-gradient(
        90deg,
        #49a963,
        #91ed9e
    );

    border-radius: 20px;
    transition: width 0.6s ease;
}

.barra-progreso.temperatura {
    background: linear-gradient(
        90deg,
        #d49b42,
        #f2d47a
    );
}

/* =====================================
   ESTADO DEL SISTEMA
===================================== */

.sistema {
    background: #14211b;
}

.sistema-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 18px;
}

.estado-sistema {
    min-width: 0;
    padding: 23px;

    background: #1b2c24;
    border: 1px solid #2c4135;
    border-radius: 13px;

    display: flex;
    align-items: center;
    gap: 13px;
}

.icono-sistema {
    font-size: 29px;
}

.estado-sistema h3 {
    font-size: 15px;
    margin-bottom: 5px;
}

.estado-sistema p {
    font-size: 11px;
    color: #91a397;
}

.conectado,
.apagado {
    margin-left: auto;
    font-size: 10px;
    white-space: nowrap;
}

.conectado {
    color: #82e397;
}

.apagado {
    color: #a3aaa5;
}

/* =====================================
   SISTEMA DE RIEGO
===================================== */

.riego-panel {
    padding: 35px;

    background: linear-gradient(135deg, #1b3025, #192923);

    border: 1px solid #35533d;
    border-radius: 16px;

    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 25px;
}

.riego-info {
    display: flex;
    align-items: center;
    gap: 20px;
}

.gota {
    width: 70px;
    height: 70px;
    flex-shrink: 0;

    border-radius: 15px;
    background: #254b36;

    display: flex;
    align-items: center;
    justify-content: center;

    font-size: 34px;
}

.riego-info h3 {
    color: #8ee69a;
    margin-bottom: 9px;
}

.riego-info p {
    max-width: 450px;
    color: #b0c1b5;
    font-size: 13px;
    line-height: 1.7;
}

.riego-estado {
    text-align: center;
}

.riego-estado p {
    color: #91a397;
    font-size: 12px;
}

.riego-estado strong {
    display: block;
    margin: 8px 0 15px;
    color: #d0ddd3;
}

.riego-estado button {
    padding: 13px 22px;

    border: none;
    border-radius: 9px;

    background: #69c77a;
    color: #102016;

    font-weight: bold;
    cursor: pointer;
    transition: 0.3s;
}

.riego-estado button:hover {
    background: #91e99d;
    transform: translateY(-2px);
}

/* =====================================
   PLANTAS
===================================== */

.plantas {
    background: #14211b;
}

.plantas-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
}

.planta-card {
    padding: 30px 22px;
    text-align: center;

    background: #1b2c24;
    border: 1px solid #2b4135;
    border-radius: 15px;

    transition: 0.3s;
}

.planta-card:hover {
    transform: translateY(-5px);
    border-color: #69c77a;
}

.planta-card span {
    font-size: 55px;
}

.planta-card h3 {
    color: #8ee69a;
    margin: 15px 0 10px;
}

.planta-card p {
    color: #aebeb3;
    font-size: 13px;
    line-height: 1.7;
}

/* =====================================
   PIE DE PÁGINA
===================================== */

footer {
    margin-left: 245px;
    padding: 40px 8%;

    text-align: center;

    background: #0b1310;
    border-top: 1px solid #263b30;

    color: white;
}

footer h2 {
    color: #8ee69a;
    margin-bottom: 10px;
}

footer p {
    color: #b4c2b8;
    margin-bottom: 10px;
}

footer small {
    color: #84948a;
}

/* =====================================
   TABLETS
===================================== */

@media (max-width: 1100px) {

    .encabezado {
        width: 200px;
    }

    main {
        margin-left: 200px;
    }

    footer {
        margin-left: 200px;
    }

    .tarjetas-datos {
        grid-template-columns: repeat(2, 1fr);
    }

    .sistema-grid {
        grid-template-columns: 1fr;
    }

    .inicio-planta {
        width: 220px;
        height: 220px;
        font-size: 105px;
    }
}

/* =====================================
   CELULARES
===================================== */

@media (max-width: 700px) {

    .encabezado {
        width: 100%;
        height: auto;

        padding: 15px 20px;

        position: relative;

        flex-direction: column;
        align-items: center;
        gap: 20px;

        border-right: none;
        border-bottom: 1px solid #2b4135;
    }

    nav {
        width: 100%;

        flex-direction: row;
        flex-wrap: wrap;

        justify-content: center;
        gap: 5px;
    }

    nav a {
        padding: 10px;
        font-size: 12px;
    }

    main {
        margin-left: 0;
    }

    footer {
        margin-left: 0;
    }

    .inicio {
        min-height: auto;
        padding: 65px 7%;

        flex-direction: column;
        text-align: center;
    }

    .inicio h2 {
        font-size: 40px;
    }

    .inicio-planta {
        width: 200px;
        height: 200px;
        font-size: 95px;
    }

    .seccion {
        padding: 55px 7%;
    }

    .titulo h2 {
        font-size: 27px;
    }

    .tarjetas-datos,
    .plantas-grid {
        grid-template-columns: 1fr;
    }

    .riego-panel {
        flex-direction: column;
        text-align: center;
    }

    .riego-info {
        flex-direction: column;
    }

    .estado-sistema {
        flex-wrap: wrap;
    }

    .conectado,
    .apagado {
        margin-left: 0;
    }
}

/* =====================================
   AGROSMART - ACABADOS PROFESIONALES
===================================== */

/* TARJETAS DE MONITOREO */

.dato {
    position: relative;
    overflow: hidden;
    min-height: 215px;

    background: linear-gradient(
        145deg,
        #1e3328,
        #17251f
    );

    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.18);
}

.dato::before {
    content: "";
    position: absolute;
    top: 0;
    left: 20px;
    right: 20px;
    height: 2px;

    background: linear-gradient(
        90deg,
        transparent,
        #69c77a,
        transparent
    );
}

.dato strong {
    letter-spacing: 0.5px;
}

/* ESTADO DEL SISTEMA */

.estado-sistema {
    min-height: 100px;
    background: linear-gradient(
        145deg,
        #20352a,
        #192923
    );

    box-shadow: 0 5px 18px rgba(0, 0, 0, 0.15);

    transition: 0.3s;
}

.estado-sistema:hover {
    transform: translateY(-4px);
    border-color: #69c77a;
}

.icono-sistema {
    width: 50px;
    height: 50px;
    flex-shrink: 0;

    display: flex;
    align-items: center;
    justify-content: center;

    background: #254b36;
    border-radius: 13px;
}

/* PANEL DE RIEGO */

.riego-panel {
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.18);
}

.gota {
    border: 1px solid #467c54;
    box-shadow: 0 0 20px rgba(105, 199, 122, 0.1);
}

.riego-estado button {
    box-shadow: 0 5px 15px rgba(105, 199, 122, 0.15);
}

/* TARJETAS DE PLANTAS */

.planta-card {
    position: relative;
    overflow: hidden;

    background: linear-gradient(
        145deg,
        #20352a,
        #182720
    );

    box-shadow: 0 8px 22px rgba(0, 0, 0, 0.15);
}

.planta-card span {
    display: inline-flex;
    align-items: center;
    justify-content: center;

    width: 85px;
    height: 85px;

    background: #254b36;
    border: 1px solid #467c54;
    border-radius: 22px;

    transition: 0.3s;
}

.planta-card:hover span {
    transform: translateY(-5px) scale(1.05);
    box-shadow: 0 5px 20px rgba(105, 199, 122, 0.15);
}

.planta-card h3 {
    font-size: 19px;
    margin-top: 20px;
}

.planta-card p {
    max-width: 260px;
    margin: auto;
}

/* ENCABEZADOS DE LAS SECCIONES */

.titulo h2 {
    letter-spacing: -0.5px;
}

.titulo p {
    letter-spacing: 2.5px;
}

/* EFECTOS DE LOS BOTONES */

.boton,
.riego-estado button {
    transition: all 0.3s ease;
}

.boton:hover,
.riego-estado button:hover {
    box-shadow: 0 6px 20px rgba(105, 199, 122, 0.2);
}

/* AJUSTES PARA PANTALLAS PEQUEÑAS */

@media (max-width: 700px) {

    .dato {
        min-height: 190px;
    }

    .estado-sistema {
        min-height: 90px;
    }

    .planta-card {
        padding: 28px 20px;
    }

}
/* =====================================
   LOGO DORADO AGROSMART
===================================== */

.logo-imagen {
    display: block;
    width: 195px;
    max-height: 100px;
    object-fit: contain;
}

.logo-footer {
    display: block;
    width: 145px;
    max-height: 90px;
    object-fit: contain;
    margin: 0 auto 18px;
}

/* =====================================
   VISTA DEL INVERNADERO AGROSMART
   NATURAL Y ELEGANTE
===================================== */

.vista-invernadero {
    background: #101a17;
}

.invernadero-panel {
    display: grid;
    grid-template-columns: 0.85fr 1.15fr;
    align-items: center;
    gap: 35px;

    padding: 35px;

    background: linear-gradient(
        135deg,
        #1b3025,
        #14221d
    );

    border: 1px solid #3b513c;
    border-radius: 18px;

    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.18);
}

/* INFORMACION */

.invernadero-texto {
    max-width: 450px;
}

.etiqueta-dorada {
    display: inline-block;

    padding: 8px 13px;

    border: 1px solid #8f7530;
    border-radius: 20px;

    color: #d4af37;
    font-size: 10px;
    font-weight: bold;
    letter-spacing: 2px;
}

.invernadero-texto h3 {
    margin: 22px 0 15px;

    color: #e8f1eb;
    font-size: 31px;
    line-height: 1.3;
}

.invernadero-texto > p {
    color: #aebeb3;
    font-size: 14px;
    line-height: 1.9;
}

/* CARACTERISTICAS */

.invernadero-caracteristicas {
    display: grid;
    gap: 15px;
    margin-top: 28px;
}

.invernadero-caracteristicas div {
    display: flex;
    align-items: center;
    gap: 13px;
}

.invernadero-caracteristicas span {
    width: 38px;
    height: 38px;

    display: flex;
    align-items: center;
    justify-content: center;

    background: #254332;
    border: 1px solid #476b4b;
    border-radius: 10px;

    font-size: 19px;
}

.invernadero-caracteristicas p {
    color: #d2dfd5;
    font-size: 13px;
}

/* ESCENA */

.invernadero-escena {
    min-height: 365px;

    position: relative;
    overflow: hidden;

    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;

    padding: 35px 20px 18px;

    background:
        radial-gradient(
            circle at 50% 45%,
            rgba(105, 199, 122, 0.17),
            transparent 65%
        ),
        linear-gradient(
            145deg,
            #1c3327,
            #101c16
        );

    border: 1px solid rgba(212, 175, 55, 0.3);
    border-radius: 16px;
}

/* ESTRUCTURA */

.invernadero-dibujo {
    width: 90%;
    max-width: 430px;
    position: relative;
    margin-top: 18px;
}

.invernadero-techo {
    width: 100%;
    height: 95px;

    position: relative;
    z-index: 2;

    background: #b89943;

    clip-path: polygon(
        50% 0,
        100% 100%,
        0 100%
    );
}

.invernadero-techo::after {
    content: "";

    position: absolute;
    inset: 7px 9px 0;

    background: linear-gradient(
        135deg,
        #294b35,
        #172d22
    );

    clip-path: polygon(
        50% 0,
        100% 100%,
        0 100%
    );
}

.invernadero-cuerpo {
    height: 155px;

    position: relative;

    display: flex;
    align-items: flex-end;
    justify-content: center;

    padding: 15px 10px 20px;

    background: rgba(105, 199, 122, 0.09);

    border-left: 2px solid #b89943;
    border-right: 2px solid #b89943;
    border-bottom: 3px solid #b89943;

    box-shadow: inset 0 0 25px rgba(105, 199, 122, 0.08);
}

/* COLUMNAS */

.marco-central {
    position: absolute;
    top: 0;
    bottom: 0;
    left: 50%;

    width: 2px;
    background: rgba(212, 175, 55, 0.6);
}

.invernadero-cuerpo::before,
.invernadero-cuerpo::after {
    content: "";

    position: absolute;
    top: 0;
    bottom: 0;

    width: 2px;

    background: rgba(212, 175, 55, 0.45);
}

.invernadero-cuerpo::before {
    left: 30%;
}

.invernadero-cuerpo::after {
    right: 30%;
}

/* CULTIVOS */

.surcos {
    width: 100%;

    display: flex;
    justify-content: space-around;
    align-items: flex-end;

    position: relative;
    z-index: 2;
}

.surcos span {
    font-size: 39px;
    filter: drop-shadow(0 4px 5px rgba(0,0,0,0.3));
}

/* SUELO */

.suelo-invernadero {
    position: absolute;

    bottom: 12px;
    left: 0;
    right: 0;

    height: 3px;

    background: #9c8345;
}

/* BASE */

.base-invernadero {
    height: 9px;

    background: linear-gradient(
        90deg,
        #8b7137,
        #d4af37,
        #8b7137
    );

    border-radius: 5px;
    box-shadow: 0 5px 20px rgba(212, 175, 55, 0.2);
}

/* INDICADORES */

.sensor-etiqueta {
    position: absolute;

    z-index: 3;

    padding: 9px 12px;

    background: rgba(20, 34, 29, 0.94);
    border: 1px solid #58774f;
    border-radius: 9px;

    color: #d8e6da;
    font-size: 11px;
}

.etiqueta-temperatura {
    top: 24px;
    left: 15px;
}

.etiqueta-humedad {
    top: 24px;
    right: 15px;
}

.estado-escena {
    display: flex;
    align-items: center;
    gap: 9px;

    margin-top: 24px;

    color: #b8c8bc;
    font-size: 11px;
}

.estado-escena span {
    width: 8px;
    height: 8px;

    background: #d4af37;
    border-radius: 50%;
}

/* ADAPTACION */

@media (max-width: 900px) {

    .invernadero-panel {
        grid-template-columns: 1fr;
    }

    .invernadero-texto {
        max-width: 100%;
    }

}

@media (max-width: 700px) {

    .invernadero-panel {
        padding: 22px;
    }

    .invernadero-texto h3 {
        font-size: 26px;
    }

    .invernadero-escena {
        min-height: 320px;
        padding: 35px 10px 15px;
    }

    .sensor-etiqueta {
        font-size: 9px;
        padding: 7px;
    }

    .surcos span {
        font-size: 28px;
    }

}

/* =====================================
   ALERTAS AGROSMART
===================================== */

.alertas {
    background: #101a17;
}

/* RESUMEN GENERAL */

.alerta-resumen {
    display: flex;
    align-items: center;
    gap: 18px;

    padding: 24px;
    margin-bottom: 25px;

    border: 1px solid #456344;
    border-radius: 15px;

    background: linear-gradient(
        120deg,
        #1b3025,
        #192923
    );

    transition: 0.3s;
}

.alerta-normal {
    border-left: 4px solid #69c77a;
}

.alerta-advertencia {
    border-left: 4px solid #d4af37;
}

.alerta-resumen-icono {
    width: 52px;
    height: 52px;
    flex-shrink: 0;

    display: flex;
    justify-content: center;
    align-items: center;

    background: #254b36;
    border-radius: 14px;

    color: #91ed9e;
    font-size: 27px;
}

.alerta-advertencia .alerta-resumen-icono {
    background: #514323;
    color: #f2d47a;
}

.alerta-resumen-texto {
    flex: 1;
}

.alerta-resumen-texto h3 {
    color: #8ee69a;
    font-size: 17px;
    margin-bottom: 7px;
}

.alerta-advertencia .alerta-resumen-texto h3 {
    color: #f2d47a;
}

.alerta-resumen-texto p {
    color: #aebeb3;
    font-size: 13px;
    line-height: 1.6;
}

.alerta-etiqueta {
    padding: 8px 13px;
    border-radius: 20px;

    background: #214b31;
    color: #8ce99b;

    font-size: 11px;
    font-weight: bold;
}

.alerta-advertencia .alerta-etiqueta {
    background: #514323;
    color: #f2d47a;
}

/* TARJETAS */

.alertas-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 18px;
}

.alerta-item {
    padding: 23px;

    min-height: 175px;

    background: #192923;
    border: 1px solid #2b4135;
    border-radius: 14px;

    transition: 0.3s;
}

.alerta-item:hover {
    transform: translateY(-4px);
    border-color: #b89943;
}

.alerta-item-superior {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;

    margin-bottom: 20px;
}

.alerta-item-superior > span:first-child {
    font-size: 26px;
}

.alerta-item h3 {
    font-size: 14px;
    color: #8ee69a;
    margin-bottom: 10px;
}

.alerta-item p {
    color: #aebeb3;
    font-size: 12px;
    line-height: 1.7;
}

/* ADAPTACION */

@media (max-width: 1100px) {
    .alertas-grid {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media (max-width: 700px) {
    .alertas-grid {
        grid-template-columns: 1fr;
    }

    .alerta-resumen {
        flex-wrap: wrap;
    }

    .alerta-etiqueta {
        margin-left: 70px;
    }
}

/* =====================================
   HISTORIAL DE MONITOREO
===================================== */

.historial {
    background: #101a17;
}

.historial-panel {
    padding: 28px;

    background: linear-gradient(
        145deg,
        #1e3227,
        #192923
    );

    border: 1px solid #3b513c;
    border-radius: 16px;

    box-shadow: 0 8px 25px rgba(0,0,0,0.15);
}

.historial-superior {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 15px;
    margin-bottom: 25px;
}

.historial-superior h3 {
    color: #8ee69a;
    font-size: 18px;
    margin-bottom: 7px;
}

.historial-superior p {
    color: #aebeb3;
    font-size: 12px;
}

.historial-etiqueta {
    padding: 9px 13px;

    background: #254332;
    border: 1px solid #496c4d;
    border-radius: 20px;

    color: #d4af37;
    font-size: 11px;
}

.historial-grafica {
    width: 100%;
    overflow: hidden;
    background: rgba(16, 26, 23, 0.35);
    border-radius: 12px;
    padding: 10px;
}

.historial-grafica canvas {
    display: block;
    width: 100%;
    height: auto;
}

.historial-pie {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 20px;
}

.historial-pie span {
    display: flex;
    align-items: center;
    gap: 9px;

    color: #b9c9bd;
    font-size: 12px;
}

.historial-pie i {
    width: 10px;
    height: 10px;
    display: inline-block;

    background: #8ee69a;
    border-radius: 50%;
}

.historial-pie small {
    color: #d4af37;
    font-size: 11px;
}

@media (max-width: 700px) {

    .historial-panel {
        padding: 17px;
    }

    .historial-superior {
        flex-wrap: wrap;
    }

}

/* =====================================
   INFORMACION DE CULTIVOS
===================================== */

.planta-detalles {
    margin-top: 22px;
    text-align: left;
}

.planta-detalles summary {
    padding: 11px 14px;

    background: #254332;
    border: 1px solid #496c4d;
    border-radius: 9px;

    color: #d4af37;
    font-size: 12px;
    font-weight: bold;

    cursor: pointer;
    list-style: none;
    transition: 0.3s;
}

.planta-detalles summary::-webkit-details-marker {
    display: none;
}

.planta-detalles summary::after {
    content: "+";
    float: right;
    font-size: 17px;
}

.planta-detalles[open] summary::after {
    content: "−";
}

.planta-detalles summary:hover {
    background: #31533b;
}

.informacion-cultivo {
    padding: 18px 8px 5px;
}

.informacion-cultivo h4 {
    color: #d4af37;
    font-size: 13px;
    margin: 12px 0;
}

.informacion-cultivo p {
    color: #b9c9bd;
    font-size: 12px;
    line-height: 1.7;
    margin-bottom: 9px;
}

/* =====================================
   RESUMEN DEL HISTORIAL AGROSMART
===================================== */

.resumen-historial {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 18px;
    margin: 25px 0;
}

.dato-historial {
    background: #192923;
    border: 1px solid rgba(212, 175, 55, 0.25);
    border-radius: 15px;
    padding: 22px;
    transition: transform 0.3s ease, border-color 0.3s ease;
}

.dato-historial:hover {
    transform: translateY(-4px);
    border-color: #d4af37;
}

.dato-historial span {
    color: #aebeb3;
    font-size: 13px;
}

.dato-historial h3 {
    color: #8ee69a;
    font-size: 28px;
    margin: 12px 0 6px;
}

.dato-historial small {
    color: #b89943;
    font-size: 11px;
}

@media (max-width: 700px) {
    .resumen-historial {
        grid-template-columns: 1fr;
    }
}
/* =====================================
   RECOMENDACIONES INTELIGENTES
===================================== */

.recomendacion-principal {
    display: flex;
    align-items: center;
    gap: 25px;
    padding: 30px;
    margin: 25px 0;
    background: linear-gradient(135deg, #192923, #223a2e);
    border: 1px solid rgba(212, 175, 55, 0.35);
    border-radius: 18px;
}

.icono-recomendacion {
    min-width: 75px;
    height: 75px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(142, 230, 154, 0.12);
    border-radius: 18px;
    font-size: 38px;
}

.contenido-recomendacion {
    flex: 1;
}

.etiqueta-recomendacion {
    color: #d4af37;
    font-size: 11px;
    letter-spacing: 2px;
    font-weight: bold;
}

.contenido-recomendacion h3 {
    color: #8ee69a;
    font-size: 23px;
    margin: 12px 0;
}

.contenido-recomendacion p {
    color: #c5d4c9;
    line-height: 1.7;
}

.consejos-cultivos {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
    margin-top: 25px;
}

.consejo-cultivo {
    background: #192923;
    border: 1px solid rgba(212, 175, 55, 0.2);
    border-radius: 15px;
    padding: 23px;
    transition: 0.3s ease;
}

.consejo-cultivo:hover {
    transform: translateY(-5px);
    border-color: #d4af37;
}

.consejo-cultivo h3 {
    color: #8ee69a;
    margin-bottom: 13px;
    font-size: 18px;
}

.consejo-cultivo p {
    color: #b8c8bd;
    font-size: 14px;
    line-height: 1.7;
}

@media (max-width: 700px) {
    .consejos-cultivos {
        grid-template-columns: 1fr;
    }

    .recomendacion-principal {
        flex-direction: column;
        align-items: flex-start;
    }
}
/* =====================================
   MENÚ LATERAL - SECCIÓN ACTIVA
===================================== */

nav a {
    position: relative;
    border: 1px solid transparent;
}

/* Sección seleccionada */

nav a.activo {
    background: linear-gradient(
        100deg,
        #294333,
        #1d3025
    );

    color: #d4af37;
    border: 1px solid rgba(212, 175, 55, 0.35);

    box-shadow: inset 3px 0 0 #d4af37;
}

/* Efecto al pasar el cursor */

nav a:hover {
    background: #254332;
    color: #d4af37;
    border-color: rgba(212, 175, 55, 0.25);
}

/* Transición suave */

nav a {
    transition: all 0.3s ease;
}
/* ICONOS DORADOS DEL MENU */

nav a {
    display: flex;
    align-items: center;
    gap: 13px;
}

.icono-menu {
    width: 23px;
    display: inline-flex;
    align-items: center;
    justify-content: center;

    color: #d4af37;
    font-size: 20px;

    transition: 0.3s;
}

nav a:hover .icono-menu,
nav a.activo .icono-menu {
    color: #f3d47a;
    transform: scale(1.12);
}
/* =================================
   PANEL GENERAL AGROSMART
================================= */

.panel-resumen {
    width: 100%;
    margin-top: 35px;
    padding: 30px;
    background: linear-gradient(135deg, #1b3027, #14251e);
    border: 1px solid rgba(212, 175, 55, 0.35);
    border-radius: 20px;
    color: #dce9df;
}

.resumen-encabezado {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 15px;
    margin-bottom: 25px;
}

.resumen-encabezado h3 {
    color: #e5c66a;
    font-size: 24px;
    margin: 10px 0;
}

.resumen-encabezado p {
    color: #b7c9bd;
}

.estado-general {
    color: #8cdb9c;
    background: #243d2e;
    padding: 10px 16px;
    border-radius: 20px;
    font-size: 13px;
}

.resumen-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 18px;
}

.resumen-item {
    background: #20372c;
    border: 1px solid rgba(212, 175, 55, 0.18);
    border-radius: 14px;
    padding: 22px;
}

.resumen-icono {
    font-size: 25px;
}

.resumen-item p {
    color: #b7c9bd;
    margin: 12px 0;
    font-size: 14px;
}

.resumen-item strong {
    color: #e5c66a;
    font-size: 27px;
}

.resumen-pie {
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 25px;
    padding-top: 18px;
    border-top: 1px solid rgba(212, 175, 55, 0.2);
    color: #b7c9bd;
}

.resumen-pie a {
    color: #e5c66a;
    text-decoration: none;
}

@media (max-width: 800px) {
    .resumen-grid {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media (max-width: 480px) {
    .resumen-grid {
        grid-template-columns: 1fr;
    }
}
/* ESTADO DEL RESUMEN INICIAL */

.estado-general {
    font-size: 13px;
    font-weight: bold;
    padding: 9px 14px;
    border-radius: 20px;
}

.estado-general.normal {
    color: #8ee69a;
    background: rgba(142, 230, 154, 0.12);
    border: 1px solid rgba(142, 230, 154, 0.3);
}

.estado-general.con-alerta {
    color: #e6c66c;
    background: rgba(212, 175, 55, 0.12);
    border: 1px solid rgba(212, 175, 55, 0.3);
}
/* =====================================
   TARJETAS DE MONITOREO - AGROSMART
===================================== */

.tarjetas-datos {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 22px;
}

.dato {
    background: linear-gradient(145deg, #1b3025, #14251c);
    border: 1px solid rgba(212, 175, 55, 0.18);
    border-radius: 18px;
    padding: 25px;
    transition: transform 0.3s ease, border-color 0.3s ease;
}

.dato:hover {
    transform: translateY(-5px);
    border-color: rgba(212, 175, 55, 0.55);
}

.dato-superior {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 20px;
}

.dato-icono {
    font-size: 27px;
}

.dato h3 {
    color: #e8f1eb;
    font-size: 17px;
    margin-bottom: 12px;
}

.dato strong {
    display: block;
    color: #d4af37;
    font-size: 30px;
    margin-bottom: 8px;
}

.dato > p {
    color: #aebeb3;
    font-size: 13px;
    line-height: 1.5;
    min-height: 38px;
}

.dato .estado-ok,
.dato .estado-alerta {
    font-size: 12px;
    padding: 7px 12px;
    border-radius: 20px;
}

.dato .estado-ok {
    color: #8ee69a;
    background: rgba(142, 230, 154, 0.12);
}

.dato .estado-alerta {
    color: #e6c66c;
    background: rgba(212, 175, 55, 0.13);
}

.barra-contenedor {
    height: 8px;
    background: #304438;
    border-radius: 10px;
    overflow: hidden;
    margin-top: 18px;
}

.barra-progreso {
    height: 100%;
    background: linear-gradient(90deg, #548b60, #d4af37);
    border-radius: 10px;
    transition: width 0.5s ease;
}

@media (max-width: 650px) {
    .tarjetas-datos {
        grid-template-columns: 1fr;
    }
}
/* =====================================
   ALERTAS AGROSMART
===================================== */

.alertas {
    padding-bottom: 40px;
}

.alerta-resumen {
    display: flex;
    align-items: center;
    gap: 20px;
    padding: 24px;
    margin-bottom: 25px;
    border-radius: 18px;
    background: linear-gradient(120deg, #20392b, #17291f);
    border: 1px solid rgba(212, 175, 55, 0.3);
}

.alerta-resumen-icono {
    width: 52px;
    height: 52px;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    background: rgba(142, 230, 154, 0.13);
    color: #8ee69a;
    font-size: 25px;
}

.alerta-resumen-texto {
    flex: 1;
}

.alerta-resumen-texto h3 {
    color: #e8f1eb;
    margin-bottom: 7px;
}

.alerta-resumen-texto p {
    color: #b6c7bb;
    font-size: 14px;
    line-height: 1.5;
}

.alerta-etiqueta {
    color: #8ee69a;
    background: rgba(142, 230, 154, 0.12);
    padding: 9px 15px;
    border-radius: 20px;
    font-size: 12px;
    font-weight: bold;
}

.alerta-advertencia {
    border-color: rgba(212, 175, 55, 0.55);
}

.alerta-advertencia .alerta-resumen-icono {
    color: #e6c66c;
    background: rgba(212, 175, 55, 0.15);
}

.alerta-advertencia .alerta-etiqueta {
    color: #e6c66c;
    background: rgba(212, 175, 55, 0.15);
}

.alertas-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 20px;
}

.alerta-item {
    padding: 23px;
    border-radius: 16px;
    background: linear-gradient(145deg, #1b3025, #14251c);
    border: 1px solid rgba(212, 175, 55, 0.17);
    transition: .3s ease;
}

.alerta-item:hover {
    transform: translateY(-4px);
    border-color: rgba(212, 175, 55, 0.5);
}

.alerta-item-superior {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 18px;
    font-size: 23px;
}

.alerta-item h3 {
    color: #e8f1eb;
    font-size: 17px;
    margin-bottom: 10px;
}

.alerta-item p {
    color: #aebeb3;
    font-size: 13px;
    line-height: 1.6;
    min-height: 42px;
}

@media (max-width: 650px) {
    .alertas-grid {
        grid-template-columns: 1fr;
    }

    .alerta-resumen {
        flex-wrap: wrap;
    }
}

/* =====================================
   AGROSMART - PANTALLA DE ACCESO
===================================== */

.pantalla-acceso {
    min-height: 100vh;
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 30px 20px;

    background:
        radial-gradient(circle at top, #254332 0%, transparent 45%),
        #101a17;
}

.acceso-contenedor {
    width: 100%;
    max-width: 430px;
    padding: 40px 35px;

    background: linear-gradient(145deg, #1b3025, #14221d);
    border: 1px solid rgba(212, 175, 55, 0.35);
    border-radius: 20px;

    text-align: center;
    box-shadow: 0 15px 45px rgba(0, 0, 0, 0.35);
}

.acceso-logo {
    width: 115px;
    height: 115px;
    object-fit: contain;
    margin-bottom: 15px;
}

.acceso-contenedor h1 {
    color: #d4af37;
    font-size: 27px;
    margin-bottom: 10px;
}

.acceso-contenedor > p {
    color: #aebeb3;
    font-size: 14px;
    margin-bottom: 30px;
}

.acceso-contenedor h2 {
    color: #e8f1eb;
    font-size: 21px;
    margin-bottom: 22px;
}

.acceso-contenedor form {
    display: flex;
    flex-direction: column;
    text-align: left;
    gap: 10px;
}

.acceso-contenedor label {
    color: #c4d3c8;
    font-size: 14px;
    margin-top: 8px;
}

.acceso-contenedor input {
    width: 100%;
    padding: 13px 14px;

    background: #101a17;
    border: 1px solid #385443;
    border-radius: 9px;

    color: #e8f1eb;
    font-size: 14px;
    outline: none;
}

.acceso-contenedor input:focus {
    border-color: #d4af37;
}

.acceso-contenedor form button {
    margin-top: 15px;
    padding: 14px;

    background: linear-gradient(135deg, #d4af37, #b89527);
    border: none;
    border-radius: 9px;

    color: #172019;
    font-weight: bold;
    font-size: 15px;
    cursor: pointer;
    transition: 0.3s;
}

.acceso-contenedor form button:hover {
    transform: translateY(-2px);
    filter: brightness(1.1);
}

.acceso-contenedor #formulario-login > p,
.acceso-contenedor #formulario-registro > p {
    color: #aebeb3;
    font-size: 13px;
    margin-top: 23px;
}

.acceso-contenedor #mostrar-registro,
.acceso-contenedor #mostrar-login {
    background: none;
    border: none;
    color: #d4af37;
    font-weight: bold;
    cursor: pointer;
    font-size: 13px;
}

@media (max-width: 480px) {
    .acceso-contenedor {
        padding: 30px 22px;
    }

    .acceso-contenedor h1 {
        font-size: 23px;
    }
}
/* =====================================
   CONTROL DE VISIBILIDAD
===================================== */

/* Ocultar el dashboard cuando no hay sesión */
body:not(.sesion-activa) > .encabezado,
body:not(.sesion-activa) > main,
body:not(.sesion-activa) > footer {
    display: none;
}

/* Ocultar el acceso cuando hay sesión */
body.sesion-activa #pantalla-acceso {
    display: none;
}

/* BOTÓN CERRAR SESIÓN */

.boton-cerrar-sesion {
    display: block;
    width: calc(100% - 30px);
    margin: 25px 15px;
    padding: 12px;

    background: transparent;
    border: 1px solid #d4af37;
    border-radius: 8px;

    color: #d4af37;
    font-size: 14px;
    font-weight: bold;
    cursor: pointer;
    transition: 0.3s;
}

.boton-cerrar-sesion:hover {
    background: #d4af37;
    color: #14221d;
}
.boton-cerrar-sesion {
    display: block;
    width: 100%;
    margin-top: 15px;
    padding: 12px 8px;
    background: transparent;
    border: 1px solid #d4af37;
    border-radius: 8px;
    color: #d4af37;
    font-weight: bold;
    cursor: pointer;
    font-family: inherit;
}

.boton-cerrar-sesion:hover {
    background: #d4af37;
    color: #14221d;
}

/* =====================================
   ANIMACIÓN DEL LOGO AGROSMART
===================================== */

.pantalla-animacion {
    position: fixed;
    inset: 0;
    z-index: 9999;
    background: #101a17;

    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 20px;
}

.pantalla-animacion[hidden] {
    display: none;
}

.logo-animado {
    width: 230px;
    max-width: 75%;
    opacity: 0;
    clip-path: inset(0 100% 0 0);

    animation: dibujar-logo 3s ease forwards;
}

.pantalla-animacion p {
    color: #d6b45c;
    font-size: 16px;
    letter-spacing: 2px;
    opacity: 0;

    animation: aparecer-texto 1s ease forwards;
    animation-delay: 2.5s;
}

@keyframes dibujar-logo {
    0% {
        opacity: 0;
        clip-path: inset(0 100% 0 0);
    }

    20% {
        opacity: 1;
    }

    100% {
        opacity: 1;
        clip-path: inset(0 0 0 0);
    }
}

@keyframes aparecer-texto {
    from {
        opacity: 0;
        transform: translateY(12px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

/* =====================================
   ANIMACIÓN COMBINADA AGROSMART
===================================== */

#intro-agrosmart {
    position: fixed;
    inset: 0;
    z-index: 99999;

    display: flex;
    justify-content: center;
    align-items: center;

    background: #080B09;
    overflow: hidden;
}

#intro-agrosmart.oculto {
    display: none;
}

.logo-animado {
    position: relative;

    width: min(85vw, 922px);
    aspect-ratio: 922 / 460;
}

/* SÍMBOLO */

#logo-simbolo {
    position: absolute;
    top: 0;
    left: 0;

    width: 100%;
    height: auto;

    opacity: 0;
    clip-path: inset(0 0 100% 0);
}

/* NOMBRE */

#logo-nombre {
    position: absolute;
    top: 40.22%;
    left: 0;

    width: 100%;
    height: auto;

    opacity: 0;
    clip-path: inset(100% 0 0 0);
}

/* ANIMACIÓN DEL SÍMBOLO */

#intro-agrosmart.reproducir #logo-simbolo {
    animation: dibujarSimbolo 1.3s ease-out forwards;
}

@keyframes dibujarSimbolo {
    0% {
        opacity: 0;
        clip-path: inset(0 0 100% 0);
    }

    20% {
        opacity: 1;
    }

    100% {
        opacity: 1;
        clip-path: inset(0 0 0 0);
    }
}

/* ANIMACIÓN DEL NOMBRE */

#intro-agrosmart.reproducir #logo-nombre {
    animation: escribirNombre 1.5s ease-out 1s forwards;
}

@keyframes escribirNombre {
    0% {
        opacity: 0;
        clip-path: inset(100% 0 0 0);
    }

    20% {
        opacity: 1;
    }

    100% {
        opacity: 1;
        clip-path: inset(0 0 0 0);
    }
}

/* DESTELLO FINAL */

.brillo-dorado {
    position: absolute;
    inset: 0;

    pointer-events: none;

    background: linear-gradient(
        110deg,
        transparent 35%,
        rgba(255, 239, 174, 0.65) 50%,
        transparent 65%
    );

    transform: translateX(-120%);
    opacity: 0;
}

#intro-agrosmart.reproducir .brillo-dorado {
    animation: destelloFinal 1s ease-in-out 2.8s forwards;
}

@keyframes destelloFinal {
    0% {
        opacity: 0;
        transform: translateX(-120%);
    }

    25% {
        opacity: 1;
    }

    100% {
        opacity: 0;
        transform: translateX(120%);
    }
}

/* =====================================
   CORRECCIÓN ANIMACIÓN AGROSMART
===================================== */

#intro-agrosmart {
    position: fixed;
    inset: 0;
    z-index: 9999;
    display: flex;
    justify-content: center;
    align-items: center;
    background: #101a17;
}

#intro-agrosmart.oculto {
    display: none;
}

/* CONTENEDOR DEL LOGO */



/* CONTENEDOR DEL LOGO ANIMADO */

#intro-agrosmart .logo-animado {
    position: relative;
    width: min(90vw, 922px);
    max-width: 90vw;
    aspect-ratio: 922 / 460;

    opacity: 1;
    clip-path: none;
    animation: none;
}

/* SVG DEL LOGO */

#logo-agrosmart-svg {
    display: block;
    position: relative;
    width: 100%;
    height: 100%;
    opacity: 1;
    clip-path: none;
    border: none;
}


/* IMÁGENES */

#intro-agrosmart .logo-animado img {
    position: absolute;
    top: 0;
    left: 0;

    width: 100%;
    height: 100%;

    object-fit: contain;
}

/* SÍMBOLO */

#logo-simbolo {
    opacity: 0;
    clip-path: inset(0 0 100% 0);
}

#intro-agrosmart.reproducir #logo-simbolo {
    animation: simboloAgro 1.4s ease-out forwards;
}

@keyframes simboloAgro {
    0% {
        opacity: 0;
        clip-path: inset(0 0 100% 0);
    }

    20% {
        opacity: 1;
    }

    100% {
        opacity: 1;
        clip-path: inset(0 0 53% 0);
    }
}

/* NOMBRE */

#logo-nombre {
    opacity: 0;
    clip-path: inset(100% 0 0 0);
}

#intro-agrosmart.reproducir #logo-nombre {
    animation: nombreAgro 1.6s ease-out 1.2s forwards;
}

@keyframes nombreAgro {
    0% {
        opacity: 0;
        clip-path: inset(100% 0 0 0);
    }

    20% {
        opacity: 1;
    }

    100% {
        opacity: 1;
        clip-path: inset(45% 0 0 0);
    }
}

/* DESTELLO */

#intro-agrosmart .brillo-dorado {
    position: absolute;
    inset: 0;

    pointer-events: none;

    background: linear-gradient(
        110deg,
        transparent 35%,
        rgba(255, 239, 174, 0.8) 50%,
        transparent 65%
    );

    opacity: 0;
    transform: translateX(-120%);
}

#intro-agrosmart.reproducir .brillo-dorado {
    animation: brilloAgro 1s ease-in-out 2.9s forwards;
}

@keyframes brilloAgro {
    0% {
        opacity: 0;
        transform: translateX(-120%);
    }

    25% {
        opacity: 1;
    }

    100% {
        opacity: 0;
        transform: translateX(120%);
    }
}

/* =====================================
   MOSTRAR Y OCULTAR CONTRASEÑAS
===================================== */

.campo-password {
    position: relative;
    width: 100%;
}

.campo-password input {
    padding-right: 48px;
}

.boton-ver-password {
    position: absolute;
    right: 12px;
    top: 50%;
    transform: translateY(-50%);

    background: transparent;
    border: none;

    color: #d4af37;
    font-size: 21px;

    cursor: pointer;
    padding: 5px;
    transition: 0.2s;
}

.boton-ver-password:hover {
    color: #f1d77c;
    transform: translateY(-50%) scale(1.1);
}

.boton-ver-password:focus-visible {
    outline: 2px solid #d4af37;
    border-radius: 5px;
}
