
const Deptos = [
    { id: 0 },
    { nombres: "Cosquin", ocupado: true, costo: 47},
    { nombres: "Santa Maria", ocupado: false, costo: 37 },
    { nombres: "Bialet Mase", ocupado: true, costo: 52 },
    { nombres: "Molinari", ocupado: false, costo: 44 }
];
let dias = 0;
let nombre = prompt("Ingresa tu usuario por favor");
function calcularPrecio(dias,costo){
    return costo * dias;

}
for (let i = 1; i < Deptos.length; i++) {
    console.log(`Departamento ${Deptos[i].nombres}: ${Deptos[i].ocupado ? "ocupado" : "libre"}`);
}

let continuar = true;
while (continuar) {
    let deptoElegido;
    while (isNaN(deptoElegido) || deptoElegido < 1 || deptoElegido >= Deptos.length) {
        deptoElegido = Number(prompt("Ingrese el número de departamento (1 a 4):"));
    }

    const depto = Deptos[deptoElegido];

    if (depto.ocupado) {
        alert(`Hola ${nombre}, el departamento ${depto.nombres} está ocupado.`);
        continuar = prompt("¿Te gustaría ver otras opciones? (si/no)").toLowerCase() === "si";
    } else {
        alert(`Hola ${nombre}, el departamento ${depto.nombres} está libre.`);
        let reservar = prompt("¿Te gustaría reservarlo? (si/No)").toLowerCase();
        if (reservar === "si") {
            dias = Number(prompt("¿Por cuantos dias te gustaria quedarte?"))
            let montoFinal = calcularPrecio(dias, depto.costo)
            depto.ocupado = true; 
            alert(`El departamento ${depto.nombres} ahora está reservado por ${dias} y el coste seria $${montoFinal}.`);
            continuar = false
        }
    }
}


