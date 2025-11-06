let botonEnviar = document.getElementById("enviar");
const validacion = document.getElementById("validacion");
botonEnviar.addEventListener("click", (evento) =>{
    evento.preventDefault();
    let inputTexto = document.getElementById("texto").value;
    let inputEmail = document.getElementById("email").value;
    let inputTexto2 = document.getElementById("texto2").value;

    if(inputTexto === "" || inputEmail === "" || inputTexto2 === ""){
        validacion.innerText = "Por favor, completa todos los campos.";
        validacion.style.color = "red";
    }
    else if(!inputEmail.includes("@")){
        validacion.innerText = "Por favor, ingresa un email válido.";
        validacion.style.color = "red";
    }
    else{
        let destinatario = "manuelsadosky4@gmail.com";
        let asunto = encodeURIComponent("Contacto desde la web");
        let cuerpo = encodeURIComponent(
            `${inputTexto}\n${inputEmail}\n${inputTexto2}`
        );
        window.location.href = `mailto:${destinatario}?subject=${asunto}&body=${cuerpo}`;
    }
    inputEmail = "";
    inputTexto = "";
    inputTexto2 = "";   
});
