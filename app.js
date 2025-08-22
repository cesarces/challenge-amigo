// array par almacenar el nombre de los amigos
let amigos = [];

//función para agregar amigos
function agregarAmigo () {
    let capturaNombre = document.getElementById("amigo");
    let nombre = capturaNombre.value;
    console.log(nombre);

    //alerta si sale un espacio vacío

    if(nombre===""){
        alert("Debes escribir un nombre");
        return
    }

    //agregar amigos
    amigos.push(nombre);
    console.log(amigos);

    //limpiar caja
    capturaNombre.value = "";
    mostrarAmigos();
}
//aqui deberia ir al funcion mostrar amigos que definiremos ahora

function mostrarAmigos() {
    let lista = document.getElementById("listaAmigos");
  

    //limpiamos lista
    lista.innerHTML = "";

for(let i = 0; i < amigos.length; i++) {
    let li = document.createElement("li");
    li.textContent =amigos[i];
    lista.appendChild(li);
}
}
//función para sortear amigo
function sortearAmigo(){
    let resultado =document.getElementById("resultado");
    if(amigos.length === 0){
        alert("no hay amigos");
        return
    }
// generar indice aleatorio
  let indiceAleatorio = Math.floor(Math.random() * amigos.length);
  // sorteo
    let amigoSorteado = amigos[indiceAleatorio];
    //mostrar resultado
    resultado.innerHTML = `Tú amigo secreto es ${amigoSorteado}`;
}