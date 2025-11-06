let botonIdioma = document.getElementById('esIndex');
idiomaActual = 'es';
botonIdioma.addEventListener("click", () => {
    let titulo = document.getElementById("titulo");
    let intro = document.getElementById("intro");
    let pregunta = document.getElementById("pregunta");
    let respuesta = document.getElementById("respuesta");
    let emprendimiento = document.getElementById("emprendimiento");

    if (idiomaActual === 'es') {
        titulo.innerText = "Welcome to this website!";
        intro.innerText = "We are very excited to present our proposal to expand the world of entrepreneurship. Will you join us?";
         pregunta.innerText = "Why did we create this website?";
        respuesta.innerText = "This website was created by the teachers of Web Design, Programming, Systems Analysis and Working Methods respectively. The idea is to showcase and promote the websites we have in our locality and give them more visibility. Nowadays, entrepreneurship is much more common than before, and its visibility as well. It is a very accurate alternative to be able to collaborate with entrepreneurs and lend a hand with their businesses, both to help them in their organization and in advertising their stores.";
        emprendimiento.innerText = "Entrepreneurships!";
        idiomaActual = 'en';
    }
    else if (idiomaActual === 'en') {
        titulo.innerText = "¡Bienvenidos a este sitio web!";
        intro.innerText = "Estamos muy emocionados por presentarles nuestra propuesta para poder expandir el mundo de los emprendimientos. ¿Nos acompañan?";
        pregunta.innerText = "¿Por qué elaboramos este sitio web?"
        respuesta.innerText = "Este sitio web fue pensado por las profesoras de Diseño Web, Programación, Análisis y Modelado de Sistemas y Metodologías de Trabajo, Análisis y Modelado de Sistemas y Metodologías de Trabajo correpondientemente. La idea es poder mostrar y dar a conocer los sitios web con los que contamos en nuestra localidad y poder darle más visualización a los mismos. Hoy en día emprender es mucho más común que antes, y su visualización también. Es una alternativa muy acertada poder colaborar con los emprendedores y darle una mano con sus comercios, tanto para ayudarlos en su organización como en su publicidad de sus tiendas.";
        emprendimiento.innerText = "¡Emprendimientos!"
        idiomaActual = "es"
    }
})