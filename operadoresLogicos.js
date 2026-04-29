let edad = 28;
let tieneInvitacion = false;
if (edad >= 18 && tieneInvitacion == true){
    console.log("Puedes entrar");
} else {
    console.log("No puedes entrar");
} 



let esVIP = true;
if (tieneInvitacion == true || esVIP == true ){
    console.log("puedes entrar");
} 


let estaEnListaNegra = true; // -> Estas en la lista
if (!(estaEnListaNegra == true)){
    console.log("No estás bloqueado");
} else {
    console.log("Estás en lista negra")
}