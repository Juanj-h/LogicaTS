"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Calculadora {
    sumar(a, b) {
        return a + b;
    }
    restar(a, b) {
        return a - b;
    }
    multiplicar(a, b) {
        return a * b;
    }
    dividir(a, b) {
        if (b === 0) {
            throw new Error("No se puede dividir entre cero");
        }
        return a / b;
    }
    calcular(operacion, a, b) {
        switch (operacion) {
            case "sumar":
                return this.sumar(a, b);
            case "restar":
                return this.restar(a, b);
            case "multiplicar":
                return this.multiplicar(a, b);
            case "dividir":
                return this.dividir(a, b);
            default:
                throw new Error("Operación no válida");
        }
    }
}
const calc = new Calculadora();
console.log("Suma:", calc.calcular("sumar", 10, 5));
console.log("Resta:", calc.calcular("restar", 10, 5));
console.log("Multiplicación:", calc.calcular("multiplicar", 10, 5));
console.log("División:", calc.calcular("dividir", 10, 2));
