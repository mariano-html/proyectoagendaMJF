let botonIdioma = document.getElementById("esExtra");
let idiomaActual = "es"
botonIdioma.addEventListener("click", () =>{
    let titulo = document.getElementById("titulo");
    let palabras = document.getElementById("comenzar");
    let saber = document.getElementById("saber");
    let consejos = document.getElementById("consejos");
    let identifica = document.getElementById("identifica");
    let investiga = document.getElementById("investiga");
    let crea = document.getElementById("crea");
    let establece = document.getElementById("establece");
    let contacte = document.getElementById("contacte");
    let OtrosConsejos = document.getElementById("OtrosConsejos");
    let miedo = document.getElementById("miedo");
    let persistente = document.getElementById("persistente");
    let asesoramiento = document.getElementById("asesoramiento");
    let aprendery = document.getElementById("aprendery");
    let encontrare = document.getElementById("encontrare");

    if(idiomaActual === "es"){
        titulo.innerHTML = "How can you start an entrepreneurship?";
        palabras.innerHTML = "To start a business, it's essential to have a viable idea, conduct market research to understand your target audience and competition, develop a solid business plan, and seek financing if necessary. It's crucial to formalize the business, create an attractive brand identity, and focus on the <b>quality of the product or service offered.</b>";
        saber.innerHTML = "What you need to know:";
        consejos.innerHTML = "Key steps to starting your own business:";
        identifica.innerHTML = "Identify your passion: Find something you’re passionate about that you can turn into a business.";
        investiga.innerHTML = "Conduct market research: Get to know your competition and identify the needs of your potential customers.";
        crea.innerHTML = "Create a business plan: Outline your business goals, strategies, target market, and financial projections.";
        establece.innerHTML = "Establish your business: Choose a business structure, register your business, and obtain any necessary licenses or permits.";
        contacte.innerHTML = "Contact professionals: Seek advice from accountants, lawyers, and business advisors to ensure you’re on the right track.";
        OtrosConsejos.innerHTML = "Other tips for success:";
        miedo.innerHTML = "Don't be afraid to take risks: Entrepreneurship involves uncertainty, but calculated risks can lead to great rewards.";
        persistente.innerHTML = "Be persistent: Success often requires time and effort, so stay committed to your goals.";
        asesoramiento.innerHTML = "Seek mentorship: Having the support of mentors, advisors, and other successful entrepreneurs can be very valuable.";
        aprendery.innerHTML = "Learn and adapt: The market is constantly changing, so it's important to be willing to learn and adapt to new trends.";
        encontrare.innerHTML = "Find balance: It's important to take care of your physical and mental health, and have time for your personal life, in addition to working on the business.";
        idiomaActual = "en"
    }
    else if(idiomaActual === "en"){
        titulo.innerText = "¿Cómo podes comenzar a emprender?";
        palabras.innerHTML = "Para comenzar un emprendimiento, es esencial tener una idea viable, realizar una investigación de mercado para entender el público objetivo y la competencia, desarrollar un plan de negocios sólido, y buscar financiamiento si es necesario. Es crucial formalizar el negocio, crear una identidad de marca atractiva y enfocarse en la <b>calidad del producto o servicio ofrecido.</b>";
        idiomaActual = "es"
        saber.innerHTML = "Qué necesitas saber:";
        consejos.innerHTML = "Pasos clave para comenzar tu propio negocio:";
        identifica.innerHTML = "Identifica tu pasión: Encuentra algo que te apasione y que puedas convertir en un negocio.";
        investiga.innerHTML = "Realiza una investigación de mercado: Conoce a tu competencia e identifica las necesidades de tus potenciales clientes.";
        crea.innerHTML = "Crea un plan de negocios: Define los objetivos de tu negocio, estrategias, mercado objetivo y proyecciones financieras.";
        establece.innerHTML = "Establece tu negocio: Elige una estructura empresarial, registra tu negocio y obtén las licencias o permisos necesarios.";
        contacte.innerHTML = "Contacta a profesionales: Busca el asesoramiento de contadores, abogados y asesores de negocios para asegurarte de que estás en el camino correcto.";
        OtrosConsejos.innerHTML = "Otros consejos para el éxito:";
        miedo.innerHTML = "No tengas miedo de tomar riesgos: El emprendimiento implica incertidumbre, pero los riesgos calculados pueden llevar a grandes recompensas.";
        persistente.innerHTML = "Sé persistente: El éxito a menudo requiere tiempo y esfuerzo, así que mantente comprometido con tus objetivos.";
        asesoramiento.innerHTML = "Busca mentoría: Contar con el apoyo de mentores, asesores y otros emprendedores exitosos puede ser muy valioso.";
        aprendery.innerHTML = "Aprende y adáptate: El mercado está en constante cambio, por lo que es importante estar dispuesto a aprender y adaptarse a las nuevas tendencias.";
        encontrare.innerHTML = "Encuentra el equilibrio: Es importante cuidar la salud física y mental, y tener tiempo para la vida personal, además de trabajar en el negocio.";
        idiomaActual = "es"
    }
})