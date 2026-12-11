// =========================================================================
// PROYECTO INTEGRADOR - MÓDULO 2: MOTOR DE DATOS Y DECISIONES DE TURNOS
// Emprendimiento: Veterinaria el nido
// =========================================================================

/*Regla 1 (Autorización de Reserva): "SI los cupos disponibles en el día son mayores a cero Y la agenda del negocio no está bloqueada, entonces la reserva se autoriza y se descuenta un cupo. SINO, la reserva se rechaza por falta de disponibilidad."
Regla 2 (Cálculo de Tarifas y Descuentos Comprobados): "SI el cliente es VIP O el código de cupón ingresado es igual a 'PROMO20', ENTONCES se aplica un 20% de descuento sobre el precio base. SINO, el precio se mantiene sin descuento."*/


// 1. DICCIONARIO DE DATOS Y CONFIGURACIÓN INICIAL
const NOMBRE_NEGOCIO = "Veterinaria el nido";
const IVA_PORCENTAJE = 0.21;

// Datos de la solicitud de reserva actual
let nombreCliente = "Michael Jackson";
let servicioSeleccionado = "Turno Largo";
let precioBaseServicio = 10000;
let cuposDisponiblesDia = 3;
let esClienteVIP = true;
let codigoCuponIngresado = "PROMO20";
let agendaAbierta = true;

console.log(`====================================================`);
console.log(`BIENVENIDO A ${NOMBRE_NEGOCIO.toUpperCase()}`);
console.log(`Procesando solicitud de reserva para: ${nombreCliente}`);
console.log(`====================================================
`);

// 2. REGLA DE NEGOCIO 1: EVALUACIÓN DE DISPONIBILIDAD DE AGENDA
let reservaAutorizada = false;

if (cuposDisponiblesDia > 0 && agendaAbierta === true) {
    reservaAutorizada = true;
    cuposDisponiblesDia--; // Reducimos un cupo por la reserva tomada
    console.log(`[ÉXITO] Reserva pre-autorizada. Cupos restantes para el día: ${cuposDisponiblesDia}`);
} else {
    console.log(`[RECHAZADO] No es posible reservar. Cupos agotados o agenda cerrada.`);
}

// 3. REGLA DE NEGOCIO 2: CÁLCULO DE DESCUENTOS Y TARIFA FINAL
if (reservaAutorizada === true) {
    let porcentajeDescuento = 0;

    // Evaluación con Operador Lógico OR (||)
    if (esClienteVIP === true || codigoCuponIngresado === "PROMO20") {
        porcentajeDescuento = 0.20;
        console.log(`[BENEFICIO] Se aplicó un 20% de descuento por categoría VIP o Cupón Válido.`);
    } else {
        console.log(`[TARIFA ESTÁNDAR] No se registran descuentos aplicables.`);
    }

    // Cálculos matemáticos
    const montoDescuento = precioBaseServicio * porcentajeDescuento;
    const precioConDescuento = precioBaseServicio - montoDescuento;
    const montoIVA = precioConDescuento * IVA_PORCENTAJE;
    const precioFinalTotal = precioConDescuento + montoIVA;

    // Muestra de resultados procesados con Template Literals
    console.log(`
----------------------------------------------------`);
    console.log(`RESUMEN DE FACTURACIÓN DE TURNO:`);
    console.log(`- Cliente: ${nombreCliente}`);
    console.log(`- Servicio: ${servicioSeleccionado}`);
    console.log(`- Precio Base: $${precioBaseServicio}`);
    console.log(`- Descuento Aplicado: -$${montoDescuento}`);
    console.log(`- IVA (21%): +$${montoIVA}`);
    console.log(`- TOTAL FINAL A PAGAR: $${precioFinalTotal}`);
    console.log(`----------------------------------------------------`);
} else {
    console.log(`
Proceso finalizado sin emisión de cobro.`);
}