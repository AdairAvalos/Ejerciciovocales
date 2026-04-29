let edad = 18;
let tieneInvitacion = true; 
let esVip = true; 
let enListaNegra = false; 


if (edad >= 18 && (tieneInvitacion || esVip) && !enListaNegra) {
    console.log("Puedes entrar al evento VIP.");
} else {
    console.log("No puedes entrar al evento VIP.");
}
