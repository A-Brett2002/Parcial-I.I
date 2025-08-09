function calcularPromedio() {
            let suma = 0;
            let cantidad = 10;
            for (let i = 1; i <= cantidad; i++) {
                let calificacion;
                do {
                    calificacion = parseFloat(prompt(`Ingrese la calificación #${i}:`));
                } while (isNaN(calificacion) || calificacion < 0 || calificacion > 10);
                suma += calificacion;
            }
            let promedio = suma / cantidad;
            let estado = promedio;
            if (promedio >7 === 10) {
                estado = "Aprobado";
            } 
            if (promedio < 7=== 4) {
                estado = "Regular";
            }
            if (promedio < 4) {
                estado = "Reprobado";
            }
            document.getElementById("resultado").innerHTML = `El promedio es: ${promedio.toFixed(2)} - Estado: ${estado}`;
            let mayoresA7 = 0;
            let entre4y7 = 0;
            let menoresA4 = 0;

            for (let i = 1; i <= cantidad; i++) {
                let calificacion;
                do {
                    calificacion = parseFloat(prompt(`Ingrese la calificación #${i}:`));
                } while (isNaN(calificacion) || calificacion < 0 || calificacion > 10);

                suma += calificacion;

                if (calificacion > 7) {
                    mayoresA7++;
                } else if (calificacion <= 7 && calificacion >= 4) {
                    entre4y7++;
                } else if (calificacion < 4) {
                    menoresA4++;
                }
            }

            document.getElementById("resultado").innerHTML += `<br>
            Notas mayores a 7: ${mayoresA7}<br>
            Notas entre 4 y 7: ${entre4y7}<br>
            Notas menores a 4: ${menoresA4}`;
            


            
            
}
function calcularCuadrado() {
    let lado = parseFloat(prompt("Ingrese el lado del cuadrado:"));
    if (isNaN(lado) || lado <= 0) {
        alert("Por favor, ingrese un valor válido para el lado.");
        return;
    }
    let area = lado * lado;
    let perimetro = 4 * lado;
    document.getElementById("resultado").innerHTML = `Área del cuadrado: ${area.toFixed(2)}<br>Perímetro del cuadrado: ${perimetro.toFixed(2)}`;
}
function calcularRectangulo() {
    let base = parseFloat(prompt("Ingrese la base del rectángulo:"));
    let altura = parseFloat(prompt("Ingrese la altura del rectángulo:"));
    if (isNaN(base) || base <= 0 || isNaN(altura) || altura <= 0) {
        alert("Por favor, ingrese valores válidos para la base y la altura.");
        return;
    }
    let area = base * altura;
    let perimetro = 2 * (base + altura);
    document.getElementById("resultado").innerHTML = `Área del rectángulo: ${area.toFixed(2)}<br>Perímetro del rectángulo: ${perimetro.toFixed(2)}`;
}
function calcularTriangulo() {
    let base = parseFloat(prompt("Ingrese la base del triángulo:"));
    let altura = parseFloat(prompt("Ingrese la altura del triángulo:"));
    if (isNaN(base) || base <= 0 || isNaN(altura) || altura <= 0) {
        alert("Por favor, ingrese valores válidos para la base y la altura.");
        return;
    }
    let area = (base * altura) / 2;
    let perimetro = base + 2 * Math.sqrt((base / 2) ** 2 + altura ** 2);
    document.getElementById("resultado").innerHTML = `Área del triángulo: ${area.toFixed(2)}<br>Perímetro del triángulo: ${perimetro.toFixed(2)}`;
}
function calcularCirculo() {
    let radio = parseFloat(prompt("Ingrese el radio del círculo:"));
    if (isNaN(radio) || radio <= 0) {
        alert("Por favor, ingrese un valor válido para el radio.");
        return;
    }
    let area = Math.PI * radio * radio;
    let perimetro = 2 * Math.PI * radio;
    document.getElementById("resultado").innerHTML = `Área del círculo: ${area.toFixed(2)}<br>Perímetro del círculo: ${perimetro.toFixed(2)}`;
}
function calcularVector() {
    let vector = [];
    let cantidad = parseInt(prompt("Ingrese la cantidad de elementos del vector:"));
    if (isNaN(cantidad) || cantidad <= 0) {
        alert("Por favor, ingrese un número válido de elementos.");
        return;
    }
    for (let i = 0; i < cantidad; i++) {
        let elemento;
        do {
            elemento = parseFloat(prompt(`Ingrese el elemento #${i + 1}:`));
        } while (isNaN(elemento));
        vector.push(elemento);
    }
    document.getElementById("resultado").innerHTML = `Vector ingresado: [${vector.join(", ")}]`;
}