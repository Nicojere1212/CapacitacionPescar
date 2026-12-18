// Datos del negocio
const nombreNegocio = "Veterinaria el nido";
const precioConsulta = 5000;
const precioTurnoLargo = 10000;
const precioTurnoMuyLargo = 20000;

// Datos de la reserva simulada
let cliente = "Cliente de prueba";
let servicioElegido = "consulta";
let dineroIngresado = 6000;
let costoServicio = 0;

console.log(`Bienvenido a ${nombreNegocio}`);
console.log(`Cliente: ${cliente}`);

// Buscar el precio correspondiente al servicio elegido
if (servicioElegido === "consulta") {
    costoServicio = precioConsulta;
} else if (servicioElegido === "turno largo") {
    costoServicio = precioTurnoLargo;
} else if (servicioElegido === "turno muy largo") {
    costoServicio = precioTurnoMuyLargo;
} else {
    console.log("Error: el servicio seleccionado no existe.");
}

// Confirmar el pago y calcular el vuelto
if (costoServicio > 0) {
    if (dineroIngresado >= costoServicio) {
        const vuelto = dineroIngresado - costoServicio;
        console.log(`Reserva confirmada para ${cliente}.`);
        console.log(`Servicio: ${servicioElegido}`);
        console.log(`Vuelto: $${vuelto}`);
    } else {
        const dineroFaltante = costoServicio - dineroIngresado;
        alert(`Dinero insuficiente. Faltan $${dineroFaltante}.`);
    }
}
