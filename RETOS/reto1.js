const nombre = "cuaderno argollado";
const precio = 8500
let stock = 12
const disponible = true

const cantidad= 3;
let subtotal = precio * cantidad
const IVA = Math.round(subtotal * 0.19)
let total = subtotal + IVA

stock-=cantidad
let porCajas = 5
let cajas = Math.floor(stock/porCajas)
let cuadernosSueltos = stock%porCajas

const esClienteFrecuente = true
let envioGratis 

if(total >= 50000 || esClienteFrecuente === true) {
    envioGratis = true
} else{
    return "no hay envio gratis"} 


console.log(`el ${nombre} cuesta ${precio} y hay ${stock} en stock`)

console.log(`typeof nombre: ${typeof(nombre)}
typeof precio: ${typeof(precio)}
typeof disponible: ${typeof(disponible)}
subtotal: ${subtotal}
IVA: $${IVA}
total: ${total}
stock despues de la venta: ${stock}
cajas completas: ${cajas}
cuadernos sueltos: ${cuadernosSueltos}
¿envio gratis?: ${envioGratis}
"5" + 3 -> 53
"5" * 3 -> 15
"8500" === 8500 -> false
`)
